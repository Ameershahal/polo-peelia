import React from 'react';
const mainDivStyle = {
    width: '100%',
    background: 'linear-gradient(135deg, #0b1426 0%, #1e3c72 50%, #2a5298 100%)',
    color: '#fff',
    fontFamily: "'Segoe UI', Arial, sans-serif",
    position: 'relative',
    overflow: 'hidden',
    padding: '40px 20px 20px'
};
const starsBgStyle = {
    position: 'absolute',
    inset: 0,
    background: "url('https://www.transparenttextures.com/patterns/stardust.png') repeat",
    animation: 'footerStars 80s linear infinite',
    opacity: 0.3
};
const contentWrapperStyle = {
    maxWidth: 1200,
    margin: 'auto',
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexWrap: 'wrap',
    gap: 40,
    justifyContent: 'space-between'
};
const brandStyle = {
    flex: 1,
    minWidth: 220
};
const h2Style = {
    margin: '0 0 12px',
    fontWeight: 900,
    fontSize: '1.4em'
};
const pStyle = {
    margin: 0,
    fontSize: '0.95em',
    lineHeight: 1.5,
    color: 'rgba(255,255,255,0.85)'
};
const quickLinksStyle = {
    flex: 1,
    minWidth: 180
};
const h3Style = {
    margin: '0 0 10px',
    fontWeight: 700,
    fontSize: '1.1em'
};
const ulStyle = {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    fontSize: '0.95em'
};
const linkStyle = {
    color: 'rgba(255,255,255,0.85)',
    textDecoration: 'none'
};
const socialStyle = {
    flex: 1,
    minWidth: 200
};
const socialLinksStyle = {
    display: 'flex',
    gap: 10
};
const socialLinkStyle = {
    color: '#ffd23c',
    fontSize: '1.3em',
    textDecoration: 'none'
};
const bottomBarStyle = {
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
export default function FooList({ foos }) {
    return /*#__PURE__*/ React.createElement("div", {
        style: mainDivStyle
    }, /*#__PURE__*/ React.createElement("div", {
        style: starsBgStyle
    }), /*#__PURE__*/ React.createElement("div", {
        style: contentWrapperStyle
    }, /*#__PURE__*/ React.createElement("div", {
        style: brandStyle
    }, /*#__PURE__*/ React.createElement("h2", {
        style: h2Style
    }, "SUPERMAN STORE"), /*#__PURE__*/ React.createElement("p", {
        style: pStyle
    }, "Your official source for capes, iconic tees, collectibles, and all things Superman.", /*#__PURE__*/ React.createElement("br", null), "Serving fans with heroic style worldwide.")), /*#__PURE__*/ React.createElement("div", {
        style: quickLinksStyle
    }, /*#__PURE__*/ React.createElement("h3", {
        style: h3Style
    }, "Quick Links"), /*#__PURE__*/ React.createElement("ul", {
        style: ulStyle
    }, /*#__PURE__*/ React.createElement("li", null, /*#__PURE__*/ React.createElement("a", {
        href: "/superman",
        style: linkStyle
    }, "Shop Collection")), /*#__PURE__*/ React.createElement("li", null, /*#__PURE__*/ React.createElement("a", {
        href: "/about",
        style: linkStyle
    }, "About Us")), /*#__PURE__*/ React.createElement("li", null, /*#__PURE__*/ React.createElement("a", {
        href: "/contact",
        style: linkStyle
    }, "Contact")), /*#__PURE__*/ React.createElement("li", null, /*#__PURE__*/ React.createElement("a", {
        href: "/faq",
        style: linkStyle
    }, "FAQs")))), /*#__PURE__*/ React.createElement("div", {
        style: socialStyle
    }, /*#__PURE__*/ React.createElement("h3", {
        style: h3Style
    }, "Follow Us"), /*#__PURE__*/ React.createElement("div", {
        style: socialLinksStyle
    }, /*#__PURE__*/ React.createElement("a", {
        href: "#",
        style: socialLinkStyle
    }, "★ Facebook"), /*#__PURE__*/ React.createElement("a", {
        href: "#",
        style: socialLinkStyle
    }, "★ Instagram"), /*#__PURE__*/ React.createElement("a", {
        href: "#",
        style: socialLinkStyle
    }, "★ Twitter")))), /*#__PURE__*/ React.createElement("div", {
        style: bottomBarStyle
    }, "© 2025 Superman Store. All Rights Reserved."), /*#__PURE__*/ React.createElement("style", null, footerStarsKeyframes));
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
