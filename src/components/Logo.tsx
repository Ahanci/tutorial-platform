import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Logo({ size = "md", className = "" }: LogoProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Background circle with gradient */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>

        {/* Main circle */}
        <circle cx="24" cy="24" r="22" fill="url(#logoGradient)" />

        {/* Book/Education symbol */}
        <path
          d="M16 18C16 16.8954 16.8954 16 18 16H30C31.1046 16 32 16.8954 32 18V32C32 33.1046 31.1046 34 30 34H18C16.8954 34 16 33.1046 16 32V18Z"
          fill="white"
          opacity="0.9"
        />

        {/* Book lines */}
        <rect x="20" y="20" width="8" height="1" fill="#3B82F6" rx="0.5" />
        <rect x="20" y="23" width="6" height="1" fill="#3B82F6" rx="0.5" />
        <rect x="20" y="26" width="7" height="1" fill="#3B82F6" rx="0.5" />
        <rect x="20" y="29" width="5" height="1" fill="#3B82F6" rx="0.5" />

        {/* Star for success */}
        <path
          d="M24 12L25.5 15.5L29 16L26.5 18.5L27 22L24 20.5L21 22L21.5 18.5L19 16L22.5 15.5L24 12Z"
          fill="#FBBF24"
        />
      </svg>
    </div>
  );
}
