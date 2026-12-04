import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NHDB — National Health Digital Backbone',
    short_name: 'NHDB',
    description:
      'Infrastructure nationale de santé numérique souveraine bâtie sur Hyperledger Fabric, éditée par SYNTHI-AI.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F6F7F5',
    theme_color: '#0B7A66',
    lang: 'fr-FR',
    categories: ['health', 'medical', 'productivity'],
  }
}
