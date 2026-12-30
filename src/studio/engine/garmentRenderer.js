import { hexToRgb } from "../data/colors";

/**
 * Draws a garment photo in any color with artwork draped over it.
 *
 * The source image holds only light and fabric (a neutral white garment), so
 * the shader dyes it the way real cloth works: dye color x light, plus a little
 * surface sheen so folds stay visible on dark fabric. Artwork is lit by the
 * same light and shifted along the surface direction, so it bends into folds
 * and compresses around edges. This is a visual approximation, not a cloth
 * simulation.
 */
const VERTEX = `#version 300 es
in vec2 position;
out vec2 uv;
void main() {
  uv = vec2(position.x * .5 + .5, .5 - position.y * .5);
  gl_Position = vec4(position, 0., 1.);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D shade;
uniform sampler2D surface;
uniform sampler2D artwork;
uniform vec3 dye;

const vec2 FRAME = vec2(1200., 1400.);
const float DRAPE = 15.;

vec3 toLinear(vec3 c) { return pow(c, vec3(2.2)); }

void main() {
  vec4 cloth = texture(shade, uv);
  if (cloth.a < .004) { color = vec4(0.); return; }
  float light = toLinear(cloth.rgb / cloth.a).r;

  vec3 base = toLinear(dye);
  float darkness = 1. - dot(base, vec3(.2126, .7152, .0722));
  vec3 lit = base * light * 1.16 + darkness * .034 * light * light;

  vec3 s = texture(surface, uv).rgb;
  vec2 normal = (s.rg * 2. - 1.) * vec2(1., -1.);
  vec4 ink = texture(artwork, uv + normal * DRAPE / FRAME);
  if (ink.a > .002) {
    vec3 pigment = toLinear(ink.rgb / ink.a);
    vec3 printed = pigment * light * 1.16 + (1. - pigment) * .012 * light;
    lit = mix(lit, printed, ink.a * .97 * smoothstep(.35, .65, s.b));
  }

  color = vec4(pow(clamp(lit, 0., 1.), vec3(1. / 2.2)) * cloth.a, cloth.a);
}`;

const UNITS = { shade: 0, surface: 1, artwork: 2 };

export function createGarmentRenderer(canvas) {
  const gl = canvas.getContext("webgl2", {
    premultipliedAlpha: true,
    preserveDrawingBuffer: true,
  });
  if (!gl) throw new Error("WebGL 2 is not available in this browser.");

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost())
    throw new Error(`Garment shader failed: ${gl.getProgramInfoLog(program)}`);
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const dye = gl.getUniformLocation(program, "dye");
  const textures = {};
  for (const [name, unit] of Object.entries(UNITS)) {
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
    textures[name] = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, textures[name]);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      name === "shade" ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR,
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  }

  const uploaded = {};
  function upload(name, source, premultiply) {
    gl.activeTexture(gl.TEXTURE0 + UNITS[name]);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    if (name === "shade") gl.generateMipmap(gl.TEXTURE_2D);
  }

  return {
    render({ shade, surface, artwork, color }) {
      if (gl.isContextLost()) return;
      if (uploaded.shade !== shade) upload("shade", shade, true);
      if (uploaded.surface !== surface) upload("surface", surface, false);
      uploaded.shade = shade;
      uploaded.surface = surface;
      if (artwork) upload("artwork", artwork, true);
      gl.uniform3fv(dye, hexToRgb(color).map((v) => v / 255));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
