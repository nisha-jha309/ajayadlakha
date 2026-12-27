import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { publicCmsApi } from '@/services/publicCmsApi';
import { WORK_ITEMS } from './workData';
import './WorkDetails.css';

// Preserved static content from frontend/workDetail.html until backend/CMS is connected.
const STATIC_DETAIL = {
  heading: 'Cinema in Real Life — The Chicago International Film Festival',
  overview:
    'For its 62nd edition, the Chicago International Film Festival launched "Cinema in Real Life," celebrating the shared emotional experience only a movie theater can create. Brought to life with a trailer voiced by Oscar winner Dame Helen Mirren and stark black-and-white audience portraits across OOH, the campaign invites audiences to experience stories the way they were meant to be felt: together, in real time.',
  capability: 'Advertising, Brand, and Content',
  team: 'Ogilvy Chicago',
  videoPoster:
    'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=85',
  videoSrc:
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  posters: [
    {
      src: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=900&q=85',
      alt: 'Cinema in Real Life — OOH Poster 1',
    },
    {
      src: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=900&q=85',
      alt: 'Cinema in Real Life — OOH Poster 2',
    },
    {
      src: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=900&q=85',
      alt: 'Cinema in Real Life — OOH Poster 3',
    },
  ],
  billboard: {
    src: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1800&q=85',
    alt: 'Cinema in Real Life — Wide Billboard',
  },
  portraits: [
    {
      src: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?auto=format&fit=crop&w=1200&q=85',
      alt: 'Cinema in Real Life — Audience Portrait 1',
    },
    {
      src: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1200&q=85',
      alt: 'Cinema in Real Life — Audience Portrait 2',
    },
  ],
};

const KNOWN_SLUGS = new Set([
  'cinema-in-real-life',
  ...WORK_ITEMS.map((item) => item.slug),
]);

export default function WorkDetails() {
  const { slug } = useParams();
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'not-found' | 'error'
  const [project, setProject] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [infoOpen, setInfoOpen] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);
  const videoRef = useRef(null);

  useDocumentTitle(project ? project.heading : 'Case Study — Work');

  useEffect(() => {
    let active = true;
    setInfoOpen(false);
    setVideoStarted(false);

    async function loadProject() {
      // 1. Try live published CMS project first
      const res = await publicCmsApi.getWorkBySlug(slug);
      if (!active) return;

      if (res?.item) {
        const w = res.item;
        setProject({
          heading: w.heading || `${w.title} — ${w.client}`,
          overview: w.overview || STATIC_DETAIL.overview,
          capability: w.capability || STATIC_DETAIL.capability,
          team: w.team || STATIC_DETAIL.team,
          videoPoster: w.videoPoster || STATIC_DETAIL.videoPoster,
          videoSrc: w.videoSrc || STATIC_DETAIL.videoSrc,
          posters: w.posters?.length ? w.posters : STATIC_DETAIL.posters,
          billboard: w.billboard?.src ? w.billboard : STATIC_DETAIL.billboard,
          portraits: w.portraits?.length
            ? w.portraits
            : STATIC_DETAIL.portraits,
        });
        setStatus('ready');
        return;
      }

      // 2. Graceful fallback to preserved static detail content for known slugs
      if (!slug || !KNOWN_SLUGS.has(slug)) {
        setProject(null);
        setStatus('not-found');
        return;
      }

      setProject(STATIC_DETAIL);
      setStatus('ready');
    }

    loadProject();

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!infoOpen) return;

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setInfoOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [infoOpen]);

  function handlePlayVideo() {
    setVideoStarted(true);
    const video = videoRef.current;
    if (video) {
      video.play();
    }
  }

  function handleOverlayKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handlePlayVideo();
    }
  }

  if (status === 'loading') {
    return (
      <div className="work-detail">
        <div className="detail-state">
          <p>Loading case study…</p>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="work-detail">
        <div className="detail-state">
          <div className="eyebrow">Error</div>
          <h1 className="project-heading">Unable to load case study.</h1>
          <p>{errorMessage}</p>
          <Link to="/work" className="btn">
            Back to Our Work
          </Link>
        </div>
      </div>
    );
  }

  if (status === 'not-found' || !project) {
    return (
      <div className="work-detail">
        <div className="detail-state">
          <div className="eyebrow">Not Found</div>
          <h1 className="project-heading">Case study not found.</h1>
          <p>
            No project matched <code>{slug}</code>.
          </p>
          <Link to="/work" className="btn">
            Back to Our Work
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="work-detail">
      {/* 1. Top Bar */}
      <div className="detail-header">
        <Link to="/work" className="back-link" aria-label="Back to Our Work">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="11 18 5 12 11 6" />
          </svg>
          <span>Our Work</span>
        </Link>

        <h1 className="project-heading">{project.heading}</h1>

        <button
          type="button"
          className="info-toggle"
          aria-expanded={infoOpen}
          aria-controls="infoPanel"
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <span>Info</span>
          <span className="info-toggle__icon" aria-hidden="true">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            >
              <line x1="7" y1="1" x2="7" y2="13" />
              <line x1="1" y1="7" x2="13" y2="7" />
            </svg>
          </span>
        </button>
      </div>

      {/* 2. Inline Expandable Info Panel */}
      <section
        className={`info-panel${infoOpen ? ' is-open' : ''}`}
        id="infoPanel"
        aria-hidden={!infoOpen}
      >
        <div className="info-panel__inner">
          <div className="info-panel__grid">
            <div className="info-col">
              <div className="info-col__label">Overview</div>
              <p className="info-col__text">{project.overview}</p>
            </div>

            <div className="info-col">
              <div className="info-col__label">Capability</div>
              <p className="info-col__text">{project.capability}</p>
            </div>

            <div className="info-col">
              <div className="info-col__label">Team</div>
              <p className="info-col__text">{project.team}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stacked Campaign Media (Hero Trailer + Multi-Column OOH / Photography) */}
      <section className="media-stack" aria-label="Campaign Media">
        {/* Hero Trailer Video */}
        <div className="media-video-wrap">
          <video
            ref={videoRef}
            poster={project.videoPoster}
            playsInline
            preload="metadata"
            controls={videoStarted}
            onEnded={() => setVideoStarted(false)}
          >
            <source src={project.videoSrc} type="video/mp4" />
          </video>

          <div
            className={`video-play-overlay${videoStarted ? ' is-hidden' : ''}`}
            role="button"
            tabIndex={0}
            aria-label="Play video"
            onClick={handlePlayVideo}
            onKeyDown={handleOverlayKeyDown}
          >
            <div className="play-ring">
              <svg
                viewBox="0 0 24 24"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <polygon points="8 5 19 12 8 19 8 5" />
              </svg>
            </div>
          </div>
        </div>

        {/* 3-Column OOH Posters Row */}
        <div className="media-row media-row--3">
          {project.posters.map((poster) => (
            <div className="media-tile media-tile--portrait" key={poster.alt}>
              <img src={poster.src} alt={poster.alt} loading="lazy" />
            </div>
          ))}
        </div>

        {/* Full-Width Campaign Billboard / Key Visual */}
        <div className="media-row media-row--1">
          <div className="media-tile media-tile--wide">
            <img
              src={project.billboard.src}
              alt={project.billboard.alt}
              loading="lazy"
            />
          </div>
        </div>

        {/* 2-Column Audience Photography Row */}
        <div className="media-row media-row--2">
          {project.portraits.map((portrait) => (
            <div className="media-tile media-tile--landscape" key={portrait.alt}>
              <img src={portrait.src} alt={portrait.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
