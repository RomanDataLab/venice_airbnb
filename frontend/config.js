// Stadia Maps configuration
// For production, set VITE_STADIA_MAPS_API_KEY in Vercel environment variables
// For local development, you can modify the API key here or use .env.local file
export const stadiaMapsConfig = {
  apiKey: import.meta.env.VITE_STADIA_MAPS_API_KEY || 'b19a9ef4-83b1-41e7-99c4-51718847054b'
};

// CARTO Basemaps configuration
// Key must be set as VITE_CARTO_MAPS_API_KEY (Vercel env var, or frontend/.env.local for dev).
// Without it CARTO serves an "API KEY REQUIRED" placeholder tile, still with HTTP 200.
export const cartoBasemapsConfig = {
  apiKey: import.meta.env.VITE_CARTO_MAPS_API_KEY || ''
};

