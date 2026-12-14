---
slug: escapadas
order: 6
name: Pirineos sin bus
featured: false
public: false
verified: '2026-12-13'
stack: [React, Vite, Workbox]
width: 1242
height: 2184
image: /images/projects/escapadas.webp
repo: https://github.com/danilopgon/pirineos-pwa
title:
  {
    'es': 'Una guía para cuando se acaba la cobertura',
    'en': 'A travel guide for when the signal drops',
  }
teaser:
  es: 'Abre la guía de viaje una vez con conexión y podrás consultarla sin cobertura.'
  en: 'Open the travel guide once online and you can use it offline.'
summary:
  {
    'es': 'Pasé de una guía para un solo viaje a una aplicación que separa los planes y funciona sin red tras la primera visita.',
    'en': 'I turned a single-trip guide into an app that keeps trips separate and works offline after the first visit.',
  }
role: { 'es': 'Desarrollo de la aplicación web', 'en': 'Web app development' }
status: { 'es': 'PWA probada en Chrome', 'en': 'PWA tested in Chrome' }
caption:
  {
    'es': 'Vista sin conexión con una guía ficticia.',
    'en': 'Offline view with a fictional guide.',
  }
sources:
  - {
      'url': 'https://github.com/danilopgon/pirineos-pwa/blob/3b8ba953cb32db8246583e3c451d329933bb226d/src/App.tsx',
      'es': 'Selección de guía',
      'en': 'Guide selection',
    }
  - {
      'url': 'https://github.com/danilopgon/pirineos-pwa/blob/3b8ba953cb32db8246583e3c451d329933bb226d/vite.config.ts',
      'es': 'Precarga de recursos',
      'en': 'Precaching',
    }
  - {
      'url': 'https://github.com/danilopgon/pirineos-pwa/pull/5',
      'es': 'Arquitectura multiviaje',
      'en': 'Multi-trip architecture',
    }
---

# es

## Cambiar de viaje sin mezclar los planes

La primera versión podía dar por hecho qué guía estaba abierta. Al añadir otra, una selección guardada podía acabar en el viaje equivocado. Ahora la URL identifica la guía y cada viaje conserva su propio estado. Así puedo añadir contenido sin mantener una aplicación distinta por destino.

## La primera carga importa

Workbox guarda la aplicación durante la primera visita. En Chrome, tras dejar que el service worker tomara el control, cortamos la red y recargamos. La guía respondió desde la caché y permitió cambiar de sección. Hay que abrirla antes de salir. La prueba deja fuera los mapas externos y el primer arranque sin conexión.

# en

## Switching trips without mixing plans

The first version could assume which guide was open. Adding another meant a saved selection could appear in the wrong trip. The URL now identifies the guide and each trip keeps its own state. I can add content without maintaining a separate app per destination.

## The first load matters

Workbox caches the app on the first visit. In Chrome, once the service worker took control, we disconnected the network and reloaded. The cached guide opened and we could switch sections. It needs to be opened before departure. External maps and a first launch offline were outside the test.
