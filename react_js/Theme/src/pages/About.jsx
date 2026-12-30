import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./About.css";

function About() {

    const { theme } = useContext(ThemeContext);

    return (
        <div className={`page about ${theme}`}>

            <h1>About Us</h1>

            <p>
                We are passionate about creating modern and user-friendly
                web applications.
            </p>

            <p>
                Our goal is to provide simple, creative and useful
                digital experiences.
            </p>

        </div>
    );
}

export default About;