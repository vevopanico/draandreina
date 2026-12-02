import portrait from '@/assets/portrait.jpg.asset.json';
import about from '@/assets/about.jpg.asset.json';
import appointment from '@/assets/appointment.jpg.asset.json';
import fullface from '@/assets/fullface.jpg.asset.json';

// One original photograph per section; share this assignment across the page.
export const clinicPhotos = {
  hero: portrait,
  about,
  journey: appointment,
  appointment: fullface,
} as const;