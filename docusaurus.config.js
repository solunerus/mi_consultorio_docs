// @ts-check
// Configuración del manual de usuario de MiConsultorio.
// Referencia: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Manual de MiConsultorio',
  tagline: 'Guía paso a paso para usar el sistema del consultorio',
  favicon: 'img/favicon.svg',
  // Tarjeta que se ve al compartir el enlace del manual.
  // (El logo es el ícono del sistema, copiado de priv/static/favicon.svg.)

  future: {
    v4: true,
  },

  // Cambia la dirección cuando se publique el manual.
  url: 'https://manual.example.com',
  baseUrl: '/',

  // Empresa que desarrolló el sistema; se cita en el encabezado y en el pie.
  organizationName: 'solunerus',
  projectName: 'manual_usuario_mi_consultorio',

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  // Todo el manual está en español.
  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // El manual es solo documentación: se sirve desde la raíz del sitio.
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        // Sin blog: es un manual, no una bitácora de novedades.
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themes: [
    [
      // Buscador que funciona sin servidor externo.
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        language: ['es'],
        docsRouteBasePath: '/',
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/logo-claro.png',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 3,
      },
      navbar: {
        title: 'MiConsultorio · Manual',
        logo: {
          alt: 'MiConsultorio',
          src: 'img/logo-claro.png',
          srcDark: 'img/logo-oscuro.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'manualSidebar',
            position: 'left',
            label: 'Manual',
          },
          {to: '/primeros-pasos', label: 'Primeros pasos', position: 'left'},
          {to: '/agenda', label: 'Agenda', position: 'left'},
          {to: '/ayuda', label: 'Ayuda', position: 'left'},
          {
            href: 'https://www.nerus.com.mx',
            label: 'Soluciones Nerus',
            position: 'right',
            'aria-label': 'Sitio web de Soluciones Nerus, empresa que desarrolló el sistema',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Empezar',
            items: [
              {label: 'Bienvenida', to: '/bienvenida'},
              {label: 'Iniciar sesión', to: '/primeros-pasos/iniciar-sesion'},
              {label: 'Conocer la pantalla', to: '/primeros-pasos/conocer-la-pantalla'},
            ],
          },
          {
            title: 'Uso diario',
            items: [
              {label: 'Pacientes', to: '/pacientes'},
              {label: 'Consulta', to: '/consulta'},
              {label: 'Agenda', to: '/agenda'},
            ],
          },
          {
            title: 'Ayuda',
            items: [
              {label: 'Preguntas frecuentes', to: '/ayuda/preguntas-frecuentes'},
              {label: 'Solución de problemas', to: '/ayuda/solucion-de-problemas'},
              {label: 'Glosario', to: '/ayuda/glosario'},
            ],
          },
          {
            title: 'Soluciones Nerus',
            items: [
              {label: 'Sitio web', href: 'https://www.nerus.com.mx'},
              {label: 'X', href: 'https://x.com/NerusMX'},
              {label: 'Facebook', href: 'https://www.facebook.com/nerus.mexico'},
            ],
          },
        ],
        copyright: `Manual de usuario de MiConsultorio, sistema desarrollado por Soluciones Nerus. Los datos de las imágenes son de ejemplo.<br />Copyright © ${new Date().getFullYear()} Soluciones Nerus. Hecho con Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
