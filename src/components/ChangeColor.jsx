import { useState } from "react";

function ChangeColor() {
  const [color, setColor] = useState("black");

  return (
    <div>
      <h2>Rangini o'zgartirish</h2>

      <h1 style={{ color: color }}>
        React JS
      </h1>

      <button
        onClick={() =>
          setColor(color === "black" ? "red" : "black")
        }
      >
        Rangni almashtirish
      </button>
    </div>
  );
}

export default ChangeColor;