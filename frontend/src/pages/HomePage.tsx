import { useState } from 'react'
import '../css/LandingPage.css'
import { useNavigate } from 'react-router-dom'
import AboutSection from './AboutSection'
import ResumeSection from './ResumeSection'
import PortofolioSection from './PortofolioSection'
import { fetchProjects } from '../services/api'
import BlogSection from './BlogSection'
import ContactSection from './ContactSection'

const HomePage = () => {
    
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("about");

  return (
    <>
    <div className="main-content">
        {/*
        - #NAVBAR
        */}
        <nav className="navbar">
            <ul className="navbar-list">
                <li>
                <button
                    className={`navbar-link ${activePage === "about" ? "active" : ""}`}
                    onClick={() => setActivePage("about")}
                >
                    About
                </button>
                </li>

                <li>
                <button
                    className={`navbar-link ${activePage === "resume" ? "active" : ""}`}
                    onClick={() => setActivePage("resume")}
                >
                    Resume
                </button>
                </li>

                <li>
                <button
                    className={`navbar-link ${activePage === "portfolio" ? "active" : ""}`}
                    onClick={() => {
                        navigate('/')
                        setActivePage("portfolio")
                    }}
                >
                    Portfolio
                </button>
                </li>

                <li>
                <button
                    className={`navbar-link ${activePage === "blog" ? "active" : ""}`}
                    onClick={() => setActivePage("blog")}
                >
                    Blog
                </button>
                </li>

                <li>
                <button
                    className={`navbar-link ${activePage === "contact" ? "active" : ""}`}
                    onClick={() => setActivePage("contact")}
                >
                    Contact
                </button>
                </li>

            </ul>
        </nav>
        {/*
        - #ABOUT
        */}
        <AboutSection activePage={activePage} />
        {/*
        - #RESUME
        */}
        <ResumeSection activePage={activePage} />
        {/*
        - #PORTFOLIO
        */}
        <PortofolioSection activePage={activePage} setActivePage={setActivePage} />
        {/*
        - #BLOG
        */}
        <BlogSection activePage={activePage} />
        {/*
        - #CONTACT
        */}
        <ContactSection activePage={activePage} />
        </div>
    </>
  )
}

export default HomePage