import React from 'react';

interface SecurityShieldLoaderProps {
  className?: string;
  size?: number;
}

export const SecurityShieldLoader: React.FC<SecurityShieldLoaderProps> = ({
  className = '',
  size = 76,
}) => {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <div className="security-loader">
        <svg
          className="security-container"
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            className="shield-track"
            d="M32 4L52 12V28C52 42 44 52 32 59C20 52 12 42 12 28V12L32 4Z"
          />
          <path
            className="shield"
            pathLength={100}
            d="M32 4L52 12V28C52 42 44 52 32 59C20 52 12 42 12 28V12L32 4Z"
          />
          <rect className="lock-body" x={23} y={28} width={18} height={15} rx={3} />
          <path
            className="lock"
            d="M27 28V23C27 20.2 29.2 18 32 18C34.8 18 37 20.2 37 23V28"
          />
          <circle className="keyhole" cx={32} cy={34} r={2} />
          <path className="keyhole-line" d="M32 36V39" />
          <line className="scan" x1={16} y1={16} x2={48} y2={16} />
        </svg>
      </div>
    </div>
  );
};

export default SecurityShieldLoader;
