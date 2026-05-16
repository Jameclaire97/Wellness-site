import useReveal from "../hooks/useReveal";
import Footer from "../components/Footer";
import "./PageShared.css";

const testimonials = [
  { name:"Sara M.", tag:"1:1 Coaching · 6 months", stars:5, q:"Working with this coach changed my relationship with my own body. I came in feeling completely disconnected and depleted. I left feeling like I'd found my way home. I finally understand what rest truly means — and I'm no longer afraid to take it." },
  { name:"Leila H.", tag:"Immersive Retreat", stars:5, q:"The retreat was one of the most beautiful days of my adult life. I wasn't expecting to cry — or to laugh so deeply. Something unlocked in me that I'd been trying to force open for years." },
  { name:"Dana R.", tag:"Group Coaching Circle", stars:5, q:"I finally understand why I keep repeating the same patterns — and how to break them. The group container was so safe and so powerful. I found my people here." },
  { name:"Mona K.", tag:"1:1 Coaching · 3 months", stars:5, q:"I was deeply sceptical of coaching. I'm a scientist — I need evidence. What convinced me was the results. My sleep improved, my anxiety dropped, and I started actually enjoying my life again." },
  { name:"Farah J.", tag:"The Roots Programme", stars:5, q:"The digital programme fit perfectly into my life as a working mum. I did the modules at 5am before anyone woke up. Eight weeks later, I feel like a different woman. A more honest, more peaceful version of myself." },
  { name:"Yasmin T.", tag:"1:1 Coaching · 12 months", stars:5, q:"A year of working together has been the best investment I've ever made — in myself. Not in a course, not in things. In my actual inner life. I feel grounded in a way I've never felt before." },
  { name:"Ola B.", tag:"Clarity Session", stars:5, q:"I only had one session and it gave me more direction than six months of therapy. Not that therapy isn't valuable — but this was action-oriented in a way that really suited me." },
  { name:"Hala N.", tag:"Group Coaching Circle", stars:5, q:"What I didn't expect was how much I'd get from hearing other women's stories. The group made me feel so much less alone in my struggles. I thought I was the only one." },
  { name:"Rana S.", tag:"Corporate Workshop", stars:5, q:"We brought the workshop to our whole team and the feedback was extraordinary. People said it was the first time they'd felt truly seen at work. Truly transformative for our culture." },
];

export default function Testimonials() {
  useReveal();
  return (
    <main>
      <section className="page-hero testi-hero">
        <div className="ph-bg" />
        <div className="ph-content reveal">
          <span className="eyebrow" style={{color:"var(--clay-light)"}}>Real Stories</span>
          <h1 className="heading-xl" style={{color:"white"}}>Voices from<br/><em style={{fontStyle:"italic",color:"var(--clay-light)"}}>the community.</em></h1>
        </div>
        <div className="ph-wave"><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0,50 C400,0 1040,80 1440,30 L1440,80 L0,80 Z" fill="var(--linen)"/></svg></div>
      </section>

      <section className="section" style={{background:"var(--linen)"}}>
        <div className="container">
          <div style={{textAlign:"center",marginBottom:"4rem"}}>
            <span className="eyebrow reveal">What They Say</span>
            <h2 className="heading-lg reveal d1">Stories of<br/><em style={{fontStyle:"italic",color:"var(--clay)"}}>real transformation.</em></h2>
            <p className="body-md reveal d2" style={{maxWidth:"480px",margin:"1.5rem auto 0"}}>Every journey is different. Every story is real. These are women who chose to begin.</p>
          </div>

          <div className="testi-masonry">
            {testimonials.map((t,i)=>(
              <div className={`testi-item reveal d${(i%4)+1}`} key={t.name}>
                <div className="ti-stars">{"★".repeat(t.stars)}</div>
                <p className="ti-text">"{t.q}"</p>
                <div className="ti-author">
                  <div className="ti-avatar">{t.name[0]}</div>
                  <div>
                    <span className="ti-name">{t.name}</span>
                    <span className="ti-tag">{t.tag}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{background:"var(--sand)",padding:"6rem 0",textAlign:"center"}}>
        <div className="container reveal">
          <span style={{fontSize:"3rem",display:"block",marginBottom:"1rem",animation:"sway 5s ease-in-out infinite"}}>🌿</span>
          <h2 className="heading-lg" style={{marginBottom:"1rem"}}>Your story is<br/><em style={{fontStyle:"italic",color:"var(--clay)"}}>waiting to be written.</em></h2>
          <p className="body-md" style={{maxWidth:"440px",margin:"0 auto 2.5rem"}}>Start with a free, no-pressure discovery call.</p>
          <a href="/booking" className="btn btn-fill"><span>Begin Your Journey</span></a>
        </div>
      </section>

      <Footer/>
    </main>
  );
}
