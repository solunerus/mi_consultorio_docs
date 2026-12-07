import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/search',
    component: ComponentCreator('/search', '822'),
    exact: true
  },
  {
    path: '/',
    component: ComponentCreator('/', '2e1'),
    exact: true
  },
  {
    path: '/',
    component: ComponentCreator('/', 'b1c'),
    routes: [
      {
        path: '/',
        component: ComponentCreator('/', '5f7'),
        routes: [
          {
            path: '/',
            component: ComponentCreator('/', '3a0'),
            routes: [
              {
                path: '/administracion',
                component: ComponentCreator('/administracion', '1b8'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/administracion/bitacora',
                component: ComponentCreator('/administracion/bitacora', 'f08'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/administracion/perfiles',
                component: ComponentCreator('/administracion/perfiles', 'a05'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/administracion/sincronizacion',
                component: ComponentCreator('/administracion/sincronizacion', 'ce5'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/administracion/usuarios',
                component: ComponentCreator('/administracion/usuarios', 'e13'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/agenda',
                component: ComponentCreator('/agenda', '048'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/agenda/cambiar-o-cancelar-una-cita',
                component: ComponentCreator('/agenda/cambiar-o-cancelar-una-cita', '284'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/agenda/citas-de-hoy',
                component: ComponentCreator('/agenda/citas-de-hoy', 'b8c'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/agenda/conocer-la-agenda',
                component: ComponentCreator('/agenda/conocer-la-agenda', '270'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/agenda/nueva-cita',
                component: ComponentCreator('/agenda/nueva-cita', 'c7b'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/agenda/paciente-llega-y-pasa-a-consulta',
                component: ComponentCreator('/agenda/paciente-llega-y-pasa-a-consulta', 'a9e'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/agenda/por-confirmar',
                component: ComponentCreator('/agenda/por-confirmar', 'b71'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/agenda/semana',
                component: ComponentCreator('/agenda/semana', 'f6b'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/ayuda',
                component: ComponentCreator('/ayuda', '4b5'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/ayuda/glosario',
                component: ComponentCreator('/ayuda/glosario', 'cfe'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/ayuda/preguntas-frecuentes',
                component: ComponentCreator('/ayuda/preguntas-frecuentes', 'a01'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/ayuda/solucion-de-problemas',
                component: ComponentCreator('/ayuda/solucion-de-problemas', '8d2'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/bienvenida',
                component: ComponentCreator('/bienvenida', '6f5'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/catalogos',
                component: ComponentCreator('/catalogos', 'c3f'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/catalogos/diagnosticos',
                component: ComponentCreator('/catalogos/diagnosticos', 'e86'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/catalogos/doctores',
                component: ComponentCreator('/catalogos/doctores', 'e7c'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/catalogos/empresa',
                component: ComponentCreator('/catalogos/empresa', '41f'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/catalogos/medicamentos',
                component: ComponentCreator('/catalogos/medicamentos', '042'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/catalogos/otros-catalogos',
                component: ComponentCreator('/catalogos/otros-catalogos', '14c'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/catalogos/percentiles-y-ponderador',
                component: ComponentCreator('/catalogos/percentiles-y-ponderador', 'c54'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/catalogos/que-son-los-catalogos',
                component: ComponentCreator('/catalogos/que-son-los-catalogos', '195'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/catalogos/vacunas',
                component: ComponentCreator('/catalogos/vacunas', 'c3f'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/consulta',
                component: ComponentCreator('/consulta', '9d7'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/consulta/historia-clinica',
                component: ComponentCreator('/consulta/historia-clinica', '121'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/consulta/nueva-consulta',
                component: ComponentCreator('/consulta/nueva-consulta', '948'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/expediente',
                component: ComponentCreator('/expediente', '3cd'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/expediente/cartilla-de-vacunacion',
                component: ComponentCreator('/expediente/cartilla-de-vacunacion', '401'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/expediente/hospitalizaciones',
                component: ComponentCreator('/expediente/hospitalizaciones', '5f8'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/expediente/ordenes',
                component: ComponentCreator('/expediente/ordenes', '9fe'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/impresos',
                component: ComponentCreator('/impresos', '955'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/impresos/imprimir-documentos',
                component: ComponentCreator('/impresos/imprimir-documentos', '69f'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/inicio',
                component: ComponentCreator('/inicio', 'c65'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/inicio/tablero',
                component: ComponentCreator('/inicio/tablero', 'a9e'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/pacientes',
                component: ComponentCreator('/pacientes', 'a1a'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/pacientes/buscar-paciente',
                component: ComponentCreator('/pacientes/buscar-paciente', 'b66'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/pacientes/editar-e-inactivar',
                component: ComponentCreator('/pacientes/editar-e-inactivar', '4d9'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/pacientes/nuevo-paciente',
                component: ComponentCreator('/pacientes/nuevo-paciente', 'c46'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/pacientes/resumen-del-paciente',
                component: ComponentCreator('/pacientes/resumen-del-paciente', 'de1'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/primeros-pasos',
                component: ComponentCreator('/primeros-pasos', '5bd'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/primeros-pasos/conocer-la-pantalla',
                component: ComponentCreator('/primeros-pasos/conocer-la-pantalla', '250'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/primeros-pasos/iniciar-sesion',
                component: ComponentCreator('/primeros-pasos/iniciar-sesion', '45e'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/primeros-pasos/perfiles-y-permisos',
                component: ComponentCreator('/primeros-pasos/perfiles-y-permisos', '825'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/primeros-pasos/tu-cuenta',
                component: ComponentCreator('/primeros-pasos/tu-cuenta', 'd30'),
                exact: true,
                sidebar: "manualSidebar"
              },
              {
                path: '/visitas-de-representantes/',
                component: ComponentCreator('/visitas-de-representantes/', '529'),
                exact: true,
                sidebar: "manualSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
