import React from 'react';

/** AWC Connect is an installable web app (PWA), not an App Store / Google Play listing. */
export const CONNECT_URL = 'https://awc-connect.vercel.app/welcome';
export const CONNECT_DISPLAY = 'awc-connect.vercel.app';
/** This site's own install help page (the iPhone / Android steps). */
export const CONNECT_INSTALL_PATH = '/connect/install';

export type Platform = 'ios' | 'android';

export const detectPlatform = (): Platform | null => {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  // iPadOS reports as Mac, so also check for touch support.
  if (/iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  return null;
};

export const INSTALL_STEPS: Record<Platform, { icon: string; text: React.ReactNode }[]> = {
  ios: [
    { icon: 'fa-solid fa-compass', text: <>Tap <strong>Open AWC Connect</strong> (use <strong>Safari</strong>)</> },
    { icon: 'fa-solid fa-ellipsis', text: <>Tap the <strong>three dots •••</strong> at the bottom right, then <strong>Share</strong>. (Older iPhones: tap the <strong>Share</strong> button at the bottom.)</> },
    { icon: 'fa-solid fa-square-plus', text: <>Scroll down and tap <strong>Add to Home Screen</strong>. Don't see it? Tap <strong>View More</strong> first.</> },
    { icon: 'fa-solid fa-check', text: <>Tap <strong>Add</strong> in the top right</> },
  ],
  android: [
    { icon: 'fa-brands fa-chrome', text: <>Tap <strong>Open AWC Connect</strong> (use <strong>Chrome</strong>)</> },
    { icon: 'fa-solid fa-ellipsis-vertical', text: <>Tap the <strong>⋮ menu</strong> in the top-right corner</> },
    { icon: 'fa-solid fa-square-plus', text: <>Tap <strong>Install and create shortcut</strong> (some phones say <strong>Install app</strong> or <strong>Add to Home screen</strong>)</> },
  ],
};

export const CONNECT_FEATURES = [
  { icon: 'fa-solid fa-tower-broadcast', label: 'Watch Live & Archives' },
  { icon: 'fa-solid fa-heart', label: 'Easy Mobile Giving' },
  { icon: 'fa-solid fa-hands-praying', label: 'Prayer Requests' },
  { icon: 'fa-solid fa-bell', label: 'Event Updates' },
];
