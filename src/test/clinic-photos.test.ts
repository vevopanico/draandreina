import { describe, expect, it } from 'vitest';
import { clinicPhotos } from '@/lib/clinic-photos';

describe('Professional photographs', () => {
  it('assigns the four supplied originals without repeating any photograph', () => {
    const photos = Object.values(clinicPhotos);
    expect(photos).toHaveLength(4);
    expect(new Set(photos.map(photo => photo.asset_id)).size).toBe(4);
    expect(photos.map(photo => photo.original_filename).sort()).toEqual([
      'about.jpg', 'appointment.jpg', 'fullface.jpg', 'portrait.jpg',
    ]);
  });
});