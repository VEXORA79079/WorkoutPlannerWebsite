import React from 'react';

interface GmailLogoProps {
  className?: string;
}

export const GmailLogo = ({ className = "w-6 h-6" }: GmailLogoProps) => (
  <svg className={className} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path fill="#4285f4" d="M45,16.2V38.5c0,1.933-1.567,3.5-3.5,3.5H36V18L24,27L12,18v24H6.5C4.567,42,3,40.433,3,38.5V16.2 c0-1.213,0.628-2.336,1.673-2.977l18.5-11.339c0.511-0.313,1.143-0.313,1.654,0l18.5,11.339C44.372,13.864,45,14.987,45,16.2z"/>
    <path fill="#34a853" d="M36,18v24h6.5c1.933,0,3.5-1.567,3.5-3.5V16.2c0-1.213-0.628-2.336-1.673-2.977l-8.327-5.105V18z"/>
    <path fill="#fbbc05" d="M12,18v24H6.5C4.567,42,3,40.433,3,38.5V16.2c0-1.213,0.628-2.336,1.673-2.977l8.327-5.105V18z"/>
    <path fill="#ea4335" d="M24,27l12-9V8.118l-11.173-6.848c-0.511-0.313-1.143-0.313-1.654,0L12,8.118V18L24,27z"/>
  </svg>
);
