import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import useReveal from "../hooks/useReveal";
import Footer from "../components/Footer";
import "./Home.css";

const TICKER_WORDS = ["Breathe","Root","Restore","Align","Nourish","Release","Bloom","Heal","Soften","Awaken","Grow","Flow"];

export default function Home() {
  useReveal();
  const heroRef   = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);

  /* parallax mouse */
  useEffect(() => {
    const fn = e => {
      if (!heroRef.current) return;
      const r = heroRef.current.getBoundingClientRect();
      setMouse({ x:(e.clientX-r.left)/r.width-.5, y:(e.clientY-r.top)/r.height-.5 });
    };
    window.addEventListener("mousemove", fn);
    setTimeout(() => setLoaded(true), 100);
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  return (
    <main>
      {/* ── HERO ── */}
      <section className="hero" ref={heroRef}>
        {/* Animated blobs */}
        <div className="hero-blob b1" style={{ transform:`translate(${mouse.x*-30}px,${mouse.y*-20}px)` }} />
        <div className="hero-blob b2" style={{ transform:`translate(${mouse.x*20}px,${mouse.y*25}px)` }} />
        <div className="hero-blob b3" style={{ transform:`translate(${mouse.x*15}px,${mouse.y*-15}px)` }} />

        {/* Botanical SVG */}
        <div className="hero-botanical" style={{ transform:`translate(${mouse.x*10}px,${mouse.y*8}px)` }} aria-hidden>
          <svg viewBox="0 0 320 480" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M160 460 C160 460 160 200 160 80" stroke="#4A5E3A" strokeWidth="1.5" strokeDasharray="1000" style={{animation:"drawLine 3s ease forwards 0.5s",strokeDashoffset:1000}} />
            <path d="M160 280 C120 240 80 220 60 180" stroke="#4A5E3A" strokeWidth="1" strokeDasharray="1000" style={{animation:"drawLine 2s ease forwards 1s",strokeDashoffset:1000}} />
            <path d="M160 320 C200 275 240 260 265 215" stroke="#4A5E3A" strokeWidth="1" strokeDasharray="1000" style={{animation:"drawLine 2s ease forwards 1.3s",strokeDashoffset:1000}} />
            <path d="M160 220 C130 185 105 170 85 140" stroke="#4A5E3A" strokeWidth="1" strokeDasharray="1000" style={{animation:"drawLine 2s ease forwards 1.6s",strokeDashoffset:1000}} />
            <ellipse cx="60" cy="172" rx="28" ry="18" fill="#8FAF72" opacity=".5" style={{animation:"sway 5s ease-in-out infinite"}} transform="rotate(-30 60 172)" />
            <ellipse cx="265" cy="207" rx="30" ry="18" fill="#8FAF72" opacity=".45" style={{animation:"sway 6s ease-in-out infinite 1s"}} transform="rotate(25 265 207)" />
            <ellipse cx="85" cy="132" rx="22" ry="14" fill="#C27B55" opacity=".35" style={{animation:"sway 4s ease-in-out infinite .5s"}} transform="rotate(-15 85 132)" />
            <circle cx="160" cy="80" r="10" fill="#C27B55" opacity=".6" style={{animation:"pulse-soft 3s ease-in-out infinite"}} />
          </svg>
        </div>

        <div className={`hero-content ${loaded ? "loaded" : ""}`}>
          <span className="eyebrow reveal">Wellness Coaching · Nature-Rooted</span>
          <h1 className="hero-title reveal d1">
            Come back<br/><em>to yourself.</em>
          </h1>
          <p className="body-lg reveal d2" style={{maxWidth:"500px"}}>
            A sanctuary for women ready to slow down, reclaim their energy, and build a life 
            that actually feels good from the inside out.
          </p>
          <div className="hero-ctas reveal d3">
            <Link to="/booking" className="btn btn-fill"><span>Begin Your Journey</span></Link>
            <Link to="/about"   className="btn btn-ghost">Meet Your Coach</Link>
          </div>
        </div>

        {/* Floating image placeholder */}
        <div className="hero-image reveal from-right" style={{ transform:`translate(${mouse.x*-12}px,${mouse.y*-8}px)` }}>
          <div className="hero-img-frame">
            <div className="hero-img-inner">
              <span className="hero-emoji">🌿</span>
              <p className="hero-img-caption">Your space to breathe</p>
            </div>
            <div className="hero-img-tag">
              <span>✦</span> Al Ain, UAE · Worldwide
            </div>
          </div>
          <div className="hero-img-ring" />
        </div>

        <div className="hero-scroll-hint">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="ticker-strip">
        <div className="ticker-track">
          {[...TICKER_WORDS,...TICKER_WORDS].map((w,i)=>(
            <span key={i}><span className="ticker-dot">✦</span>{w}</span>
          ))}
        </div>
      </div>

      {/* ── INTRO ── */}
      <section className="section intro-section">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-text">
              <span className="eyebrow reveal">What We Do</span>
              <h2 className="heading-lg reveal d1">
                Rooted wellness<br/>for the <em style={{color:"var(--clay)",fontStyle:"italic"}}>whole</em> of you.
              </h2>
              <div className="divider-leaf reveal d2"><span>🌿</span></div>
              <p className="body-lg reveal d3">
                Our work goes beneath the surface. Together we explore the patterns, beliefs, 
                and habits keeping you stuck — and build practices that restore balance, 
                spark joy, and help you live with purpose.
              </p>
              <p className="body-md reveal d4" style={{marginTop:"1rem"}}>
                Blending somatic awareness, mindfulness, and positive psychology, 
                every session is tailored entirely to <em>you</em>.
              </p>
              <Link to="/approach" className="btn btn-ghost reveal d5" style={{marginTop:"2rem",display:"inline-flex"}}>
                Explore the Approach
              </Link>
            </div>
            <div className="intro-cards">
              {[
                { n:"01", title:"Mind",    desc:"Quiet the inner critic. Cultivate clarity, focus, and a peaceful relationship with your thoughts.", icon:"🧠" },
                { n:"02", title:"Body",    desc:"Come home to your body. Reconnect through breath, movement, and somatic practices that actually feel good.", icon:"🌸" },
                { n:"03", title:"Spirit",  desc:"Find your deeper why. Align your values, purpose, and daily life into one coherent, meaningful whole.", icon:"✨" },
              ].map((c,i)=>(
                <div className={`intro-card reveal d${i+2}`} key={c.n}>
                  <div className="intro-card-num">{c.n}</div>
                  <span className="intro-card-icon">{c.icon}</span>
                  <h3 className="heading-md">{c.title}</h3>
                  <p className="body-md">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="section services-preview">
        <div className="container">
          <div style={{textAlign:"center",marginBottom:"4rem"}}>
            <span className="eyebrow reveal">How We Work</span>
            <h2 className="heading-lg reveal d1">Choose your path<br/>to <em style={{fontStyle:"italic",color:"var(--clay)"}}>flourishing.</em></h2>
          </div>
          <div className="services-grid">
            {[
              { emoji:"🌱", title:"1:1 Coaching",       desc:"Deep, personalised work. Weekly sessions tailored entirely around your life, goals, and pace.", link:"/services", color:"var(--moss)" },
              { emoji:"🍃", title:"Group Circles",       desc:"Intimate group coaching in a held, supportive space. Learn alongside kindred souls.", link:"/services", color:"var(--clay)" },
              { emoji:"🌾", title:"Immersive Retreat",   desc:"Step away, breathe deeply, and reconnect. Half-day and full-day retreat experiences.", link:"/services", color:"var(--clay-dark)" },
              { emoji:"📿", title:"Digital Programme",   desc:"A self-paced journey through my signature framework. Learn on your own timeline.", link:"/services", color:"var(--moss-mid)" },
            ].map((s,i)=>(
              <Link to={s.link} key={s.title} className={`service-card reveal d${i+1}`} style={{"--accent":s.color}}>
                <div className="sc-accent" />
                <span className="sc-emoji">{s.emoji}</span>
                <h3 className="heading-md">{s.title}</h3>
                <p className="body-md">{s.desc}</p>
                <div className="sc-arrow">Explore →</div>
              </Link>
            ))}
          </div>
          <div style={{textAlign:"center",marginTop:"3.5rem"}} className="reveal">
            <Link to="/services" className="btn btn-outline">View All Services</Link>
          </div>
        </div>
      </section>

      {/* ── QUOTE BANNER ── */}
      <section className="quote-banner">
        <div className="qb-bg" />
        <div className="container qb-inner reveal">
          <div className="qb-leaf" aria-hidden>🌿</div>
          <blockquote className="qb-text">
            "You don't have to earn rest. You don't have to justify stillness.<br/>
            <em>You just have to choose it.</em>"
          </blockquote>
          <cite className="qb-cite">— Solace & Roots Philosophy</cite>
        </div>
      </section>

      {/* ── TESTIMONIAL SNIPPET ── */}
      <section className="section testi-snippet">
        <div className="container">
          <div style={{textAlign:"center",marginBottom:"3.5rem"}}>
            <span className="eyebrow reveal">Real Transformations</span>
            <h2 className="heading-lg reveal d1">Words from<br/>the community.</h2>
          </div>
          <div className="testi-strip">
            {[
              { q:"Working with this coach changed my relationship with my own body. I feel like I've come home.", name:"Sara M.", tag:"1:1 Coaching" },
              { q:"I came burnt out and left with a toolbox I actually use. The retreat was life-changing.", name:"Leila H.", tag:"Immersive Retreat" },
              { q:"I finally understand why I keep repeating the same patterns — and how to break them.", name:"Dana R.", tag:"Group Circle" },
            ].map((t,i)=>(
              <div className={`testi-card reveal d${i+1}`} key={t.name}>
                <div className="tc-quote">"</div>
                <p className="tc-text">{t.q}</p>
                <div className="tc-footer">
                  <div className="tc-avatar">{t.name[0]}</div>
                  <div><strong>{t.name}</strong><span>{t.tag}</span></div>
                </div>
              </div>
            ))}
          </div>
          <div style={{textAlign:"center",marginTop:"3rem"}} className="reveal">
            <Link to="/testimonials" className="btn btn-ghost" style={{display:"inline-flex"}}>Read All Stories</Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="section cta-banner">
        <div className="container">
          <div className="cta-card reveal scale-in">
            <div className="cta-orb cta-orb1" />
            <div className="cta-orb cta-orb2" />
            <span className="cta-leaf" aria-hidden>🌿</span>
            <h2 className="heading-lg" style={{color:"white",marginBottom:"1rem"}}>
              Ready to begin<br/><em style={{fontStyle:"italic",color:"var(--clay-light)"}}>your story?</em>
            </h2>
            <p style={{color:"rgba(245,237,224,.75)",fontSize:"1.05rem",lineHeight:1.8,marginBottom:"2.5rem",maxWidth:"500px",margin:"0 auto 2.5rem"}}>
              Book a free 30-minute discovery call and let's explore what's possible for you.
            </p>
            <div style={{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap"}}>
              <Link to="/booking" className="btn btn-fill"><span>Book Discovery Call</span></Link>
              <Link to="/pricing" className="btn btn-outline" style={{borderColor:"rgba(255,255,255,.4)",color:"white"}}>View Pricing</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
