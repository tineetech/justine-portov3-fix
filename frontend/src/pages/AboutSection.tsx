import { IonIcon } from '@ionic/react';
import { download } from 'ionicons/icons';
import React from 'react'

const AboutSection = ({ activePage }: { activePage: string }) => {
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
    return (
        <>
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
                <section className="service ">
                    <h3 className="h3 !mt-10 service-title">What i'm doing</h3>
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
        </>
    )
}

export default AboutSection