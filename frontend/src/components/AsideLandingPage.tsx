import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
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
import { API_URL, BE_URL } from "../services/api";

const AsideLandingPage = () => {
  const [isActive, setIsActive] = useState(false);
  const [settings, setSettings] = useState<any>({});
  const [logoLoaded, setLogoLoaded] = useState(false);

  const toggleSidebar = () => {
    setIsActive(prev => !prev);
  };



  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch(API_URL + '/settings');
      const data = await res.json();

      const formatted: any = {};

      data.data?.forEach((item: any) => {
        formatted[item.key_name] = item.value_fill;
      });

      setSettings(formatted);
      console.log(settings)
    } catch (err) {
      console.error(err);
    }
  };
  const formatDate = (date: string) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "2-digit",
    });
  };

  return (
    <aside className={`sidebar ${isActive ? "active" : ""}`}>
      <Helmet>
        <link rel="icon" type="image/png" href={settings.favicon ? `${BE_URL + settings.favicon}?v=${Date.now()}` : "/images/logo-justin2.png"} />
      </Helmet>
      <div className="sidebar-info">
        <figure className="avatar-box relative overflow-hidden">

          {/* Skeleton */}
          {!logoLoaded && (
            <div className="w-[119px] h-[119px] bg-[#202022] animate-pulse rounded-xl"></div>
          )}

          <img
            src={settings.sidebar_logo ? BE_URL + settings.sidebar_logo : "./images/logo-justin1.png"}
            alt="Justine"
            width="80"
            onLoad={() => setLogoLoaded(true)}
            className={`transition-all duration-500 ${
              logoLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95 absolute"
            }`}
          />

        </figure>
        
        <div className="info-content">
          <h1 className="name">Justine</h1>
          <p className="title">
            {settings.capability || "Fullstack Web Developer"}
          </p>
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
                href={`mailto:${settings.email ?? 'justinebogor0609@gmail.com'}`}
              >
                {settings.email ?? 'justinebogor0609@gmail.com'}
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
                href={`https://wa.me/${settings.phone ?? '6289526333265'}`}
              >
                {settings.phone ?? '6289526333265'}
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IonIcon icon={calendarOutline} />
            </div>
            <div className="contact-info">
              <p className="contact-title">Birthday</p>
              <time>{formatDate(settings.birthday) ?? 'June 06, 2009'}</time>
            </div>
          </li>

          <li className="contact-item">
            <div className="icon-box">
              <IonIcon icon={locationOutline} />
            </div>
            <div className="contact-info">
              <p className="contact-title">Location</p>
              <address>{settings.location ?? ''}</address>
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
