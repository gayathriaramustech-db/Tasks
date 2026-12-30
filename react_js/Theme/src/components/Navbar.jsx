import { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import "./Navbar.css";

function Navbar() {

    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <nav className="navbar">

            <h2>MyWebsite</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/services">Services</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/profile">Profile</Link>

                <button onClick={toggleTheme}>
                    {theme === "light" ? "🌙 Dark" : "☀️ Light"}
                </button>
            </div>

        </nav>
    );
}

export default Navbar;