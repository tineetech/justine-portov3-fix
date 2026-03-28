import { IonIcon } from '@ionic/react'
import { filter, chevronDown, eyeOutline } from 'ionicons/icons'
import { Heart, ArrowLeft } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import PortoDetail from '../components/PortoDetail'
import { checkImage, API_URL, fetchProjects, BE_URL } from '../services/api'
import { useNavigate } from 'react-router-dom'

const PortofolioSection = ({ activePage, setActivePage }: { activePage: string, setActivePage: any }) => {

    const navigate = useNavigate();
    // PORTFOLIO FILTER
    const [filter, setFilter] = useState("all");


    const [projects, setProjects] = useState<any[]>([])
    const [dataPortoDetail, setDataPortoDetail] = useState<any>([])
    const [selectLabel, setSelectLabel] = useState("Select category")
    const [isSelectOpen, setIsSelectOpen] = useState(false)
    const urlParams = new URLSearchParams(window.location.search);
    const namaPorto = urlParams.get('porto');

    const handleSelect = (category: string, label: string) => {
        setFilter(category)
        setSelectLabel(label)
        setIsSelectOpen(false)
    }
    useEffect(() => {

        if (namaPorto !== null) {
            console.log(namaPorto)
            const project: any = projects.find((item: any) => item.title.toLowerCase() === namaPorto)

            setActivePage('porto-detail')

            if (project) {
                console.log(project)
                const images = project.image
                    ? project.image.split(",").filter((i: string) => i.trim() !== "")
                    : []

                const checkAllImages = async () => {

                    const validImages = await Promise.all(
                        images.map((img: string) => {
                            return new Promise<string | null>((resolve) => {
                                checkImage(BE_URL + img, (exists: boolean) => {
                                    resolve(exists ? BE_URL + img : null)
                                })
                            })
                        })
                    )

                    const filteredImages = validImages.filter((img) => img !== null)

                    setDataPortoDetail({
                        id: project.id,
                        title: project.title.replace(/\b\w/g, (c: any) => c.toUpperCase()) ?? "project custom",
                        image: filteredImages.length > 0 ? filteredImages : ["/images/projects-default.png"],
                        link: project.link,
                        github: project.link_github ?? "#",
                        short_description: project.description.slice(0, 50) ?? "",
                        description: project.description ?? "",
                        cta_buatkansaya: project.cta_buatkansaya ?? 0,
                        date: project.created_at.slice(0, 11),
                        category: project.category.replace(/_/g, " ")
                    })
                }

                checkAllImages()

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
        fetchProjects({ setProjects })
    }, [])

    // Filtered projects
    const filteredProjects =
        filter === "all"
            ? projects
            : projects.filter(
                (item: any) => item.category === filter
            );

    const truncate = (text: string, max: number) => {
        return text.length > max ? text.slice(0, max) + "..." : text
    }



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
                                className={filter === "electric" ? "active" : ""}
                                onClick={() => setFilter("electric")}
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

                        <button
                            className="filter-select z-99999"
                            onClick={() => setIsSelectOpen(!isSelectOpen)}
                        >
                            <div className="select-value">
                                {selectLabel}
                            </div>

                            <div className={`select-icon transition-transform duration-300 ${isSelectOpen ? "rotate-180" : ""}`}>
                                <IonIcon icon={chevronDown} />
                            </div>
                        </button>

                        <ul className={` ${isSelectOpen ? "block" : "hidden"}`}>

                            <li className="select-item">
                                <button onClick={() => handleSelect("all", "All")}>
                                    All
                                </button>
                            </li>

                            <li className="select-item">
                                <button onClick={() => handleSelect("web_design", "Web Design")}>
                                    Web Design
                                </button>
                            </li>

                            <li className="select-item">
                                <button onClick={() => handleSelect("applications", "Applications")}>
                                    Applications
                                </button>
                            </li>

                            <li className="select-item">
                                <button onClick={() => handleSelect("web_development", "Web Development")}>
                                    Web Development
                                </button>
                            </li>

                            <li className="select-item">
                                <button onClick={() => handleSelect("electric", "Electric Projects")}>
                                    Electric Projects
                                </button>
                            </li>

                            <li className="select-item">
                                <button onClick={() => handleSelect("videografi", "Videografi")}>
                                    Videografi
                                </button>
                            </li>

                        </ul>

                    </div>
                    <ul className="project-list">
                        {
                            filteredProjects.length > 0 ? filteredProjects.map((item, index) => (
                                <li key={index} className="project-item cursor-pointer  active" data-filter-item data-category="web development">
                                    <div onClick={() => {

                                        const title = item.title
                                            .toLowerCase()

                                        const encodedTitle = encodeURIComponent(title)

                                        const shareUrl = `${window.location.origin}${window.location.pathname}?porto=${encodedTitle}`
                                        navigate(shareUrl)

                                        const images = item.image
                                            ? item.image.split(",").filter((i: string) => i.trim() !== "")
                                            : []

                                        const checkAllImages = async () => {

                                            const validImages = await Promise.all(
                                                images.map((img: string) => {
                                                    return new Promise<string | null>((resolve) => {
                                                        checkImage(BE_URL + img, (exists: boolean) => {
                                                            resolve(exists ? BE_URL + img : null)
                                                        })
                                                    })
                                                })
                                            )

                                            const filteredImages = validImages.filter((img) => img !== null)

                                            setDataPortoDetail({
                                                id: item.id,
                                                title: item.title.replace(/\b\w/g, (c: any) => c.toUpperCase()) ?? "project custom",
                                                image: filteredImages.length > 0 ? filteredImages : ["/images/projects-default.png"],
                                                link: item.link,
                                                github: item.link_github ?? "#",
                                                short_description: item.description.slice(0, 50) ?? "",
                                                description: item.description ?? "",
                                                cta_buatkansaya: item.cta_buatkansaya ?? 0,
                                                date: item.created_at.slice(0, 11),
                                                category: item.category.replace(/_/g, " ")
                                            })
                                        }

                                        checkAllImages()

                                        setActivePage("porto-detail")
                                    }}>
                                        <figure className="project-img transition-all ease-in-out hover:scale-95" >
                                            <div className="project-item-icon-box">
                                                <IonIcon icon={eyeOutline} />
                                            </div>
                                            <img src={item.image !== "" ? BE_URL + item.image.split(",")[0] : "/images/projects-default.png"} className='object-cover !h-[150px]' alt="finance" loading="lazy" />
                                        </figure>
                                        <div className='flex justify-between'>
                                            <div>
                                                <div className='flex gap-2'>
                                                    <h3 className="project-title">{item.title !== '' ? truncate(item.title, 15) : "Project" + (index + 1)}</h3>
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
                            )) : (
                            <div className="col-span-full bg-[#202022] flex justify-center rounded-2xl items-center h-100 w-full text-center py-16 text-gray-400">
                                <div className="flex flex-col items-center gap-3">

                                    <IonIcon icon={eyeOutline} className="text-5xl opacity-40" />

                                    <h3 className="text-lg font-semibold text-white">
                                    Portfolio Not Found
                                    </h3>

                                    <p className="text-sm text-gray-500">
                                    Belum ada project pada kategori ini.
                                    </p>

                                </div>
                            </div>
                            )
                        }
                    </ul>
                </section>
            </article>
            <article className={`portfolio ${activePage === "porto-detail" ? "active" : ""}`} data-page="porto-detail">
                <header>
                    <div className='flex gap-3'>
                        <ArrowLeft className='text-white !mt-3 cursor-pointer' onClick={() => {
                            fetchProjects({ setProjects })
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