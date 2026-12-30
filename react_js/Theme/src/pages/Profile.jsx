import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Profile.css";

function Profile() {

    const { theme } = useContext(ThemeContext);

    return (
        <div className={`page profile ${theme}`}>

            <h1>My Profile</h1>

            <div className="profile-card">

                <h2>John Smith</h2>

                <p>Email: john@gmail.com</p>

                <p>Role: React Developer</p>

                <p>Experience: 2 Years</p>

            </div>

        </div>
    );
}

export default Profile;