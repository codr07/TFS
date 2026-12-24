import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import LocationIndicator from './LocationIndicator';

const Footer = () => {
  return (
    <footer
      style={{
        paddingTop: '4rem',
        paddingBottom: '3rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        background: '#050608',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div className="container" style={{ maxWidth: '1200px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '2.5rem',
            marginBottom: '3rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <img
                src="/images/logo_t.png"
                alt="The Fretboard Society"
                style={{ height: '44px', width: 'auto' }}
              />
              <div>
                <h2 style={{ fontSize: '1rem', color: 'var(--gold)', letterSpacing: '0.06em', margin: 0 }}>
                  THE FRETBOARD SOCIETY
                </h2>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: '3px 0 0' }}>
                  Guitar, Ukulele, Musicianship
                </p>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.6, margin: 0, maxWidth: '290px' }}>
              One-to-one guitar and ukulele lessons in Bengaluru and online, led by Sankha Saha with 17+ years of teaching experience.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <strong style={{ color: '#fff', fontSize: '0.88rem', marginBottom: '0.25rem' }}>Academy</strong>
            <Link to="/" className="hover-underline" style={{ width: 'fit-content', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Home</Link>
            <Link to="/about" className="hover-underline" style={{ width: 'fit-content', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>About</Link>
            <Link to="/classes" className="hover-underline" style={{ width: 'fit-content', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Classes</Link>
            <Link to="/curriculum" className="hover-underline" style={{ width: 'fit-content', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Curriculum</Link>
            <Link to="/schedule" className="hover-underline" style={{ width: 'fit-content', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Schedule</Link>
            <Link to="/fees" className="hover-underline" style={{ width: 'fit-content', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Tuition and fees</Link>
            <Link to="/faq" className="hover-underline" style={{ width: 'fit-content', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>FAQ</Link>
            <Link to="/contact" className="hover-underline" style={{ width: 'fit-content', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Contact</Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <strong style={{ color: '#fff', fontSize: '0.88rem', marginBottom: '0.25rem' }}>Admissions &amp; Fees</strong>
            <Link to="/admissionform" className="hover-underline" style={{ width: 'fit-content', fontSize: '0.88rem', color: 'var(--gold)' }}>
              Admission form
            </Link>
            <Link to="/feepayment" className="hover-underline" style={{ width: 'fit-content', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Pay monthly tuition
            </Link>
            <Link to="/terms" className="hover-underline" style={{ width: 'fit-content', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Terms and conditions
            </Link>
            <Link to="/privacypolicy" className="hover-underline" style={{ width: 'fit-content', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Privacy policy
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            <strong style={{ color: '#fff', fontSize: '0.88rem', marginBottom: '0.25rem' }}>Contact</strong>
            <LocationIndicator label="Bengaluru, India" showOnline />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <Phone size={15} color="var(--gold)" style={{ flexShrink: 0 }} />
              <a href="tel:9330689143" className="hover-underline">+91 9330689143</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <Mail size={15} color="var(--gold)" style={{ flexShrink: 0 }} />
              <a href="mailto:codr.sankha.contact@gmail.com" className="hover-underline" style={{ overflowWrap: 'anywhere' }}>
                codr.sankha.contact@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            color: 'rgba(255,255,255,0.38)',
            fontSize: '0.76rem',
          }}
        >
          <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} The Fretboard Society. All rights reserved.</p>
          <LocationIndicator label="Bengaluru and Online" showOnline />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
