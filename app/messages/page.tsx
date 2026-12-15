"use client";

import React, { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import Footer from '@/components/Footer'
import { Play, Pause, Volume2, VolumeX, Headphones } from 'lucide-react'

interface MediaFile {
  id: string
  title: string
  type: 'audio' | 'video'
  url: string
  duration: string
  thumbnail?: string
}

const sampleMediaFiles: MediaFile[] = [
  { id: '1', title: 'How to Fight for Your Faith', type: 'audio', url: '/audio/how to fight for your faith.mp3', duration: '45:32' },
  { id: '2', title: 'How to Overcome', type: 'audio', url: '/audio/how to overcome.mp3', duration: '32:15' },
  { id: '3', title: 'Ministry of the Holy Spirit', type: 'audio', url: '/audio/ministry of the holy spirit.mp3', duration: '28:47' },
  { id: '4', title: 'Power', type: 'audio', url: '/audio/power.mp3', duration: '52:18' },
  { id: '5', title: 'Sunday Church Service 30-11-2025', type: 'audio', url: '/audio/SUNDAY CHURCH SERVICE 30-11-2025 hgbmi.mp3', duration: '60:00' },
  { id: '6', title: 'How to Live a Victorious Life Over Demons', type: 'audio', url: '/audio/HOW TO LIVE A VICTORIOUS LIFE OVER DEMONS 28-09-2025 hgbmi.mp3', duration: '45:00' },
  { id: '7', title: 'The Way to Success', type: 'audio', url: '/audio/THE WAY TO SUCCESS 19-10-2025 hgbmi.mp3', duration: '40:00' },
  { id: '8', title: 'Three Major Things to Establish Your Faith', type: 'audio', url: '/audio/THREE MAJOR THINGS TO ESTABLISH YOUR FAITH 21-09-2025 hgbmi.mp3', duration: '50:00' },
  { id: '9', title: 'The Perseverance of Faith', type: 'audio', url: '/audio/THE PERSEVERANCE OF FAITH 23-11-2025 hgbmi.mp3', duration: '55:00' },
]

// Simple inline Telegram brand icon (lucide-react has no Telegram icon)
function TelegramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M21.94 3.64c.26.19.4.51.36.83l-2.66 15.4c-.09.53-.65.83-1.14.62l-4.6-1.9-2.32 2.28c-.28.28-.72.28-1.02.02-.15-.13-.24-.32-.24-.52l.02-3.86 8.06-7.7c.13-.13.02-.36-.16-.32L7.9 13.4l-3.98-1.24c-.55-.17-.6-.94-.07-1.18L20.9 3.5c.34-.15.75-.1 1.04.14z" />
    </svg>
  )
}

