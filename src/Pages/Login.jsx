import {  useNavigate } from "react-router-dom";
import { login } from "../utils/auth";

function Login () {
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate("/admin")
  };

  return(
    <div className="login-box">
      <h2>Admin Login</h2>
      <p>Click Login to access Admin Dashboard</p>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;