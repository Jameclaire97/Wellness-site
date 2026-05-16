import useReveal from "../hooks/useReveal";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import "./PageShared.css";
import "./ApproachExtra.css";

const steps = [
  { n:"01", title:"Root — Discover Your Foundation", desc:"We begin by getting honest about where you are. Not where you think you should be, not where you used to be — where you actually are right now. We explore your patterns, your nervous system, your history, and your deepest values. This is the grounding phase. Everything else grows from here.", icon:"🌱" },
  { n:"02", title:"Breathe — Create Space & Safety", desc:"Before any real change can happen, you need to feel safe enough to change. We use breathwork, somatic practices, and mindfulness to regulate your nervous system and create a genuine sense of inner spaciousness. This is often where the most profound shifts begin — subtly, quietly.", icon:"🌬️" },
  { n:"03", title:"Nourish — Build New Patterns", desc:"Now we begin designing practices that actually work for your life — not some idealised version of it. We introduce small, sustainable rituals for body, mind, and spirit. We troubleshoot. We celebrate. We adjust. We make room for real life, including the messy parts.", icon:"🌸" },
  { n:"04", title:"Bloom — Integrate & Embody", desc:"The final phase is about integration — bringing everything we've cultivated into the full expression of your life. You'll emerge from our work with a deep understanding of yourself, a toolkit of practices, and — most importantly — an unshakeable trust in your own inner wisdom.", icon:"🌺" },
];

const tools = [
  { icon:"🧘", t:"Mindfulness & Meditation",  d:"Bringing present-moment awareness into every area of your life." },
  { icon:"🌬️", t:"Breathwork",                d:"Using the breath to regulate, heal, and access deeper states of awareness." },
  { icon:"🪵",  t:"Somatic Practices",         d:"Working with the body's intelligence — sensations, movement, posture." },
  { icon:"📓", t:"Reflective Journaling",      d:"Writing as a tool for clarity, processing, and self-discovery." },
  { icon:"🌿",  t:"Nature Therapy",            d:"Drawing on nature's wisdom, rhythms, and restorative power." },
  { icon:"🧠", t:"Positive Psychology",        d:"Science-backed practices to cultivate wellbeing, strength, and meaning." },
];

export default function Approach() {
  useReveal();
  return (
    <main>
      <section className="page-hero approach-hero">
        <div className="ph-bg" />
        <div className="ph-content reveal">
          <span className="eyebrow" style={{color:"var(--clay-light)"}}>My Approach</span>
          <h1 className="heading-xl" style={{color:"white"}}>The way<br/><em style={{fontStyle:"italic",color:"var(--clay-light)"}}>we work.</em></h1>
        </div>
        <div className="ph-wave"><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0,50 C400,0 1040,80 1440,30 L1440,80 L0,80 Z" fill="var(--linen)"/></svg></div>
      </section>

      {/* PHILOSOPHY */}
      <section className="section" style={{background:"var(--linen)"}}>
        <div className="container">
          <div className="two-col" style={{alignItems:"center"}}>
            <div>
              <span className="eyebrow reveal">Philosophy</span>
              <h2 className="heading-lg reveal d1">Slow is not<br/><em style={{fontStyle:"italic",color:"var(--clay)"}}>the opposite of progress.</em></h2>
              <div className="divider-leaf reveal d2"><span>🌿</span></div>
              <p className="body-lg reveal d3">
                In a world that worships speed, choosing slowness is a radical act. 
                My approach is intentionally unhurried — because lasting transformation 
                doesn't happen in a weekend. It happens in the small, committed moments: 
                the morning practice, the honest conversation, the pause before reacting.
              </p>
              <p className="body-md reveal d4" style={{marginTop:"1rem"}}>
                I don't offer quick fixes. I offer deep roots. And deep roots hold 
                when the storms come — because they always do.
              </p>
            </div>
            <div className="approach-visual reveal from-right">
              <div className="av-ring av-ring-1"><span>🌿</span></div>
              <div className="av-ring av-ring-2"><span>🌸</span></div>
              <div className="av-center">
                <span style={{fontSize:"4rem"}}>✦</span>
                <p style={{fontFamily:"'Fraunces',serif",fontSize:".95rem",fontStyle:"italic",color:"rgba(245,237,224,.8)",marginTop:".5rem"}}>The work</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FRAMEWORK */}
      <section className="section" style={{background:"var(--sand)"}}>
        <div className="container">
          <div style={{maxWidth:"600px",marginBottom:"4rem"}}>
            <span className="eyebrow reveal">The Framework</span>
            <h2 className="heading-lg reveal d1">Root · Breathe · Nourish · Bloom</h2>
            <p className="body-md reveal d2" style={{marginTop:"1rem"}}>
              A four-phase framework developed from years of practice, study, and 
              lived experience. Flexible enough to honour your unique journey. 
              Structured enough to create real momentum.
            </p>
          </div>
          <div className="steps-list">
            {steps.map((s,i)=>(
              <div className={`step-item reveal d${i%3+1}`} key={s.n}>
                <div className="step-num">{s.n}</div>
                <div className="step-body">
                  <h3><span style={{marginRight:".5rem"}}>{s.icon}</span>{s.title}</h3>
                  <p className="body-md">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="section" style={{background:"var(--bark)"}}>
        <div className="container">
          <div style={{textAlign:"center",marginBottom:"3.5rem"}}>
            <span className="eyebrow reveal" style={{color:"var(--clay-light)"}}>The Toolkit</span>
            <h2 className="heading-lg reveal d1" style={{color:"var(--sand)"}}>Practices I weave<br/>through our work.</h2>
          </div>
          <div className="tools-grid">
            {tools.map((t,i)=>(
              <div className={`tool-card reveal d${i%4+1}`} key={t.t}>
                <span className="tool-icon">{t.icon}</span>
                <h4 className="tool-title">{t.t}</h4>
                <p className="tool-desc">{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{background:"var(--linen)",padding:"6rem 0",textAlign:"center"}}>
        <div className="container reveal">
          <h2 className="heading-lg" style={{marginBottom:"1.5rem"}}>Does this feel<br/>like <em style={{fontStyle:"italic",color:"var(--clay)"}}>the right fit?</em></h2>
          <p className="body-md" style={{maxWidth:"440px",margin:"0 auto 2.5rem"}}>Start with a free discovery call and let's explore if we're aligned.</p>
          <Link to="/booking" className="btn btn-fill"><span>Book Your Free Call</span></Link>
        </div>
      </section>

      <Footer/>
    </main>
  );
}
