import { useState } from "react";

function Grade() {
  const [grade, setGrade] = useState(65);

  return (
    <div>
      <h2>Baho</h2>

      <h3>Baho: {grade}</h3>

      <button onClick={() => setGrade(grade + 5)}>
         +5
      </button>

      <button onClick={() => setGrade(grade - 5)}>
         -5
      </button>

      <h3>
        {grade >= 70
          ? " O'tdi"
          : " Yiqildi"}
      </h3>
    </div>
  );
}

export default Grade;