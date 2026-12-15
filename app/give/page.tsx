"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/Footer";
import { Smartphone, Building2 } from "lucide-react";

export default function GivePage() {
  const [heroReady, setHeroReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  const givingCategories = [
    { img: "/mission work.webp", label: "Ministry & Outreach" },
    { img: "/comm support.webp", label: "Community Support" },
    { img: "/giveee.jpg", label: "Building & Facilities" },
    { img: "/education support.webp", label: "Education Programs" },
  ];

  useEffect(() => {
    const timer = window.setTimeout(() => setHeroReady(true), 100);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setReduceMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (!isMobile || reduceMotion) return;

    const interval = window.setInterval(() => {
      setActiveSlide((previous) => (previous + 1) % givingCategories.length);
    }, 3500);

    return () => window.clearInterval(interval);
  }, [isMobile, reduceMotion, givingCategories.length]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');

        .gp,
        .gp * {
          box-sizing: border-box;
        }

        .gp {
          --teal: #025573;
          --teal-dark: #013d54;
          --teal-soft: #eaf2f3;
          --gold: #bf9d5e;
          --gold-light: #d8bd88;
          --ink: #252b2d;
          --muted: #687477;
          --paper: #fbfaf7;
          --white: #ffffff;
          --line: #e5e8e5;

          min-height: 100vh;
          overflow: hidden;
          color: var(--ink);
          background: var(--paper);
          font-family: "DM Sans", sans-serif;
        }

        .gp button:focus-visible,
        .gp a:focus-visible {
          outline: 3px solid var(--gold);
          outline-offset: 4px;
        }

        .gp-hero {
          position: relative;
          isolation: isolate;
          padding: 5.5rem 7vw 4.5rem;
          background:
            radial-gradient(ellipse at 88% 10%, rgba(191,157,94,.13), transparent 34%),
            linear-gradient(115deg, #f7f6f1 0%, #fff 62%, #edf3f2 100%);
          border-bottom: 1px solid var(--line);
        }

        .gp-hero::after {
          content: "";
          position: absolute;
          z-index: -1;
          width: 290px;
          height: 290px;
          right: 7%;
          bottom: -145px;
          border: 1px solid rgba(191,157,94,.25);
          border-radius: 50%;
          box-shadow: 0 0 0 24px rgba(191,157,94,.035), 0 0 0 48px rgba(191,157,94,.025);
        }

        .gp-hero-inner {
          max-width: 760px;
          opacity: 0;
        }

        .gp-hero-ready .gp-hero-inner {
          animation: gpFadeUp .7s ease .08s forwards;
        }

        @keyframes gpFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .gp-eyebrow,
        .gp-sec-eyebrow {
          display: flex;
          align-items: center;
          gap: .7rem;
          margin: 0 0 1rem;
          color: var(--teal);
          font-size: .68rem;
          font-weight: 700;
          letter-spacing: .17em;
          line-height: 1.5;
          text-transform: uppercase;
        }

        .gp-eyebrow::before {
          content: "";
          width: 30px;
          height: 2px;
          flex: 0 0 30px;
          background: var(--gold);
        }

        .gp-hero-title {
          max-width: 700px;
          margin: 0 0 1.1rem;
          color: var(--teal-dark);
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(2.7rem, 6vw, 5rem);
          font-weight: 500;
          letter-spacing: -.035em;
          line-height: 1.08;
        }

        .gp-hero-title .t-gold {
          color: var(--gold);
          font-style: italic;
        }

        .gp-hero-body {
          max-width: 570px;
          margin: 0;
          color: var(--muted);
          font-size: 1.02rem;
          line-height: 1.85;
        }

        .gp-strip {
          position: relative;
          padding: 1.45rem 7vw;
          background: var(--teal);
          text-align: center;
        }

        .gp-strip::before,
        .gp-strip::after {
          content: "";
          position: absolute;
          top: 50%;
          width: 35px;
          height: 1px;
          background: rgba(216,189,136,.8);
        }

        .gp-strip::before { left: 3%; }
        .gp-strip::after { right: 3%; }

        .gp-strip-text {
          max-width: 1000px;
          margin: 0 auto;
          color: rgba(255,255,255,.95);
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(.98rem, 1.7vw, 1.2rem);
          font-style: italic;
          line-height: 1.7;
        }

        .gp-strip-text span {
          display: inline-block;
          margin-left: .7rem;
          color: var(--gold-light);
          font-family: "DM Sans", sans-serif;
          font-size: .68rem;
          font-style: normal;
          font-weight: 700;
          letter-spacing: .12em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .gp-body {
          padding: 5rem 7vw 6rem;
          background: var(--paper);
        }

        .gp-body-inner {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
        }

        .gp-sec-eyebrow {
          margin-bottom: .45rem;
          color: var(--gold);
        }

        .gp-sec-title {
          margin: 0 0 1.8rem;
          color: var(--teal-dark);
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(1.8rem, 3vw, 2.35rem);
          font-weight: 500;
          letter-spacing: -.02em;
        }

        .gp-impact-section {
          margin-bottom: 5rem;
        }

        .gp-cat-row {
          overflow: hidden;
          margin: 0 0 1rem;
        }

        .gp-cat-track {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.4rem;
        }

        .gp-cat-item {
          min-width: 0;
          overflow: hidden;
          background: var(--white);
          border: 1px solid var(--line);
          border-radius: 3px;
          box-shadow: 0 8px 24px rgba(20,48,55,.045);
          transition: transform .3s ease, box-shadow .3s ease;
        }

        .gp-cat-item:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 32px rgba(20,48,55,.10);
        }

        .gp-cat-img {
          display: block;
          width: 100%;
          aspect-ratio: 5 / 4;
          object-fit: cover;
          background: #e8ece9;
          transition: transform .5s ease;
        }

        .gp-cat-item:hover .gp-cat-img {
          transform: scale(1.035);
        }

        .gp-cat-label {
          min-height: 66px;
          display: flex;
          align-items: center;
          margin: 0;
          padding: 1rem 1.1rem;
          color: var(--teal);
          font-size: 1rem;
          font-weight: 600;
          line-height: 1.4;
        }

        .gp-cat-dots {
          display: none;
          justify-content: center;
          gap: .25rem;
          margin: .8rem 0 0;
        }

        .gp-cat-dot {
          display: inline-flex;
          width: 34px;
          height: 34px;
          align-items: center;
          justify-content: center;
          padding: 0;
          border: 0;
          background: transparent;
          cursor: pointer;
        }

        .gp-cat-dot::before {
          content: "";
          width: 7px;
          height: 7px;
          border-radius: 10px;
          background: #c5cfcc;
          transition: width .25s ease, background .25s ease;
        }

        .gp-cat-dot.active::before {
          width: 19px;
          background: var(--gold);
        }

        .gp-payment-section {
          padding: 2.4rem;
          background: var(--white);
          border: 1px solid var(--line);
          border-top: 3px solid var(--gold);
          box-shadow: 0 12px 35px rgba(20,48,55,.045);
        }

        .gp-pay-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 2.5rem;
        }

        .gp-pay-card {
          min-width: 0;
          padding: .4rem 0 .2rem;
        }

        .gp-pay-card + .gp-pay-card {
          padding-left: 2.5rem;
          border-left: 1px solid var(--line);
        }

        .gp-pay-heading {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: .65rem;
          margin: 0 0 1.5rem;
          padding-bottom: 1rem;
          color: var(--teal);
          border-bottom: 1px solid var(--line);
          font-family: "Playfair Display", Georgia, serif;
          font-size: 1.45rem;
          font-weight: 500;
        }

        .gp-pay-heading svg {
          width: 20px;
          height: 20px;
          color: var(--gold);
          flex-shrink: 0;
        }

        .ringing-badge {
          display: inline-flex;
          align-items: center;
          gap: .45rem;
          margin-left: auto;
          padding: .3rem .65rem;
          color: #38684e;
          background: #edf5ef;
          border-radius: 30px;
          font-family: "DM Sans", sans-serif;
          font-size: .65rem;
          font-weight: 700;
          letter-spacing: .06em;
          text-transform: uppercase;
        }

        .ringing-badge::before {
          content: "";
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4d9367;
        }

        .gp-pay-row-label {
          margin: 0 0 .35rem;
          color: var(--muted);
          font-size: .7rem;
          font-weight: 700;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .gp-pay-value {
          margin: 0 0 .45rem;
          color: var(--teal-dark);
          font-size: clamp(1.2rem, 2.5vw, 1.65rem);
          font-weight: 700;
          letter-spacing: .015em;
          overflow-wrap: anywhere;
        }

        .gp-pay-line {
          margin: 0 0 1.25rem;
          color: var(--ink);
          font-size: 1.05rem;
          font-weight: 600;
        }

        .gp-pay-sub {
          margin: 0 0 1.2rem;
          color: var(--muted);
          font-size: .88rem;
          line-height: 1.5;
        }

        .gp-ref-note {
          margin: 2rem 0 0;
          padding: 1rem 1.2rem;
          color: var(--muted);
          background: #f7f5ef;
          border-left: 3px solid var(--gold);
          font-size: .9rem;
          line-height: 1.8;
        }

        .gp-ref-note em {
          color: var(--teal);
          font-style: normal;
          font-weight: 700;
        }

        @media (max-width: 900px) {
          .gp-hero { padding: 4.5rem 5vw 3.5rem; }
          .gp-body { padding: 4rem 5vw 5rem; }
          .gp-cat-track { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .gp-cat-img { aspect-ratio: 16 / 10; }
        }

        @media (max-width: 640px) {
          .gp-hero { padding: 3.5rem 1.35rem 3rem; }
          .gp-hero::after {
            width: 180px;
            height: 180px;
            right: -75px;
            bottom: -90px;
          }
          .gp-hero-title { font-size: clamp(2.5rem, 12vw, 3.5rem); }
          .gp-hero-body { font-size: .95rem; }
          .gp-strip { padding: 1.2rem 1.35rem; }
          .gp-strip::before,
          .gp-strip::after { display: none; }
          .gp-strip-text span { display: block; margin: .55rem 0 0; }
          .gp-body { padding: 3.2rem 1.25rem 4rem; }
          .gp-impact-section { margin-bottom: 3.5rem; }
          .gp-cat-track {
            display: flex;
            gap: 0;
            transition: transform .6s cubic-bezier(.65, 0, .35, 1);
          }
          .gp-cat-item {
            flex: 0 0 100%;
            max-width: 100%;
          }
          .gp-cat-img { aspect-ratio: 16 / 9; }
          .gp-cat-label { min-height: 60px; }
          .gp-cat-dots { display: flex; }
          .gp-payment-section { padding: 1.5rem 1.2rem; }
          .gp-pay-grid { grid-template-columns: 1fr; gap: 1.7rem; }
          .gp-pay-card + .gp-pay-card {
            padding: 1.6rem 0 0;
            border-top: 1px solid var(--line);
            border-left: 0;
          }
          .gp-pay-heading { font-size: 1.3rem; }
          .gp-ref-note { margin-top: 1.5rem; }
        }

        @media (prefers-reduced-motion: reduce) {
          .gp-hero-inner { opacity: 1; animation: none !important; }
          .gp-cat-track,
          .gp-cat-item,
          .gp-cat-img { transition: none !important; }
          .gp-cat-item:hover { transform: none; }
        }
      `}</style>

      <div className={`gp ${heroReady ? "gp-hero-ready" : ""}`}>
        <Navbar />

        <section className="gp-hero">
          <div className="gp-hero-inner">
            <p className="gp-eyebrow">
              Hour of Grace Believers Ministry International
            </p>
            <h1 className="gp-hero-title">
              Give With a <span className="t-gold">Cheerful Heart</span>
            </h1>
            <p className="gp-hero-body">
              Your generosity fuels the mission — supporting worship, outreach,
              and the work of God&apos;s Kingdom in our community and beyond.
            </p>
          </div>
        </section>

        <div className="gp-strip">
          <p className="gp-strip-text">
            &quot;Each of you should give what you have decided in your heart to
            give, not reluctantly or under compulsion, for God loves a cheerful
            giver.&quot;
            <span>2 Corinthians 9:7</span>
          </p>
        </div>

        <section className="gp-body">
          <div className="gp-body-inner">
            <div className="gp-impact-section">
              <p className="gp-sec-eyebrow">Impact</p>
              <h2 className="gp-sec-title">Where Your Gift Goes</h2>

              <div className="gp-cat-row">
                <div
                  className="gp-cat-track"
                  style={{
                    transform: isMobile
                      ? `translateX(-${activeSlide * 100}%)`
                      : "none",
                  }}
                >
                  {givingCategories.map(({ img, label }) => (
                    <div key={label} className="gp-cat-item">
                      <img src={img} alt={label} className="gp-cat-img" />
                      <p className="gp-cat-label">{label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="gp-cat-dots" aria-label="Giving categories">
                {givingCategories.map((category, index) => (
                  <button
                    key={category.label}
                    type="button"
                    aria-label={`Show ${category.label}`}
                    aria-current={index === activeSlide ? "true" : undefined}
                    onClick={() => setActiveSlide(index)}
                    className={`gp-cat-dot ${
                      index === activeSlide ? "active" : ""
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="gp-sec-eyebrow">Payment Details</p>
              <h2 className="gp-sec-title">Make a Donation</h2>

              <div className="gp-payment-section">
                <div className="gp-pay-grid">
                  <div className="gp-pay-card">
                    <p className="gp-pay-heading">
                      <Smartphone size={20} aria-hidden="true" />
                      Mobile Money
                      <span className="ringing-badge">Active</span>
                    </p>
                    <p className="gp-pay-row-label">Phone Number</p>
                    <p className="gp-pay-value">0246 819 964</p>
                    <p className="gp-pay-sub">Apostle Prince Ofosu Hene</p>
                  </div>

                  <div className="gp-pay-card">
                    <p className="gp-pay-heading">
                      <Building2 size={20} aria-hidden="true" />
                      Bank Transfer
                    </p>
                    <p className="gp-pay-row-label">Bank</p>
                    <p className="gp-pay-line">Stanbic Bank</p>
                    <p className="gp-pay-row-label">Account Number</p>
                    <p className="gp-pay-value">9040002232337</p>
                    <p className="gp-pay-sub">Prince Ofosu Hene</p>
                  </div>
                </div>

                <p className="gp-ref-note">
                  Please include the donation type in your reference — e.g.{" "}
                  <em>Tithe</em>, <em>Offering</em>, <em>Building Fund</em>, or{" "}
                  <em>Missions</em>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
