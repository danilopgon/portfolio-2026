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
  es: 'Cómo convertí la portada del disco de mi banda en una escena de tres planos.'
  en: 'How I turned my band’s album cover into a scene with three moving layers.'
summary:
  {
    'es': 'Para presentar Sobre La Gravedad (Parte 1), llevé la portada del disco a la web de mi banda. Desde esa primera pantalla se puede escuchar el disco o seguir explorando la discografía.',
    'en': 'I brought the cover of Sobre La Gravedad (Parte 1) to my band’s website. From that first screen, listeners can open the record or scroll through our back catalogue.',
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
  - {
      'url': 'https://github.com/danilopgon/hotel-sur-2025/blob/c79330f96ed637fdae66a12df202d0727a543db0/src/components/sections/Hero.tsx',
      'es': 'Primera composición en una imagen',
      'en': 'Earlier single-image version',
    }
  - {
      'url': 'https://github.com/danilopgon/hotel-sur-2025/blob/39cf622b8424ccf9fd30a5c8326e31eb5469df2b/src/app/page.tsx',
      'es': 'Secciones de la web',
      'en': 'Homepage sections',
    }
  - {
      'url': 'https://github.com/danilopgon/hotel-sur-2025/blob/39cf622b8424ccf9fd30a5c8326e31eb5469df2b/src/components/layout/Navbar.tsx',
      'es': 'Navegación móvil',
      'en': 'Mobile navigation',
    }
  - {
      'url': 'https://github.com/danilopgon/hotel-sur-2025/pull/12',
      'es': 'Retirada de las reservas',
      'en': 'Retiring reservations',
    }
---

# es

## Escuchar el disco desde la portada

Hotel Sur es mi banda de rock y electrónica de Tarancón (Cuenca). Al entrar en nuestra web se ve la esfera suspendida sobre el paisaje de la portada. Debajo del título dejé el botón para escuchar el disco en Spotify.

Al bajar por la página se pasa de la portada a la discografía. Ahí es donde quería que se notara la profundidad del paisaje.

## Separar la esfera del paisaje

En una versión anterior animé la portada entera. Al acercar la imagen, la esfera y el paisaje crecían a la vez. Podía cambiar el encuadre, pero la distancia entre ambos parecía siempre la misma.

Dividí la escena en tres imágenes WebP. Ahora, al bajar por la página, la esfera crece mientras el paisaje se aleja. Las nubes pasan por delante y el título sube. El fondo también se desplaza un poco en vertical. La sensación de profundidad viene de la diferencia entre esos movimientos.

GSAP vincula la animación al recorrido de la página. Si vuelves hacia arriba, la escena se recompone. Separar las capas me obligó a ajustar el encuadre para pantallas estrechas. En móvil la esfera llega al 170 % de su tamaño inicial y en escritorio al 130 %.

## La portada sin animación

Con la preferencia de movimiento reducido, la portada conserva las capas superpuestas y el enlace al disco. Se omiten el efecto de profundidad y el desplazamiento suavizado de Lenis. La sección sigue ocupando el mismo espacio en la página.

# en

## Play the record from the cover

Hotel Sur is my rock and electronic band from Tarancón, Spain. Our site opens on the sphere floating above the landscape from the album cover. I put a link to the record on Spotify just below the title.

As you scroll down, the cover gives way to the rest of our discography. That’s where I wanted you to get a sense of the depth of the landscape.

## Lifting the sphere off the landscape

In an earlier version I animated the whole cover as one image. Zooming in made the sphere and the landscape grow together. I could change the framing, but the distance between them always seemed the same.

I split the scene into three WebP images. As you scroll down, the sphere grows while the landscape recedes. Clouds pass in front and the title rises. The background moves a little vertically too. The difference between those movements gives the scene its depth.

GSAP ties the animation to scroll position. Scroll back up and the cover comes together again. Separating the layers meant adjusting the framing for narrow screens. The sphere reaches 170% of its starting size on mobile and 130% on desktop.

## The still cover

With reduced motion enabled, the layers and the link to the record stay in place. The page skips the parallax effect and Lenis smooth scrolling. The opening section still takes up the same amount of space.
