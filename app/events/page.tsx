"use client";

import React, { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/Footer";

/*
 * HGBMI Events Page
 * Visual direction: refined ministry / institutional layout with a warm white
 * canvas, deep teal-blue accents, muted gold details, generous spacing and
 * restrained scroll animations.
 *
 * Keep event images in the public folder:
 *   /public/chri.png
 *   /public/allnievent.jpeg
 *   /public/alabi.jpeg
 */

const EVENT = {
  image: "/chri.png",
  title: "Christmas 2026",
  tagline:
    "Join us this Christmas season for carols, celebration, and the Word — four days of worship, joy, and fellowship with the HGBMI family.",
  dateLabel: "24 – 31 December 2026",
  venue: "Hour of Grace Believers Ministry International",
  category: "Christmas",
};

const SCHEDULE = [
  {
    weekday: "Thursday",
    date: "24 December",
    title: "Christmas Carols Night",
    time: "6:00 PM",
    period: "Evening",
  },
  {
    weekday: "Friday",
    date: "25 December",
    title: "Christmas Service",
    time: "9:00 AM",
    period: "Morning Service",
  },
  {
    weekday: "Saturday",
    date: "26 December",
    title: "Games",
    time: "8:30 AM",
    period: "Morning",
  },
  {
    weekday: "Thursday",
    date: "31 December",
    title: "31st Night",
    time: "9:00 PM",
    period: "Night",
  },
];

const PAST_EVENTS = [
  {
    image: "/allnievent.jpeg",
    alt: "Past church event — October fellowship flyer",
    tag: "Past Event",
    title: "October",
    accent: "Fellowship",
    text: "A powerful time of worship, the Word, and fellowship on 23 October 2026. Thank you to everyone who joined us.",
  },
  {
    image: "/alabi.jpeg",
    alt: "Past church event — moment of worship and fellowship",
    tag: "Past Event",
    title: "Grace In",
    accent: "Gathering",
    text: "A look back at a recent moment of worship and fellowship — the community coming together in faith, joy, and unity. Every gathering here is a testimony of God's grace.",
  },
];

const CalendarIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="4" width="18" height="17" rx="1.5" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

const ClockIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="17"
    height="17"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function EventsPage() {
  const [visibleSections, setVisibleSections] = useState({});
  const sectionRefs = useRef([]);

  useEffect(() => {
    const elements = sectionRefs.current.filter(Boolean);

    if (!("IntersectionObserver" in window)) {
      setVisibleSections({ story: true, flyer: true, schedule: true, past: true });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionName = entry.target.dataset.reveal;
            setVisibleSections((current) => ({
              ...current,
              [sectionName]: true,
            }));
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const registerSection = (element, name) => {
    if (element) {
      element.dataset.reveal = name;
      if (!sectionRefs.current.includes(element)) {
        sectionRefs.current.push(element);
      }
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

        .hgbmi-events,
        .hgbmi-events * {
          box-sizing: border-box;
        }

        .hgbmi-events {
          --ministry-blue: #025573;
          --ministry-blue-dark: #013d54;
          --ministry-blue-soft: #eaf2f5;
          --ministry-gold: #bf9d5e;
          --ministry-gold-light: #e7d5b3;
          --ink: #212326;
          --muted: #666d72;
          --paper: #ffffff;
          --paper-soft: #f9f9fb;
          --line: #e6e8e9;
          color: var(--ink);
          background: var(--paper);
          min-height: 100vh;
          overflow: hidden;
          font-family: 'DM Sans', Arial, Helvetica, sans-serif;
        }

        .hgbmi-events a {
          color: inherit;
        }

        .hgbmi-events a:focus-visible {
          outline: 3px solid var(--ministry-gold);
          outline-offset: 4px;
        }

        .he-container {
          width: min(1240px, calc(100% - 64px));
          margin: 0 auto;
        }

        .he-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin: 0 0 22px;
          color: var(--ministry-blue);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .19em;
          line-height: 1.5;
          text-transform: uppercase;
        }

        .he-eyebrow::before {
          content: "";
          width: 34px;
          height: 2px;
          background: var(--ministry-gold);
          flex: 0 0 auto;
        }

        .he-display {
          margin: 0;
          color: var(--ink);
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(42px, 5.3vw, 68px);
          font-weight: 600;
          letter-spacing: -.045em;
          line-height: 1.08;
        }

        .he-display em {
          color: var(--ministry-blue);
          font-style: normal;
        }

        .he-lead {
          max-width: 570px;
          margin: 24px 0 0;
          color: var(--muted);
          font-size: 16px;
          line-height: 1.9;
        }

        .he-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity .8s cubic-bezier(.2,.75,.25,1),
            transform .8s cubic-bezier(.2,.75,.25,1);
        }

        .he-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Hero */
        .he-hero {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(380px, .92fr);
          min-height: 690px;
          background: var(--paper-soft);
        }

        .he-hero-copy {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          padding: 92px max(48px, calc((100vw - 1240px) / 2)) 92px
            max(32px, calc((100vw - 1240px) / 2));
        }

        .he-hero-copy-inner {
          width: 100%;
          max-width: 610px;
        }

        .he-hero-title {
          max-width: 620px;
        }

        .he-hero-description {
          max-width: 540px;
          margin: 25px 0 0;
          color: #626a70;
          font-size: 16px;
          line-height: 1.9;
        }

        .he-event-callout {
          display: flex;
          align-items: center;
          gap: 13px;
          max-width: 500px;
          margin-top: 28px;
          padding: 15px 18px;
          border-left: 3px solid var(--ministry-gold);
          background: #fff;
          box-shadow: 0 8px 28px rgba(25, 43, 52, .055);
        }

        .he-callout-mark {
          display: grid;
          width: 34px;
          height: 34px;
          flex: 0 0 auto;
          place-items: center;
          border-radius: 50%;
          background: var(--ministry-blue-soft);
          color: var(--ministry-blue);
        }

        .he-event-callout p {
          margin: 0;
          color: #4e565b;
          font-size: 13px;
          line-height: 1.6;
        }

        .he-event-callout strong {
          color: var(--ministry-blue);
          font-weight: 700;
        }

        .he-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 26px 38px;
          margin-top: 34px;
          padding-top: 25px;
          border-top: 1px solid #dfe3e5;
        }

        .he-meta-item {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .he-meta-label {
          color: #81888c;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .15em;
          text-transform: uppercase;
        }

        .he-meta-value {
          color: var(--ink);
          font-size: 13px;
          font-weight: 700;
        }

        .he-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 34px;
        }

        .he-button {
          display: inline-flex;
          min-height: 52px;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 0 24px;
          border: 1px solid var(--ministry-blue);
          border-radius: 2px;
          background: var(--ministry-blue);
          color: #fff !important;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .12em;
          text-decoration: none;
          text-transform: uppercase;
          transition: background .25s ease, color .25s ease, transform .25s ease;
        }

        .he-button:hover {
          transform: translateY(-2px);
          background: var(--ministry-blue-dark);
          border-color: var(--ministry-blue-dark);
        }

        .he-button-outline {
          background: transparent;
          color: var(--ministry-blue) !important;
        }

        .he-button-outline:hover {
          background: var(--ministry-blue);
          color: #fff !important;
        }

        .he-hero-media {
          position: relative;
          display: flex;
          min-height: 600px;
          align-items: center;
          justify-content: center;
          padding: 70px 8% 70px 7%;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 50% 45%, rgba(191,157,94,.18), transparent 55%),
            linear-gradient(145deg, #e9eff1 0%, #dce7eb 100%);
        }

        .he-hero-media::before {
          position: absolute;
          top: 0;
          left: 0;
          width: 5px;
          height: 100%;
          background: var(--ministry-gold);
          content: "";
        }

        .he-image-frame {
          position: relative;
          z-index: 1;
          width: min(100%, 465px);
          padding: 10px;
          background: #fff;
          box-shadow: 0 28px 75px rgba(24, 47, 57, .18);
          animation: heFloat 7s ease-in-out infinite;
        }

        .he-image-frame::after {
          position: absolute;
          z-index: -1;
          top: 22px;
          right: -22px;
          bottom: -22px;
          left: 22px;
          border: 1px solid rgba(191,157,94,.75);
          content: "";
        }

        .he-event-image {
          display: block;
          width: 100%;
          max-height: 610px;
          aspect-ratio: 4 / 5;
          object-fit: contain;
          background: #f3f3f3;
        }

        .he-image-caption {
          position: absolute;
          right: 7%;
          bottom: 42px;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--ministry-blue);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .16em;
          text-transform: uppercase;
        }

        .he-image-caption::before {
          width: 25px;
          height: 1px;
          background: var(--ministry-gold);
          content: "";
        }

        @keyframes heFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

        /* Shared section headings */
        .he-section {
          padding: 100px 0;
        }

        .he-section-heading {
          max-width: 720px;
        }

        .he-section-title {
          margin: 0;
          color: var(--ink);
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(34px, 3.6vw, 46px);
          font-weight: 600;
          letter-spacing: -.035em;
          line-height: 1.18;
        }

        .he-section-title span {
          color: var(--ministry-blue);
        }

        .he-section-intro {
          max-width: 690px;
          margin: 17px 0 0;
          color: var(--muted);
          font-size: 15px;
          line-height: 1.85;
        }

        /* Schedule */
        .he-schedule-section {
          position: relative;
          background: #fff;
        }

        .he-schedule-topline {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
        }

        .he-schedule-note {
          max-width: 250px;
          padding: 16px 20px;
          border-top: 2px solid var(--ministry-gold);
          background: var(--paper-soft);
          color: #6c7377;
          font-size: 12px;
          line-height: 1.7;
        }

        .he-schedule-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 52px;
        }

        .he-schedule-card {
          position: relative;
          min-height: 260px;
          padding: 27px 23px 25px;
          border: 1px solid var(--line);
          background: #fff;
          transition: border-color .3s ease, box-shadow .3s ease, transform .3s ease;
        }

        .he-schedule-card:hover {
          transform: translateY(-5px);
          border-color: rgba(191,157,94,.75);
          box-shadow: 0 18px 38px rgba(23, 47, 57, .08);
        }

        .he-card-icon {
          display: grid;
          width: 46px;
          height: 46px;
          place-items: center;
          margin-bottom: 25px;
          background: var(--ministry-blue-soft);
          color: var(--ministry-blue);
        }

        .he-card-date {
          margin: 0 0 9px;
          color: var(--ministry-gold);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .he-card-title {
          margin: 0;
          color: var(--ink);
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 21px;
          font-weight: 600;
          line-height: 1.3;
        }

        .he-card-time {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 17px 0 0;
          color: #70787d;
          font-size: 12px;
        }

        .he-card-time svg {
          color: var(--ministry-blue);
        }

        .he-card-period {
          display: block;
          margin: 5px 0 0 28px;
          color: #9a9fa2;
          font-size: 11px;
        }

        .he-venue-strip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          margin-top: 34px;
          padding: 22px 25px;
          background: var(--paper-soft);
          border-left: 3px solid var(--ministry-gold);
        }

        .he-venue-label {
          display: block;
          margin-bottom: 5px;
          color: #858c90;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: .15em;
          text-transform: uppercase;
        }

        .he-venue-name {
          color: var(--ink);
          font-size: 14px;
          font-weight: 600;
        }

        /* Past events */
        .he-past-section {
          background: var(--paper-soft);
          border-top: 1px solid #edf0f1;
        }

        .he-past-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
        }

        .he-past-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 30px;
          margin-top: 48px;
        }

        .he-past-card {
          min-width: 0;
          background: #fff;
          box-shadow: 0 8px 30px rgba(25, 43, 52, .045);
        }

        .he-past-media {
          position: relative;
          overflow: hidden;
          aspect-ratio: 16 / 9;
          background: #e8edef;
        }

        .he-past-media img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .8s cubic-bezier(.2,.75,.25,1);
        }

        .he-past-card:hover .he-past-media img {
          transform: scale(1.045);
        }

        .he-past-tag {
          position: absolute;
          top: 18px;
          left: 18px;
          padding: 8px 12px;
          background: rgba(255,255,255,.94);
          color: var(--ministry-blue);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .14em;
          text-transform: uppercase;
        }

        .he-past-body {
          padding: 25px 28px 30px;
        }

        .he-past-title {
          margin: 0;
          color: var(--ink);
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 27px;
          font-weight: 600;
          line-height: 1.25;
        }

        .he-past-title span {
          color: var(--ministry-blue);
          font-style: italic;
        }

        .he-past-text {
          max-width: 620px;
          margin: 12px 0 0;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.85;
        }

        .he-bottom-invite {
          padding: 65px 0;
          background: var(--ministry-blue);
          color: #fff;
        }

        .he-bottom-invite-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .he-bottom-invite h2 {
          margin: 0;
          color: #fff;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(27px, 3vw, 38px);
          font-weight: 600;
          line-height: 1.2;
        }

        .he-bottom-invite p {
          max-width: 580px;
          margin: 10px 0 0;
          color: rgba(255,255,255,.78);
          font-size: 13px;
          line-height: 1.8;
        }

        .he-bottom-invite .he-button {
          flex: 0 0 auto;
          border-color: var(--ministry-gold);
          background: var(--ministry-gold);
          color: #1d2529 !important;
        }

        .he-bottom-invite .he-button:hover {
          border-color: #d0b47f;
          background: #d0b47f;
        }

        /* Responsive */
        @media (max-width: 1100px) {
          .he-hero {
            grid-template-columns: minmax(0, 1fr) minmax(340px, .85fr);
          }

          .he-hero-copy {
            padding-left: 42px;
            padding-right: 35px;
          }

          .he-schedule-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 820px) {
          .he-container {
            width: min(100% - 40px, 680px);
          }

          .he-hero {
            grid-template-columns: 1fr;
          }

          .he-hero-copy {
            order: 2;
            padding: 62px 30px 70px;
          }

          .he-hero-media {
            order: 1;
            min-height: 500px;
            padding: 65px 30px;
          }

          .he-image-frame {
            width: min(76%, 390px);
          }

          .he-section {
            padding: 75px 0;
          }

          .he-schedule-topline,
          .he-past-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .he-schedule-note {
            max-width: 480px;
          }

          .he-bottom-invite-inner {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (max-width: 560px) {
          .he-container {
            width: calc(100% - 36px);
          }

          .he-hero-copy {
            padding: 48px 20px 56px;
          }

          .he-hero-media {
            min-height: 420px;
            padding: 50px 24px;
          }

          .he-image-frame {
            width: min(82%, 330px);
          }

          .he-display {
            font-size: clamp(39px, 12vw, 54px);
          }

          .he-lead,
          .he-hero-description {
            font-size: 14px;
          }

          .he-meta {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
          }

          .he-actions {
            flex-direction: column;
          }

          .he-button {
            width: 100%;
          }

          .he-schedule-grid,
          .he-past-grid {
            grid-template-columns: 1fr;
          }

          .he-schedule-card {
            min-height: 220px;
          }

          .he-venue-strip {
            align-items: flex-start;
            flex-direction: column;
          }

          .he-past-body {
            padding: 22px 20px 25px;
          }

          .he-bottom-invite {
            padding: 50px 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hgbmi-events *,
          .hgbmi-events *::before,
          .hgbmi-events *::after {
            scroll-behavior: auto !important;
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }

          .he-reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div className="hgbmi-events">
        <Navbar />

        <main>
          {/* Main event introduction and flyer */}
          <section className="he-hero">
            <div
              ref={(element) => registerSection(element, "story")}
              className={`he-hero-copy he-reveal ${
                visibleSections.story ? "is-visible" : ""
              }`}
            >
              <div className="he-hero-copy-inner">
                <p className="he-eyebrow">
                  Hour of Grace Believers Ministry International
                </p>

                <h1 className="he-display he-hero-title">
                  Gather in faith.
                  <br />
                  Celebrate <em>together.</em>
                  <br />
                  <em>{EVENT.title}</em>
                </h1>

                <p className="he-hero-description">{EVENT.tagline}</p>

                <div className="he-event-callout">
                  <span className="he-callout-mark">
                    <CalendarIcon />
                  </span>
                  <p>
                    <strong>You are warmly invited.</strong> Join the HGBMI
                    family from 24th to 31st December. Everyone is welcome.
                  </p>
                </div>

                <div className="he-meta">
                  <div className="he-meta-item">
                    <span className="he-meta-label">Category</span>
                    <span className="he-meta-value">{EVENT.category}</span>
                  </div>
                  <div className="he-meta-item">
                    <span className="he-meta-label">Date</span>
                    <span className="he-meta-value">{EVENT.dateLabel}</span>
                  </div>
                  <div className="he-meta-item">
                    <span className="he-meta-label">Status</span>
                    <span className="he-meta-value">Upcoming</span>
                  </div>
                </div>

                <div className="he-actions">
                  <a href="#event-details" className="he-button">
                    View the schedule <ArrowIcon />
                  </a>
                  <a href="#past-events" className="he-button he-button-outline">
                    Past gatherings
                  </a>
                </div>
              </div>
            </div>

            <div
              ref={(element) => registerSection(element, "flyer")}
              className={`he-hero-media he-reveal ${
                visibleSections.flyer ? "is-visible" : ""
              }`}
            >
              <div className="he-image-frame">
                <img
                  src={EVENT.image}
                  alt={`${EVENT.title} event flyer`}
                  className="he-event-image"
                />
              </div>
              <span className="he-image-caption">A season of celebration</span>
            </div>
          </section>

          {/* Event schedule */}
          <section
            id="event-details"
            ref={(element) => registerSection(element, "schedule")}
            className={`he-section he-schedule-section he-reveal ${
              visibleSections.schedule ? "is-visible" : ""
            }`}
          >
            <div className="he-container">
              <div className="he-schedule-topline">
                <div className="he-section-heading">
                  <p className="he-eyebrow">Be part of the celebration</p>
                  <h2 className="he-section-title">
                    Christmas <span>Schedule</span>
                  </h2>
                  <p className="he-section-intro">
                    Make plans to worship, celebrate, and fellowship with us.
                    Here are the scheduled gatherings for this Christmas season.
                  </p>
                </div>

                <div className="he-schedule-note">
                  Please take note of each gathering's date and starting time.
                  We look forward to welcoming you.
                </div>
              </div>

              <div className="he-schedule-grid">
                {SCHEDULE.map((item) => (
                  <article className="he-schedule-card" key={item.title}>
                    <div className="he-card-icon">
                      <CalendarIcon />
                    </div>
                    <p className="he-card-date">
                      {item.weekday}, {item.date}
                    </p>
                    <h3 className="he-card-title">{item.title}</h3>
                    <p className="he-card-time">
                      <ClockIcon />
                      {item.time}
                    </p>
                    <span className="he-card-period">{item.period}</span>
                  </article>
                ))}
              </div>

              <div className="he-venue-strip">
                <div>
                  <span className="he-venue-label">Venue</span>
                  <span className="he-venue-name">{EVENT.venue}</span>
                </div>
                <a href="#past-events" className="he-button he-button-outline">
                  Explore past events <ArrowIcon />
                </a>
              </div>
            </div>
          </section>

          {/* Past events gallery */}
          <section
            id="past-events"
            ref={(element) => registerSection(element, "past")}
            className={`he-section he-past-section he-reveal ${
              visibleSections.past ? "is-visible" : ""
            }`}
          >
            <div className="he-container">
              <div className="he-past-header">
                <div className="he-section-heading">
                  <p className="he-eyebrow">Memories and testimonies</p>
                  <h2 className="he-section-title">
                    A look <span>back</span>
                  </h2>
                  <p className="he-section-intro">
                    Every gathering is an opportunity to grow in faith,
                    strengthen relationships, and celebrate God's grace.
                    Here are a few moments from our previous events.
                  </p>
                </div>
              </div>

              <div className="he-past-grid">
                {PAST_EVENTS.map((event) => (
                  <article
                    className="he-past-card"
                    key={`${event.title}-${event.accent}`}
                  >
                    <div className="he-past-media">
                      <img src={event.image} alt={event.alt} loading="lazy" />
                      <span className="he-past-tag">{event.tag}</span>
                    </div>
                    <div className="he-past-body">
                      <h3 className="he-past-title">
                        {event.title} <span>{event.accent}</span>
                      </h3>
                      <p className="he-past-text">{event.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Closing invitation */}
          <section className="he-bottom-invite">
            <div className="he-container he-bottom-invite-inner">
              <div>
                <h2>There is a place for you at HGBMI.</h2>
                <p>
                  Come and experience worship, the Word, and genuine Christian
                  fellowship. We would be delighted to welcome you.
                </p>
              </div>
              <a href="#event-details" className="he-button">
                See event schedule <ArrowIcon />
              </a>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
