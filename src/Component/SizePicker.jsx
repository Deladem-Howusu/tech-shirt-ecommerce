/** Row of sizes. `name` must be unique on the page. */
function SizePicker({ name, sizes, value, onChange, legend, showLegend }) {
  return (
    <fieldset className="size-row">
      <legend className={showLegend ? "" : "sr-only"}>{legend}</legend>
      {sizes.map((size) => (
        <label key={size}>
          <input
            type="radio"
            name={name}
            checked={value === size}
            onChange={() => onChange(size)}
          />
          <span>{size}</span>
        </label>
      ))}
    </fieldset>
  );
}

export default SizePicker;
