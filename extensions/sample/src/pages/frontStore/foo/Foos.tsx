import React from 'react';

type FooListProps = {
  foos?: {
    id: number;
    name: string;
    description: string;
  }[];
};

const mainDivStyle: React.CSSProperties = {
  width: '100%',
  background: 'linear-gradient(135deg, #0b1426 0%, #1e3c72 50%, #2a5298 100%)',
  color: '#fff',
  fontFamily: "'Segoe UI', Arial, sans-serif",
  position: 'relative',
  overflow: 'hidden',
  padding: '40px 20px 20px'
};

const starsBgStyle: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  background: "url('https://www.transparenttextures.com/patterns/stardust.png') repeat",
  animation: 'footerStars 80s linear infinite',
  opacity: 0.3
};

const contentWrapperStyle: React.CSSProperties = {
  maxWidth: 1200,
  margin: 'auto',
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexWrap: 'wrap',
  gap: 40,
  justifyContent: 'space-between'
};

const brandStyle: React.CSSProperties = {
  flex: 1,
  minWidth: 220
};

const h2Style: React.CSSProperties = {
  margin: '0 0 12px',
  fontWeight: 900,
  fontSize: '1.4em'
};

const pStyle: React.CSSProperties = {
  margin: 0,
  fontSize: '0.95em',
  lineHeight: 1.5,
  color: 'rgba(255,255,255,0.85)'
};

const quickLinksStyle: React.CSSProperties = {
  flex: 1,
  minWidth: 180
};

const h3Style: React.CSSProperties = {
  margin: '0 0 10px',
  fontWeight: 700,
  fontSize: '1.1em'
};

const ulStyle: React.CSSProperties = {
  listStyle: 'none',
  margin: 0,
  padding: 0,
  fontSize: '0.95em'
};

const linkStyle: React.CSSProperties = {
  color: 'rgba(255,255,255,0.85)',
  textDecoration: 'none'
};

const socialStyle: React.CSSProperties = {
  flex: 1,
  minWidth: 200
};

const socialLinksStyle: React.CSSProperties = {
  display: 'flex',
  gap: 10
};

const socialLinkStyle: React.CSSProperties = {
  color: '#ffd23c',
  fontSize: '1.3em',
  textDecoration: 'none'
};

const bottomBarStyle: React.CSSProperties = {
  textAlign: 'center',
  marginTop: 30,
  fontSize: '0.85em',
  color: 'rgba(255,255,255,0.7)',
  position: 'relative',
  zIndex: 1
};

// Add keyframes for animation
const footerStarsKeyframes = `
@keyframes footerStars {
  0% { transform: translate(0,0); }
  100% { transform: translate(-50%,-50%); }
}
`;

export default function FooList({ foos }: FooListProps) {
  return (
    <div style={mainDivStyle}>
      {/* Stars background */}
      <div style={starsBgStyle}></div>

      {/* Content wrapper */}
      <div style={contentWrapperStyle}>
        {/* Brand / About */}
        <div style={brandStyle}>
          <h2 style={h2Style}>SUPERMAN STORE</h2>
          <p style={pStyle}>
            Your official source for capes, iconic tees, collectibles, and all things Superman.
            <br />
            Serving fans with heroic style worldwide.
          </p>
        </div>

        {/* Quick Links */}
        <div style={quickLinksStyle}>
          <h3 style={h3Style}>Quick Links</h3>
          <ul style={ulStyle}>
            <li><a href="/superman" style={linkStyle}>Shop Collection</a></li>
            <li><a href="/about" style={linkStyle}>About Us</a></li>
            <li><a href="/contact" style={linkStyle}>Contact</a></li>
            <li><a href="/faq" style={linkStyle}>FAQs</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div style={socialStyle}>
          <h3 style={h3Style}>Follow Us</h3>
          <div style={socialLinksStyle}>
            <a href="#" style={socialLinkStyle}>&#9733; Facebook</a>
            <a href="#" style={socialLinkStyle}>&#9733; Instagram</a>
            <a href="#" style={socialLinkStyle}>&#9733; Twitter</a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={bottomBarStyle}>
        © 2025 Superman Store. All Rights Reserved.
      </div>

      {/* Footer animations */}
      <style>{footerStarsKeyframes}</style>
    </div>
  );
}

export const layout = {
  areaId: 'content',
  sortOrder: 30
};

export const query = `
  query Query {
    foos {
      id
      name
      description
    }
  }
`;
