import React from 'react';
export default function EveryWhere() {
    return /*#__PURE__*/ React.createElement("div", {
        className: "container mx-auto px-4 mt-10 overflow-x-clip",
        style: {
            position: 'relative',
            height: 160
        }
    }, /*#__PURE__*/ React.createElement("div", {
        style: {
            position: 'absolute',
            top: '40%',
            left: '-10%',
            width: '140%',
            transform: 'rotate(-15deg)',
            background: '#ffd23c',
            boxShadow: '0 4px 8px rgba(0,0,0,0.25)',
            padding: '6px 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'windWave1 3.2s ease-in-out infinite'
        }
    }, /*#__PURE__*/ React.createElement("span", {
        style: {
            color: '#000',
            fontWeight: 900,
            fontSize: 18,
            letterSpacing: '1px',
            whiteSpace: 'nowrap',
            textTransform: 'uppercase',
            transform: 'skewX(-8deg)'
        }
    }, "CRIME SCENE — DO NOT CROSS — CRIME SCENE — DO NOT CROSS")), /*#__PURE__*/ React.createElement("div", {
        style: {
            position: 'absolute',
            top: '60%',
            left: '-10%',
            width: '140%',
            transform: 'rotate(15deg)',
            background: '#ffd23c',
            boxShadow: '0 4px 8px rgba(0,0,0,0.25)',
            padding: '6px 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'windWave2 3.8s ease-in-out infinite'
        }
    }, /*#__PURE__*/ React.createElement("span", {
        style: {
            color: '#000',
            fontWeight: 900,
            fontSize: 18,
            letterSpacing: '1px',
            whiteSpace: 'nowrap',
            textTransform: 'uppercase',
            transform: 'skewX(-8deg)'
        }
    }, "CRIME SCENE — DO NOT CROSS — CRIME SCENE — DO NOT CROSS")), /*#__PURE__*/ React.createElement("style", null, `
      @keyframes windWave1 {
        0% { transform: rotate(-15deg) translateY(0) skewX(0deg); }
        25% { transform: rotate(-15deg) translateY(-2px) skewX(-1deg); }
        50% { transform: rotate(-15deg) translateY(1px) skewX(1deg); }
        75% { transform: rotate(-15deg) translateY(-1px) skewX(-0.5deg); }
        100% { transform: rotate(-15deg) translateY(0) skewX(0deg); }
      }
      @keyframes windWave2 {
        0% { transform: rotate(15deg) translateY(0) skewX(0deg); }
        20% { transform: rotate(15deg) translateY(1px) skewX(1deg); }
        50% { transform: rotate(15deg) translateY(-2px) skewX(-1.5deg); }
        80% { transform: rotate(15deg) translateY(1px) skewX(0.5deg); }
        100% { transform: rotate(15deg) translateY(0) skewX(0deg); }
      }
    `));
}
export const layout = {
    areaId: 'content',
    sortOrder: 20
};
