---
sidebar_position: 1
title: Qué son los catálogos
description: Para qué sirven los catálogos, cómo se manejan y cuál alimenta a cada pantalla.
---

# Qué son los catálogos

Un **catálogo** es una lista que el sistema usa para llenar sus formularios: los **doctores** que atienden, los **diagnósticos** que se pueden escoger, los **medicamentos** de la receta, los **precios** de la consulta, etcétera. Se capturan una vez y se escogen después, en lugar de escribirlos cada vez.

**Cómo llegar:** menú lateral ▸ **Catálogos**.

## Qué catálogo alimenta a qué

| Catálogo | Se usa en |
|---|---|
| [Empresa](./empresa) | El membrete de todos los impresos. |
| [Doctores](./doctores) (*Atendio*) | Las consultas, las citas y las cuentas de usuario. |
| [Medicamentos](./medicamentos) | La receta de [Nueva consulta](/consulta/nueva-consulta). |
| [Diagnósticos](./diagnosticos) | El diagnóstico de la consulta. |
| [Vacunas](./vacunas) | La [cartilla de vacunación](/expediente/cartilla-de-vacunacion). |
| [Percentiles y ponderador](./percentiles-y-ponderador) | La gráfica de medidas del paciente. |
| [Precios](./otros-catalogos#precios) | El costo de la consulta. |
| [Tipos de paciente](./otros-catalogos#tipos-de-paciente) y [de visita](./otros-catalogos#tipos-de-visita) | El expediente y las consultas. |
| [Hospitales](./otros-catalogos#hospitales) | Las [hospitalizaciones](/expediente/hospitalizaciones). |
| [Médicos externos](./otros-catalogos#médicos-externos) y [Análisis](./otros-catalogos#análisis) | Las [órdenes de estudios](/expediente/ordenes). |
| [Representantes](./otros-catalogos#representantes) | Las [visitas de representantes](/visitas-de-representantes). |
| [Indicaciones](./otros-catalogos#indicaciones) | Lista de indicaciones frecuentes. |

:::info[Qué catálogos ve cada perfil]
Cada perfil ve solo algunos catálogos, y algunos solo para leer. Por ejemplo, el perfil **Médico** edita los medicamentos, diagnósticos, vacunas, indicaciones y análisis; **Administración** edita doctores, precios, hospitales, representantes, tipos y empresa. Consulta [Perfiles y permisos](/primeros-pasos/perfiles-y-permisos).
:::

## Cómo se manejan (casi todos igual)

Casi todos los catálogos funcionan con el mismo esquema que las demás [listas del sistema](/primeros-pasos/conocer-la-pantalla#cómo-funcionan-las-listas):

1. **Buscar**: con **Buscar** y **Buscar por**.
2. **Agregar**: el botón **Nuevo** abre un formulario en una ventana. Llena los campos obligatorios (\*) y haz clic en **Guardar**.
3. **Cambiar**: **Editar** en el renglón abre el mismo formulario con los datos.
4. **Dejar de usar**: **Inactivar** (y después **Activar**). Un registro inactivo **ya no sale en los formularios**, pero el historial que ya lo usaba **se conserva**.

:::warning[Inactivar, no borrar]
Lo que ya se usó en consultas, recetas o citas nunca debe desaparecer. Por eso el sistema ofrece **Inactivar** en lugar de borrar.
:::

## Cuando falta un catálogo

Si una pantalla necesita un catálogo que está vacío, el sistema te lo dice y no se bloquea. Por ejemplo, en **Nueva consulta**: *«Primero agrega un doctor. Agregar doctor»*. El enlace lleva al formulario correspondiente solo si tienes permiso; si no, dice *«Falta agregar un doctor. Pide al administrador que lo haga.»*
