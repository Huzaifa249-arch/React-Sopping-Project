import "./Signup.css";
import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="signup">
      <div className="signup-box">
        <h1>Signup</h1>

        <input type="text" placeholder="Username" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />

        <button>Signup</button>

        <p>
          Already have an account?
          <Link to="/Login"> Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;