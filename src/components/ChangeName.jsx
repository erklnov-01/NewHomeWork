import { useState } from "react";

function ChangeName() {
  const [name, setName] = useState("Ali");

  return (
    <div>
      <h2>3.Ismni almashtirish</h2>

      <h3>{name}</h3>

      <button
        onClick={() =>
          setName(name === "Ali" ? "Vali" : "Ali")
        }
      >
        Ismni almashtirish
      </button>
    </div>
  );
}

export default ChangeName;