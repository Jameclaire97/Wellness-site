import { useState } from "react";
import useReveal from "../hooks/useReveal";
import Footer from "../components/Footer";
import "./PageShared.css";
import "./BookingExtra.css";

export default function Booking() {
  useReveal();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", phone:"", service:"", date:"", message:"" });

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});
  const handleSubmit = e => { e.preventDefault(); setSent(true); };

  return (
    <main>
      <section className="page-hero booking-hero">
        <div className="ph-bg" />
        <div className="ph-content reveal">
          <span className="eyebrow" style={{color:"var(--clay-light)"}}>Book a Call</span>
          <h1 className="heading-xl" style={{color:"white"}}>Let's start<br/><em style={{fontStyle:"italic",color:"var(--clay-light)"}}>the conversation.</em></h1>
        </div>
        <div className="ph-wave"><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0,50 C400,0 1040,80 1440,30 L1440,80 L0,80 Z" fill="var(--linen)"/></svg></div>
      </section>

      <section className="section" style={{background:"var(--linen)"}}>
        <div className="container">
          <div className="booking-layout">
            {/* LEFT INFO */}
            <div className="booking-info reveal from-left">
              <span className="eyebrow">The Discovery Call</span>
              <h2 className="heading-lg" style={{marginBottom:"1rem"}}>30 minutes.<br/>Zero pressure.<br/><em style={{fontStyle:"italic",color:"var(--clay)"}}>All heart.</em></h2>
              <div className="divider-leaf"><span>🌿</span></div>
              <p className="body-md" style={{marginBottom:"2rem"}}>
                This call is a warm, relaxed conversation. There's no sales pitch — 
                just an honest exploration of where you are, what you're looking for, 
                and whether we're a good fit to work together.
              </p>
              <div className="booking-features">
                {[
                  { icon:"✦", t:"We'll talk about your current wellness challenges" },
                  { icon:"✦", t:"I'll share how I work and what to expect" },
                  { icon:"✦", t:"We'll explore which programme fits your needs" },
                  { icon:"✦", t:"You'll leave with clarity — regardless of what you decide" },
                ].map(f=>(
                  <div className="bf-item" key={f.t}>
                    <span className="bf-icon">{f.icon}</span>
                    <p>{f.t}</p>
                  </div>
                ))}
              </div>
              <div className="booking-meta">
                <div className="bm-item"><span>⏱</span><div><strong>Duration</strong><span>30 minutes</span></div></div>
                <div className="bm-item"><span>💻</span><div><strong>Format</strong><span>Zoom or Phone</span></div></div>
                <div className="bm-item"><span>🌍</span><div><strong>Availability</strong><span>UAE Time + Worldwide</span></div></div>
                <div className="bm-item"><span>💛</span><div><strong>Investment</strong><span>Completely Free</span></div></div>
              </div>
            </div>

            {/* FORM */}
            <div className="reveal from-right">
              {sent ? (
                <div className="booking-success">
                  <span style={{fontSize:"4rem",display:"block",marginBottom:"1.5rem",animation:"float 4s ease-in-out infinite"}}>🌸</span>
                  <h3 className="heading-md" style={{marginBottom:"1rem",color:"var(--moss)"}}>You're booked in!</h3>
                  <p className="body-md">
                    Thank you for reaching out. I'll be in touch within 24 hours to confirm your call time. 
                    In the meantime, take a slow breath — something beautiful is beginning.
                  </p>
                </div>
              ) : (
                <form className="booking-form" onSubmit={handleSubmit}>
                  <h3 className="heading-md" style={{marginBottom:"2rem",paddingBottom:"1.25rem",borderBottom:"1px solid rgba(194,123,85,.15)"}}>Request Your Free Call</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">First Name *</label>
                      <input className="form-input" name="name" value={form.name} onChange={handleChange} required placeholder="Your first name" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input className="form-input" name="phone" value={form.phone} onChange={handleChange} placeholder="Your last name" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} required placeholder="hello@youremail.com" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">I'm most interested in</label>
                    <select className="form-select" name="service" value={form.service} onChange={handleChange}>
                      <option value="">Select a service…</option>
                      <option>1:1 Coaching</option>
                      <option>Group Coaching Circle</option>
                      <option>Immersive Retreat</option>
                      <option>Roots Digital Programme</option>
                      <option>Clarity Session</option>
                      <option>Corporate Wellness</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Preferred time/day</label>
                    <input className="form-input" name="date" value={form.date} onChange={handleChange} placeholder="e.g. Weekday mornings, any Thursday..." />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Tell me a little about where you are right now</label>
                    <textarea className="form-textarea" name="message" value={form.message} onChange={handleChange} placeholder="What's bringing you here? What are you hoping for? Share as much or as little as feels right..." />
                  </div>
                  <button type="submit" className="btn btn-fill" style={{width:"100%",justifyContent:"center",marginTop:".5rem"}}>
                    <span>Send My Request 🌿</span>
                  </button>
                  <p style={{fontSize:".75rem",color:"var(--stone)",textAlign:"center",marginTop:"1rem",lineHeight:1.6}}>
                    I read every message personally and respond within 24 hours. Your details are always kept private.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer/>
    </main>
  );
}
