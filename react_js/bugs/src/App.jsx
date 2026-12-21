
import { useState } from "react";

import bugsData from "./data/bugs";

import DashboardSummary from "./components/DashboardSummary";
import BugList from "./components/BugList";

import "./App.css";

function App() {

    const [search, setSearch] = useState("");
    const [priority, setPriority] = useState("All");
    const [status, setStatus] = useState("All");

    // Search and filter bugs
    const filteredBugs = bugsData.filter((bug) => {

        const matchesSearch = bug.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesPriority =
            priority === "All" || bug.priority === priority;

        const matchesStatus =
            status === "All" || bug.status === status;

        return matchesSearch && matchesPriority && matchesStatus;
    });

    return (

        <div className="app-layout">

            {/* Sidebar */}

            <aside className="sidebar">

                <div className="logo">
                    <span className="logo-icon">B</span>
                    <h2>BugTrack</h2>
                </div>

                <p className="menu-heading">MAIN MENU</p>

                <nav className="sidebar-nav">

                    <a href="#dashboard" className="nav-item active">
                        <span>▦</span> Dashboard
                    </a>

                    <a href="#issues" className="nav-item">
                        <span>☷</span> All Issues
                    </a>

                    <a href="#projects" className="nav-item">
                        <span>▣</span> Projects
                    </a>

                    <a href="#developers" className="nav-item">
                        <span>♙</span> Developers
                    </a>

                    <a href="#settings" className="nav-item">
                        <span>⚙</span> Settings
                    </a>

                </nav>

                <div className="sidebar-bottom">
                    <div className="help-box">
                        <h4>Need Help?</h4>
                        <p>Contact your administrator for support.</p>
                        <button type="button">Get Support</button>
                    </div>
                </div>

            </aside>


            {/* Main Content */}

            <main className="main-content">

                {/* Header */}

                <header className="top-header">

                    <div>
                        <h2>Dashboard</h2>
                        <p>Welcome back! Here's your project overview.</p>
                    </div>

                    <div className="header-right">

                        <button className="notification-btn" aria-label="Notifications">
                            ♧
                            <span></span>
                        </button>

                        <div className="admin-profile">
                            <div className="admin-avatar">A</div>

                            <div>
                                <h4>Admin User</h4>
                                <p>Administrator</p>
                            </div>
                        </div>

                    </div>

                </header>


                {/* Dashboard Section */}

                <section id="dashboard" className="dashboard-section">

                    <div className="section-title">
                        <div>
                            <h2>Project Overview</h2>
                            <p>Track and manage all your reported issues.</p>
                        </div>

                        <span className="date-label">
                            December 2026
                        </span>
                    </div>

                    {/* Summary Component */}

                    <DashboardSummary bugs={bugsData} />


                    {/* Search and Filters */}

                    <div className="filter-section">

                        <div className="search-box">
                            <span>⌕</span>

                            <input
                                type="text"
                                placeholder="Search bugs by title..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>


                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="All">All Priorities</option>
                            <option value="High">High Priority</option>
                            <option value="Medium">Medium Priority</option>
                            <option value="Low">Low Priority</option>
                        </select>


                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>


                        <button
                            className="reset-btn"
                            onClick={() => {
                                setSearch("");
                                setPriority("All");
                                setStatus("All");
                            }}
                        >
                            Reset
                        </button>

                    </div>


                    {/* Bug List Component */}

                    <BugList bugs={filteredBugs} />

                </section>


                <footer className="footer">
                    © 2026 BugTrack Dashboard. All rights reserved.
                </footer>

            </main>

        </div>
    );
}

export default App;
