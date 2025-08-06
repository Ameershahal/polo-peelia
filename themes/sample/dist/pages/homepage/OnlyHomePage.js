import React from 'react';
export default function OnlyHomePage() {
    return /*#__PURE__*/ React.createElement("div", {
        className: "container mx-auto px-4 mt-10"
    }, /*#__PURE__*/ React.createElement("div", {
        role: "region",
        "aria-label": "Superman announcements",
        className: "rounded-lg shadow-md overflow-hidden",
        style: {
            height: 120,
            background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 60%, #ff3c3c 120%)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
            borderRadius: 14,
            position: "relative"
        }
    }, /*#__PURE__*/ React.createElement("div", {
        style: {
            position: "absolute",
            top: -80,
            left: -80,
            width: 220,
            height: 220,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
            transform: "rotate(25deg)",
            pointerEvents: "none"
        }
    }), /*#__PURE__*/ React.createElement("div", {
        style: {
            position: "absolute",
            bottom: -90,
            right: -90,
            width: 240,
            height: 240,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
            transform: "rotate(-25deg)",
            pointerEvents: "none"
        }
    }), /*#__PURE__*/ React.createElement("div", {
        style: {
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
            maskImage: "linear-gradient(to right, transparent 0, black 8%, black 92%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0, black 8%, black 92%, transparent 100%)",
            padding: "0 8px"
        }
    }, /*#__PURE__*/ React.createElement("div", {
        className: "ticker-track",
        style: {
            display: "flex",
            whiteSpace: "nowrap",
            animation: "superscroll 22s linear infinite",
            fontWeight: 800,
            letterSpacing: ".06em",
            textTransform: "uppercase",
            fontFamily: "Arial, sans-serif",
            fontSize: "clamp(16px, 3.2vw, 28px)"
        }
    }, /*#__PURE__*/ React.createElement("span", {
        style: {
            color: "#fff"
        }
    }, "Superman • Official Collection • Superman I • Superman II • Superman III • Kids • Women • Men •"), /*#__PURE__*/ React.createElement("span", {
        style: {
            color: "#ffd23c",
            margin: "0 24px"
        }
    }, "Man of Steel • Iconic Movie Discs • Limited •"), /*#__PURE__*/ React.createElement("span", {
        style: {
            color: "#fff"
        }
    }, "Superman • Official Collection • Superman I • Superman II • Superman III • Kids • Women • Men •"), /*#__PURE__*/ React.createElement("span", {
        style: {
            color: "#ffd23c",
            margin: "0 24px"
        }
    }, "Man of Steel • Iconic Movie Discs • Limited •")), /*#__PURE__*/ React.createElement("div", {
        className: "ticker-track",
        style: {
            display: "flex",
            whiteSpace: "nowrap",
            animation: "superscroll 22s linear infinite",
            animationDelay: "11s",
            fontWeight: 800,
            letterSpacing: ".06em",
            textTransform: "uppercase",
            fontFamily: "Arial, sans-serif",
            fontSize: "clamp(16px, 3.2vw, 28px)"
        }
    }, /*#__PURE__*/ React.createElement("span", {
        style: {
            color: "#fff"
        }
    }, "Superman • Official Collection • Superman I • Superman II • Superman III • Kids • Women • Men •"), /*#__PURE__*/ React.createElement("span", {
        style: {
            color: "#ffd23c",
            margin: "0 24px"
        }
    }, "Man of Steel • Iconic Movie Discs • Limited •"), /*#__PURE__*/ React.createElement("span", {
        style: {
            color: "#fff"
        }
    }, "Superman • Official Collection • Superman I • Superman II • Superman III • Kids • Women • Men •"), /*#__PURE__*/ React.createElement("span", {
        style: {
            color: "#ffd23c",
            margin: "0 24px"
        }
    }, "Man of Steel • Iconic Movie Discs • Limited •")))), /*#__PURE__*/ React.createElement("style", null, `
        @keyframes superscroll {
          0% { transform: translate3d(0,0,0); }
          100% { transform: translate3d(-50%,0,0); }
        }
      `));
}
export const layout = {
    areaId: 'content',
    sortOrder: 10
};
