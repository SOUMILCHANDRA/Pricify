/**
 * Shared PlatformLogo component.
 * Renders a grayscale platform logo at a uniform height.
 */
import React from 'react';
import { PLATFORM_LOGOS } from '../constants/design';

const PlatformLogo = ({ platform, className = 'h-4 grayscale opacity-50' }) => (
  <img
    src={PLATFORM_LOGOS[platform]}
    alt={platform}
    className={className}
  />
);

export default PlatformLogo;
