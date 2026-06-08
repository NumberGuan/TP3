import React from 'react';

export default function CategoryArt({ category }) {
  const cleanCategory = (category || 'otro').toLowerCase();

  const renderSvgContent = () => {
    switch (cleanCategory) {
      case 'comida':
        return (
          <>
            {/* Yellow base - plate / sun shape */}
            <circle
              cx="100"
              cy="75"
              r="48"
              fill="var(--ink-yellow)"
              className="art-layer-yellow"
            />
            {/* Pink layer - bowl / food slice shape */}
            <path
              d="M 52 75 A 48 48 0 0 0 148 75 Z"
              fill="var(--ink-pink)"
              className="art-layer-pink"
              style={{ mixBlendMode: 'multiply' }}
            />
            {/* Cyan layer - stylized steam / fork tines */}
            <g className="art-layer-cyan" style={{ mixBlendMode: 'multiply' }}>
              <path
                d="M 85,35 Q 90,25 90,15 M 100,35 Q 105,25 105,15 M 115,35 Q 120,25 120,15"
                stroke="var(--ink-cyan)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="85" cy="48" r="4" fill="var(--ink-cyan)" />
              <circle cx="100" cy="48" r="4" fill="var(--ink-cyan)" />
              <circle cx="115" cy="48" r="4" fill="var(--ink-cyan)" />
            </g>
          </>
        );

      case 'transporte':
        return (
          <>
            {/* Yellow layer - direction/speed shape */}
            <polygon
              points="40,25 160,75 40,125 70,75"
              fill="var(--ink-yellow)"
              className="art-layer-yellow"
            />
            {/* Cyan layer - route tracks */}
            <g className="art-layer-cyan" style={{ mixBlendMode: 'multiply' }}>
              <path
                d="M 20,40 C 80,40 120,110 180,110"
                stroke="var(--ink-cyan)"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 20,60 C 80,60 120,130 180,130"
                stroke="var(--ink-cyan)"
                strokeWidth="3"
                strokeDasharray="6 6"
                strokeLinecap="round"
                fill="none"
              />
            </g>
            {/* Pink layer - wheels/stops */}
            <g className="art-layer-pink" style={{ mixBlendMode: 'multiply' }}>
              <circle cx="60" cy="50" r="16" fill="var(--ink-pink)" />
              <circle cx="140" cy="100" r="16" fill="var(--ink-pink)" />
            </g>
          </>
        );

      case 'ocio':
        return (
          <>
            {/* Yellow spotlight */}
            <circle
              cx="80"
              cy="65"
              r="45"
              fill="var(--ink-yellow)"
              className="art-layer-yellow"
            />
            {/* Pink play button/ticket shape */}
            <polygon
              points="75,35 135,75 75,115"
              fill="var(--ink-pink)"
              className="art-layer-pink"
              style={{ mixBlendMode: 'multiply' }}
            />
            {/* Cyan sound waves & spark particles */}
            <g className="art-layer-cyan" style={{ mixBlendMode: 'multiply' }}>
              <path
                d="M 25,75 Q 40,50 45,75 T 65,75"
                stroke="var(--ink-cyan)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              {/* Star shapes */}
              <polygon points="140,25 145,35 155,35 147,42 150,52 140,45 130,52 133,42 125,35 135,35" fill="var(--ink-cyan)" />
              <polygon points="45,115 48,120 54,120 49,124 51,130 45,126 39,130 41,124 36,120 42,120" fill="var(--ink-cyan)" />
            </g>
          </>
        );

      case 'salud':
        return (
          <>
            {/* Yellow protection circle */}
            <circle
              cx="100"
              cy="75"
              r="52"
              fill="var(--ink-yellow)"
              className="art-layer-yellow"
            />
            {/* Cyan medical cross shape */}
            <g className="art-layer-cyan" style={{ mixBlendMode: 'multiply' }}>
              <rect x="84" y="30" width="32" height="90" rx="6" fill="var(--ink-cyan)" />
              <rect x="55" y="59" width="90" height="32" rx="6" fill="var(--ink-cyan)" />
            </g>
            {/* Pink heartbeat wave */}
            <path
              d="M 30,75 L 75,75 L 85,45 L 95,105 L 105,60 L 115,85 L 120,75 L 170,75"
              stroke="var(--ink-pink)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              className="art-layer-pink"
              style={{ mixBlendMode: 'multiply' }}
            />
          </>
        );

      case 'otro':
      default:
        return (
          <>
            {/* Yellow background rectangle */}
            <rect
              x="45"
              y="30"
              width="100"
              height="75"
              fill="var(--ink-yellow)"
              className="art-layer-yellow"
            />
            {/* Cyan modernist lines & grid */}
            <g className="art-layer-cyan" style={{ mixBlendMode: 'multiply' }}>
              <line x1="30" y1="45" x2="170" y2="45" stroke="var(--ink-cyan)" strokeWidth="3" />
              <line x1="30" y1="75" x2="170" y2="75" stroke="var(--ink-cyan)" strokeWidth="3" />
              <line x1="30" y1="105" x2="170" y2="105" stroke="var(--ink-cyan)" strokeWidth="3" />
              <line x1="70" y1="20" x2="70" y2="130" stroke="var(--ink-cyan)" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="130" y1="20" x2="130" y2="130" stroke="var(--ink-cyan)" strokeWidth="2" strokeDasharray="4 4" />
            </g>
            {/* Pink circle & diagonal block */}
            <g className="art-layer-pink" style={{ mixBlendMode: 'multiply' }}>
              <circle cx="100" cy="75" r="28" fill="var(--ink-pink)" />
              <polygon points="30,120 170,30 175,37 35,127" fill="var(--ink-pink)" />
            </g>
          </>
        );
    }
  };

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 200 150"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      {renderSvgContent()}
    </svg>
  );
}
