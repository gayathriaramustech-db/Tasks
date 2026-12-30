import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Contact.css";

function Contact() {

    const { theme } = useContext(ThemeContext);

    return (
        <div className={`page contact ${theme}`}>

            <h1>Contact Us</h1>

            <form>

                <input type="text" placeholder="Enter your name" />

                <input type="email" placeholder="Enter your email" />

                <textarea placeholder="Enter your message"></textarea>

                <button type="button">Submit</button>

            </form>

        </div>
    );
}

export default Contact;