export const categories = {
  cizgi: { label: 'Çizgi', color: '#d9542b' },
  animasyon: { label: 'Animasyon', color: '#6a5acd' },
  oyun: { label: 'Oyun', color: '#16936b' },
  kitap: { label: 'Kitap', color: '#b7791f' },
  foto: { label: 'Foto', color: '#2b6cb0' },
  yazi: { label: 'Yazı', color: '#555555' },
} as const;
export type CategoryKey = keyof typeof categories;
