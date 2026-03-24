import { IonIcon } from '@ionic/react';
import { ul } from 'framer-motion/client';
import { filter, chevronDown, eyeOutline } from 'ionicons/icons';
import React, { useEffect, useState } from 'react'

const ProjectDetailPage = () => {
  const [activePage, setActivePage] = useState("portfolio");
  const [filter, setFilter] = useState("all");
	const [projects, setProjects] = useState([])
  
	useEffect(() => {
	  fetch('http://localhost:8000/api/projects')
	  .then((res) => res.json())
	  .then(data => {
		  console.log("prject: ", data.data)
		  setProjects(data.data)
	  })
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
							Internet Of Things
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
							<li key={index} className="project-item  active" data-filter-item data-category="web development">
							<a href={"/project-detail/" + item.id}>
								<figure className="project-img">
								<div className="project-item-icon-box">
									{/* <ion-icon name="eye-outline" /> */}
									<IonIcon icon={eyeOutline} />
								</div>
								<img src={item.image !== "" ? item.image : "/images/projects-default.png"} className='object-cover !h-[150px]' alt="finance" loading="lazy" />
								</figure>
								<h3 className="project-title">{item.title !== '' ? item.title : "Project" + (index + 1)}</h3>
								<p className="project-category">{item.category !== '' ? item.category.charAt(0).toUpperCase() + item.category.slice(1).replace("_", " ") : 'Random'}</p>
							</a>
							</li>
							)) : ''
						}
					</ul>
					</section>
				</article>
	</div>
	</>
	
  )
}

export default ProjectDetailPage