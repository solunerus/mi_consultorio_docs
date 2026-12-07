---
sidebar_position: 4
title: Sincronización con el calendario
description: Qué es la sincronización con el calendario de la secretaria y qué mirar si algo no coincide.
---

# Sincronización con el calendario

**Para qué sirve:** las citas de MiConsultorio también viven en el **calendario de la secretaria**, para que ella las vea. Esta pantalla muestra si los dos están de acuerdo y qué cambios **siguen pendientes de enviarse**.

**Cómo llegar:** menú lateral ▸ **Administración ▸ Sincronizacion**.

**Permiso necesario:** Sincronización (Administrador; no está en los demás perfiles de fábrica, el Administrador puede dársela a quien la necesite).

![Pantalla de sincronización con el calendario de la secretaria](./img/sincronizacion.png)
*Pantalla de sincronización.*

## Cómo funciona

- Lo que se **agenda, cambia o cancela** en MiConsultorio se manda solo al calendario de la secretaria.
- Los cambios que se hacen en el calendario **llegan solos** a la Agenda.
- Si en algún momento no hay conexión, el cambio **queda en una cola y se reintenta** automáticamente hasta que llega.
- Cuando algo se cambia en los dos lados, **gana el último cambio**.

## Qué muestra la pantalla

- **Estado de la revisión.** Dice si la **revisión automática** está encendida. Cuando lo está, cada 5 minutos el sistema compara las citas de los dos lados. Si no está encendida en ese equipo, la pantalla lo avisa (*«La revisión automática no está encendida en este equipo.»*).
- **Lo que no coincide.** Si la revisión encuentra diferencias (una cita que está en un lado y no en el otro, o con otra hora), las lista aquí para que las revises.
- **Pendientes de enviar.** Los cambios que todavía no llegan al calendario. Si todo está al día dice *«No hay nada pendiente de enviar al calendario.»*

:::tip[Qué hacer si hay pendientes]
Casi siempre se resuelven solos en unos minutos (se reintenta automáticamente). Si algo se queda pendiente por mucho tiempo, avisa a quien da soporte al sistema.
:::

## Para la secretaria

Mientras tanto, la secretaria puede seguir trabajando en su calendario con normalidad: lo que cambie allá aparecerá en la [Agenda](/agenda/conocer-la-agenda). **Las citas nuevas se agendan desde MiConsultorio**, no directo en el calendario, para que el sistema conozca a cada paciente y su expediente.
