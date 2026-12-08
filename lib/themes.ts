export type Theme = {
  id: string;
  name: string;
  bg: string;
  blue: string;
  teal: string;
  violet: string;
  rose: string;
};

// Each theme re-colours the base background and the four glow blobs the screens use.
export const THEMES: Theme[] = [
  { id: 'midnight', name: 'Midnight', bg: '#0A0F1E', blue: '#3552C9', teal: '#1E9AA8', violet: '#5B46B8', rose: '#B84A4F' },
  { id: 'aurora',   name: 'Aurora',   bg: '#061312', blue: '#1F8F7A', teal: '#17B3A3', violet: '#2F6FD0', rose: '#6DBF5C' },
  { id: 'sunset',   name: 'Sunset',   bg: '#150C16', blue: '#8B3FA8', teal: '#D9577A', violet: '#B2447E', rose: '#E58A3C' },
  { id: 'ocean',    name: 'Ocean',    bg: '#06101C', blue: '#1F5FD0', teal: '#16A6C9', violet: '#2B7DE0', rose: '#2AA7B8' },
  { id: 'graphite', name: 'Graphite', bg: '#0C0D10', blue: '#4A4F63', teal: '#3A5560', violet: '#55506B', rose: '#5E4A4F' },
  { id: 'black',    name: 'Pure black', bg: '#000000', blue: '#1B2547', teal: '#10393F', violet: '#2A2150', rose: '#3A1B1E' },
];

export const getTheme = (id: string) => THEMES.find((t) => t.id === id) ?? THEMES[0];
