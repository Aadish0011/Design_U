import React, { useEffect, useState } from 'react';
import WaveHero from './components/WaveHero';
import WaveSection from './components/WaveSection';
import CustomCursor from './components/CustomCursor';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Assets
import interior1 from './assets/interior1.png';
import interior2 from './assets/interior2.png';
import interior3 from './assets/interior3.png';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [theme, setTheme] = useState('dark');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    essence: ''
  });

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const { name, email, essence } = formData;
    const message = `Hello Umang, I'm reaching out from your website.%0A%0A*Full Name:* ${name}%0A*Email:* ${email}%0A*Project Essence:* ${essence}`;
    const whatsappUrl = `https://wa.me/918950799318?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  useEffect(() => {
    // Parallax for images
    gsap.utils.toArray('.parallax-img').forEach((img) => {
      gsap.to(img, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: img,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // Navigation scroll effect
    const nav = document.querySelector('nav');
    ScrollTrigger.create({
      start: 'top -100px',
      onUpdate: (self) => {
        if (self.direction === 1) {
          gsap.to(nav, { y: '-100%', duration: 0.3 });
        } else {
          gsap.to(nav, { y: '0%', backgroundColor: 'var(--color-bg)', backdropFilter: 'blur(10px)', duration: 0.3 });
        }
      }
    });

    // Drawing lines animation
    gsap.utils.toArray('.drawing-line').forEach((line) => {
      gsap.fromTo(line,
        { width: '0%' },
        {
          width: '100%',
          duration: 2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: line,
            start: 'top 90%'
          }
        }
      );
    });
  }, []);

  return (
    <div className="App">
      <CustomCursor />

      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 100,
        transition: 'all 0.3s ease'
      }}>
        <a href="/" className="logo-container">
          <div className="logo-umang">UM<span className="char-accent">A</span>NG</div>
          <div className="logo-line"></div>
          <div className="logo-atelier">ATELIER</div>
        </a>
        <div className="nav-links-container" style={{ display: 'flex', gap: '30px', alignItems: 'center', fontSize: '0.65rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--color-gold)' }}>
          <a href="#about" className="nav-link">Studio</a>
          <a href="#services" className="nav-link">Disciplines</a>
          <a href="#work" className="nav-link">Artifacts</a>
          <a href="#contact" className="nav-link">Dialogue</a>
        </div>
      </nav>

      {/* Hanging Lamp Toggle */}
      <div className="hanging-lamp-container" onClick={toggleTheme}>
        <div className="lamp-wire"></div>
        <div className="lamp-head">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {theme === 'dark' ? (
              <path d="M12 2v2M12 18v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />
            ) : (
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            )}
          </svg>
          <div className="lamp-glow"></div>
        </div>
      </div>

      <WaveHero theme={theme} />

      {/* Editorial Content: The Manifesto */}
      <WaveSection id="about" color="var(--color-cocoa)">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '60px', alignItems: 'start' }}>
          <div className="fade-up">
            <div className="measured-line" data-measure="SEC_01 // MANIFESTO" style={{ marginBottom: '60px' }}></div>
            <h2 className="editorial-title" style={{ color: 'var(--color-gold)', marginBottom: '40px' }}>
              Spatial <span className="serif-italic">Poetry</span> Sculpted in Light.
            </h2>
            <p style={{ fontSize: '1.3rem', lineHeight: '1.6', color: 'var(--color-text-dim)', marginBottom: '50px', fontWeight: '300' }}>
              At Umang Atelier, we don't just design rooms; we choreograph experiences. Our philosophy informs a rigorous
              approach to materiality, where every texture and void is a deliberate choice in the pursuit of harmonic living.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              <div>
                <h4 style={{ color: 'var(--color-gold)', fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '15px', textTransform: 'uppercase' }}>Legacy</h4>
                <p style={{ color: 'var(--color-olive)', fontSize: '0.9rem', lineHeight: '1.6' }}>Three decades of artisanal collaboration with master stone workers and weavers.</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--color-gold)', fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '15px', textTransform: 'uppercase' }}>Vision</h4>
                <p style={{ color: 'var(--color-olive)', fontSize: '0.9rem', lineHeight: '1.6' }}>Creating sustainable, future-proof heritage spaces that age with grace.</p>
              </div>
            </div>
          </div>
          <div style={{ position: 'relative', overflow: 'hidden', height: '100%' }}>
            <img
              src={interior1}
              className="parallax-img"
              alt="Architectural Curve"
              style={{ width: '100%', height: '120%', objectFit: 'cover', filter: 'sepia(0.2) contrast(1.1)' }}
            />
            <div style={{ position: 'absolute', top: '20px', left: '20px', fontSize: '0.6rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '2px', background: 'rgba(0,0,0,0.3)', padding: '5px 10px' }}>PLATE_NO. 452</div>
          </div>
        </div>
      </WaveSection>

      {/* Services: Disciplines */}
      <WaveSection id="services" color="var(--color-caramel)">
        <div className="measured-line" data-measure="SEC_02 // DISCIPLINES" style={{ marginBottom: '80px' }}></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {[
            { title: 'Artisan curation', desc: 'Sourcing rare materials and bespoke furniture from global guilds.', id: '01' },
            { title: 'Space Sculpting', desc: 'Reconfiguring structural flows to optimize natural illumination.', id: '02' },
            { title: 'Lighting Narrative', desc: 'Drafting cinematic lighting schemes that transform by the hour.', id: '03' }
          ].map((service, i) => (
            <div key={i} className="fade-up" style={{ padding: '40px', border: '1px solid rgba(232, 209, 167, 0.1)', background: 'var(--color-surface)', opacity: 0.9 }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--color-gold)', opacity: 0.5, marginBottom: '20px' }}>/{service.id}</div>
              <h3 style={{ fontSize: '1.8rem', color: 'var(--color-gold)', marginBottom: '20px', fontFamily: "'Playfair Display', serif" }}>{service.title}</h3>
              <p style={{ color: 'var(--color-text-dim)', lineHeight: '1.6', fontSize: '0.95rem' }}>{service.desc}</p>
              <div className="drawing-line" style={{ height: '1px', background: 'var(--color-gold)', marginTop: '30px', opacity: 0.3 }}></div>
            </div>
          ))}
        </div>
      </WaveSection>

      {/* Material Palette Section */}
      <WaveSection id="materials" color="var(--color-cocoa)">
        <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-end', marginBottom: '80px', flexWrap: 'wrap' }}>
          <h2 className="editorial-title" style={{ color: 'var(--color-gold)', flex: 1 }}>
            The <span className="serif-italic">Materiality</span>
          </h2>
          <p style={{ maxWidth: '400px', color: 'var(--color-text-dim)', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
            A CURATED SELECTION OF EARTH-BORN TEXTURES FOR THE UMANG STUDIO COLLECTION.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', minHeight: '400px' }}>
          {[
            { color: '#442D1C', name: 'Raw Cocoa', material: 'Suede', ref: 'Ref. SKN_402' },
            { color: '#743014', name: 'Spiced Wine', material: 'Oxidized Steel', ref: 'Ref. MET_714' },
            { color: '#84592B', name: 'Toasted Oak', material: 'Hand-Planed Wood', ref: 'Ref. WOD_884' },
            { color: '#9D9167', name: 'Olive Husk', material: 'Natural Lime Wash', ref: 'Ref. TEX_997' }
          ].map((mat, i) => (
            <div key={i} className="fade-up" style={{ background: mat.color, padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '20px', left: '20px', fontSize: '0.65rem', color: '#fff', opacity: 0.6, letterSpacing: '1px' }}>{mat.ref}</div>
              <h4 style={{ color: '#fff', fontSize: '1rem', letterSpacing: '1px', fontWeight: '600' }}>{mat.name}</h4>
              <p style={{ color: '#fff', fontSize: '0.7rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px' }}>{mat.material}</p>
            </div>
          ))}
        </div>
      </WaveSection>

      {/* Portfolio Section */}
      <WaveSection id="work" color="var(--color-wine)">
        <div className="fade-up" style={{ textAlign: 'center', marginBottom: '100px' }}>
          <div className="measured-line" data-measure="SEC_03 // ARTIFACTS" style={{ marginBottom: '60px' }}></div>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '10px', color: 'var(--color-gold)' }}>Global Residencies</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '80px' }}>
          {[
            { img: interior1, title: 'Villa Del Sole', loc: 'Lake Como, Italy' },
            { img: interior3, title: 'The Monolith', loc: 'Zurich, Switzerland' },
            { img: interior2, title: 'Silk Narrative', loc: 'Kyoto, Japan' }
          ].map((item, index) => (
            <div key={index} className="fade-up work-card" style={{
              position: 'relative'
            }}>
              <div style={{ height: '550px', overflow: 'hidden', position: 'relative' }}>
                <img
                  src={item.img}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 1.5s cubic-bezier(0.19, 1, 0.22, 1)' }}
                />
                <div style={{ position: 'absolute', bottom: '20px', right: '20px', color: '#fff', fontSize: '0.6rem', opacity: 0.8, letterSpacing: '2px' }}>0{index + 1}_SPEC</div>
              </div>
              <div style={{ padding: '30px 0', borderBottom: '1px solid rgba(232, 209, 167, 0.2)' }}>
                <h3 style={{ fontSize: '1.8rem', color: 'var(--color-gold)', marginBottom: '5px' }}>{item.title}</h3>
                <div style={{ fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-text-dim)' }}>{item.loc}</div>
              </div>
            </div>
          ))}
        </div>
      </WaveSection>

      {/* Contact Section */}
      <WaveSection id="contact" color="var(--color-cocoa)" className="grid-bg">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '60px', alignItems: 'center' }}>
          <div className="fade-up">
            <div className="measured-line" data-measure="SEC_04 // DIALOGUE" style={{ marginBottom: '60px' }}></div>
            <h2 className="editorial-title" style={{ color: 'var(--color-gold)', marginBottom: '30px' }}>
              The <span className="serif-italic">Blueprint</span> of Your Future.
            </h2>
            <p style={{ color: 'var(--color-text-dim)', marginBottom: '40px', lineHeight: '1.8', fontSize: '1.2rem', fontWeight: '300' }}>
              We invite you to our Milan studio for a tactile exploration of materials and spatial planning.
              Let us draft the narrative of your home.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', color: 'var(--color-gold)' }}>
              <div>
                <span style={{ fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '2px', display: 'block', opacity: 0.5, marginBottom: '10px' }}>Studio</span>
                <span style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>Viale Montenero 12, <br />20135 Milano MI, Italy</span>
              </div>
              <div>
                <span style={{ fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '2px', display: 'block', opacity: 0.5, marginBottom: '10px' }}>Principal Designer</span>
                <span style={{ fontSize: '1rem', color: 'var(--color-gold)', display: 'block', marginBottom: '5px' }}>Umang Sharma</span>
                <a href="https://wa.me/918950799318?text=Hello%20Umang%2C%20I'm%20interested%20in%20a%20design%20consultation%20for%20my%20project." target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-gold)' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  +91 89507 99318
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="fade-up"
            style={{ padding: '60px', border: '1px solid var(--color-gold)', background: 'rgba(232, 209, 167, 0.02)', backdropFilter: 'blur(20px)' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div className="form-group">
                <label style={{ color: 'var(--color-gold)', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.7 }}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid var(--color-gold)', padding: '15px 0', color: 'var(--color-gold)', outline: 'none', fontSize: '1rem' }}
                />
              </div>
              <div className="form-group">
                <label style={{ color: 'var(--color-gold)', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.7 }}>Email Contact</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid var(--color-gold)', padding: '15px 0', color: 'var(--color-gold)', outline: 'none', fontSize: '1rem' }}
                />
              </div>
              <div className="form-group">
                <label style={{ color: 'var(--color-gold)', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.7 }}>Project Essence</label>
                <textarea
                  rows="3"
                  name="essence"
                  value={formData.essence}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid var(--color-gold)', padding: '15px 0', color: 'var(--color-gold)', outline: 'none', resize: 'none', fontSize: '1rem' }}
                />
              </div>
              <button
                type="submit"
                className="magnetic-btn"
                style={{
                  padding: '25px',
                  background: 'var(--color-wine)',
                  color: 'var(--color-bg)',
                  border: 'none',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  fontSize: '0.75rem',
                  letterSpacing: '3px',
                  cursor: 'pointer'
                }}
              >
                Send Specification
              </button>
            </div>
          </form>
        </div>
      </WaveSection>

      {/* Footer */}
      <footer style={{ padding: '60px 20px', background: 'var(--color-bg)', borderTop: '1px solid var(--color-gold)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '60px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <div className="logo-container" style={{ alignItems: 'flex-start' }}>
              <div className="logo-umang" style={{ fontSize: '2.5rem' }}>UM<span className="char-accent">A</span>NG</div>
              <div className="logo-line"></div>
              <div className="logo-atelier" style={{ fontSize: '0.8rem' }}>ATELIER</div>
            </div>
            <p style={{ color: 'var(--color-text-dim)', fontSize: '0.75rem', opacity: 0.5, letterSpacing: '3px', marginLeft: '5px', marginTop: '20px' }}>ARCHITECTURE & INTERIORS &bull; SINCE 1994</p>
          </div>
          <div style={{ display: 'flex', gap: '60px', textAlign: 'right' }}>
            <div>
              <h5 style={{ color: 'var(--color-gold)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '15px' }}>Social</h5>
              <div style={{ color: 'var(--color-olive)', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span>Instagram</span>
                <span>Pinterest</span>
                <span>LinkedIn</span>
              </div>
            </div>
            <div>
              <h5 style={{ color: 'var(--color-gold)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '15px' }}>Privacy</h5>
              <div style={{ color: 'var(--color-olive)', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span>Legal</span>
                <span>Terms</span>
                <span>Cookies</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/918950799318?text=Hello%20Umang%2C%20I'm%20interested%20in%20a%20design%20consultation%20for%20my%20project."
        target="_blank"
        rel="noopener noreferrer"
        className="magnetic-btn"
        style={{
          position: 'fixed',
          bottom: '40px',
          right: '40px',
          width: '60px',
          height: '60px',
          background: 'var(--color-wine)',
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: 'var(--color-bg)',
          zIndex: 1000,
          boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          cursor: 'pointer'
        }}
      >
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </div>
  )
}

export default App