export default function MessagesPage() {
  const [playingId, setPlayingId] = useState<string | null>(null)
  const [isMuted, setIsMuted]     = useState(false)
  const [heroReady, setHeroReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 100)
    return () => clearTimeout(t)
  }, [])

  const togglePlay = (id: string) => setPlayingId(playingId === id ? null : id)
  const toggleMute = () => setIsMuted(!isMuted)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

        .mp {
          --blue: #025573;
          --blue-hv: #036b8e;
          --blue-lt: #e8f2f5;
          --blue-dk: #023d53;
          --gold: #bf9d5e;
          --gold-lt: #d9bd86;
          --bg: #ffffff;
          --bg-deep: #f5f7f7;
          --surface: #ffffff;
          --surface-2: #f7f9f9;
          --ink: #212326;
          --muted: #69757a;
          --line: #e2e8e9;
          background: var(--bg);
          color: var(--ink);
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
        }
        .mp * { box-sizing: border-box; }
        .mp a:focus-visible, .mp button:focus-visible { outline: 3px solid var(--gold); outline-offset: 3px; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pulse { 0%,100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.12); opacity: .65; } }

        .mp-hero {
          position: relative; width: 100%; min-height: 570px; overflow: hidden;
          display: flex; flex-direction: column; justify-content: center;
          background: linear-gradient(112deg, #f8faf9 0%, #eef4f4 58%, #e5eff1 100%);
        }
        .mp-hero::after { content: ''; position: absolute; width: 560px; height: 560px; border: 1px solid rgba(2,85,115,.13); border-radius: 50%; right: 7%; top: 50%; transform: translateY(-50%); box-shadow: 0 0 0 42px rgba(2,85,115,.025), 0 0 0 84px rgba(2,85,115,.02); }
        .mp-hero-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; opacity: .35; }
        .mp-hero-text { position: relative; z-index: 5; padding: 7rem 7vw 6rem; max-width: 760px; opacity: 0; }
        .mp-hero-ready .mp-hero-text { animation: fadeUp .8s ease .12s forwards; }
        .mp-eyebrow, .mp-sec-label { display: flex; align-items: center; gap: .75rem; font-size: .68rem; font-weight: 700; letter-spacing: .17em; text-transform: uppercase; color: var(--blue); margin: 0 0 1.3rem; }
        .mp-eyebrow::before, .mp-sec-label::before { content: ''; display: inline-block; width: 2rem; height: 2px; background: var(--gold); }
        .mp-hero-title { font-family: 'Playfair Display', serif; font-size: clamp(3.5rem, 7.5vw, 6.7rem); font-weight: 600; line-height: .98; letter-spacing: -.035em; color: var(--ink); margin: 0 0 1.6rem; }
        .mp-hero-title .t-blue { color: var(--blue); font-style: italic; }
        .mp-hero-title .t-gold { color: var(--gold); }
        .mp-hero-body { font-size: 1.04rem; line-height: 1.85; color: var(--muted); font-weight: 400; max-width: 48ch; margin: 0 0 2rem; }
        .mp-hero-actions { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }
        .mp-mute-btn, .mp-telegram-btn { display: inline-flex; align-items: center; justify-content: center; gap: .65rem; min-height: 49px; padding: .85rem 1.55rem; border-radius: 2px; font-size: .73rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; cursor: pointer; transition: transform .2s, background .2s, color .2s, box-shadow .2s; text-decoration: none; }
        .mp-mute-btn { background: var(--blue); color: #fff; border: 1px solid var(--blue); box-shadow: 0 9px 22px rgba(2,85,115,.15); }
        .mp-mute-btn:hover { background: var(--blue-dk); transform: translateY(-2px); }
        .mp-telegram-btn { background: transparent; color: var(--blue); border: 1px solid var(--gold); }
        .mp-telegram-btn:hover { background: var(--gold); color: #fff; transform: translateY(-2px); }
        .mp-hero-deco { position: absolute; right: 13%; top: 50%; transform: translateY(-50%); z-index: 3; opacity: 0; display: flex; flex-direction: column; align-items: center; gap: 1rem; }
        .mp-hero-ready .mp-hero-deco { animation: fadeIn 1s ease .55s forwards; }
        .mp-hero-deco-icon { color: rgba(2,85,115,.38); display: block; }
        .mp-hero-deco-label { font-size: .68rem; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--blue); }
        @media(max-width:900px) { .mp-hero-deco { display: none; } .mp-hero::after { right: -28%; opacity: .6; } }
        @media(max-width:768px) { .mp-hero { min-height: 520px; } .mp-hero-text { padding: 6rem 1.5rem 4rem; max-width: 95vw; } .mp-hero-title { font-size: clamp(3.2rem, 14vw, 5rem); } }

        .mp-telegram-banner { position: relative; background: var(--blue); border-top: 3px solid var(--gold); border-bottom: 1px solid rgba(255,255,255,.18); padding: 2.35rem 7vw; }
        .mp-telegram-banner-inner { display: flex; align-items: center; gap: 1.5rem; max-width: 1240px; margin: 0 auto; }
        .mp-telegram-banner-icon { flex-shrink: 0; width: 54px; height: 54px; border-radius: 50%; background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.45); display: flex; align-items: center; justify-content: center; color: #fff; }
        .mp-telegram-banner-text { flex: 1; }
        .mp-telegram-banner-title { font-family: 'Playfair Display', serif; font-size: 1.55rem; font-weight: 600; color: #fff; margin: 0 0 .35rem; }
        .mp-telegram-banner-body { font-size: .92rem; font-weight: 400; line-height: 1.7; color: rgba(255,255,255,.82); max-width: 58ch; margin: 0; }
        .mp-telegram-banner .mp-telegram-btn { flex-shrink: 0; border-color: var(--gold-lt); color: var(--blue-dk); background: var(--gold-lt); }
        .mp-telegram-banner .mp-telegram-btn:hover { background: #fff; border-color: #fff; color: var(--blue); }
        @media(max-width:768px) { .mp-telegram-banner { padding: 2rem 1.5rem; } .mp-telegram-banner-inner { flex-direction: column; align-items: flex-start; gap: 1.1rem; } .mp-telegram-banner .mp-telegram-btn { width: 100%; } }

        .mp-grid-section { position: relative; background: var(--bg-deep); padding: 5.5rem 7vw 6.5rem; overflow: hidden; }
        .mp-grid-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; opacity: .5; }
        .mp-grid-inner { position: relative; z-index: 1; max-width: 1320px; margin: 0 auto; }
        .mp-section-head { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 2.8rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--line); }
        .mp-sec-label { margin-bottom: .75rem; }
        .mp-sec-title { font-family: 'Playfair Display', serif; font-size: clamp(2.2rem, 4vw, 3.2rem); font-weight: 600; line-height: 1.1; color: var(--ink); margin: 0; }
        .mp-big-num { font-family: 'Playfair Display', serif; font-size: 5rem; font-weight: 600; color: rgba(2,85,115,.18); line-height: 1; }
        .mp-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 3rem 2rem; }
        @media(max-width:950px) { .mp-grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 2.5rem 1.5rem; } }
        @media(max-width:600px) { .mp-grid-section { padding: 3.5rem 1.25rem 4.5rem; } .mp-grid { grid-template-columns: 1fr; gap: 2.5rem; } .mp-big-num { font-size: 3.5rem; } }
        .mp-card { background: transparent; display: flex; flex-direction: column; position: relative; min-width: 0; }
        .mp-card-thumb { position: relative; aspect-ratio: 16/9; background-image: url('/father.jpg'); background-size: cover; background-position: center; flex-shrink: 0; overflow: hidden; box-shadow: 0 12px 30px rgba(25,48,55,.09); transition: filter .25s, transform .25s; }
        .mp-card:hover .mp-card-thumb { filter: brightness(1.04); transform: translateY(-3px); }
        .mp-card-thumb-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,30,42,.06), rgba(0,30,42,.4)); transition: background .25s; }
        .mp-card:hover .mp-card-thumb-overlay { background: linear-gradient(180deg, rgba(0,30,42,.02), rgba(2,85,115,.28)); }
        .mp-card-play { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 2; cursor: pointer; border: none; background: none; }
        .mp-play-circle { width: 66px; height: 66px; border-radius: 50%; background: rgba(255,255,255,.12); border: 2px solid #fff; display: flex; align-items: center; justify-content: center; transition: background .2s, transform .2s, border-color .2s; backdrop-filter: blur(5px); }
        .mp-card-play:hover .mp-play-circle { background: var(--blue); border-color: #fff; transform: scale(1.08); }
        .mp-play-circle svg { color: #fff; }
        .mp-playing-badge { position: absolute; top: .75rem; left: .75rem; z-index: 3; background: var(--gold); color: #fff; font-size: .62rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; padding: .4rem .7rem; border-radius: 2px; display: flex; align-items: center; gap: .45rem; }
        .mp-playing-dot { width: 6px; height: 6px; border-radius: 50%; background: #fff; animation: pulse 1s ease-in-out infinite; }
        .mp-duration-badge { position: absolute; bottom: .75rem; right: .75rem; z-index: 3; background: rgba(20,35,40,.78); color: #fff; font-size: .7rem; font-weight: 600; padding: .3rem .65rem; border-radius: 2px; backdrop-filter: blur(4px); }
        .mp-card-body { padding: 1.15rem 0 0; flex: 1; display: flex; flex-direction: column; }
        .mp-card-index { font-family: 'Playfair Display', serif; font-size: 1.4rem; font-weight: 600; color: var(--gold); line-height: 1; margin: 0 0 .6rem; }
        .mp-card-title { font-family: 'Playfair Display', serif; font-size: 1.35rem; font-weight: 600; color: var(--blue); line-height: 1.3; margin: 0 0 .6rem; flex: 1; }
        .mp-card-meta { display: flex; align-items: center; justify-content: flex-start; gap: 1rem; font-size: .86rem; color: var(--muted); font-weight: 500; margin-top: .2rem; }
        .mp-card-type { display: flex; align-items: center; gap: .4rem; color: var(--muted); text-transform: capitalize; }
        .mp-audio-wrap { margin-top: 1rem; padding: 1rem; background: #fff; border: 1px solid var(--line); box-shadow: 0 8px 22px rgba(25,48,55,.05); }
        .mp-audio-wrap audio { width: 100%; height: 42px; accent-color: var(--blue); }
        .mp-empty { text-align: center; padding: 5rem 2rem; color: var(--muted); }
        .mp-empty-icon { font-size: 4rem; margin-bottom: 1rem; opacity: .55; color: var(--blue); }
        .mp-empty-title { font-family: 'Playfair Display', serif; font-size: 2rem; font-weight: 600; color: var(--ink); margin: 0 0 .5rem; }
        .mp-empty p { color: var(--muted); }
        @media(prefers-reduced-motion:reduce) { .mp-playing-dot { animation: none !important; } .mp-hero-ready .mp-hero-text, .mp-hero-ready .mp-hero-deco { animation-duration: .01s !important; animation-delay: 0s !important; } .mp-card, .mp-play-circle, .mp-card-thumb { transition: none; } }
        `}</style>

      <div className="mp">
        <Navbar />

        {/* ══ HERO ══ */}
        <section className={`mp-hero ${heroReady ? "mp-hero-ready" : ""}`}>

          {/* Blue curved ribbon — same shape as About & Events */}
          <svg
            className="mp-hero-svg"
            viewBox="0 0 1440 580"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mpRib" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#5B76EC" />
                <stop offset="40%"  stopColor="#3A4FD8" />
                <stop offset="100%" stopColor="#141E78" />
              </linearGradient>
            </defs>
            <path
              d="
                M -100 460
                Q  160 385,  420 345
                Q  660 310,  870 268
                Q 1080 228, 1300 168
                L 1540 100
                L 1540 158
                L 1305 224
                Q 1085 282, 875 325
                Q 665 368, 430 406
                Q  170 448, -100 522
                Z
              "
              fill="url(#mpRib)"
            />
            {/* Sheen */}
            <path
              d="
                M -100 460
                Q  160 385,  420 345
                Q  660 310,  870 268
                Q 1080 228, 1300 168
                L 1540 100 L 1540 118
                L 1302 185 Q 1082 245, 872 288
                Q 662 330, 422 368
                Q  162 408, -100 478 Z
              "
              fill="rgba(255,255,255,0.16)"
            />
          </svg>

          {/* Decorative headphones icon */}
          <div className="mp-hero-deco" aria-hidden="true">
            <Headphones className="mp-hero-deco-icon" size={160} strokeWidth={0.8} />
            <span className="mp-hero-deco-label">Sermons</span>
          </div>

          {/* Text */}
          <div className="mp-hero-text">
            <p className="mp-eyebrow">Hour of Grace Believers Ministry International</p>
            <h1 className="mp-hero-title">
              Audio<br />
              <span className="t-blue">Messages</span><br />
              <span className="t-gold">&amp; Sermons</span>
            </h1>
            <p className="mp-hero-body">
              Listen to inspiring sermons and teachings from our church community.
              Click on any message to start listening.
            </p>
            <div className="mp-hero-actions">
              <button className="mp-mute-btn" onClick={toggleMute} aria-pressed={isMuted}>
                {isMuted
                  ? <><VolumeX size={16} aria-hidden="true" /> Unmute All</>
                  : <><Volume2 size={16} aria-hidden="true" /> Mute All</>
                }
              </button>
            </div>
          </div>
        </section>

        {/* ══ TELEGRAM CALLOUT ══ */}
        <section className="mp-telegram-banner">
          <div className="mp-telegram-banner-inner">
            <div className="mp-telegram-banner-icon">
              <TelegramIcon size={26} />
            </div>
            <div className="mp-telegram-banner-text">
              <p className="mp-telegram-banner-title">More Messages on Telegram</p>
              <p className="mp-telegram-banner-body">
                Our full library of sermons and teachings is shared regularly on Telegram.
                Join our channel to stay updated with every new message.
              </p>
            </div>
            <a
              href="https://t.me/HGBMIGH"
              target="_blank"
              rel="noopener noreferrer"
              className="mp-telegram-btn"
              aria-label="Join our Telegram channel"
            >
              <TelegramIcon size={16} /> Join Our Telegram
            </a>
          </div>
        </section>

        {/* ══ GRID ══ */}
        <section className="mp-grid-section">

          {/* Subtle ribbon echo */}
          <svg
            className="mp-grid-svg"
            viewBox="0 0 1440 500"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mpGRib" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#5B76EC" stopOpacity="0.20" />
                <stop offset="100%" stopColor="#5B76EC" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path d="M-80 380 Q360 310 720 330 Q1080 350 1540 240 L1540 295 Q1080 405 720 385 Q360 365 -80 435 Z" fill="url(#mpGRib)" />
          </svg>

          <div className="mp-grid-inner">
            <div className="mp-section-head">
              <div>
                <p className="mp-sec-label">Library</p>
                <h2 className="mp-sec-title">All Messages</h2>
              </div>
              <span className="mp-big-num" aria-label={`${sampleMediaFiles.length} messages`}>
                {String(sampleMediaFiles.length).padStart(2, '0')}
              </span>
            </div>

            {sampleMediaFiles.length > 0 ? (
              <div className="mp-grid">
                {sampleMediaFiles.map((file) => (
                  <div key={file.id} className="mp-card">

                    {/* Thumbnail / play */}
                    <div className="mp-card-thumb">
                      <div className="mp-card-thumb-overlay" />

                      {playingId === file.id && (
                        <div className="mp-playing-badge">
                          <span className="mp-playing-dot" />
                          Now Playing
                        </div>
                      )}

                      <span className="mp-duration-badge">{file.duration}</span>

                      <button
                        className="mp-card-play"
                        onClick={() => togglePlay(file.id)}
                        aria-label={`${playingId === file.id ? "Pause" : "Play"} ${file.title}`}
                      >
                        <span className="mp-play-circle">
                          {playingId === file.id
                            ? <Pause size={22} />
                            : <Play  size={22} style={{ marginLeft: 3 }} />
                          }
                        </span>
                      </button>
                    </div>

                    {/* Body */}
                    <div className="mp-card-body">
                      <p className="mp-card-title">{file.title}</p>
                      <div className="mp-card-meta">
                        <span className="mp-card-type">
                          <Headphones size={13} aria-hidden="true" />
                          {file.type}
                        </span>
                        <span>{file.duration}</span>
                      </div>

                      {/* Audio player — expands when playing */}
                      {playingId === file.id && (
                        <div className="mp-audio-wrap">
                          <audio
                            controls
                            autoPlay
                            muted={isMuted}
                            onEnded={() => setPlayingId(null)}
                          >
                            <source src={file.url} type="audio/mpeg" />
                            Your browser does not support the audio element.
                          </audio>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mp-empty">
                <div className="mp-empty-icon">
                  <Headphones size={64} strokeWidth={1} />
                </div>
                <p className="mp-empty-title">No Messages Yet</p>
                <p>Check back soon for new sermons and media content.</p>
              </div>
            )}
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}