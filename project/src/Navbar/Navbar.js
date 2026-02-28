import "./Navbar.css";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <div className="navbar">
      <div class="nav">
        <img src="https://static.vecteezy.com/system/resources/previews/067/401/504/non_2x/trend-cart-logo-vector.jpg" alt="logo"></img>
      </div>
      <ul>
        <Link to="/Home">
        <li>Home</li>
        </Link>
        <Link to="/About">
        <li>About</li>
        </Link>
        <Link to='Login'>
        <li>Login</li>
        </Link>
        <Link to='/Signup'>
        <li>SignUp</li>
        </Link>
        <Link to='/Contact'>
        <li>Contact</li>
        </Link>
      </ul>
    </div>
  );
}

export default Navbar;
