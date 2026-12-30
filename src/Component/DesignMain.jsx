import { useReducer, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Palette,
  Image,
  Droplet,
  Type,
  Upload,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import { useCart } from "../context/CartContext";

// Color mappings for CSS filters and overlays
const COLORS = [
  { name: "White", value: "white", filter: "brightness(1.1) contrast(1)" },
  { name: "Black", value: "black", filter: "brightness(0.3) contrast(1.2)" },
  { name: "Navy", value: "navy", filter: "brightness(0.5) hue-rotate(240deg)" },
  { name: "Red", value: "red", filter: "hue-rotate(-30deg) saturate(1.5)" },
  { name: "Green", value: "green", filter: "hue-rotate(120deg) saturate(1.3)" },
  { name: "Blue", value: "blue", filter: "hue-rotate(240deg) saturate(1.2)" },
  { name: "Gray", value: "gray", filter: "saturate(0.5) brightness(0.9)" },
];

// NAV
const nav = [
  { name: "Colors", icon: Droplet },
  { name: "Text Design", icon: Type },
  { name: "Upload", icon: Upload },
];

// STATE
const initialState = {
  activeTab: "Colors",
  selectedColor: "White",
  textDesign: {
    text: "",
    description: "",
    fontSize: "medium",
    fontStyle: "normal",
    position: "center",
  },
  uploadedImage: null,
  imagePreview: null,
};

// REDUCER
function reducer(state, action) {
  switch (action.type) {
    case "SET_ACTIVE":
      return { ...state, activeTab: action.payload };
    case "SET_COLOR":
      return { ...state, selectedColor: action.payload };
    case "SET_TEXT_DESIGN":
      return {
        ...state,
        textDesign: { ...state.textDesign, ...action.payload },
      };
    case "SET_UPLOADED_IMAGE":
      return {
        ...state,
        uploadedImage: action.payload.file,
        imagePreview: action.payload.preview,
      };
    case "CLEAR_DESIGN":
      return {
        ...state,
        textDesign: initialState.textDesign,
        uploadedImage: null,
        imagePreview: null,
      };
    default:
      return state;
  }
}

// MAIN
function DesignMain() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleDiscard = () => {
    dispatch({ type: "CLEAR_DESIGN" });
    dispatch({ type: "SET_COLOR", payload: "White" });
    dispatch({ type: "SET_ACTIVE", payload: "Colors" });
  };

  const handleAddToCart = () => {
    const customProduct = {
      id: Date.now(), // Unique ID for custom design
      name: state.textDesign.text
        ? `Custom Text T-Shirt: "${state.textDesign.text}"`
        : "Custom Design T-Shirt",
      price: 29.99, // Base price for custom shirts
      image: state.imagePreview || "/api/placeholder/300/300", // Use uploaded image or placeholder
      quantity: 1,
      color: state.selectedColor,
      size: "M", // Default size
      customDesign: {
        type: state.imagePreview ? "image" : "text",
        textDesign: state.textDesign,
        uploadedImage: state.uploadedImage,
      },
    };

    addToCart(customProduct);
    navigate("/dashboard/cart");
  };

  const hasDesign = state.textDesign.text || state.uploadedImage;

  return (
    <div className="min-h-screen bg-[#1b1b1b]">
      {/* MOBILE LAYOUT */}
      <div className="lg:hidden">
        {/* MOBILE HEADER */}
        <div className="p-4 pb-2">
          <h1 className="text-xl font-bold text-gray-300">
            Design Your T-Shirt
          </h1>
          <p className="text-sm text-gray-400">Customize your perfect shirt</p>
        </div>

        {/* MOBILE CONTROLS - FULL WIDTH */}
        <div className="px-4 mb-4">
          <div className="bg-[#141414] rounded-xl p-4">
            {/* NAV */}
            <div className="flex flex-wrap gap-2 mb-4">
              {nav.map(({ name, icon: Icon }) => {
                const isActive = state.activeTab === name;

                return (
                  <button
                    key={name}
                    onClick={() =>
                      dispatch({ type: "SET_ACTIVE", payload: name })
                    }
                    className={`flex items-center px-3 py-2 rounded-full text-sm font-medium transition
                      ${
                        isActive
                          ? "bg-emerald-500 text-white"
                          : "bg-[#403f3f45] text-gray-400 hover:bg-emerald-500 hover:text-white"
                      }`}
                  >
                    <Icon size={16} className="mr-2" />
                    {name}
                  </button>
                );
              })}
            </div>

            {/* CONTROLS */}
            <div className="text-gray-300">
              {state.activeTab === "Colors" && (
                <ColorTools state={state} dispatch={dispatch} />
              )}
              {state.activeTab === "Text Design" && (
                <TextDesignTools state={state} dispatch={dispatch} />
              )}
              {state.activeTab === "Upload" && (
                <UploadTools state={state} dispatch={dispatch} />
              )}
            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-6 space-y-3">
              <button
                onClick={handleDiscard}
                disabled={!hasDesign}
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition
                  ${
                    hasDesign
                      ? "bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30"
                      : "bg-gray-500/20 text-gray-500 border border-gray-500/30 cursor-not-allowed"
                  }`}
              >
                <Trash2 size={18} />
                Discard Design
              </button>

              <button
                onClick={handleAddToCart}
                disabled={!hasDesign}
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition
                  ${
                    hasDesign
                      ? "bg-emerald-500 text-white hover:bg-emerald-400"
                      : "bg-gray-500/20 text-gray-500 cursor-not-allowed"
                  }`}
              >
                <ShoppingCart size={18} />
                Add to Cart - $29.99
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE PREVIEW - FULL WIDTH */}
        <div className="px-4 pb-4">
          <div className="bg-[#0f0f0f] h-[70vh] rounded-xl flex items-center justify-center p-6">
            <ShirtMockup
              selectedColor={state.selectedColor}
              textDesign={state.textDesign}
              uploadedImage={state.imagePreview}
            />
          </div>
        </div>
      </div>

      {/* DESKTOP LAYOUT */}
      <div className="hidden lg:block p-4">
        <div className="grid grid-cols-3 gap-4 h-screen">
          {/* LEFT PANEL — CONTROLS */}
          <div className="col-span-1 h-full overflow-auto bg-[#141414] rounded-xl p-4">
            <h1 className="text-xl font-bold text-gray-300">
              Design Your Own T-Shirt
            </h1>
            <p className="text-sm text-gray-400 mt-2">Customize your shirt</p>

            {/* NAV */}
            <div className="flex flex-wrap gap-2 mt-6">
              {nav.map(({ name, icon: Icon }) => {
                const isActive = state.activeTab === name;

                return (
                  <button
                    key={name}
                    onClick={() =>
                      dispatch({ type: "SET_ACTIVE", payload: name })
                    }
                    className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition
                      ${
                        isActive
                          ? "bg-emerald-500 text-white"
                          : "bg-[#403f3f45] text-gray-400 hover:bg-emerald-500 hover:text-white"
                      }`}
                  >
                    <Icon size={18} className="mr-2" />
                    {name}
                  </button>
                );
              })}
            </div>

            {/* CONTROLS */}
            <div className="mt-6 text-gray-300">
              {state.activeTab === "Colors" && (
                <ColorTools state={state} dispatch={dispatch} />
              )}
              {state.activeTab === "Text Design" && (
                <TextDesignTools state={state} dispatch={dispatch} />
              )}
              {state.activeTab === "Upload" && (
                <UploadTools state={state} dispatch={dispatch} />
              )}
            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-8 space-y-3">
              <button
                onClick={handleDiscard}
                disabled={!hasDesign}
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition
                  ${
                    hasDesign
                      ? "bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30"
                      : "bg-gray-500/20 text-gray-500 border border-gray-500/30 cursor-not-allowed"
                  }`}
              >
                <Trash2 size={18} />
                Discard Design
              </button>

              <button
                onClick={handleAddToCart}
                disabled={!hasDesign}
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition
                  ${
                    hasDesign
                      ? "bg-emerald-500 text-white hover:bg-emerald-400"
                      : "bg-gray-500/20 text-gray-500 cursor-not-allowed"
                  }`}
              >
                <ShoppingCart size={18} />
                Add to Cart - $29.99
              </button>
            </div>
          </div>

          {/* RIGHT PANEL — MOCKUP */}
          <div className="col-span-2 bg-[#0f0f0f] h-[90vh] overflow-auto rounded-xl flex items-center justify-center p-8">
            <ShirtMockup
              selectedColor={state.selectedColor}
              textDesign={state.textDesign}
              uploadedImage={state.imagePreview}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DesignMain;

// TOOL PANELS
function ColorTools({ state, dispatch }) {
  const colorData = COLORS.find((c) => c.name === state.selectedColor);

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-lg bg-[#2a2a2a] border border-emerald-500/30">
        <p className="text-sm text-gray-400 mb-2">Selected Color</p>
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-lg border-2 border-emerald-500"
            style={{
              backgroundColor: state.selectedColor.toLowerCase(),
              filter: colorData?.filter,
            }}
          />
          <div>
            <p className="text-white font-semibold">{state.selectedColor}</p>
            <p className="text-xs text-gray-500">Click to change</p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-gray-400 font-medium">Available Colors</p>
        <div className="grid grid-cols-3 gap-2">
          {COLORS.map((color) => (
            <button
              key={color.name}
              onClick={() =>
                dispatch({ type: "SET_COLOR", payload: color.name })
              }
              className={`p-3 rounded-lg transition transform hover:scale-105 ${
                state.selectedColor === color.name
                  ? "ring-2 ring-emerald-500 scale-105"
                  : "border border-gray-600 hover:border-emerald-500/50"
              }`}
              title={color.name}
            >
              <div
                className="w-full h-8 rounded-md"
                style={{
                  backgroundColor: color.value,
                  filter: color.filter,
                }}
              />
              <p className="text-xs text-gray-400 mt-1 truncate">
                {color.name}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
        <p className="text-xs text-emerald-300">
          ✨ Your design is ready! Click "Add to Cart" when you're done.
        </p>
      </div>
    </div>
  );
}

function TextDesignTools({ state, dispatch }) {
  const { textDesign } = state;

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-lg bg-[#2a2a2a] border border-emerald-500/30">
        <p className="text-sm text-gray-400 mb-3">Text Design</p>

        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Your Text
            </label>
            <input
              type="text"
              value={textDesign.text}
              onChange={(e) =>
                dispatch({
                  type: "SET_TEXT_DESIGN",
                  payload: { text: e.target.value },
                })
              }
              placeholder="Enter name, quote, or message..."
              className="w-full p-3 rounded-lg bg-[#1a1a1a] border border-gray-600 text-white placeholder-gray-500 focus:border-emerald-500 focus:outline-none transition"
              maxLength={50}
            />
            <p className="text-xs text-gray-500 mt-1">
              {textDesign.text.length}/50 characters
            </p>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Design Description
            </label>
            <textarea
              value={textDesign.description}
              onChange={(e) =>
                dispatch({
                  type: "SET_TEXT_DESIGN",
                  payload: { description: e.target.value },
                })
              }
              placeholder="Describe how you want your design to look (e.g., 'bold and centered', 'fancy script', 'with hearts around it')..."
              className="w-full p-3 rounded-lg bg-[#1a1a1a] border border-gray-600 text-white placeholder-gray-500 focus:border-emerald-500 focus:outline-none transition resize-none"
              rows={4}
              maxLength={200}
            />
            <p className="text-xs text-gray-500 mt-1">
              {textDesign.description.length}/200 characters
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-sm text-gray-400 font-medium">Style Options</p>

        <div>
          <label className="block text-xs text-gray-400 mb-2">Font Size</label>
          <div className="flex gap-2">
            {["small", "medium", "large"].map((size) => (
              <button
                key={size}
                onClick={() =>
                  dispatch({
                    type: "SET_TEXT_DESIGN",
                    payload: { fontSize: size },
                  })
                }
                className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                  textDesign.fontSize === size
                    ? "bg-emerald-500 text-white"
                    : "bg-[#2a2a2a] text-gray-400 hover:bg-emerald-500/20"
                }`}
              >
                {size.charAt(0).toUpperCase() + size.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-2">Font Style</label>
          <div className="flex gap-2">
            {["normal", "bold", "italic"].map((style) => (
              <button
                key={style}
                onClick={() =>
                  dispatch({
                    type: "SET_TEXT_DESIGN",
                    payload: { fontStyle: style },
                  })
                }
                className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                  textDesign.fontStyle === style
                    ? "bg-emerald-500 text-white"
                    : "bg-[#2a2a2a] text-gray-400 hover:bg-emerald-500/20"
                }`}
              >
                {style.charAt(0).toUpperCase() + style.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-2">Position</label>
          <div className="flex gap-2">
            {["left", "center", "right"].map((pos) => (
              <button
                key={pos}
                onClick={() =>
                  dispatch({
                    type: "SET_TEXT_DESIGN",
                    payload: { position: pos },
                  })
                }
                className={`px-3 py-2 rounded-lg text-xs font-medium transition ${
                  textDesign.position === pos
                    ? "bg-emerald-500 text-white"
                    : "bg-[#2a2a2a] text-gray-400 hover:bg-emerald-500/20"
                }`}
              >
                {pos.charAt(0).toUpperCase() + pos.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
        <p className="text-xs text-blue-300">
          💡 Our design team will create your custom design based on your text
          and description!
        </p>
      </div>
    </div>
  );
}

function UploadTools({ state, dispatch }) {
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        dispatch({
          type: "SET_UPLOADED_IMAGE",
          payload: { file, preview: e.target.result },
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const clearUpload = () => {
    dispatch({ type: "CLEAR_DESIGN" });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-lg bg-[#2a2a2a] border border-emerald-500/30">
        <p className="text-sm text-gray-400 mb-3">Upload Your Design</p>

        {!state.uploadedImage ? (
          <div className="space-y-3">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center cursor-pointer hover:border-emerald-500/50 transition"
            >
              <Upload className="mx-auto mb-3 text-gray-400" size={32} />
              <p className="text-gray-300 font-medium">Click to upload image</p>
              <p className="text-xs text-gray-500 mt-1">
                PNG, JPG, GIF up to 5MB
              </p>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        ) : (
          <div className="space-y-3">
            <div className="relative">
              <img
                src={state.uploadedImage}
                alt="Uploaded design"
                className="w-full h-32 object-cover rounded-lg border border-gray-600"
              />
              <button
                onClick={clearUpload}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition"
              >
                ×
              </button>
            </div>
            <p className="text-xs text-emerald-300">
              ✓ Image uploaded successfully!
            </p>
          </div>
        )}
      </div>

      <div className="p-4 rounded-lg bg-[#2a2a2a] border border-gray-600">
        <p className="text-sm text-gray-400 mb-2">Upload Guidelines</p>
        <ul className="text-xs text-gray-500 space-y-1">
          <li>• High resolution images work best</li>
          <li>• PNG with transparent background recommended</li>
          <li>• Maximum file size: 5MB</li>
          <li>• We may adjust colors for print quality</li>
        </ul>
      </div>

      <div className="mt-6 p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
        <p className="text-xs text-purple-300">
          🎨 Upload your own design and we'll print it exactly as you want!
        </p>
      </div>
    </div>
  );
}

function ImageTools() {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-lg bg-[#2a2a2a] border border-gray-600">
        <p className="text-sm text-gray-400">🖼️ Image Features</p>
        <ul className="text-xs text-gray-500 mt-3 space-y-2">
          <li>✓ Upload custom graphics</li>
          <li>✓ Reposition & resize</li>
          <li>✓ Multiple design layers</li>
        </ul>
      </div>
      <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30">
        <p className="text-xs text-amber-300">
          Coming soon: Advanced image editing tools
        </p>
      </div>
    </div>
  );
}

// SHIRT MOCKUP
function ShirtMockup({ selectedColor, textDesign, uploadedImage }) {
  const colorData = COLORS.find((c) => c.name === selectedColor);

  // Font size mapping
  const fontSizeMap = {
    small: "text-lg",
    medium: "text-2xl",
    large: "text-4xl",
  };

  // Font style mapping
  const fontStyleMap = {
    normal: "",
    bold: "font-bold",
    italic: "italic",
  };

  // Position mapping
  const positionMap = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
  };

  return (
    <div className="relative flex items-center justify-center animate-fade-in-up w-full h-full">
      {/* SHIRT CONTAINER */}
      <div className="relative w-72 h-88 sm:w-80 sm:h-96 lg:w-96 lg:h-[28rem]">
        {/* COLORED SHIRT */}
        <div
          className="relative w-full h-full rounded-3xl transition-all duration-500 shadow-2xl"
          style={{
            backgroundColor: selectedColor.toLowerCase(),
            filter: colorData?.filter,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.8)",
          }}
        >
          {/* SHIRT DETAILS */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {/* COLLAR */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-8 rounded-b-2xl bg-black/20" />

            {/* SLEEVES */}
            <div className="absolute top-20 -left-8 w-16 h-24 rounded-full bg-black/10" />
            <div className="absolute top-20 -right-8 w-16 h-24 rounded-full bg-black/10" />

            {/* DESIGN AREA */}
            <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-8 lg:p-10">
              {uploadedImage ? (
                // UPLOADED IMAGE
                <div className="relative">
                  <img
                    src={uploadedImage}
                    alt="Custom design"
                    className="max-w-56 max-h-40 sm:max-w-48 sm:max-h-32 lg:max-w-64 lg:max-h-40 object-contain rounded-lg shadow-lg"
                    style={{
                      filter:
                        selectedColor === "White"
                          ? "none"
                          : "brightness(1.1) contrast(1.1)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-lg" />
                </div>
              ) : textDesign.text ? (
                // TEXT DESIGN
                <div
                  className={`flex ${positionMap[textDesign.position]} w-full px-4`}
                >
                  <div
                    className={`text-center font-mono ${fontSizeMap[textDesign.fontSize]} ${fontStyleMap[textDesign.fontStyle]} transition-all duration-300`}
                    style={{
                      color: selectedColor === "White" ? "#1a1a1a" : "#ffffff",
                      textShadow:
                        selectedColor === "White"
                          ? "none"
                          : "2px 2px 4px rgba(0,0,0,0.8)",
                      WebkitTextStroke:
                        selectedColor === "White" ? "1px #333" : "none",
                    }}
                  >
                    {textDesign.text}
                  </div>
                </div>
              ) : (
                // EMPTY STATE
                <div className="text-center opacity-30">
                  <p className="text-white text-sm sm:text-base">
                    Your design here
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Add text or upload an image
                  </p>
                </div>
              )}
            </div>

            {/* SHINE/HIGHLIGHT EFFECT */}
            <div className="absolute top-0 left-1/4 w-1/3 h-1/3 bg-white rounded-full opacity-5 blur-xl" />
          </div>
        </div>

        {/* SHADOW */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black/30 to-transparent rounded-b-3xl" />
      </div>

      {/* DESIGN INFO */}
      {(textDesign.text || uploadedImage) && (
        <div className="absolute bottom-2 left-2 right-2 md:bottom-4 md:left-4 md:right-4 bg-black/80 backdrop-blur-sm rounded-lg p-2 md:p-3 border border-white/10">
          <div className="flex items-center justify-between text-xs">
            <span className="text-emerald-300 font-medium">
              {uploadedImage ? "Custom Image" : "Text Design"}
            </span>
            <span className="text-gray-400">{selectedColor} shirt</span>
          </div>
          {textDesign.text && (
            <p className="text-gray-300 text-xs mt-1 truncate">
              "{textDesign.text}"
            </p>
          )}
        </div>
      )}
    </div>
  );
}
