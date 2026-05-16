import useReveal from "../hooks/useReveal";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import "./PageShared.css";

const plans = [
  {
    label:"Starter",
    name:"Clarity Session",
    price:"$197",
    period:"one-time",
    desc:"A single 90-minute deep-dive. Perfect for getting unstuck or gaining perspective on one area of your life.",
    features:["90-min 1:1 Zoom session","Pre-session intake form","Session recording","Written action plan","7-day follow-up check-in"],
  },
  {
    label:"Most Loved",
    name:"Roots Journey",
    price:"$497",
    period:"/ month",
    desc:"Our signature 1:1 coaching programme. For women ready to do the deep work and build lasting change.",
    features:["4 x 60-min weekly sessions","Personalised wellness roadmap","WhatsApp support between sessions","Monthly progress review","Access to resource library","Emergency session option"],
    featured:true,
    tag:"Best Value",
  },
  {
    label:"Deep Dive",
    name:"Transformation Year",
    price:"$397",
    period:"/ month (12-mo)",
    desc:"A full year of sustained support, with everything in Roots Journey plus quarterly retreats and deeper accountability.",
    features:["Everything in Roots Journey","2 x quarterly in-person/virtual retreat days","Priority scheduling","Quarterly vision-setting sessions","Annual progress portfolio","Invitation to alumni circle"],
  },
  {
    label:"Community",
    name:"Group Circle",
    price:"$197",
    period:"/ month",
    desc:"Intimate group coaching with 6–8 women. Powerful, supportive, and more accessible.",
    features:["Weekly 90-min group Zoom","Monthly private 1:1 call","Private community platform","Monthly themed workbook","Guest practitioner sessions"],
  },
  {
    label:"Self-Paced",
    name:"Roots Digital",
    price:"$297",
    period:"one-time",
    desc:"The complete 8-week programme at your own pace. Lifetime access.",
    features:["8 learning modules","30+ practices","Private audio meditations","Community forum access","Lifetime access","Optional integration call add-on"],
  },
  {
    label:"Retreat",
    name:"Immersive Day",
    price:"$350",
    period:"per person",
    desc:"A full-day curated retreat experience. Transformative. Nourishing. Unforgettable.",
    features:["Full-day 6hr or Half-day 3hr","Movement & breathwork","Guided journaling","Nourishing meals/snacks","Outdoor nature sessions","Takeaway resource pack"],
  },
];

export default function Pricing() {
  useReveal();
  return (
    <main>
      <section className="page-hero pricing-hero">
        <div className="ph-bg" />
        <div className="ph-content reveal">
          <span className="eyebrow" style={{color:"var(--clay-light)"}}>Pricing</span>
          <h1 className="heading-xl" style={{color:"white"}}>Invest in the<br/><em style={{fontStyle:"italic",color:"var(--clay-light)"}}>life you want.</em></h1>
        </div>
        <div className="ph-wave"><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0,50 C400,0 1040,80 1440,30 L1440,80 L0,80 Z" fill="var(--linen)"/></svg></div>
      </section>

      <section className="section" style={{background:"var(--linen)"}}>
        <div className="container">
          <div style={{textAlign:"center",marginBottom:"4rem"}}>
            <span className="eyebrow reveal">Transparent Pricing</span>
            <h2 className="heading-lg reveal d1">Every investment<br/>includes my <em style={{fontStyle:"italic",color:"var(--clay)"}}>full presence.</em></h2>
            <p className="body-md reveal d2" style={{maxWidth:"540px",margin:"1.5rem auto 0"}}>Not sure which is right for you? Book a free call — we'll find the perfect fit together. Payment plans available.</p>
          </div>

          <div className="pricing-grid">
            {plans.map((p,i)=>(
              <div className={`price-card reveal d${(i%3)+1} ${p.featured?"featured":""}`} key={p.name}>
                {p.tag && <span className="pc-tag">{p.tag}</span>}
                <span className="pc-label">{p.label}</span>
                <h3 className="pc-name">{p.name}</h3>
                <div style={{margin:"1rem 0"}}>
                  <span className="pc-price">{p.price}</span>
                  <span className="pc-period">{p.period}</span>
                </div>
                <p className="pc-desc">{p.desc}</p>
                <ul className="pc-features">
                  {p.features.map(f=><li key={f}>{f}</li>)}
                </ul>
                <Link to="/booking" className={`btn ${p.featured?"btn-fill":"btn-outline"}`} style={{width:"100%",justifyContent:"center"}}>
                  {p.featured ? <span>Get Started</span> : "Book a Call"}
                </Link>
              </div>
            ))}
          </div>

          <div className="pricing-note reveal" style={{textAlign:"center",marginTop:"4rem",padding:"2.5rem",background:"var(--sand)",border:"1px solid rgba(194,123,85,.15)"}}>
            <span style={{fontSize:"2rem",display:"block",marginBottom:"1rem"}}>🌿</span>
            <h3 className="heading-md" style={{marginBottom:".75rem"}}>Payment plans available</h3>
            <p className="body-md" style={{maxWidth:"520px",margin:"0 auto"}}>
              I believe wellness should be accessible. If finances are a barrier, please reach out — 
              we can explore payment plans or sliding scale options on a case-by-case basis.
            </p>
          </div>
        </div>
      </section>

      <Footer/>
    </main>
  );
}
