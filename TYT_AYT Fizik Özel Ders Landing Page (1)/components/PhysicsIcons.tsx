import React from 'react';

interface IconProps {
  className?: string;
}

export const AtomIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="2" fill="currentColor"/>
    <ellipse cx="12" cy="12" rx="8" ry="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <ellipse cx="12" cy="12" rx="3" ry="8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <ellipse cx="12" cy="12" rx="6.5" ry="5" stroke="currentColor" strokeWidth="1.5" fill="none" transform="rotate(60 12 12)"/>
  </svg>
);

export const FormulaIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <text x="7" y="9" fontSize="4" fill="currentColor">F=ma</text>
    <text x="6" y="14" fontSize="4" fill="currentColor">E=mc²</text>
    <text x="5" y="19" fontSize="4" fill="currentColor">P=F/A</text>
  </svg>
);

export const WaveIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 12c0-3 1.5-6 4-6s4 3 4 6-1.5 6-4 6M14 12c0-3 1.5-6 4-6s4 3 4 6-1.5 6-4 6" stroke="currentColor" strokeWidth="1.5" fill="none"/>
  </svg>
);

export const LightningIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 2L4 14h6l-2 8 9-12h-6l2-8z" fill="currentColor"/>
  </svg>
);

export const GearIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const GraphIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 20V4h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M7 16c2-6 4-2 6-8s4 2 6-4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="7" cy="16" r="1.5" fill="currentColor"/>
    <circle cx="13" cy="8" r="1.5" fill="currentColor"/>
    <circle cx="19" cy="12" r="1.5" fill="currentColor"/>
  </svg>
);

export const MotionIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L22 12L12 22L2 12L12 2Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M8 12L16 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M14 10L16 12L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const ForceIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L12 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M6 8L12 2L18 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="12" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
  </svg>
);

export const EnergyIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M12 8V4M12 20V16M16 12H20M4 12H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M16.24 16.24L19.07 19.07M4.93 4.93L7.76 7.76M16.24 7.76L19.07 4.93M4.93 19.07L7.76 16.24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const TemperatureIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 4V14.5C15.21 15.15 16 16.46 16 18C16 20.21 14.21 22 12 22C9.79 22 8 20.21 8 18C8 16.46 8.79 15.15 10 14.5V4C10 2.9 10.9 2 12 2C13.1 2 14 2.9 14 4Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="18" r="2" fill="currentColor"/>
  </svg>
);

export const PressureIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M12 8V16M8 12H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1" opacity="0.5" strokeLinecap="round"/>
  </svg>
);

export const MagnetIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 12C4 16.42 7.58 20 12 20C16.42 20 20 16.42 20 12C20 7.58 16.42 4 12 4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M8 6V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M16 6V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <text x="7" y="8" fontSize="3" fill="red">N</text>
    <text x="15" y="8" fontSize="3" fill="blue">S</text>
  </svg>
);

export const VectorIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 12L21 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M18 8L21 12L18 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 3L12 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M8 18L12 21L16 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const OpticsIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 12C4 4 8 2 12 2C16 2 20 4 22 12C20 20 16 22 12 22C8 22 4 20 2 12Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="12" r="1" fill="currentColor"/>
  </svg>
);

export const CircuitIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 12H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M16 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <rect x="8" y="10" width="8" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M10 10V8M14 10V8M10 14V16M14 14V16" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
  </svg>
);

export const FluidIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 18H21V20C21 21.1 20.1 22 19 22H5C3.9 22 3 21.1 3 20V18Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M4 18C4 16 6 14 8 14C10 14 12 16 12 14C12 12 14 10 16 10C18 10 20 12 20 14" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="6" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="18" cy="8" r="1.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
  </svg>
);

export const OscillationIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2V22" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
    <path d="M2 12C4 6 6 6 8 12C10 18 12 18 14 12C16 6 18 6 20 12C22 18 22 18 22 12" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="8" cy="12" r="1" fill="currentColor"/>
    <circle cx="16" cy="12" r="1" fill="currentColor"/>
  </svg>
);

