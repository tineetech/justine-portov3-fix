import { useEffect, useState } from 'react'
import '../css/LandingPage.css'
import '../css/ckeditor-dark.css'
import { useNavigate } from 'react-router-dom'
import AboutSection from './AboutSection'
import ResumeSection from './ResumeSection'
import PortofolioSection from './PortofolioSection'
import { fetchProjects } from '../services/api'
import BlogSection from './BlogSection'
import ContactSection from './ContactSection'

const HomePage = () => {

    // navigation logic
    const navigate = useNavigate();
    const [activePage, setActivePage] = useState("about");
    const createLinkNav = (name: string) => {
        const title = name.toLowerCase()

        const encodedTitle = encodeURIComponent(title)

        const shareUrl = `${window.location.origin}${window.location.pathname}?nav=${encodedTitle}`
        return shareUrl
    }
    const urlParams = new URLSearchParams(window.location.search);
    const navNama = urlParams.get('nav');

    useEffect(() => {
        if (navNama !== null) {
            setActivePage(navNama)
        }
    }, [navNama])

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
                                onClick={() => {
                                    navigate('/')
                                    setActivePage("about")
                                }}
                            >
                                About
                            </button>
                        </li>

                        <li>
                            <button
                                className={`navbar-link ${activePage === "resume" ? "active" : ""}`}
                                onClick={() => {
                                    navigate(createLinkNav('resume'))
                                    setActivePage("resume")
                                }}
                            >
                                Resume
                            </button>
                        </li>

                        <li>
                            <button
                                className={`navbar-link ${activePage === "portfolio" ? "active" : ""}`}
                                onClick={() => {
                                    // navigate('/')
                                    navigate(createLinkNav('portfolio'))
                                    setActivePage("portfolio")
                                }}
                            >
                                Portfolio
                            </button>
                        </li>

                        <li>
                            <button
                                className={`navbar-link ${activePage === "blog" ? "active" : ""}`}
                                onClick={() => {
                                    navigate(createLinkNav('blog'))
                                    setActivePage("blog")
                                }}
                            >
                                Blog
                            </button>
                        </li>

                        <li>
                            <button
                                className={`navbar-link ${activePage === "contact" ? "active" : ""}`}
                                onClick={() => {
                                    navigate(createLinkNav('contact'))
                                    setActivePage("contact")
                                }}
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