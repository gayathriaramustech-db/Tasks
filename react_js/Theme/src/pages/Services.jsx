import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Services.css";

function Services() {

    const { theme } = useContext(ThemeContext);

    return (
        <div className={`page services ${theme}`}>

            <h1>Our Services</h1>

            <div className="service-container">

                <div className="service-card">
                    <h2>Web Development</h2>
                    <p>We create responsive websites.</p>
                </div>

                <div className="service-card">
                    <h2>React Development</h2>
                    <p>We build modern React applications.</p>
                </div>

                <div className="service-card">
                    <h2>UI Design</h2>
                    <p>We design attractive user interfaces.</p>
                </div>

            </div>

        </div>
    );
}

export default Services;