export const QuantumIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="1" fill="currentColor"/>
    <path d="M12 8C14 8 16 10 16 12C16 14 14 16 12 16C10 16 8 14 8 12C8 10 10 8 12 8Z" stroke="currentColor" strokeWidth="1" opacity="0.5" fill="none"/>
    <path d="M12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4Z" stroke="currentColor" strokeWidth="1" opacity="0.3" fill="none"/>
    <path d="M2 12H22M12 2V22" stroke="currentColor" strokeWidth="0.5" opacity="0.2"/>
  </svg>
);

export const RelativityIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="12" y="15" fontSize="10" fill="currentColor" textAnchor="middle">E=mc²</text>
    <path d="M3 3L21 21M21 3L3 21" stroke="currentColor" strokeWidth="0.5" opacity="0.2"/>
    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1" opacity="0.3" fill="none"/>
  </svg>
);

export const SoundIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 9V15H7L12 20V4L7 9H3Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M15.54 8.46C16.42 9.34 17 10.61 17 12C17 13.39 16.42 14.66 15.54 15.54" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M18.07 5.93C19.95 7.81 21 10.35 21 12.93C21 15.51 19.95 18.05 18.07 19.93" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const FrictionIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="15" width="16" height="4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <rect x="7" y="10" width="10" height="5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M12 10L12 7M10 7L14 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M14 7L16 5M10 7L8 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const RotationIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="12" r="2" fill="currentColor"/>
    <path d="M12 4L10 6M12 4L14 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M20 12L18 10M20 12L18 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const ElasticityIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 12H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M16 12H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="12" r="1" fill="currentColor"/>
  </svg>
);

export const RadiationIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="2" fill="currentColor"/>
    <path d="M12 2L12 8M22 12L16 12M12 22L12 16M2 12L8 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M19.07 4.93L15.54 8.46M19.07 19.07L15.54 15.54M4.93 19.07L8.46 15.54M4.93 4.93L8.46 8.46" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const CapacitorIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 12H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M16 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M10 6V18M14 6V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export const InductorIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 12H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M18 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M6 12C8 8 8 16 10 12C12 8 12 16 14 12C16 8 16 16 18 12" stroke="currentColor" strokeWidth="1.5" fill="none"/>
  </svg>
);

export const PendulumIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L12 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 4L16 18" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="16" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M10 2L14 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export const ProjectileIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 20C3 20 6 16 12 12C18 8 21 4 21 4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="21" cy="4" r="1" fill="currentColor"/>
    <circle cx="3" cy="20" r="1" fill="currentColor"/>
    <path d="M17 6L19 4L17 2" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
  </svg>
);

export const CentrifugalIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="12" r="1" fill="currentColor"/>
    <path d="M12 12L18 6" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="18" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M20 4L18 6L20 8" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
  </svg>
);

export const ConductionIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="6" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M8 10H16M8 14H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M2 12H4M20 12H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="2" cy="12" r="1" fill="red"/>
    <circle cx="22" cy="12" r="1" fill="blue"/>
  </svg>
);

export const RefractionIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 12H22" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
    <path d="M2 8L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 12L18 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="12" cy="12" r="1" fill="currentColor"/>
  </svg>
);

export const InterferenceIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="12" r="6" stroke="currentColor" strokeWidth="1" opacity="0.5" fill="none"/>
    <circle cx="16" cy="12" r="6" stroke="currentColor" strokeWidth="1" opacity="0.5" fill="none"/>
    <circle cx="8" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="16" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
  </svg>
);

export const PolarizationIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M6 9V15M10 8V16M14 9V15M18 8V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="12" cy="12" r="1" fill="currentColor"/>
  </svg>
);

