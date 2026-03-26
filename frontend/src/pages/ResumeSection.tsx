import { IonIcon } from '@ionic/react'
import { bookOutline } from 'ionicons/icons'
import React, { useEffect, useState } from 'react'
import type { Education } from '../types/Education'
import { API_URL } from '../services/api'

const ResumeSection = ({ activePage }: { activePage: string }) => {

    // education
    const [educations, setEducations] = useState([])

    useEffect(() => {
        fetch(API_URL + "/educations")
            .then((res) => res.json())
            .then(data => {
                const sortData = data.data.sort(
                    (a: any, b: any) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime()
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

                const sortData = data.data.sort((a: any, b: any) => {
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
                const sortData = data.data.sort((a: any, b: any) => a.start_date - b.end_date)
                setSkils(sortData)
            })
    }, [])
    return (
        <>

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
                                        educations.map((dt: Education, index: number) => (
                                            <li className="timeline-item" key={index}>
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
                                        experiences.map((dt: any, index: number) => (
                                            <li className="timeline-item" key={index}>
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
                                        skils.map((dt: any, index: number) => (
                                            <li className="skills-item" key={index}>
                                                <div className="title-wrapper">
                                                    <h5 className="h5">{dt.name}</h5>
                                                    <data value={dt.percentage}>{dt.percentage}%</data>
                                                </div>
                                                <div className="skill-progress-bg">
                                                    <div className="skill-progress-fill" style={{ "width": dt.percentage + "%" }} />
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
        </>
    )
}

export default ResumeSection