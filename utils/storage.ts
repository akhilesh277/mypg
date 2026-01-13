
import { PGMember } from '../types';

const STORAGE_KEY = 'my_pg_data';

export const getMembers = (): PGMember[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to read from localStorage', error);
    return [];
  }
};

export const saveMembers = (members: PGMember[]): boolean => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
    return true;
  } catch (error) {
    console.error('Failed to save to localStorage', error);
    alert('Storage limit exceeded. Please try smaller photos or clear space.');
    return false;
  }
};

export const compressImage = (base64: string, maxWidth = 300): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = base64;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.7)); // 0.7 quality
      } else {
        resolve(base64);
      }
    };
  });
};
