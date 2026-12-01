import React from 'react';
import { cn } from '../../../utils/cn';
import gwMarkImg from '../../../assets/gw-manpower-mark.png';
import gwFullLogoImg from '../../../assets/gw-manpower-logo.png';

/**
 * Brand mark rendering the client's transparent logo mark inside a crisp rounded badge.
 */
export const PeopleSiteMark = ({ size = 44, className = '' }) => (
  <div
    style={{ width: size, height: size }}
    className={cn(
      'shrink-0 rounded-full bg-white/95 shadow-sm border border-white/85 flex items-center justify-center overflow-hidden',
      className
    )}
  >
    <img
      src={gwMarkImg}
      alt="GW Manpower Logo"
      className="w-full h-full object-contain scale-[1.18]"
    />
  </div>
);

const PeopleSiteLogo = ({
  size = 48,
  showWordmark = true,
  className = '',
}) => (
  <div className={cn('inline-flex items-center justify-center select-none', className)}>
    {showWordmark ? (
      <img
        src={gwFullLogoImg}
        alt="GW Manpower - Connecting Talent to Opportunity"
        style={{ height: Math.max(size + 14, 52) }}
        className="w-auto object-contain"
      />
    ) : (
      <PeopleSiteMark size={size} />
    )}
  </div>
);

export default PeopleSiteLogo;
