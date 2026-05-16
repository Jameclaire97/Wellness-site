import useReveal from "../hooks/useReveal";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import "./PageShared.css";
import "./ServicesExtra.css";

const services = [
  {
    emoji:"🌱", title:"1:1 Wellness Coaching",
    tag:"Most Popular", featured:true,
    desc:"Our deepest, most personalised offering. We meet weekly (or bi-weekly) for 60 minutes to explore what's keeping you stuck, what lights you up, and how to build sustainable wellness into the fabric of your life.",
    includes:["Weekly 60-min sessions via Zoom or in-person","Personalised wellness roadmap","Between-session WhatsApp support","Curated resource library access","Monthly progress review","Emergency session option"],
    duration:"3, 6, or 12 months",
  },
  {
    emoji:"🍃", title:"Group Coaching Circles",
    desc:"An intimate container for 6–8 women to grow together. Monthly themes, weekly check-ins, and the magic of witnessing and being witnessed by others on a similar path.",
    includes:["Weekly 90-min group Zoom sessions","Private community platform","Monthly 1:1 check-in call","Themed monthly workbooks","Guest practitioners (breathwork, yoga)"],
    duration:"3-month cohorts",
  },
  {
    emoji:"🌾", title:"Immersive Day Retreat",
    desc:"Step out of your routine and step into yourself. A carefully curated full-day or half-day experience in a nature setting, blending movement, mindfulness, journaling, and connection.",
    includes:["Full-day (6hr) or Half-day (3hr) format","Movement & breathwork sessions","Guided journaling & reflection","Nourishing meals or snacks","Outdoor nature immersion","Takeaway practices & resource pack"],
    duration:"Single day / half day",
  },
  {
    emoji:"📿", title:"The Roots Digital Programme",
    desc:"A self-paced 8-week online journey through my signature framework. Perfect if you want to begin your wellness journey with flexibility, at your own rhythm.",
    includes:["8 beautifully designed learning modules","30+ practices: breath, somatic, journaling","Private audio meditations","Lifetime access to materials","Community forum","Optional 1:1 integration call"],
    duration:"8 weeks self-paced",
  },
  {
    emoji:"✨", title:"Single Clarity Session",
    desc:"Not ready for an ongoing commitment? A single 90-minute deep-dive session to gain clarity on one specific area of your wellbeing — and leave with a concrete action plan.",
    includes:["90-minute 1:1 Zoom session","Pre-session intake questionnaire","Session recording","Written summary & action plan","7-day follow-up check-in"],
    duration:"One-time / 90 minutes",
  },
  {
    emoji:"🌸", title:"Corporate Wellness",
    desc:"Bring the work to your team. I offer bespoke wellness workshops, lunch-and-learn sessions, and ongoing corporate coaching programmes for organisations that care about their people.",
    includes:["Customised workshop design","Half-day or full-day formats","Ongoing corporate coaching retainer","Team wellness assessments","Follow-up resources for participants"],
    duration:"Bespoke packages",
  },
];

export default function Services() {
  useReveal();
  return (
    <main>
      <section className="page-hero services-hero">
        <div className="ph-bg" />
        <div className="ph-content reveal">
          <span className="eyebrow" style={{color:"var(--clay-light)"}}>Services</span>
          <h1 className="heading-xl" style={{color:"white"}}>Find your<br/><em style={{fontStyle:"italic",color:"var(--clay-light)"}}>perfect path.</em></h1>
        </div>
        <div className="ph-wave"><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0,50 C400,0 1040,80 1440,30 L1440,80 L0,80 Z" fill="var(--linen)"/></svg></div>
      </section>

      <section className="section" style={{background:"var(--linen)"}}>
        <div className="container">
          <div style={{textAlign:"center",marginBottom:"4rem"}}>
            <span className="eyebrow reveal">All Offerings</span>
            <h2 className="heading-lg reveal d1">Every path leads<br/>to the same place — <em style={{fontStyle:"italic",color:"var(--clay)"}}>home.</em></h2>
            <p className="body-md reveal d2" style={{maxWidth:"560px",margin:"1.5rem auto 0"}}>Not sure which is right for you? Book a free discovery call and we'll figure it out together.</p>
          </div>

          <div style={{display:"flex",flexDirection:"column",gap:"1.5rem"}}>
            {services.map((s,i)=>(
              <div className={`service-row reveal d${(i%3)+1} ${s.featured?"service-row-featured":""}`} key={s.title}>
                <div className="sr-header">
                  <span className="sr-emoji">{s.emoji}</span>
                  <div>
                    <h3 className="heading-md">{s.title}</h3>
                    <span className="sr-duration">{s.duration}</span>
                  </div>
                  {s.tag && <span className="sr-tag">{s.tag}</span>}
                </div>
                <p className="body-md sr-desc">{s.desc}</p>
                <div className="sr-includes">
                  <p className="sr-includes-label">Includes:</p>
                  <ul>
                    {s.includes.map(item=><li key={item}>{item}</li>)}
                  </ul>
                </div>
                <Link to="/pricing" className="btn btn-ghost" style={{alignSelf:"flex-start",marginTop:"1rem"}}>View Pricing</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{background:"var(--sand)",padding:"6rem 0",textAlign:"center"}}>
        <div className="container reveal">
          <span className="eyebrow">Still unsure?</span>
          <h2 className="heading-lg" style={{marginBottom:"1.5rem"}}>Let's talk it through.</h2>
          <p className="body-md" style={{maxWidth:"480px",margin:"0 auto 2.5rem"}}>The free discovery call is zero pressure — just a warm conversation to see if we're a good fit.</p>
          <Link to="/booking" className="btn btn-fill"><span>Book Free Discovery Call</span></Link>
        </div>
      </section>

      <Footer/>
    </main>
  );
}
