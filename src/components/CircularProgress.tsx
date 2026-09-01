import React from 'react';

interface CircularProgressProps {
  value: number; // 0 to 100
  size?: number; // default 72
  strokeWidth?: number; // default 7
  primaryColor?: string;
  secondaryColor?: string;
  label?: string;
  sublabel?: string;
  showValueText?: boolean;
  valueSuffix?: string;
  glow?: boolean;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  value,
  size = 72,
  strokeWidth = 7,
  primaryColor = '#3B82F6',
  secondaryColor = 'rgba(59, 130, 246, 0.15)',
  showValueText = true,
  valueSuffix = '%',
  glow = true,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedValue = Math.min(100, Math.max(0, value));
  const offset = circumference - (clampedValue / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={secondaryColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Animated Progress bar */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={primaryColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="none"
          className="transition-all duration-1000 ease-out"
          style={
            glow
              ? {
                  filter: `drop-shadow(0 0 6px ${primaryColor})`,
                }
              : undefined
          }
        />
      </svg>
      {showValueText && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center select-none">
          <span className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-100 font-sans">
            {Math.round(value)}
            <span className="text-[10px] font-normal text-slate-500 dark:text-slate-400 ml-0.5">
              {valueSuffix}
            </span>
          </span>
        </div>
      )}
    </div>
  );
};
