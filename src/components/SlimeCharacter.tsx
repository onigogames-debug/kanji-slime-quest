import { useMemo } from 'react';
import './SlimeCharacter.css';

interface SlimeProps {
  grade?: number; // 10 is lowest, 1 is highest
}

export default function SlimeCharacter({ grade = 10 }: SlimeProps) {
  // Determine evolution tier based on grade
  // Tier 1: Grade 10-8
  // Tier 2: Grade 7-5
  // Tier 3: Grade 4-2
  // Tier 4: Grade 1 (and 1.5/Pre-1)
  const tier = useMemo(() => {
    if (grade <= 1.5) return 4;
    if (grade <= 4) return 3;
    if (grade <= 7) return 2;
    return 1;
  }, [grade]);

  // Define visuals based on tier
  const visuals = useMemo(() => {
    switch (tier) {
      case 4: // God Slime
        return {
          bodyGrad: ['#f8fafc', '#e2e8f0', '#94a3b8'],
          glowColor: 'rgba(250, 204, 21, 0.8)',
          particleColor: 'rgba(255, 255, 255, 0.9)',
          hasCrown: true,
          hasAura: true,
          auraSpread: '10',
        };
      case 3: // Crimson Slime
        return {
          bodyGrad: ['#f87171', '#dc2626', '#991b1b'],
          glowColor: 'rgba(239, 68, 68, 0.6)',
          particleColor: 'rgba(250, 204, 21, 0.8)', // Gold particles
          hasCrown: false,
          hasAura: true,
          auraSpread: '6',
        };
      case 2: // Emerald Slime
        return {
          bodyGrad: ['#34d399', '#059669', '#064e3b'],
          glowColor: 'rgba(16, 185, 129, 0.5)',
          particleColor: 'rgba(110, 231, 183, 0.8)',
          hasCrown: false,
          hasAura: false,
          auraSpread: '4',
        };
      case 1: // Blue Slime
      default:
        return {
          bodyGrad: ['#38bdf8', '#0284c7', '#0369a1'],
          glowColor: 'rgba(14, 165, 233, 0.4)',
          particleColor: 'rgba(14, 165, 233, 0.8)',
          hasCrown: false,
          hasAura: false,
          auraSpread: '4',
        };
    }
  }, [tier]);

  return (
    <div className={`slime-container animate-bounce-soft tier-${tier}`}>
      <svg 
        width="140" 
        height="140" 
        viewBox="0 0 140 140" 
        xmlns="http://www.w3.org/2000/svg"
        className="slime-svg animate-pulse-glow"
      >
        <defs>
          <radialGradient id={`slimeBodyGrad-${tier}`} cx="45%" cy="30%" r="70%">
            <stop offset="0%" stopColor={visuals.bodyGrad[0]} />
            <stop offset="60%" stopColor={visuals.bodyGrad[1]} />
            <stop offset="100%" stopColor={visuals.bodyGrad[2]} />
          </radialGradient>

          <filter id={`slimeGlow-${tier}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation={visuals.auraSpread} result="blur"/>
            <feComposite in="SourceGraphic" in2="blur" operator="over"/>
          </filter>
        </defs>
        
        {/* Drop shadow / Base glow */}
        <ellipse cx="70" cy="120" rx="45" ry="8" fill={visuals.glowColor} filter={`url(#slimeGlow-${tier})`} />
        
        {/* Supreme Aura for Tier 3 and 4 */}
        {visuals.hasAura && (
          <path 
            d="M 20 110 C -10 50, 40 0, 70 0 C 100 0, 150 50, 120 110 Z" 
            fill="none" 
            stroke={visuals.glowColor} 
            strokeWidth="3" 
            filter={`url(#slimeGlow-${tier})`} 
            opacity="0.6"
          />
        )}

        {/* Crown for Tier 4 */}
        {visuals.hasCrown && (
          <g transform="translate(50, 10)" className="slime-crown">
            <path d="M 0 30 L 10 0 L 20 20 L 30 0 L 40 30 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2" strokeLinejoin="round"/>
            <circle cx="10" cy="0" r="3" fill="#ef4444" />
            <circle cx="20" cy="20" r="3" fill="#3b82f6" />
            <circle cx="30" cy="0" r="3" fill="#ef4444" />
          </g>
        )}

        {/* Main Body */}
        <path 
          d="M 70 30 C 110 30, 130 75, 125 105 C 122 120, 95 120, 70 120 C 45 120, 18 120, 15 105 C 10 75, 30 30, 70 30 Z" 
          fill={`url(#slimeBodyGrad-${tier})`}
          filter={`url(#slimeGlow-${tier})`}
        />
        
        {/* Deep shadow at bottom */}
        <path 
          d="M 15 105 C 18 120, 45 120, 70 120 C 95 120, 122 120, 125 105 C 120 112, 95 112, 70 112 C 45 112, 20 112, 15 105 Z" 
          fill="rgba(0,0,0,0.15)" 
        />

        {/* 3D Highlight Curve */}
        <path 
          d="M 35 55 C 50 40, 80 40, 95 55" 
          stroke="rgba(255, 255, 255, 0.6)" 
          strokeWidth="6" 
          strokeLinecap="round" 
          fill="none" 
        />
        <path 
          d="M 40 50 L 45 45 M 90 50 L 85 45" 
          stroke="rgba(255, 255, 255, 0.4)" 
          strokeWidth="3" 
          strokeLinecap="round" 
        />
        
        {/* Eyes: Blinking Anime Style */}
        <g className="slime-eyes" fill="#ffffff">
          <ellipse cx="50" cy="80" rx="7" ry="10" />
          <circle cx="50" cy="77" r="3" fill="#0f172a" />
          <circle cx="52" cy="75" r="1" fill="#fff" />
          
          <ellipse cx="90" cy="80" rx="7" ry="10" />
          <circle cx="90" cy="77" r="3" fill="#0f172a" />
          <circle cx="92" cy="75" r="1" fill="#fff" />
        </g>

        {/* Cheeks */}
        <ellipse cx="40" cy="90" rx="6" ry="3" fill="rgba(239, 68, 68, 0.3)" />
        <ellipse cx="100" cy="90" rx="6" ry="3" fill="rgba(239, 68, 68, 0.3)" />

        {/* Particles */}
        <circle cx="20" cy="60" r="3" fill="rgba(255,255,255,0.8)" className="particle" />
        <circle cx="115" cy="50" r="4" fill={visuals.particleColor} className="particle" />
        <circle cx="90" cy="30" r="2.5" fill="rgba(255,255,255,0.6)" className="particle" />
        <circle cx="30" cy="20" r="2" fill={visuals.particleColor} className="particle" />
      </svg>
    </div>
  );
}
