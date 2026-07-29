import { useState } from "react";

function Login() {
  const [login, setLogin] = useState(false);

  return (
    <div>
      <h2>5. Login holati</h2>

      <h3>
        {login ? " Xush kelibsiz!" : " Login qilinmagan"}
      </h3>

      <button onClick={() => setLogin(!login)}>
        {login ? "Logout" : "Login"}
      </button>
    </div>
  );
}

export default Login;