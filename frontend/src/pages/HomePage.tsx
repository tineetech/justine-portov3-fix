import { useEffect, useState } from 'react'
import '../css/LandingPage.css'
import { IonIcon } from '@ionic/react'
import { bookOutline, chevronDown, closeOutline, download, eyeOutline, fileTray, image, paperPlane } from 'ionicons/icons'
import type { Education } from '../types/Education'
import Swal from 'sweetalert2'
import PortoDetail from '../components/PortoDetail'
import { ArrowLeft, Heart } from 'lucide-react'
import { HeartIcon } from '@heroicons/react/16/solid'
import { useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_BACKEND_URL + "/api";

const HomePage = () => {
    
  const navigate = useNavigate();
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

  
  const [projects, setProjects] = useState([])
  const [dataPortoDetail, setDataPortoDetail] = useState([])
  const urlParams = new URLSearchParams(window.location.search);
  const namaPorto = urlParams.get('porto');
  
  const checkImage = (url: string, callback: any) => {
    const img = new Image()

    img.onload = () => callback(true)
    img.onerror = () => callback(false)

    img.src = url
    }

  
    useEffect(() => {

        if (namaPorto !== null) {
            console.log(namaPorto)
            const project: any = projects.find((item: any) => item.title.toLowerCase() === namaPorto)

            setActivePage('porto-detail')

            if (project) {

            checkImage(project.image, (exists: any) => {

                const imageUrl = exists 
                ? project.image 
                : "/images/projects-default.png"

                setDataPortoDetail({
                    id: project.id,
                    title: project.title.replace(/\b\w/g, c => c.toUpperCase()) ?? 'project custom',
                    image: imageUrl,
                    link: project.link,
                    github: project.link_github ?? '#',
                    short_description: project.description.slice(0, 50) ?? "",
                    description: project.description ?? "",
                    date: project.created_at.slice(0, 11),
                    category: project.category.replace(/_/g, ' ')
                })

            })

            }
        }

    }, [namaPorto, projects])
    const handleLike = async (e, projectId) => {
        e.stopPropagation();

        try {
            const res = await fetch(`${API_URL}/projects/like/${projectId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
            });

            if (res.ok) {

            setProjects((prev) =>
                prev.map((p) =>
                p.id === projectId
                    ? {
                        ...p,
                        liked: !p.liked,
                        likes: p.liked ? p.likes - 1 : (p.likes ?? 0) + 1
                    }
                    : p
                )
            );

            }
        } catch (error) {
            console.error("Error like project:", error);
        }
    };

    const fetchProjects = () => {
        fetch(API_URL + '/projects')
        .then((res) => res.json())
        .then(data => {
            setProjects(data.data)
        })
    }

    useEffect(() => {
        fetchProjects()
    }, [])

  // Filtered projects
    const filteredProjects =
    filter === "all"
        ? projects
        : projects.filter(
            (item: any) => item.category === filter
        );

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

//   contact
  const [formContact, setFormContact] = useState({
    fullname: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const isValid =
    formContact.fullname.trim() !== "" &&
    formContact.email.trim() !== "" &&
    formContact.message.trim() !== "";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormContact({
      ...formContact,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || loading) return;

    try {
      setLoading(true);

      const res = await fetch(API_URL + "/contact/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formContact),
      });

      const data = await res.json();

      if (!res.ok) {
        console.log(res)
        throw new Error(data.message || "Failed to send message");
      }

      Swal.fire({
        title: 'Success!',
        text: 'Pesan berhasil dikirim, terimakasih dan silakan tunggu.',
        timer: 2000,
        icon: 'success'
      })

      // Reset form
      setFormContact({
        fullname: "",
        email: "",
        message: "",
      });
    } catch (err: any) {
      alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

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
                        fetchProjects()
                    }}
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
                I am a Full Stack Web Developer and Software Developer from Java, Indonesia, a student who works in the field of web development and software development as a freelancer.
            </p>
            <p>
                My job is to build your website/app so that it is functional and user-friendly but at the same time attractive.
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
                    <img src="/images/icon-app.svg" alt="mobile app icon" width={40} />
                </div>
                <div className="service-content-box">
                    <h4 className="h4 service-item-title">Electrical Engineering</h4>
                    <p className="service-item-text">
                    Internet Of Things development and gooods Electrical service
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
                    <img src="/images/icon-photo.svg" alt="camera icon" width={40} />
                </div>
                <div className="service-content-box">
                    <h4 className="h4 service-item-title">Videography</h4>
                    <p className="service-item-text">
                    Capture cinematic video of any moment at a professional level.
                    </p>
                </div>
                </li>
            </ul>
            </section>
            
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
                <a href="https://indramedia.com/" className='bg-white rounded-full overflow-hidden'>
                    <img src="https://www.indramedia.com/images/new/logo-1.png" alt="client indramedia" />
                </a>
                </li>
                <li className="clients-item">
                <a href="https://sipanda2.asrorulhuda.org/" className='bg-white rounded-full overflow-hidden'>
                    <img src="/images/yayasan_asrorul.png" alt="client logo" />
                </a>
                </li>
                <li className="clients-item flex justify-center items-center h-[155px]">
                <a href="https://gencerling.com/" className=''>
                    <img src="/images/gencerling.png" className='' alt="client logo" />
                </a>
                </li>
                <li className="clients-item">
                <a href="#">
                    <img src="/images/Logo-Luwu.png" alt="client logo" />
                </a>
                </li>
                <li className="clients-item flex justify-center items-center h-[155px]">
                <a href="http://studiopinklatesid.com/">
                    <img src="/images/studio_pinklates.png" alt="client logo" />
                </a>
                </li>
                <li className="clients-item">
                <a href="#">
                    <img src="/images/bkad.png" alt="client logo" />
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
                    <button
                    className={filter === "all" ? "active" : ""}
                    onClick={() => setFilter("all")}
                    >
                    All
                    </button>
                </li>

                <li className="filter-item">
                    <button
                    className={filter === "web_design" ? "active" : ""}
                    onClick={() => setFilter("web_design")}
                    >
                    Web Design
                    </button>
                </li>

                <li className="filter-item">
                    <button
                    className={filter === "applications" ? "active" : ""}
                    onClick={() => setFilter("applications")}
                    >
                    Applications
                    </button>
                </li>

                <li className="filter-item">
                    <button
                    className={filter === "web_development" ? "active" : ""}
                    onClick={() => setFilter("web_development")}
                    >
                    Web Development
                    </button>
                </li>
                <li className="filter-item">
                    <button
                    className={filter === "iot" ? "active" : ""}
                    onClick={() => setFilter("iot")}
                    >
                    {/* Internet Of Things */}
                    Electric Projects
                    </button>
                </li>
                <li className="filter-item">
                    <button
                    className={filter === "videografi" ? "active" : ""}
                    onClick={() => setFilter("videografi")}
                    >
                    Videografi
                    </button>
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
                {
                    filteredProjects.length > 0 ? filteredProjects.map((item, index) => (
                    <li key={index} className="project-item   cursor-pointer  active" data-filter-item data-category="web development">
                    <div onClick={() => {
                        
                        const title = item.title
                        .toLowerCase()

                        const encodedTitle = encodeURIComponent(title)

                        const shareUrl = `${window.location.origin}${window.location.pathname}?porto=${encodedTitle}`
                        navigate(shareUrl)
                        checkImage(item.image, (exists) => {

                            const imageUrl = exists 
                            ? item.image 
                            : "/images/projects-default.png"

                            setDataPortoDetail({
                                id: item.id,
                                title: item.title.replace(/\b\w/g, c => c.toUpperCase()) ?? 'project custom',
                                image: imageUrl,
                                link: item.link,
                                github: item.link_github ?? '#',
                                short_description: item.description.slice(0, 50) ?? "",
                                description: item.description ?? "",
                                date: item.created_at.slice(0, 11),
                                category: item.category.replace(/_/g, ' ')
                            })

                        })
                        setActivePage("porto-detail")
                        }}>
                        <figure className="project-img transition-all ease-in-out hover:scale-95" >
                        <div className="project-item-icon-box">
                            <IonIcon icon={eyeOutline} />
                        </div>
                        <img src={item.image !== "" ? item.image : "/images/projects-default.png"} className='object-cover !h-[150px]' alt="finance" loading="lazy" />
                        </figure>
                        <div className='flex justify-between'>
                            <div>
                                <div className='flex gap-2'>
                                    <h3 className="project-title">{item.title !== '' ? item.title : "Project" + (index + 1)}</h3>
                                    <span className='text-sm text-gray-600'>
                                    - {item.likes ?? 0} likes
                                    </span>
                                </div>
                                <p className="project-category">{item.category !== '' ? item.category.charAt(0).toUpperCase() + item.category.slice(1).replace("_", " ") : 'Random'}</p>
                            </div>
                            <div>
                                <div className='p-4 w-10 h-10 flex flex-col justify-center items-center rounded-md bg-gray-500/20  border-gray-400'>
                                    <Heart
                                        className={item.liked ? "text-red-500" : "text-white"}
                                        fill={item.liked ? 'red' : ''}
                                        onClick={(e) => handleLike(e, item.id)}
                                        />
                                </div>
                            </div>
                        </div>
                    </div>
                    </li>
                    )) : ''
                }
            </ul>
            </section>
        </article>
        <article className={`portfolio ${activePage === "porto-detail" ? "active" : ""}`} data-page="porto-detail">
            <header>
            <div className='flex gap-3'>
                <ArrowLeft className='text-white !mt-3 cursor-pointer' onClick={() => {
                    fetchProjects()
                    setActivePage('portfolio')
                }} />
                <h2 className="h2 article-title">Portofolio Detail</h2>
            </div>
            </header>
            <PortoDetail data={dataPortoDetail} />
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
            <form className="form" onSubmit={handleSubmit}>
                <div className="input-wrapper">
                    <input
                    type="text"
                    name="fullname"
                    className="form-input"
                    placeholder="Full name"
                    required
                    value={formContact.fullname}
                    onChange={handleChange}
                    />

                    <input
                    type="email"
                    name="email"
                    className="form-input"
                    placeholder="Email address"
                    required
                    value={formContact.email}
                    onChange={handleChange}
                    />
                </div>

                <textarea
                    name="message"
                    className="form-input"
                    placeholder="Your Message"
                    required
                    value={formContact.message}
                    onChange={handleChange}
                />

                <button
                    className="form-btn"
                    type="submit"
                    disabled={!isValid || loading}
                >
                    <IonIcon icon={paperPlane} />
                    <span>{loading ? "Sending..." : "Send Message"}</span>
                </button>
                </form>
            </section>
        </article>
        </div>
    </>
  )
}

export default HomePage