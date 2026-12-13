---
slug: hotel-sur
order: 5
name: Hotel Sur
featured: false
public: true
verified: '2026-12-13'
stack: [Next.js, GSAP, Lenis]
width: 1422
height: 706
image: /images/projects/hotel-sur.webp
repo: https://github.com/danilopgon/hotel-sur-2025
demo: https://hotelsur.es
title: { 'es': 'Dar movimiento a una portada de disco', 'en': 'Putting a record sleeve in motion' }
teaser:
  es: 'Cómo animé la portada de mi banda sin mover el horizonte.'
  en: 'How I animated my band’s homepage while keeping the horizon still.'
summary:
  {
    'es': 'La web de mi banda tenía que conservar su composición incluso con el movimiento desactivado.',
    'en': 'My band’s artwork needed to hold together even with motion turned off.',
  }
role: { 'es': 'Desarrollo web y animación', 'en': 'Web development and motion' }
status: { 'es': 'Publicada', 'en': 'Live' }
caption:
  {
    'es': 'Portada de Hotel Sur con la esfera sobre el paisaje',
    'en': 'Hotel Sur’s opening scene with the sphere above the landscape',
  }
sources:
  - {
      'url': 'https://github.com/danilopgon/hotel-sur-2025/blob/39cf622b8424ccf9fd30a5c8326e31eb5469df2b/src/components/sections/Hero.tsx',
      'es': 'Capas de la portada',
      'en': 'Opening layers',
    }
  - {
      'url': 'https://github.com/danilopgon/hotel-sur-2025/blob/39cf622b8424ccf9fd30a5c8326e31eb5469df2b/src/components/layout/LenisWrapper.tsx',
      'es': 'Preferencias de movimiento',
      'en': 'Motion preferences',
    }
---

# es

## Dos planos para una canción

Para la web de mi banda separé la esfera del paisaje en dos imágenes WebP. Así puedo mover el primer plano con GSAP sin desplazar el horizonte ni el nombre del grupo. A cambio, al variar el ancho tengo que encajar dos recortes en vez de uno.

## La composición en reposo

La portada parte de la imagen compuesta. Si el sistema pide reducir el movimiento, se omite la animación de entrada y se prescinde del desplazamiento suavizado de Lenis. Se puede llegar a la música sin esperar una transición.

# en

## Two planes for one song

I split the sphere and the landscape into two WebP images. GSAP can move the foreground while the horizon and the band’s name stay put. The cost is keeping two crops aligned across screen sizes.

## The still composition

The assembled image is the starting point. When the system requests reduced motion, the opening animation and Lenis smooth scrolling are skipped. Listeners can reach the music without waiting for a transition.
