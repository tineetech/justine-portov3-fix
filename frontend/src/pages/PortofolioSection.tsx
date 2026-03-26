import { IonIcon } from '@ionic/react'
import { filter, chevronDown, eyeOutline } from 'ionicons/icons'
import { Heart, ArrowLeft } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import PortoDetail from '../components/PortoDetail'
import { checkImage, API_URL, fetchProjects } from '../services/api'
import { useNavigate } from 'react-router-dom'

const PortofolioSection = ({ activePage, setActivePage }: { activePage: string, setActivePage: any }) => {
    
        const navigate = useNavigate();
      // PORTFOLIO FILTER
      const [filter, setFilter] = useState("all");
    
      
      const [projects, setProjects] = useState<any[]>([])
      const [dataPortoDetail, setDataPortoDetail] = useState<any>([])
      const urlParams = new URLSearchParams(window.location.search);
      const namaPorto = urlParams.get('porto');
      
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
                        title: project.title.replace(/\b\w/g, (c: any) => c.toUpperCase()) ?? 'project custom',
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
        const handleLike = async (e: any, projectId: number) => {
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
                            likes: p.liked ? parseInt(p.likes) - 1 : (parseInt(p.likes) ?? 0) + 1
                        }
                        : p
                    )
                );
    
                }
            } catch (error) {
                console.error("Error like project:", error);
            }
        };
    
    
        useEffect(() => {
            fetchProjects({setProjects})
        }, [])
    
      // Filtered projects
        const filteredProjects =
        filter === "all"
            ? projects
            : projects.filter(
                (item: any) => item.category === filter
            );
    
    
    
  return (
    <>
    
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
                        checkImage(item.image, (exists: any) => {

                            const imageUrl = exists 
                            ? item.image 
                            : "/images/projects-default.png"

                            setDataPortoDetail({
                                id: item.id,
                                title: item.title.replace(/\b\w/g, (c: any) => c.toUpperCase()) ?? 'project custom',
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
                    fetchProjects({setProjects})
                    navigate('/')
                    setActivePage('portfolio')
                }} />
                <h2 className="h2 article-title">Portofolio Detail</h2>
            </div>
            </header>
            <PortoDetail data={dataPortoDetail} />
        </article>
    </>
  )
}

export default PortofolioSection