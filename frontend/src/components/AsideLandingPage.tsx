import React, { useState } from "react";
import {
  mailOutline,
  phonePortraitOutline,
  calendarOutline,
  locationOutline,
  chevronDownOutline,
  logoInstagram,
  logoTiktok,
  logoYoutube
} from "ionicons/icons";
import { IonIcon } from "@ionic/react";

const AsideLandingPage = () => {
  const [isActive, setIsActive] = useState(false);

  const toggleSidebar = () => {
    setIsActive(prev => !prev);
  };

  return (
    <aside className={`sidebar ${isActive ? "active" : ""}`}>
      <div className="sidebar-info">
        <figure className="avatar-box overflow-hidden hover:scale-110 transition-all ease-in-out hover:shadow shadow-gray-500">
          <img
            src="./images/logo-justin1.png"
            alt="Justine"
            width="80"
          />
        </figure>

        <div className="info-content">
          <h1 className="name">Justine</h1>
          <p className="title">Fullstack Web Developer</p>
        </div>

        <button className="info_more-btn" onClick={toggleSidebar}>
          <span>Show Contacts</span>
          <IonIcon
            icon={chevronDownOutline}
            className={`transition-transform duration-300 ${
              isActive ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      <div className="sidebar-info_more">
        <div className="separator"></div>

        <ul className="contacts-list">
          <li className="contact-item">
            <div className="icon-box">
              <IonIcon icon={mailOutline} />
            </div>
            <div className="contact-info">
              <p className="contact-title">Email</p>
              <a
                className="text-white text-[10px]"
                href="mailto:justinebogor0609@gmail.com"
              >
                justinebogor0609@gmail.com
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IonIcon icon={phonePortraitOutline} />
            </div>
            <div className="contact-info">
              <p className="contact-title">Phone</p>
              <a
                className="text-white"
                href="https://wa.me/6289526333265"
              >
                +62 89526333265
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IonIcon icon={calendarOutline} />
            </div>
            <div className="contact-info">
              <p className="contact-title">Birthday</p>
              <time>June 06, 2009</time>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IonIcon icon={locationOutline} />
            </div>
            <div className="contact-info">
              <p className="contact-title">Location</p>
              <address>Bogor, Java, Indonesia</address>
            </div>
          </li>
        </ul>

        <div className="separator"></div>

        <ul className="social-list text-white">
          <li className="social-item">
            <IonIcon
              className="cursor-pointer hover:scale-105 transition-all"
              icon={logoInstagram}
              onClick={() => window.open("https://instagram.com/zerr.ace")}
            />
          </li>
          <li className="social-item">
            <IonIcon
              className="cursor-pointer hover:scale-105 transition-all"
              icon={logoYoutube}
              onClick={() => window.open("https://youtube.com/@justzeru")}
            />
          </li>
          <li className="social-item">
            <IonIcon
              className="cursor-pointer hover:scale-105 transition-all"
              icon={logoTiktok}
              onClick={() => window.open("https://tiktok.com/@zerr.ace")}
            />
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default AsideLandingPage;
