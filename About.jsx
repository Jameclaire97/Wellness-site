import useReveal from "../hooks/useReveal";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import "./PageShared.css";

export default function About() {
  useReveal();
  return (
    <main>
      <section className="page-hero about-hero">
        <div className="ph-bg" />
        <div className="ph-content reveal">
          <span className="eyebrow" style={{color:"var(--clay-light)"}}>About the Coach</span>
          <h1 className="heading-xl" style={{color:"white"}}>The hands<br/><em style={{fontStyle:"italic",color:"var(--clay-light)"}}>behind the work.</em></h1>
        </div>
        <div className="ph-wave"><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0,50 C400,0 1040,80 1440,30 L1440,80 L0,80 Z" fill="var(--linen)"/></svg></div>
      </section>

      {/* INTRO */}
      <section className="section" style={{background:"var(--linen)"}}>
        <div className="container">
          <div className="two-col">
            <div className="portrait-col reveal from-left">
              <div className="portrait-blob">
                <span style={{fontSize:"7rem"}}>🌿</span>
                <p className="portrait-caption">Certified Wellness Coach<br/>& Mindfulness Practitioner</p>
              </div>
              <div className="portrait-badges">
                {["ICF Certified","10+ Years","500+ Clients","Mindfulness Teacher"].map(b=>(
                  <span className="badge" key={b}>{b}</span>
                ))}
              </div>
            </div>
            <div className="text-col">
              <span className="eyebrow reveal">My Story</span>
              <h2 className="heading-lg reveal d1">I didn't find wellness.<br/><em style={{fontStyle:"italic",color:"var(--clay)"}}>I had to rebuild it.</em></h2>
              <div className="divider-leaf reveal d2"><span>🌿</span></div>
              <p className="body-lg reveal d3">
                Years ago, I was running on empty — a high-achieving, quietly depleted woman who had forgotten 
                what it felt like to truly rest. My body was sending signals I wasn't listening to. My soul was 
                whispering things I didn't have the stillness to hear.
              </p>
              <p className="body-md reveal d4" style={{marginTop:"1rem"}}>
                That burnout became my greatest teacher. It led me to somatic practices, mindfulness, and 
                the deep, slow work of understanding my own patterns — and it ultimately led me here: 
                to supporting other women in making the same journey home to themselves.
              </p>
              <p className="body-md reveal d5" style={{marginTop:"1rem"}}>
                I hold certifications in Integrative Wellness Coaching (ICF Accredited), Mindfulness-Based 
                Stress Reduction (MBSR), Somatic Experiencing, and Positive Psychology. But more than 
                any credential — I bring lived experience, deep empathy, and an unwavering belief in 
                your capacity to heal and grow.
              </p>
              <Link to="/booking" className="btn btn-fill reveal d6" style={{marginTop:"2rem",display:"inline-flex"}}>
                <span>Work With Me</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section" style={{background:"var(--sand)"}}>
        <div className="container">
          <div style={{textAlign:"center",marginBottom:"4rem"}}>
            <span className="eyebrow reveal">What I Believe</span>
            <h2 className="heading-lg reveal d1">Guiding values that<br/>shape every session.</h2>
          </div>
          <div className="values-grid">
            {[
              { icon:"🌱", v:"You are not broken.", sub:"You are in process. Healing is not linear, and every step — even backwards — is data, not failure." },
              { icon:"🤍", v:"Slowness is medicine.", sub:"In a world addicted to speed, choosing to slow down is a radical and powerful act of self-respect." },
              { icon:"🌍", v:"The body knows.", sub:"We often carry our answers in our bodies long before our minds catch up. We learn to listen." },
              { icon:"🔓", v:"Safety enables growth.", sub:"You can only stretch as far as you feel safe. Creating genuine safety in the coaching space is my first priority." },
              { icon:"🌊", v:"Nature is a teacher.", sub:"I draw deeply from nature's rhythms — cycles, seasons, roots, and flow — to inform and enrich our work." },
              { icon:"🪴", v:"Consistency over intensity.", sub:"Small, sustainable practices create lasting change. We don't chase dramatic breakthroughs — we build them, slowly." },
            ].map((v,i)=>(
              <div className={`value-tile reveal d${(i%3)+2}`} key={v.v}>
                <span className="vt-icon">{v.icon}</span>
                <h3 className="vt-title">{v.v}</h3>
                <p className="body-md">{v.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="section" style={{background:"var(--bark)",color:"white"}}>
        <div className="container">
          <div style={{textAlign:"center",marginBottom:"3.5rem"}}>
            <span className="eyebrow reveal" style={{color:"var(--clay-light)"}}>Credentials</span>
            <h2 className="heading-lg reveal d1" style={{color:"var(--sand)"}}>Training & Qualifications</h2>
          </div>
          <div className="creds-grid">
            {[
              { icon:"🎓", c:"ICF Certified Coach (PCC)", inst:"International Coaching Federation" },
              { icon:"🧘", c:"Mindfulness-Based Stress Reduction", inst:"MBSR — Certified Practitioner" },
              { icon:"🌿", c:"Somatic Experiencing Practitioner", inst:"SE International" },
              { icon:"🧠", c:"Positive Psychology Certification", inst:"CAPP — University of East London" },
              { icon:"🌸", c:"Breathwork Facilitator", inst:"Oxygen Advantage Certified" },
              { icon:"🪴", c:"Holistic Nutrition Basics", inst:"Institute for Integrative Nutrition" },
            ].map((c,i)=>(
              <div className={`cred-card reveal d${i%4+1}`} key={c.c}>
                <span className="cred-icon">{c.icon}</span>
                <strong className="cred-title">{c.c}</strong>
                <span className="cred-inst">{c.inst}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer/>
    </main>
  );
}
