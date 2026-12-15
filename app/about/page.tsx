"use client"

import React, { useState, useEffect, useRef } from "react"
import { Navbar } from "@/components/navbar"
import Footer from "@/components/Footer"


function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

export default function AboutPage() {
  const [historyExpanded, setHistoryExpanded] = useState(false)
  const [heroReady, setHeroReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 100)
    return () => clearTimeout(t)
  }, [])

  const vision = useInView()
  const values = useInView()
  const history = useInView()

  const coreValues = [
    {
      title: "Faith",
      description: "Faith in Jesus Christ empowers the supernatural in our lives.",
      details:
        "In the Lord Jesus Christ and His legal and vital work in our life for our salvation, and it is that faith that causes us to do the supernatural.",
      image: "/monica.jpg",
    },
    {
      title: "Community",
      description: "The Gospel transforms society, not just individuals.",
      details:
        "We also believe the impact of the Gospel in relation to society, both in development and changing the environment for the betterment of society.",
      image: "/light.jpeg",
    },
    {
      title: "Love",
      description: "Love is our nature, rooted in God's perfect love for us.",
      details:
        "As the Scripture says, perfect love is found in God, for God so loved the world and gave us His only begotten Son. We as children of God are commanded to walk in love, and as such, love is our nature.",
      image: "/OMA.jpeg",
    },
    {
      title: "Learning",
      description: "All wisdom flows from God through the Holy Spirit.",
      details:
        "All wisdom and knowledge comes from God, and the Holy Spirit, being our Teacher in this end time, we are submitted to His dealings and His operations.",
      image: "/worldlove.jpg",
    },
  ]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Jost:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; }

        .ap {
          --blue:      #4560F0;
          --blue-mid:  #5A74FF;
          --blue-lt:   #8EA2FF;
          --blue-dk:   #1E2D9E;
          --gold:      #E0A916;
          --gold-lt:   #F5C842;
          --bg:        #060A1C;
          --bg-deep:   #0A1030;
          --surface:   #0E1638;
          --surface-2: #131D4A;
          --ink:       #EAF0FF;
          --muted:     #A5B2DA;
          --border:    #1E2A5E;
          background: var(--bg);
          color: var(--ink);
          font-family: 'Jost', sans-serif;
        }

        .ap a:focus-visible,
        .ap button:focus-visible {
          outline: 3px solid var(--blue-lt);
          outline-offset: 3px;
        }

        @keyframes fadeUp  { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
        @keyframes floatTilt {
          0%,100% { transform: translateY(0) rotateY(0deg) rotateX(0deg); }
          50%     { transform: translateY(-12px) rotateY(7deg) rotateX(-4deg); }
        }

        /* ═══ HERO ═══ */
        .hero {
          position: relative;
          width: 100%;
          min-height: 70vh;
          background:
            radial-gradient(60% 70% at 85% 35%, rgba(69,96,240,0.24), transparent 70%),
            radial-gradient(40% 50% at 0% 0%, rgba(224,169,22,0.07), transparent 70%),
            var(--bg);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .hero-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .hero-logo {
          position: absolute;
          top: 50%;
          left: 60%;
          transform: translate(-50%, -50%);
          z-index: 10;
          opacity: 0;
          perspective: 1000px;
        }
        .hero-ready .hero-logo { animation: fadeIn 0.9s ease 0.55s forwards; }
        .hero-logo img {
          width: 480px;
          height: 640px;
          object-fit: contain;
          opacity: 0.8;
          filter: drop-shadow(0 0 32px rgba(94,125,255,0.35)) drop-shadow(0 10px 24px rgba(0,0,0,0.5));
          transform-style: preserve-3d;
          animation: floatTilt 5s ease-in-out 1.5s infinite;
        }
        @media(max-width:768px){
          .hero-logo {
            left: auto;
            right: 3.5rem;
            top: 2.75rem;
            transform: none;
          }
          .hero-logo img { width: 200px; height: 267px; }
        }

        .hero-text {
          position: relative;
          z-index: 5;
          padding: 6.5rem 0 4rem 6rem;
          max-width: 540px;
          opacity: 0;
        }
        .hero-ready .hero-text { animation: fadeUp 0.8s ease 0.15s forwards; }
        @media(max-width:768px){ .hero-text{padding:2rem 0 2rem 1.5rem;max-width:52vw;} }

        .hero-eyebrow {
          display: flex;
          align-items: center;
          gap: .75rem;
          font-size: .62rem;
          font-weight: 600;
          letter-spacing: .22em;
          text-transform: uppercase;
          color: var(--blue-lt);
          margin-bottom: 1.25rem;
        }
        .hero-eyebrow::before {
          content:'';
          display:inline-block;
          width:2rem; height:2px;
          background:var(--gold);
        }

        .hero-title {
          font-family:'Cormorant Garamond',serif;
          font-size:clamp(3.5rem,7vw,6.5rem);
          font-weight:700;
          line-height:.93;
          letter-spacing:-.02em;
          color:var(--ink);
          margin-bottom:1.5rem;
        }
        .hero-title .t-blue { color:var(--blue-lt); font-style:italic; }
        .hero-title .t-gold { color:var(--gold-lt); }

        .hero-body {
          font-size:1rem;
          line-height:1.75;
          color:var(--muted);
          font-weight:400;
          max-width:40ch;
          margin-bottom:2rem;
        }

        .hero-cta {
          display:inline-flex;
          align-items:center;
          gap:.6rem;
          background:linear-gradient(135deg, var(--blue-mid), var(--blue));
          color:#fff;
          font-size:.76rem;
          font-weight:600;
          letter-spacing:.12em;
          text-transform:uppercase;
          min-height:48px;
          padding:.9rem 2.2rem;
          border:none;
          cursor:pointer;
          text-decoration:none;
          border-radius:4px;
          box-shadow: 0 12px 28px -12px rgba(90,116,255,0.9);
          transition:transform .2s, box-shadow .2s;
        }
        .hero-cta:hover { transform:translateY(-2px); box-shadow: 0 16px 32px -12px rgba(90,116,255,1); }

        .hero-stats {
          position:relative;
          z-index:5;
          margin-top:auto;
          padding:2.5rem 6rem;
          display:flex;
          gap:0;
          border-top: 1.5px solid var(--border);
          background: linear-gradient(180deg, rgba(6,10,28,0), rgba(6,10,28,0.7));
          opacity:0;
        }
        .hero-ready .hero-stats { animation:fadeUp .7s ease 1s forwards; }
        @media(max-width:768px){ .hero-stats{padding:2rem 1.5rem;flex-wrap:wrap;} }

        .stat-item {
          padding: 0 3rem 0 0;
          margin-right: 3rem;
          border-right: 1.5px solid var(--border);
        }
        .stat-item:last-child { border-right: none; margin-right: 0; }
        @media(max-width:768px){
          .stat-item { padding: 0 1.5rem 0 0; margin-right: 1.5rem; }
        }

        .stat-num {
          font-family:'Cormorant Garamond',serif;
          font-size:2.6rem;
          font-weight:700;
          color:var(--blue-lt);
          line-height:1;
          display:block;
        }
        .stat-lbl {
          font-size:.7rem;
          font-weight:600;
          letter-spacing:.1em;
          text-transform:uppercase;
          color:var(--muted);
          display:block;
          margin-top:.25rem;
        }

        /* Angled divider */
        .angle-divide {
          position: relative;
          height: 46px;
          overflow: hidden;
          background: var(--bg);
        }
        .angle-divide::before {
          content: '';
          position: absolute;
          left: -5%;
          right: -5%;
          top: 0;
          height: 100%;
          background: linear-gradient(90deg, var(--blue-dk) 0%, var(--blue) 55%, var(--gold) 100%);
          transform: skewY(-2.2deg);
          transform-origin: top left;
          opacity: 0.95;
        }

        /* ═══ VISION ═══ */
        .vision-section {
          position:relative;
          background: var(--bg-deep);
          padding:6rem;
          overflow:hidden;
          border-bottom: 1.5px solid var(--border);
        }
        @media(max-width:768px){ .vision-section{padding:3.5rem 1.5rem;} }

        .vis-ribbon { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }

        .vision-inner {
          position:relative;
          z-index:1;
          display:grid;
          grid-template-columns:1fr 1.6fr;
          gap:5rem;
          align-items:center;
        }
        @media(max-width:768px){ .vision-inner{grid-template-columns:1fr;gap:2rem;} }

        .sec-label {
          font-size:.62rem;
          font-weight:600;
          letter-spacing:.22em;
          text-transform:uppercase;
          color:var(--blue-lt);
          display:flex;
          align-items:center;
          gap:.6rem;
          margin-bottom:1rem;
        }
        .sec-label::before {
          content:'';
          display:inline-block;
          width:1.75rem; height:2px;
          background:var(--gold);
        }

        .vision-heading {
          font-family:'Cormorant Garamond',serif;
          font-size:clamp(2rem,3.5vw,3rem);
          font-weight:700;
          line-height:1.08;
          color:var(--ink);
        }

        .vision-quote {
          font-family:'Cormorant Garamond',serif;
          font-size:clamp(1.4rem,2.5vw,2rem);
          font-weight:400;
          font-style:italic;
          color:var(--ink);
          line-height:1.5;
          padding: 0.25rem 0 0.25rem 1.85rem;
          border-left:4px solid var(--blue-lt);
          position:relative;
        }

        .anim {
          opacity:0;
          transform:translateY(22px);
          transition:opacity .7s ease, transform .7s ease;
        }
        .anim.in { opacity:1; transform:translateY(0); }
        .anim.d1 { transition-delay:.1s; }
        .anim.d2 { transition-delay:.22s; }

        /* ═══ VALUES — 3D DEPTH ═══ */
        .values-section {
          position:relative;
          background: var(--bg);
          padding:4rem 6rem 6rem;
          overflow:hidden;
          border-bottom: 1.5px solid var(--border);
          perspective: 1200px;
        }
        @media(max-width:768px){ .values-section{padding:3.5rem 1.5rem;} }

        .val-ribbon { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }

        .val-header {
          position:relative;
          z-index:1;
          display:flex;
          align-items:flex-end;
          justify-content:space-between;
          margin-bottom:3rem;
          padding-bottom:1.5rem;
          border-bottom:2px solid var(--border);
        }

        .val-big-num {
          font-family:'Cormorant Garamond',serif;
          font-size:5.5rem;
          font-weight:700;
          color:#26357F;
          line-height:1;
        }

        .val-grid {
          position:relative;
          z-index:1;
          display:grid;
          grid-template-columns:repeat(4,1fr);
          gap:1px;
          background:var(--border);
          border: 1.5px solid var(--border);
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 24px 50px -24px rgba(0,0,0,0.8), 0 0 60px -30px rgba(69,96,240,0.5);
          transform-style: preserve-3d;
        }
        @media(max-width:900px){ .val-grid{grid-template-columns:repeat(2,1fr);} }
        @media(max-width:500px){
          .val-grid {
            display: flex;
            width: max-content;
            min-width: 100%;
            gap: 1rem;
            overflow: hidden;
            background: transparent;
            border: none;
            box-shadow: none;
            animation: valueCarousel 18s linear infinite;
            padding-bottom: 0.25rem;
          }
          .val-grid::-webkit-scrollbar { display: none; }
        }

        @keyframes valueCarousel {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 0.5rem)); }
        }

        .val-card {
          background: linear-gradient(180deg, var(--surface-2), var(--surface));
          padding:2.25rem;
          position:relative;
          overflow:hidden;
          opacity:0;
          transform:translateY(18px) rotateX(0deg) rotateY(0deg) translateZ(0);
          transition: background .25s, transform .45s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow .35s ease;
          transform-style: preserve-3d;
          backface-visibility: hidden;
          will-change: transform;
        }
        .val-card.in {
          animation: cardReveal 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        @keyframes cardReveal {
          0% {
            opacity: 0;
            transform: translateY(30px) rotateX(8deg) rotateY(-5deg) translateZ(-40px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) rotateX(0deg) rotateY(0deg) translateZ(0);
          }
        }

        .val-card::after {
          content:'';
          position:absolute;
          bottom:0; left:0;
          width:0; height:3px;
          background:linear-gradient(90deg, var(--blue-lt), var(--gold-lt));
          transition:width .35s ease;
        }
        .val-card:hover::after { width:100%; }

        .val-card:hover {
          background: linear-gradient(180deg, #1A2766, #131D4A);
          transform: perspective(900px) rotateX(6deg) rotateY(-8deg) translateZ(20px) translateY(-6px);
          box-shadow:
            0 24px 40px -18px rgba(0,0,0,0.8),
            0 0 40px -10px rgba(90,116,255,0.55);
          z-index: 2;
        }
        .val-card:nth-child(odd):hover {
          transform: perspective(900px) rotateX(6deg) rotateY(8deg) translateZ(20px) translateY(-6px);
        }
        .val-card:nth-child(2):hover {
          transform: perspective(900px) rotateX(-4deg) rotateY(-8deg) translateZ(20px) translateY(-6px);
        }
        .val-card:nth-child(4):hover {
          transform: perspective(900px) rotateX(-4deg) rotateY(8deg) translateZ(20px) translateY(-6px);
        }
        @media(max-width:500px){
          .val-card {
            min-width: 78vw;
            max-width: 78vw;
            flex: 0 0 78vw;
            border-radius: 18px;
            padding: 1.5rem 1.2rem;
            border: 1px solid var(--border);
          }
        }

        .vc-media {
          position: relative;
          margin: -2.25rem -2.25rem 1.5rem;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: var(--bg-deep);
        }
        .vc-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
        }
        @media(max-width:500px){
          .vc-media { margin: -1.5rem -1.2rem 1.25rem; }
        }

        .vc-num {
          font-family:'Cormorant Garamond',serif;
          font-size:3rem;
          font-weight:700;
          color:#34449A;
          line-height:1;
          display:block;
          margin-bottom:1.25rem;
          transform: translateZ(10px);
        }
        .vc-icon {
          color:var(--gold-lt);
          margin-bottom:.85rem;
          transform: translateZ(15px);
          display: block;
        }
        .vc-title {
          font-family:'Cormorant Garamond',serif;
          font-size:1.45rem;
          font-weight:700;
          color:var(--ink);
          margin-bottom:.6rem;
          transform: translateZ(12px);
        }
        .vc-desc {
          font-size:.88rem;
          color:var(--ink);
          font-weight: 400;
          line-height:1.7;
          margin-bottom:.6rem;
          transform: translateZ(8px);
        }
        .vc-detail {
          font-size:.82rem;
          color:var(--muted);
          font-weight: 400;
          line-height:1.65;
          transform: translateZ(5px);
        }

        /* ═══ HISTORY ═══ */
        .history-section {
          display:grid;
          grid-template-columns:1fr 1fr;
          min-height:560px;
          background: var(--bg-deep);
          overflow:hidden;
        }
        @media(max-width:768px){
          .history-section{grid-template-columns:1fr;}
          .hist-visual{min-height:340px;}
        }

        .hist-content {
          position:relative;
          z-index:2;
          padding:5.5rem 4rem 5.5rem 6rem;
          background: var(--bg-deep);
          border-right: 1.5px solid var(--border);
        }
        @media(max-width:768px){
          .hist-content{padding:3rem 1.5rem; border-right: none; border-bottom: 1.5px solid var(--border);}
        }

        .hist-eyebrow {
          font-size:.62rem;
          font-weight:600;
          letter-spacing:.22em;
          text-transform:uppercase;
          color:var(--blue-lt);
          display:flex;
          align-items:center;
          gap:.6rem;
          margin-bottom:1.25rem;
        }
        .hist-eyebrow::before {
          content:'';
          display:inline-block;
          width:1.75rem; height:2px;
          background:var(--gold);
        }

        .hist-title {
          font-family:'Cormorant Garamond',serif;
          font-size:clamp(2.4rem,4vw,3.6rem);
          font-weight:700;
          line-height:1.05;
          color:var(--ink);
          margin-bottom:1.75rem;
        }
        .hist-title em { font-style:italic; color:var(--blue-lt); }

        .hist-body {
          font-size:.95rem;
          line-height:1.85;
          color:var(--muted);
          font-weight:400;
          margin-bottom:1.25rem;
        }

        .hist-extra {
          max-height:0;
          opacity:0;
          overflow:hidden;
          transition:max-height .55s ease, opacity .4s ease .1s;
          font-size:.95rem;
          line-height:1.85;
          color:var(--muted);
          font-weight:400;
          margin-bottom:1.25rem;
        }
        .hist-extra.open { max-height:260px; opacity:1; }

        .hist-toggle {
          background:none;
          border:2px solid var(--blue-lt);
          color:var(--blue-lt);
          font-family:'Jost',sans-serif;
          font-size:.74rem;
          font-weight:600;
          letter-spacing:.12em;
          text-transform:uppercase;
          min-height:48px;
          padding:.75rem 1.85rem;
          cursor:pointer;
          border-radius:4px;
          transition:all .25s;
        }
        .hist-toggle:hover { background:var(--blue); border-color:var(--blue); color:#fff; }

        .hist-visual {
          position:relative;
          background:
            radial-gradient(60% 60% at 50% 50%, rgba(69,96,240,0.25), transparent 70%),
            var(--bg);
          display:flex;
          align-items:center;
          justify-content:center;
          overflow:hidden;
          perspective: 1200px;
        }

        .hist-svg {
          position:absolute;
          inset:0;
          width:100%;
          height:100%;
          pointer-events:none;
        }

        .hist-logo {
          position:relative;
          z-index:2;
          display:flex;
          flex-direction:column;
          align-items:center;
          gap:1.25rem;
          transform-style: preserve-3d;
        }
        .hist-logo img {
          width:180px;
          height:180px;
          object-fit:contain;
          filter:drop-shadow(0 0 36px rgba(94,125,255,.55)) drop-shadow(0 8px 20px rgba(0,0,0,.5));
          transform-style: preserve-3d;
          animation: floatTilt 5s ease-in-out infinite;
        }
        .hist-caption {
          font-family:'Cormorant Garamond',serif;
          font-style:italic;
          font-size:1.05rem;
          color:var(--blue-lt);
          text-align:center;
          line-height:1.5;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-logo img, .hist-logo img, .val-grid { animation: none !important; }
          .hero-ready .hero-text, .hero-ready .hero-logo, .hero-ready .hero-stats { animation-duration: .01s !important; animation-delay: 0s !important; }
          .val-card.in { animation-duration: .01s !important; }
          .anim { transition: none; }
        }
      `}</style>

      <div className="ap">
        <Navbar />

        {/* ══ HERO ══ */}
        <section className={`hero ${heroReady ? "hero-ready" : ""}`}>

          <svg className="hero-svg" viewBox="0 0 1440 780" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="hRib" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#5B76EC" />
                <stop offset="40%"  stopColor="#3A4FD8" />
                <stop offset="100%" stopColor="#141E78" />
              </linearGradient>
            </defs>
            <path
              d="
                M -100 650
                Q  160 560,  420 510
                Q  660 465,  870 415
                Q 1080 365, 1300 290
                L 1540 190

                L 1540 255
                L 1310 350
                Q 1090 425, 880 475
                Q 670 525, 430 575
                Q  170 625, -100 715
                Z
              "
              fill="url(#hRib)"
            />
            <path
              d="
                M -100 650
                Q  160 560,  420 510
                Q  660 465,  870 415
                Q 1080 365, 1300 290
                L 1540 190
                L 1540 210
                L 1305 308
                Q 1085 383, 875 433
                Q 665 483, 425 528
                Q  163 578, -100 668
              "
              fill="rgba(255,255,255,0.16)"
            />
          </svg>

          <div className="hero-logo">
            <img
              src="/shadowangel.png"
              alt="Hour of Grace Believers Ministry International"
            />
          </div>

          <div className="hero-text">
            <p className="hero-eyebrow">Hour of Grace Believers Ministry International</p>
            <h1 className="hero-title">
              Our<br />
              <span className="t-blue">Vision</span>
            </h1>
            <p className="hero-body">
              Bringing Men to the light of God's dear son through the demonstration
              of Love and the Holy Spirit.
            </p>
            <a href="#vision" className="hero-cta">
              Discover Our Story
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>


        </section>

        <div className="angle-divide" />

        {/* ══ VALUES — WITH 3D DEPTH ══ */}
        <section className="values-section" id="vision">
          <svg className="val-ribbon" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="valR" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#5B76EC" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#5B76EC" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path d="M-80 350 Q360 280 720 300 Q1080 320 1540 215 L1540 270 Q1080 375 720 355 Q360 335 -80 405 Z" fill="url(#valR)" />
          </svg>

          <div ref={values.ref} className={`val-header anim ${values.visible ? "in" : ""}`}>
            <div>
              <p className="sec-label">What We Believe</p>
              <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"2.4rem", fontWeight:700, lineHeight:1.1 }}>
                Our Core Values
              </h2>
            </div>
            <span className="val-big-num" aria-hidden="true">04</span>
          </div>

          <div className="val-grid">
            {coreValues.map(({ title, description, details, image }, i) => (
              <div
                key={title}
                className={`val-card ${values.visible ? "in" : ""}`}
                style={{ animationDelay: values.visible ? `${i * 0.12}s` : "0s" }}
              >
                <div className="vc-media">
                  <img src={image} alt={`${title} at Hour of Grace`} loading="lazy" />
                </div>
                <p className="vc-title">{title}</p>
                <p className="vc-desc">{description}</p>
                <p className="vc-detail">{details}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="angle-divide" />

        {/* ══ HISTORY ══ */}
        <section className="history-section">
          <div ref={history.ref} className={`hist-content anim ${history.visible ? "in" : ""}`}>
            <p className="hist-eyebrow">Our Story</p>
            <h2 className="hist-title">
              Rooted in<br /><em>Faith,</em><br />Driven by Grace
            </h2>
            <p className="hist-body">
              Hour of Grace Believers Ministry International was born out of a divine
              mandate — to bring men and women into the light of God's dear Son through
              the demonstration of Love and the Holy Spirit. Every gathering, every
              prayer, every act of service flows from this singular calling.
            </p>
            <div className={`hist-extra ${historyExpanded ? "open" : ""}`}>
              From its earliest days, this ministry has been a haven for the seeking
              soul — a place where the Holy Spirit moves freely and God's love is made
              tangible. We don't just preach the gospel; we live it through compassion,
              fellowship, and unwavering faith. Our vision continues to expand as we
              reach communities and touch lives with the transforming power of Christ.
            </div>
            <button
              className="hist-toggle"
              onClick={() => setHistoryExpanded(!historyExpanded)}
              aria-expanded={historyExpanded}
            >
              {historyExpanded ? "Read Less" : "Read More"}
            </button>
          </div>

          <div className="hist-visual">
            <svg className="hist-svg" viewBox="0 0 720 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="hvR" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%"   stopColor="#5B76EC" />
                  <stop offset="100%" stopColor="#141E78" />
                </linearGradient>
              </defs>
              <path
                d="M-40 420 Q180 355 360 325 Q520 300 760 235 L760 292 Q520 358 360 385 Q180 415 -40 480 Z"
                fill="url(#hvR)"
              />
              <path
                d="M-40 420 Q180 355 360 325 Q520 300 760 235 L760 250 Q520 315 360 340 Q180 370 -40 435 Z"
                fill="rgba(255,255,255,0.16)"
              />
            </svg>

            <div className="hist-logo">
              <img src="/church_loog-removebg-preview.png" alt="Hour of Grace Logo" />
              <p className="hist-caption">
                Hour of Grace<br />Believers Ministry International
              </p>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}