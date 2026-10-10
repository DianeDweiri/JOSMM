'use client';

import { useEffect, useState } from 'react';

type Meteor = {
  id: number;
  top: number;
  left: number;
  delay: number;
  duration: number;
  length: number;
  thickness: number;
  big: boolean;
};

export default function MeteorShower({ count = 9 }: { count?: number }) {
  const [meteors, setMeteors] = useState<Meteor[]>([]);

  // Generated after mount so server and client HTML always match
  useEffect(() => {
    setMeteors(
      Array.from({ length: count }, (_, i) => {
        const big = i % 4 === 0;
        return {
          id: i,
          top: Math.random() * 42,
          left: 35 + Math.random() * 65,
          delay: Math.random() * 7,
          duration: 7 + Math.random() * 6,
          length: big ? 220 + Math.random() * 100 : 110 + Math.random() * 110,
          thickness: big ? 3 : 2,
          big,
        };
      })
    );
  }, [count]);

  return (
    <div className="meteor-layer" aria-hidden="true">
      <style>{`
        .meteor-layer {
          position: absolute; inset: 0;
          overflow: hidden; pointer-events: none; z-index: 1;
        }
        .meteor-rot { position: absolute; transform: rotate(-35deg); }
        .meteor {
          position: relative;
          border-radius: 9999px;
          background: linear-gradient(90deg,
            rgba(255,255,255,1) 0%,
            rgba(255,190,120,0.95) 12%,
            rgba(232,85,10,0.55) 45%,
            rgba(232,85,10,0) 100%);
          filter: drop-shadow(0 0 6px rgba(255,140,60,0.8));
          opacity: 0;
          animation-name: meteor-fly;
          animation-timing-function: cubic-bezier(0.3, 0.1, 0.6, 1);
          animation-iteration-count: infinite;
        }
        .meteor::before {
          content: '';
          position: absolute; left: -2px; top: 50%;
          width: 6px; height: 6px; border-radius: 50%;
          transform: translateY(-50%);
          background: #fff;
          box-shadow: 0 0 10px 3px rgba(255,200,140,0.95), 0 0 22px 6px rgba(232,85,10,0.55);
        }
        .meteor.big::before { width: 9px; height: 9px; }
        @keyframes meteor-fly {
          0%   { transform: translateX(0); opacity: 0; }
          3%   { opacity: 1; }
          18%  { opacity: 1; }
          26%  { transform: translateX(-62vw); opacity: 0; }
          100% { transform: translateX(-62vw); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .meteor { animation: none; opacity: 0; }
        }
      `}</style>
      {meteors.map((m) => (
        <div key={m.id} className="meteor-rot" style={{ top: `${m.top}%`, left: `${m.left}%` }}>
          <div
            className={`meteor${m.big ? ' big' : ''}`}
            style={{
              width: `${m.length}px`,
              height: `${m.thickness}px`,
              animationDuration: `${m.duration}s`,
              animationDelay: `${m.delay}s`,
            }}
          />
        </div>
      ))}
    </div>
  );
}
