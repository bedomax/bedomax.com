import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Bedo',
    short_name: 'Bedo',
    description: 'Sitio personal de Bedo. Software, productos con IA, blog y asesoría técnica y de producto.',
    start_url: '/',
    display: 'standalone',
    background_color: '#1E3A8A',
    theme_color: '#3B5BDB',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
    categories: ['business', 'productivity', 'developer'],
    lang: 'es',
    orientation: 'portrait-primary',
    scope: '/',
  }
}
