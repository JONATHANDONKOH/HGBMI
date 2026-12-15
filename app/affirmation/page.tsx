"use client"

import React, { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import Footer from "@/components/Footer"

const affirmations = [
  {
    date: "Week 1",
    title: "I Am Covered By Grace",
    ref: "Ephesians 2:8",
    body: "I am not defined by my past or my failures. By grace I have been saved, and it is a gift I could never earn. I lay down guilt and shame today, and I stand upright in the love of God.",
  },
  {
    date: "Week 2",
    title: "My Faith Moves Mountains",
    ref: "Matthew 17:20",
    body: "I choose to believe God over what I see. The challenge ahead looks big, but my God is bigger, and even a little faith placed in Him can shift what seems immovable. I speak with confidence: this mountain is moving.",
  },
  {
    date: "Week 3",
    title: "I Walk In God's Favor",
    ref: "Psalm 5:12",
    body: "God's favor goes before me and surrounds me today. I will be in the right place at the right time, and the right doors will open for me. I carry His blessing everywhere I go, and I am here to bless others.",
  },
  {
    date: "Week 4",
    title: "I Am Anointed For Purpose",
    ref: "Jeremiah 1:5",
    body: "My life has a purpose that God planned before I was born. I am not an accident or an afterthought. I carry gifts the world needs, and I step into today knowing I was chosen and equipped.",
  },
  {
    date: "Week 5",
    title: "Peace Guards My Heart",
    ref: "Philippians 4:7",
    body: "I place every worry in the hands of God and receive His peace in exchange. My heart is calm, my mind is clear, and no bad news, no noise, and no storm can steal what He has placed within me.",
  },
  {
    date: "Week 6",
    title: "I Am More Than A Conqueror",
    ref: "Romans 8:37",
    body: "Every battle I face has already been overcome through Christ, who loves me. Pressure is building me, not breaking me. I do not fight for victory; I fight from victory, and I will finish this day standing strong.",
  },
  {
    date: "Week 7",
    title: "I Am Loved Without Limits",
    ref: "Romans 8:38-39",
    body: "Nothing in this life or the next can separate me from the love of God in Christ Jesus. When I feel unseen or unworthy, I remember that I am held, known, and cherished. His love for me does not rise and fall with my performance.",
  },
  {
    date: "Week 8",
    title: "The Lord Is My Provider",
    ref: "Psalm 23:1",
    body: "The Lord is my shepherd, so I lack nothing I truly need. He leads me to rest, restores my strength, and provides for me in every season. Today I walk with the confidence of a child who is cared for by a faithful Father.",
  },
  {
    date: "Week 9",
    title: "I Can Do All Things",
    ref: "Philippians 4:13",
    body: "The strength I need today does not come from me; it comes from Christ who lives in me. Whatever assignment is in front of me, I have what it takes because He is my source. I will not shrink back, and I will not quit.",
  },
  {
    date: "Week 10",
    title: "God Is Making A Way",
    ref: "Isaiah 43:19",
    body: "God is doing a new thing in my life, and I can already sense it. Where there seems to be no path, He makes a road; where life feels dry, He brings rivers. I release the old and step forward expecting fresh breakthrough.",
  },
  {
    date: "Week 11",
    title: "My Mind Is Renewed",
    ref: "Romans 12:2",
    body: "I refuse to be shaped by negative thoughts or the opinions of the world. Every day my mind is being renewed by the Word of God. I think what God says, I speak what God says, and my life is being transformed.",
  },
  {
    date: "Week 12",
    title: "I Am Blessed To Be A Blessing",
    ref: "Genesis 12:2",
    body: "God has blessed me so that I can be a blessing to others. My words bring encouragement, my hands bring help, and my presence carries the light of Christ. I give freely today, and I trust God to keep supplying every seed I sow.",
  },
]

export default function AffirmationPage() {
  const [heroReady, setHeroReady] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Jost:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; }

        .afp {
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
          min-height: 100vh;
        }

        .afp a:focus-visible,
        .afp button:focus-visible {
          outline: 3px solid var(--blue-lt);
          outline-offset: 3px;
        }

        @keyframes fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes floatTilt {
          0%,100% { transform: translateY(0) rotateY(0deg) rotateX(0deg); }
          50%     { transform: translateY(-12px) rotateY(7deg) rotateX(-4deg); }
        }

        /* ═══════ HERO ═══════ */
        .afp-hero {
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
        .afp-hero-svg {
          position: absolute;
          inset: 0; width: 100%; height: 100%;
          pointer-events: none;
        }

        .afp-hero-logo {
          position: absolute;
          top: 50%;
          left: 60%;
          transform: translate(-50%, -50%);
          z-index: 10;
          opacity: 0;
          perspective: 1000px;
        }
        .afp-hero-ready .afp-hero-logo { animation: fadeIn 0.9s ease 0.55s forwards; }
        .afp-hero-logo img {
          width: 480px;
          height: 640px;
          object-fit: contain;
          opacity: 0.8;
          filter: drop-shadow(0 0 32px rgba(94,125,255,0.35)) drop-shadow(0 10px 24px rgba(0,0,0,0.5));
          transform-style: preserve-3d;
          animation: floatTilt 5s ease-in-out 1.5s infinite;
        }
        @media(max-width:768px){
          .afp-hero-logo {
            left: auto;
            right: 3.5rem;
            top: 2.75rem;
            transform: none;
          }
          .afp-hero-logo img { width: 200px; height: 267px; }
        }

        .afp-hero-text {
          position: relative;
          z-index: 5;
          padding: 6.5rem 0 4rem 6rem;
          max-width: 540px;
          opacity: 0;
        }
        .afp-hero-ready .afp-hero-text { animation: fadeUp 0.8s ease 0.15s forwards; }
        @media(max-width:768px){ .afp-hero-text{padding:2rem 0 2rem 1.5rem;max-width:52vw;} }

        .afp-eyebrow {
          display: flex; align-items: center; gap: .75rem;
          font-size: .62rem; font-weight: 600;
          letter-spacing: .22em; text-transform: uppercase;
          color: var(--blue-lt); margin-bottom: 1.25rem;
        }
        .afp-eyebrow::before {
          content:''; display:inline-block;
          width:2rem; height:2px; background:var(--gold);
        }
        .afp-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3.5rem, 7vw, 6.5rem);
          font-weight: 700; line-height: .93;
          letter-spacing: -.02em; color: var(--ink);
          margin-bottom: 1.5rem;
        }
        .afp-hero-title .t-blue { color: var(--blue-lt); font-style: italic; }
        .afp-hero-title .t-gold { color: var(--gold-lt); }

        .afp-hero-body {
          font-size: 1rem;
          line-height: 1.75;
          color: var(--muted);
          font-weight: 400;
          max-width: 40ch;
          margin-bottom: 2rem;
        }

        .afp-hero-cta {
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
        .afp-hero-cta:hover { transform:translateY(-2px); box-shadow: 0 16px 32px -12px rgba(90,116,255,1); }

        .afp-hero-stats {
          position:relative;
          z-index:5;
          margin-top:auto;
          padding:2.5rem 6rem;
          display:flex;
          gap:0;
          border-top: 5px solid var(--border);
          background: linear-gradient(180deg, rgba(6,10,28,0), rgba(6,10,28,0.7));
          opacity:0;
        }
        .afp-hero-ready .afp-hero-stats { animation:fadeUp .7s ease 1s forwards; }
        @media(max-width:768px){ .afp-hero-stats{padding:2rem 1.5rem;flex-wrap:wrap;} }

        .afp-stat-item {
          padding: 0 3rem 0 0;
          margin-right: 3rem;
          border-right: 5px solid var(--border);
        }
        .afp-stat-item:last-child { border-right: none; margin-right: 0; }
        @media(max-width:768px){
          .afp-stat-item { padding: 0 1.5rem 0 0; margin-right: 1.5rem; }
        }

        .afp-stat-num {
          font-family:'Cormorant Garamond',serif;
          font-size:2.6rem;
          font-weight:700;
          color:var(--blue-lt);
          line-height:1;
          display:block;
        }
        .afp-stat-lbl {
          font-size:.7rem;
          font-weight:600;
          letter-spacing:.1em;
          text-transform:uppercase;
          color:var(--muted);
          display:block;
          margin-top:.25rem;
        }

        /* Angled divider */
        .afp-angle-divide {
          position: relative;
          height: 46px;
          overflow: hidden;
          background: var(--bg);
        }
        .afp-angle-divide::before {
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

        /* ═══════ AFFIRMATIONS BLOG ═══════ */
        .afp-body {
          position: relative;
          background: var(--bg-deep);
          padding: 4rem 6rem 6rem;
          overflow: hidden;
          border-bottom: 5px solid var(--border);
        }
        @media(max-width:768px){ .afp-body{ padding:3.5rem 1.5rem; } }

        .afp-body-svg {
          position: absolute;
          inset: 0; width:100%; height:100%; pointer-events:none;
        }

        .afp-body-inner {
          position: relative; z-index: 1;
          width: 100%;
        }

        .afp-sec-head {
          display: flex; align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 3rem; padding-bottom: 1.5rem;
          border-bottom: 5px solid var(--border);
        }
        .afp-sec-label {
          font-size: .62rem; font-weight: 600;
          letter-spacing: .22em; text-transform: uppercase;
          color: var(--blue-lt); display: flex; align-items: center;
          gap: .6rem; margin-bottom: .75rem;
        }
        .afp-sec-label::before {
          content:''; display:inline-block;
          width:1.75rem; height:2px; background:var(--gold);
        }
        .afp-sec-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.4rem; font-weight: 700;
          line-height: 1.1; color: var(--ink);
        }
        .afp-big-sym {
          font-family: 'Cormorant Garamond', serif;
          font-size: 5.5rem; font-weight: 700;
          color: #26357F; line-height: 1;
        }

        .afp-blog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3.5rem 2.5rem;
        }
        @media(max-width:1100px){ .afp-blog-grid{ grid-template-columns: repeat(2, 1fr); } }
        @media(max-width:700px){ .afp-blog-grid{ grid-template-columns: 1fr; } }

        .afp-post {
          background: transparent;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: .55rem;
        }
        .afp-post::before {
          content: '';
          width: 48px;
          height: 4px;
          background: var(--gold);
          margin-bottom: .6rem;
          transition: width .3s ease;
        }
        .afp-post:hover::before { width: 96px; }

        .afp-post-date {
          font-size: .95rem;
          font-weight: 400;
          color: var(--muted);
        }
        .afp-post-title {
          font-family: 'Jost', sans-serif;
          font-size: 1.5rem;
          font-weight: 500;
          color: var(--blue-lt);
          line-height: 1.25;
        }
        .afp-post-body {
          font-size: .96rem;
          line-height: 1.8;
          color: var(--muted);
          font-weight: 400;
        }
        .afp-post-ref {
          font-size: .72rem;
          font-weight: 600;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--gold-lt);
          margin-top: .25rem;
        }

        /* ═══════ SCRIPTURE STRIP ═══════ */
        .afp-strip {
          position: relative;
          background: var(--bg);
          padding: 3.5rem 6rem;
          display: flex; align-items: center; gap: 2rem;
          border-bottom: 5px solid var(--border);
          overflow: hidden;
        }
        @media(max-width:768px){ .afp-strip{ padding:2.5rem 1.5rem; flex-direction:column; gap:1rem; } }

        .afp-strip-svg {
          position: absolute;
          inset: 0; width:100%; height:100%; pointer-events:none;
        }

        .afp-strip-mark {
          font-family: 'Cormorant Garamond', serif;
          font-size: 5rem; color: #34449A;
          line-height: 1; flex-shrink: 0;
          position: relative; z-index: 1;
        }
        .afp-strip-text {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: clamp(1.05rem,1.8vw,1.4rem);
          color: var(--ink); line-height: 1.55;
          position: relative; z-index: 1;
        }
        .afp-strip-ref {
          display: block; margin-top: .5rem;
          font-family: 'Jost', sans-serif; font-style: normal;
          font-size: .64rem; font-weight: 600;
          letter-spacing: .16em; text-transform: uppercase;
          color: var(--gold-lt);
        }

        @media (prefers-reduced-motion: reduce) {
          .afp-hero-logo img { animation: none !important; }
          .afp-hero-ready .afp-hero-text,
          .afp-hero-ready .afp-hero-logo,
          .afp-hero-ready .afp-hero-stats { animation-duration: .01s !important; animation-delay: 0s !important; }
          .afp-post { transition: none; }
        }
      `}</style>

      <div className="afp">
        <Navbar />

        {/* ══ HERO ══ */}
        <section className={`afp-hero ${heroReady ? "afp-hero-ready" : ""}`}>
          <svg className="afp-hero-svg" viewBox="0 0 1440 780" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="afpRib" x1="0%" y1="0%" x2="100%" y2="0%">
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
              fill="url(#afpRib)"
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

          <div className="afp-hero-logo">
            <img
              src="/shadowangel.png"
              alt="Hour of Grace Believers Ministry International"
            />
          </div>

          <div className="afp-hero-text">
            <p className="afp-eyebrow">Hour of Grace Believers Ministry International</p>
            <h1 className="afp-hero-title">
              Daily<br />
              <span className="t-blue">Faith</span><br />
              <span className="t-gold">Affirmations</span>
            </h1>
            <p className="afp-hero-body">
              Words of encouragement and spiritual affirmations to uplift your soul
              and strengthen your faith each day.
            </p>
            <a href="#affirmations" className="afp-hero-cta">
              Read Affirmations
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>


        </section>

        <div className="afp-angle-divide" />

        {/* ══ AFFIRMATIONS BLOG ══ */}
        <section className="afp-body" id="affirmations">
          <svg className="afp-body-svg" viewBox="0 0 1440 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="afpBRib" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#5B76EC" stopOpacity="0.20" />
                <stop offset="100%" stopColor="#5B76EC" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path d="M-80 380 Q360 310 720 330 Q1080 350 1540 240 L1540 295 Q1080 405 720 385 Q360 365 -80 435 Z" fill="url(#afpBRib)" />
          </svg>

          <div className="afp-body-inner">
            <div className="afp-sec-head">
              <div>
                <p className="afp-sec-label">Words To Live By</p>
                <h2 className="afp-sec-title">Affirmations</h2>
              </div>
              <span className="afp-big-sym" aria-hidden="true">✦</span>
            </div>

            <div className="afp-blog-grid">
              {affirmations.map((a) => (
                <article className="afp-post" key={a.title}>
                  <h3 className="afp-post-title">{a.title}</h3>
                  <span className="afp-post-date">{a.date}</span>
                  <p className="afp-post-body">{a.body}</p>
                  <span className="afp-post-ref">{a.ref}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══ SCRIPTURE STRIP ══ */}
        <div className="afp-strip">
          <svg className="afp-strip-svg" viewBox="0 0 1440 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="afpSRib" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#5B76EC" stopOpacity="0.20" />
                <stop offset="100%" stopColor="#5B76EC" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path d="M-80 130 Q360 90 720 105 Q1080 120 1540 60 L1540 100 Q1080 160 720 145 Q360 130 -80 170 Z" fill="url(#afpSRib)" />
          </svg>
          <span className="afp-strip-mark" aria-hidden="true">"</span>
          <p className="afp-strip-text">
            Finally, brothers and sisters, whatever is true, whatever is noble, whatever is right —
            think about such things, and the God of peace will be with you.
            <span className="afp-strip-ref">Philippians 4:8 – 9</span>
          </p>
        </div>

        <Footer />
      </div>
    </>
  )
}