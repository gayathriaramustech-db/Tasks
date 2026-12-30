import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Home.css";

function Home() {

    const { theme } = useContext(ThemeContext);

    return (
        <div className={`page home ${theme}`}>

            <h1>Welcome to My Website</h1>

            <p>
                Learn more about our application and explore our services.
            </p>

            <button>Get Started</button>

        </div>
    );
}

export default Home;