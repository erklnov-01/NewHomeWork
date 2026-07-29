import { useState } from "react";

function Light() {
  const [light, setLight] = useState(false);

  return (
    <div>
      <h2>4. Chiroq</h2>

      <h3>{light ? " ON" : " OFF"}</h3>

      <button onClick={() => setLight(!light)}>
        {light ? "OFF" : "ON"}
      </button>
    </div>
  );
}

export default Light;