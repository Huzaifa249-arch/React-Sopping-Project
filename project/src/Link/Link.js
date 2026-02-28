import Login from "../Login/Login";
import Home from "../Home/Home";
import Signup from "../Signup/Signup";
import About from "../About/About";
import Contact from "../Contact/Contact";
import Furniture from "../Furniture/Furniture";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Electronics from "../Electronics/Electronics";
import Fashion from "../Fashion/Fashion";
import Beauty from "../Beauty/Beauty";
export function Link(){
    return(
        <>
        <Routes>
            <Route path="Login" element={<Login/>}></Route>
            <Route path="Home" element={<Home/>}></Route>
            <Route path="Signup" element={<Signup/>}></Route>
            <Route path="About" element={<About/>}></Route>
            <Route path="Contact" element={<Contact/>}></Route>
            <Route path="Furniture" element={<Furniture />}></Route>
            <Route path="Electronics" element={<Electronics />}></Route>
            <Route path="Fashion" element={<Fashion/>}></Route>
            <Route path="Beauty" element={<Beauty/>}></Route>
        </Routes>
        </>
    )
}
export default Link;