// Motivational Icons
export const RocketIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L15 8L12 10L9 8L12 2Z" fill="currentColor"/>
    <path d="M12 10L15 16H9L12 10Z" fill="currentColor" opacity="0.7"/>
    <path d="M9 16L7 20H17L15 16" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="7" r="1" fill="white"/>
    <path d="M6 12L8 14M18 12L16 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const StarIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
  </svg>
);

export const TrophyIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 9C6 10.61 6.59 12.08 7.57 13.2C8.55 14.32 9.84 15 11.25 15H12.75C14.16 15 15.45 14.32 16.43 13.2C17.41 12.08 18 10.61 18 9V7C18 5.89 17.1 5 16 5H8C6.9 5 6 5.89 6 7V9Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M6 7H4C2.9 7 2 7.9 2 9C2 10.1 2.9 11 4 11H6" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M18 7H20C21.1 7 22 7.9 22 9C22 10.1 21.1 11 20 11H18" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M8 21H16M10 15V21M14 15V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const BrainIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3C14.21 3 16 4.79 16 7C16 8.19 15.54 9.27 14.8 10.07C15.54 10.87 16 11.95 16 13.14C16 15.35 14.21 17.14 12 17.14C9.79 17.14 8 15.35 8 13.14C8 11.95 8.46 10.87 9.2 10.07C8.46 9.27 8 8.19 8 7C8 4.79 9.79 3 12 3Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M8 10C6.9 10 6 10.9 6 12S6.9 14 8 14M16 10C17.1 10 18 10.9 18 12S17.1 14 16 14" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="10" cy="8" r="0.5" fill="currentColor"/>
    <circle cx="14" cy="8" r="0.5" fill="currentColor"/>
    <circle cx="10" cy="12" r="0.5" fill="currentColor"/>
    <circle cx="14" cy="12" r="0.5" fill="currentColor"/>
  </svg>
);

export const TargetIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="12" r="2" fill="currentColor"/>
    <path d="M22 12H18M6 12H2M12 6V2M12 22V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const SparkleIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3L13.5 8.5L19 10L13.5 11.5L12 17L10.5 11.5L5 10L10.5 8.5L12 3Z" fill="currentColor"/>
    <path d="M19 4L19.5 6L21.5 6.5L19.5 7L19 9L18.5 7L16.5 6.5L18.5 6L19 4Z" fill="currentColor" opacity="0.7"/>
    <path d="M7 16L7.5 17.5L9 18L7.5 18.5L7 20L6.5 18.5L5 18L6.5 17.5L7 16Z" fill="currentColor" opacity="0.7"/>
  </svg>
);

export const AwardIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M8 14L6 21L12 18L18 21L16 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 5L13 7H15L13.5 8.5L14 10L12 9L10 10L10.5 8.5L9 7H11L12 5Z" fill="currentColor"/>
  </svg>
);

export const GrowthIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 17L9 11L13 15L21 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 7H21V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="9" cy="11" r="1" fill="currentColor"/>
    <circle cx="13" cy="15" r="1" fill="currentColor"/>
    <circle cx="21" cy="7" r="1" fill="currentColor"/>
  </svg>
);

export const IdeaBulbIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 21H15M12 3C8.68 3 6 5.68 6 9C6 11.03 7.13 12.78 8.8 13.66C9.25 13.91 9.5 14.36 9.5 14.85V17H14.5V14.85C14.5 14.36 14.75 13.91 15.2 13.66C16.87 12.78 18 11.03 18 9C18 5.68 15.32 3 12 3Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <path d="M12 7V11M10 9H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const FlameIcon: React.FC<IconProps> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C12 2 19 8 12 15C12 15 9 12 12 8C12 8 8 11 8 16C8 18.21 9.79 20 12 20S16 18.21 16 16C16 11 12 2 12 2Z" fill="currentColor"/>
    <path d="M12 8C12 8 14 10 12 13C12 13 11 12 12 10C12 10 10 11 10 14C10 15.1 10.9 16 12 16S14 15.1 14 14C14 11 12 8 12 8Z" fill="white" opacity="0.7"/>
  </svg>
);