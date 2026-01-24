import { useEffect, useState } from 'react'
import '../css/LandingPage.css'
import { IonIcon } from '@ionic/react'
import { bookOutline, chevronDown, closeOutline, download, eyeOutline, fileTray, paperPlane } from 'ionicons/icons'
import type { Education } from '../types/Education'

const API_URL = import.meta.env.VITE_BACKEND_URL + "/api";

const HomePage = () => {
  // NAVIGATION
  const [activePage, setActivePage] = useState("about");

  // TESTIMONIAL MODAL
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState({
    img: "",
    name: "",
    text: ""
  });

  // PORTFOLIO FILTER
  const [filter, setFilter] = useState("all");

  // CONTACT FORM
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  useEffect(() => {
    fetch('http://localhost:8000/api/projects')
    .then((res) => res.json())
    .then(data => {
        console.log(data)
    })
  }, [])

  const unduhCv = () => {
    const link = document.createElement('a');
    link.href = "/files/cv_justine2025.pdf";
    link.download = "cv_justine2025.pdf";
    link.style.display = 'none';

    // Append the link to the body to ensure it works in all browsers
    document.body.appendChild(link);

    // Programmatically click the link to trigger the download
    link.click();

    document.body.removeChild(link);
  }

  // education
  const [educations, setEducations] = useState([])

  useEffect(() => {
    fetch(API_URL + "/educations")
    .then((res) => res.json())
    .then(data => {
        const sortData = data.data.sort(
        (a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime()
        );
        setEducations(sortData)
    })
  }, [])

  // experiences
  const [experiences, setExperiences] = useState([])

  useEffect(() => {
    fetch(API_URL + "/experiences")
    .then((res) => res.json())
    .then(data => {
        
        const sortData = data.data.sort((a, b) => {
            const isActiveA = !a.end_date || a.end_date === "0000-00-00";
            const isActiveB = !b.end_date || b.end_date === "0000-00-00";

            // 1️⃣ Prioritaskan yang masih aktif
            if (isActiveA && !isActiveB) return -1;
            if (!isActiveA && isActiveB) return 1;

            // 2️⃣ Jika sama-sama aktif / sama-sama tidak aktif
            return new Date(b.start_date).getTime() - new Date(a.start_date).getTime();
            });

        setExperiences(sortData)
    })
  }, [])

  // skils
  const [skils, setSkils] = useState([])

  useEffect(() => {
    fetch(API_URL + "/skils")
    .then((res) => res.json())
    .then(data => {
        console.log(data.data)
        const sortData = data.data.sort((a, b) => a.start_date - b.end_date)
        setSkils(sortData)
    })
  }, [])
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
                    onClick={() => setActivePage("portfolio")}
                >
                    Portfolio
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
        <article className={`about ${activePage === "about" ? "active" : ""}`} data-page="about">
            <header>
            <h2 className="h2 article-title">About me</h2>
            </header>
            <section className="about-text">
            <p>
                I'm Fullstack Web Developer and Software Developer from java, Indonesia, working in web development and print media.
                I enjoy
                turning complex problems into simple, beautiful and intuitive designs.
            </p>
            <p>
                My job is to build your website so that it is functional and user-friendly but at the same time attractive.
                Moreover, I
                add personal touch to your product and make sure that is eye-catching and easy to use. My aim is to bring
                across your
                message and identity in the most creative way. I created web design for many famous brand companies.
            </p>
            <div>
                <button className='btn-ak' onClick={() => unduhCv()}>Download CV <IonIcon icon={download} /></button>
            </div>
            </section>
            {/*
            - service
        */}
            <section className="service">
            <h3 className="h3 service-title">What i'm doing</h3>
            <ul className="service-list">
                <li className="service-item">
                <div className="service-icon-box">
                    <img src="/images/icon-design.svg
                " alt="design icon" width={40} />
                </div>
                <div className="service-content-box">
                    <h4 className="h4 service-item-title">Web design</h4>
                    <p className="service-item-text">
                    The most modern and high-quality design made at a professional level.
                    </p>
                </div>
                </li>
                <li className="service-item">
                <div className="service-icon-box">
                    <img src="/images/icon-dev.svg" alt="Web development icon" width={40} />
                </div>
                <div className="service-content-box">
                    <h4 className="h4 service-item-title">Web development</h4>
                    <p className="service-item-text">
                    High-quality development of sites at the professional level.
                    </p>
                </div>
                </li>
                <li className="service-item">
                <div className="service-icon-box">
                    <img src="/images/icon-app.svg" alt="mobile app icon" width={40} />
                </div>
                <div className="service-content-box">
                    <h4 className="h4 service-item-title">Mobile apps</h4>
                    <p className="service-item-text">
                    Professional development of applications for iOS and Android.
                    </p>
                </div>
                </li>
                <li className="service-item">
                <div className="service-icon-box">
                    <img src="/images/icon-photo.svg" alt="camera icon" width={40} />
                </div>
                <div className="service-content-box">
                    <h4 className="h4 service-item-title">Photography</h4>
                    <p className="service-item-text">
                    I make high-quality photos of any category at a professional level.
                    </p>
                </div>
                </li>
            </ul>
            </section>
            {/*
            - testimonials
        */}
            <section className="testimonials">
            <h3 className="h3 testimonials-title">Testimonials</h3>
            <ul className="testimonials-list has-scrollbar">
                <li className="testimonials-item">
                    <div
                        className="content-card"
                        onClick={() => {
                            setModalData({
                            img: "/images/avatar-1.png",
                            name: "Daniel Lewis",
                            text: "Richard was hired to create a corporate identity..."
                            });
                            setModalOpen(true);
                        }}
                    >
                    <figure className="testimonials-avatar-box">
                    <img src="/images/avatar-1.png" alt="Daniel lewis" width={60} data-testimonials-avatar />
                    </figure>
                    <h4 className="h4 testimonials-item-title" data-testimonials-title>Daniel lewis</h4>
                    <div className="testimonials-text" data-testimonials-text>
                    <p>
                        Richard was hired to create a corporate identity. We were very pleased with the work done. She has a
                        lot of experience
                        and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt
                        consectetur adipiscing
                        elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.
                    </p>
                    </div>
                </div>
                </li>
                <li className="testimonials-item">
                    <div
                        className="content-card"
                        onClick={() => {
                            setModalData({
                            img: "/images/avatar-2.png",
                            name: "Jessica miller",
                            text: "Richard was hired to create a corporate identity..."
                            });
                            setModalOpen(true);
                        }}
                    >
                    <figure className="testimonials-avatar-box">
                    <img src="/images/avatar-2.png" alt="Jessica miller" width={60} data-testimonials-avatar />
                    </figure>
                    <h4 className="h4 testimonials-item-title" data-testimonials-title>Jessica miller</h4>
                    <div className="testimonials-text" data-testimonials-text>
                    <p>
                        Richard was hired to create a corporate identity. We were very pleased with the work done. She has a
                        lot of experience
                        and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt
                        consectetur adipiscing
                        elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.
                    </p>
                    </div>
                </div>
                </li>
                <li className="testimonials-item">
                    <div
                        className="content-card"
                        onClick={() => {
                            setModalData({
                            img: "/images/avatar-3.png",
                            name: "Emily Evans",
                            text: "Richard was hired to create a corporate identity..."
                            });
                            setModalOpen(true);
                        }}
                    >
                    <figure className="testimonials-avatar-box">
                    <img src="/images/avatar-3.png" alt="Emily evans" width={60} data-testimonials-avatar />
                    </figure>
                    <h4 className="h4 testimonials-item-title" data-testimonials-title>Emily evans</h4>
                    <div className="testimonials-text" data-testimonials-text>
                    <p>
                        Richard was hired to create a corporate identity. We were very pleased with the work done. She has a
                        lot of experience
                        and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt
                        consectetur adipiscing
                        elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.
                    </p>
                    </div>
                </div>
                </li>
                <li className="testimonials-item">
                    <div
                        className="content-card"
                        onClick={() => {
                            setModalData({
                            img: "/images/avatar-4.png",
                            name: "Henry Wiliam",
                            text: "Richard was hired to create a corporate identity..."
                            });
                            setModalOpen(true);
                        }}
                    >
                    <figure className="testimonials-avatar-box">
                    <img src="/images/avatar-4.png" alt="Henry william" width={60} data-testimonials-avatar />
                    </figure>
                    <h4 className="h4 testimonials-item-title" data-testimonials-title>Henry william</h4>
                    <div className="testimonials-text" data-testimonials-text>
                    <p>
                        Richard was hired to create a corporate identity. We were very pleased with the work done. She has a
                        lot of experience
                        and is very concerned about the needs of client. Lorem ipsum dolor sit amet, ullamcous cididt
                        consectetur adipiscing
                        elit, seds do et eiusmod tempor incididunt ut laborels dolore magnarels alia.
                    </p>
                    </div>
                </div>
                </li>
            </ul>
            </section>
            {/*
            - testimonials modal
        */}
            
            {modalOpen && (
                <div className="modal-container active">
                    <div className="overlay active" onClick={() => setModalOpen(false)} />

                    <section className="testimonials-modal">
                    <button className="modal-close-btn" onClick={() => setModalOpen(false)}>
                        <IonIcon icon={closeOutline} />
                    </button>

                    <div className='modal-img-wrapper'>
                        <figure className="modal-avatar-box">
                            <img src={modalData.img} alt={modalData.name} width={80} />
                        </figure>

                        <img src="/images/icon-quote.svg" className='!h-20 !mt-5' alt="quote icon"></img>
                    </div>

                    <div className='modal-content'>
                        <h4 className="h3 modal-title">{modalData.name}</h4>
                        <time dateTime="2021-06-14">2021-06-14</time>
                        <p>{modalData.text}</p>
                    </div>
                    </section>
                </div>
                )}

            {/*
            - clients
        */}
            <section className="clients">
            <h3 className="h3 clients-title">Clients</h3>
            <ul className="clients-list has-scrollbar">
                <li className="clients-item">
                <a href="#">
                    <img src="/images/logo-1-color.png" alt="client logo" />
                </a>
                </li>
                <li className="clients-item">
                <a href="#">
                    <img src="/images/logo-2-color.png" alt="client logo" />
                </a>
                </li>
                <li className="clients-item">
                <a href="#">
                    <img src="/images/logo-3-color.png" alt="client logo" />
                </a>
                </li>
                <li className="clients-item">
                <a href="#">
                    <img src="/images/logo-4-color.png" alt="client logo" />
                </a>
                </li>
                <li className="clients-item">
                <a href="#">
                    <img src="/images/logo-5-color.png" alt="client logo" />
                </a>
                </li>
                <li className="clients-item">
                <a href="#">
                    <img src="/images/logo-6-color.png" alt="client logo" />
                </a>
                </li>
            </ul>
            </section>
        </article>
        {/*
        - #RESUME
        */}
        <article className={`resume ${activePage === "resume" ? "active" : ""}`} data-page="resume">
            <header>
            <h2 className="h2 article-title">Resume</h2>
            </header>
            <section className="timeline">
            <div className="title-wrapper">
                <div className="icon-box">
                {/* <ion-icon name="book-outline" /> */}
                <IonIcon icon={bookOutline} />
                </div>
                <h3 className="h3">Education</h3>
            </div>
            <ol className="timeline-list">
                {
                    educations.length > 0 ? (
                        <>
                            {
                                educations.map((dt: Education) => (
                                    <li className="timeline-item">
                                    <h4 className="h4 timeline-item-title">{dt.school_name}</h4>
                                    <span>{dt.start_date.slice(0, 4)} - {dt.end_date !== '0000-00-00' ? dt?.end_date?.slice(0, 4) : "Present"}</span>
                                    <p className="timeline-text">
                                        {dt.description}
                                    </p>
                                    </li>
                                ))
                            }
                        </>
                    ) : "Belum ada jejak pendidikan."
                }
            </ol>
            </section>
            <section className="timeline">
            <div className="title-wrapper">
                <div className="icon-box">
                <IonIcon icon={bookOutline} />
                </div>
                <h3 className="h3">Experience</h3>
            </div>
            <ol className="timeline-list">
                {
                    experiences.length > 0 ? (
                        <>
                            {
                                experiences.map((dt: any) => (
                                    <li className="timeline-item">
                                    <h4 className="h4 timeline-item-title flex gap-2">{dt.job_name} <span className='!text-gray-400'>- {dt.job_location === 'Freelance' ? 'As' : 'at'} {dt.job_location}</span></h4>
                                    <span>{dt.start_date.slice(0, 4)} - {dt.end_date !== '0000-00-00' ? dt?.end_date?.slice(0, 4) : "Present"}</span>
                                    <p className="timeline-text">
                                        {dt.description}
                                    </p>
                                    </li>
                                ))
                            }
                        </>
                    ) : "Belum ada jejak pengalaman."
                }
            </ol>
            </section>
            <section className="skill">
            <h3 className="h3 skills-title">My skills</h3>
            <ul className="skills-list content-card">
                {
                    skils.length > 0 ? (
                        <>
                            {
                                skils.map((dt: any) => (
                                    <li className="skills-item">
                                    <div className="title-wrapper">
                                        <h5 className="h5">{dt.name}</h5>
                                        <data value={dt.percentage}>{dt.percentage}%</data>
                                    </div>
                                    <div className="skill-progress-bg">
                                        <div className="skill-progress-fill" style={{"width":dt.percentage +"%"}} />
                                    </div>
                                    </li>
                                ))
                            }
                        </>
                    ) : "Belum ada jejak pendidikan."
                }
            </ul>
            </section>
        </article>
        {/*
        - #PORTFOLIO
        */}
        <article className={`portfolio ${activePage === "portfolio" ? "active" : ""}`} data-page="portfolio">
            <header>
            <h2 className="h2 article-title">Portfolio</h2>
            </header>
            <section className="projects">
            <ul className="filter-list">
                <li className="filter-item">
                <button className="active" data-filter-btn>All</button>
                </li>
                <li className="filter-item">
                <button data-filter-btn>Web design</button>
                </li>
                <li className="filter-item">
                <button data-filter-btn>Applications</button>
                </li>
                <li className="filter-item">
                <button data-filter-btn>Web development</button>
                </li>
            </ul>
            <div className="filter-select-box">
                <button className="filter-select" data-select>
                <div className="select-value" data-selecct-value>Select category</div>
                <div className="select-icon">
                    {/* <ion-icon name="chevron-down" /> */}
                    <IonIcon icon={chevronDown} />
                </div>
                </button>
                <ul className="select-list">
                <li className="select-item">
                    <button data-select-item>All</button>
                </li>
                <li className="select-item">
                    <button data-select-item>Web design</button>
                </li>
                <li className="select-item">
                    <button data-select-item>Applications</button>
                </li>
                <li className="select-item">
                    <button data-select-item>Web development</button>
                </li>
                </ul>
            </div>
            <ul className="project-list">
                <li className="project-item  active" data-filter-item data-category="web development">
                <a href="#">
                    <figure className="project-img">
                    <div className="project-item-icon-box">
                        {/* <ion-icon name="eye-outline" /> */}
                        <IonIcon icon={eyeOutline} />
                    </div>
                    <img src="/images/project-1.jpg" alt="finance" loading="lazy" />
                    </figure>
                    <h3 className="project-title">Finance</h3>
                    <p className="project-category">Web development</p>
                </a>
                </li>
                <li className="project-item  active" data-filter-item data-category="web development">
                <a href="#">
                    <figure className="project-img">
                    <div className="project-item-icon-box">
                        <IonIcon icon={eyeOutline} />
                    </div>
                    <img src="/images/project-2.png" alt="orizon" loading="lazy" />
                    </figure>
                    <h3 className="project-title">Orizon</h3>
                    <p className="project-category">Web development</p>
                </a>
                </li>
                <li className="project-item  active" data-filter-item data-category="web design">
                <a href="#">
                    <figure className="project-img">
                    <div className="project-item-icon-box">
                        <IonIcon icon={eyeOutline} />
                    </div>
                    <img src="/images/project-3.jpg" alt="fundo" loading="lazy" />
                    </figure>
                    <h3 className="project-title">Fundo</h3>
                    <p className="project-category">Web design</p>
                </a>
                </li>
                <li className="project-item  active" data-filter-item data-category="applications">
                <a href="#">
                    <figure className="project-img">
                    <div className="project-item-icon-box">
                        <IonIcon icon={eyeOutline} />
                    </div>
                    <img src="/images/project-4.png" alt="brawlhalla" loading="lazy" />
                    </figure>
                    <h3 className="project-title">Brawlhalla</h3>
                    <p className="project-category">Applications</p>
                </a>
                </li>
                <li className="project-item  active" data-filter-item data-category="web design">
                <a href="#">
                    <figure className="project-img">
                    <div className="project-item-icon-box">
                        <IonIcon icon={eyeOutline} />
                    </div>
                    <img src="/images/project-5.png" alt="dsm." loading="lazy" />
                    </figure>
                    <h3 className="project-title">DSM.</h3>
                    <p className="project-category">Web design</p>
                </a>
                </li>
                <li className="project-item  active" data-filter-item data-category="web design">
                <a href="#">
                    <figure className="project-img">
                    <div className="project-item-icon-box">
                        <IonIcon icon={eyeOutline} />
                    </div>
                    <img src="/images/project-6.png" alt="metaspark" loading="lazy" />
                    </figure>
                    <h3 className="project-title">MetaSpark</h3>
                    <p className="project-category">Web design</p>
                </a>
                </li>
                <li className="project-item  active" data-filter-item data-category="web development">
                <a href="#">
                    <figure className="project-img">
                    <div className="project-item-icon-box">
                        <IonIcon icon={eyeOutline} />
                    </div>
                    <img src="/images/project-7.png" alt="summary" loading="lazy" />
                    </figure>
                    <h3 className="project-title">Summary</h3>
                    <p className="project-category">Web development</p>
                </a>
                </li>
                <li className="project-item  active" data-filter-item data-category="applications">
                <a href="#">
                    <figure className="project-img">
                    <div className="project-item-icon-box">
                        <IonIcon icon={eyeOutline} />
                    </div>
                    <img src="/images/project-8.jpg" alt="task manager" loading="lazy" />
                    </figure>
                    <h3 className="project-title">Task Manager</h3>
                    <p className="project-category">Applications</p>
                </a>
                </li>
                <li className="project-item  active" data-filter-item data-category="web development">
                <a href="#">
                    <figure className="project-img">
                    <div className="project-item-icon-box">
                        <IonIcon icon={eyeOutline} />
                    </div>
                    <img src="/images/project-9.png" alt="arrival" loading="lazy" />
                    </figure>
                    <h3 className="project-title">Arrival</h3>
                    <p className="project-category">Web development</p>
                </a>
                </li>
            </ul>
            </section>
        </article>
        {/*
        - #BLOG
        */}
        <article className={`blog ${activePage === "blog" ? "active" : ""}`} data-page="blog">
            <header>
            <h2 className="h2 article-title">Blog</h2>
            </header>
            <section className="blog-posts">
            <ul className="blog-posts-list">
                <li className="blog-post-item">
                <a href="#">
                    <figure className="blog-banner-box">
                    <img src="/images/blog-1.jpg" alt="Design conferences in 2022" loading="lazy" />
                    </figure>
                    <div className="blog-content">
                    <div className="blog-meta">
                        <p className="blog-category">Design</p>
                        <span className="dot" />
                        <time dateTime="2022-02-23">Fab 23, 2022</time>
                    </div>
                    <h3 className="h3 blog-item-title">Design conferences in 2022</h3>
                    <p className="blog-text">
                        Veritatis et quasi architecto beatae vitae dicta sunt, explicabo.
                    </p>
                    </div>
                </a>
                </li>
                <li className="blog-post-item">
                <a href="#">
                    <figure className="blog-banner-box">
                    <img src="/images/blog-2.jpg" alt="Best fonts every designer" loading="lazy" />
                    </figure>
                    <div className="blog-content">
                    <div className="blog-meta">
                        <p className="blog-category">Design</p>
                        <span className="dot" />
                        <time dateTime="2022-02-23">Fab 23, 2022</time>
                    </div>
                    <h3 className="h3 blog-item-title">Best fonts every designer</h3>
                    <p className="blog-text">
                        Sed ut perspiciatis, nam libero tempore, cum soluta nobis est eligendi.
                    </p>
                    </div>
                </a>
                </li>
                <li className="blog-post-item">
                <a href="#">
                    <figure className="blog-banner-box">
                    <img src="/images/blog-3.jpg" alt="Design digest #80" loading="lazy" />
                    </figure>
                    <div className="blog-content">
                    <div className="blog-meta">
                        <p className="blog-category">Design</p>
                        <span className="dot" />
                        <time dateTime="2022-02-23">Fab 23, 2022</time>
                    </div>
                    <h3 className="h3 blog-item-title">Design digest #80</h3>
                    <p className="blog-text">
                        Excepteur sint occaecat cupidatat no proident, quis nostrum exercitationem ullam corporis suscipit.
                    </p>
                    </div>
                </a>
                </li>
                <li className="blog-post-item">
                <a href="#">
                    <figure className="blog-banner-box">
                    <img src="/images/blog-4.jpg" alt="UI interactions of the week" loading="lazy" />
                    </figure>
                    <div className="blog-content">
                    <div className="blog-meta">
                        <p className="blog-category">Design</p>
                        <span className="dot" />
                        <time dateTime="2022-02-23">Fab 23, 2022</time>
                    </div>
                    <h3 className="h3 blog-item-title">UI interactions of the week</h3>
                    <p className="blog-text">
                        Enim ad minim veniam, consectetur adipiscing elit, quis nostrud exercitation ullamco laboris nisi.
                    </p>
                    </div>
                </a>
                </li>
                <li className="blog-post-item">
                <a href="#">
                    <figure className="blog-banner-box">
                    <img src="/images/blog-5.jpg" alt="The forgotten art of spacing" loading="lazy" />
                    </figure>
                    <div className="blog-content">
                    <div className="blog-meta">
                        <p className="blog-category">Design</p>
                        <span className="dot" />
                        <time dateTime="2022-02-23">Fab 23, 2022</time>
                    </div>
                    <h3 className="h3 blog-item-title">The forgotten art of spacing</h3>
                    <p className="blog-text">
                        Maxime placeat, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                    </div>
                </a>
                </li>
                <li className="blog-post-item">
                <a href="#">
                    <figure className="blog-banner-box">
                    <img src="/images/blog-6.jpg" alt="Design digest #79" loading="lazy" />
                    </figure>
                    <div className="blog-content">
                    <div className="blog-meta">
                        <p className="blog-category">Design</p>
                        <span className="dot" />
                        <time dateTime="2022-02-23">Fab 23, 2022</time>
                    </div>
                    <h3 className="h3 blog-item-title">Design digest #79</h3>
                    <p className="blog-text">
                        Optio cumque nihil impedit uo minus quod maxime placeat, velit esse cillum.
                    </p>
                    </div>
                </a>
                </li>
            </ul>
            </section>
        </article>
        {/*
        - #CONTACT
        */}
        <article className={`contact ${activePage === "contact" ? "active" : ""}`} data-page="contact">
            <header>
            <h2 className="h2 article-title">Contact</h2>
            </header>
            <section className="mapbox" data-mapbox>
            <figure>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d199666.5651251294!2d-121.58334177520186!3d38.56165006739519!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x809ac672b28397f9%3A0x921f6aaa74197fdb!2sSacramento%2C%20CA%2C%20USA!5e0!3m2!1sen!2sbd!4v1647608789441!5m2!1sen!2sbd" width={400} height={300} loading="lazy" />
            </figure>
            </section>
            <section className="contact-form">
            <h3 className="h3 form-title">Contact Form</h3>
            <form action="#" className="form" data-form>
                <div className="input-wrapper">
                <input type="text" name="fullname" className="form-input" placeholder="Full name" required data-form-input />
                <input type="email" name="email" className="form-input" placeholder="Email address" required data-form-input />
                </div>
                <textarea name="message" className="form-input" placeholder="Your Message" required data-form-input defaultValue={""} />
                <button className="form-btn" type="submit" disabled data-form-btn>
                {/* <ion-icon name="paper-plane" /> */}
                <IonIcon icon={paperPlane} />
                <span>Send Message</span>
                </button>
            </form>
            </section>
        </article>
        </div>
    </>
  )
}

export default HomePage