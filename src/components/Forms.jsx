import { useState } from "react";
import ChangeColor from "./ChangeColor";
import { useEffect } from "react";

export default function Forms() {
  const [hexColor, setHexColor] = useState("");
  const [rgbColor, setRgbColor] = useState("rgba(221, 215, 215, 1)");
  useEffect(() => {
    document.body.style.backgroundColor = rgbColor;
  }, [rgbColor]);

  const ColorItem = (rgbColor, dark = 0.8) => {
    const [r, g, b] = rgbColor
      .replace(/[^\d,]/g, "")
      .split(",")
      .map(Number);
    return `rgb(${Math.round(r * dark)}, ${Math.round(g * dark)}, ${Math.round(
      b * dark
    )})`;
  };

  const handleChange = (e) => {
    const input = e.target.value;
    setHexColor(input);

    if (input.length === 7 && input[0] === "#") {
      const result = ChangeColor({ hexColor: input });
      setRgbColor(result);
    } else if (input.length >= 7 || input[0] != "#") {
      setRgbColor("Error");
    } else {
      setRgbColor("");
    }
  };

  return (
    <form
      className="container"
      onSubmit={(e) => e.preventDefault()}
      style={{ backgroundColor: rgbColor || "white" }}
    >
      <input
        type="text"
        value={hexColor}
        className="container__item"
        onChange={handleChange}
        placeholder="#RRGGBB"
        maxLength="7"
      />
      <input
        placeholder="#000000"
        type="text"
        value={rgbColor}
        className="container__item"
        readOnly
        style={{ backgroundColor: ColorItem(rgbColor) }}
      />
    </form>
  );
}
