---
sidebar_position: 4
title: Calendario de la secretaria
description: Cómo dejar listo Easy!Appointments y conectarlo con Mi Consultorio.
---

# Calendario de la secretaria

La secretaria ve las citas en **Easy!Appointments**, un sistema aparte conectado con Mi Consultorio. Esto se configura **una sola vez**.

**Quién puede hacerlo:** el administrador de Easy!Appointments, con ayuda de soporte para las claves.

:::warning[Las citas se crean en Mi Consultorio]
No des de alta citas en Easy!Appointments: no llegan a Mi Consultorio.
:::

## 1. Ajustar Easy!Appointments

Abre **Configuración**:

| Dónde | Qué hacer |
|---|---|
| **Configuración general** | Escoge la zona horaria *America/Mexico_City* y el idioma español. |
| **Lógica del negocio**, apartado **Opciones de estado de citas** | Deja estas: *Agendada*, *Reagendada*, *Asistió*, *Cancelada* y *No asistió*. |
| **Configuración de las citas** | Activa **Deshabilitar reservas**. |

## 2. Conectarlo con Mi Consultorio

1. En **Integraciones**, abre **API** y copia el **Token de API** (si está vacío, escribe una clave larga y guarda). Entrégalo a soporte.
2. En **Integraciones**, abre **Webhooks** y agrega uno. Si ya existe, edítalo.

| Campo | Qué poner |
|---|---|
| **Nombre** | Mi Consultorio |
| **URL** | `https://miconsultorio.arquoscrm.com/webhooks/easy-appointments` |
| **Encabezado secreto** y **Token secreto** | Los que te entregue soporte. |
| **Verificar SSL** | Activado. |
| Eventos | Los de citas, clientes, servicios y proveedores. |

Soporte termina la conexión en Mi Consultorio. Continúa cuando te confirme.

## 3. Capturar precios y doctores

En Mi Consultorio, en este orden:

1. [Precios](/catalogos/otros-catalogos#precios). Debe haber uno llamado exactamente **Consulta Estandar** (sin acento).
2. [Doctores](/catalogos/doctores).

Al guardarlos se crean solos en Easy!Appointments: no los des de alta allá. Si ya estaban capturados antes de conectar, ábrelos con **Editar** y guarda.

## 4. Crear la cuenta de la secretaria

En Easy!Appointments, entra a **Usuarios**, abre **Secretarios/as**, agrega su cuenta y marca los doctores.

:::tip[Al agregar un doctor más adelante]
Márcalo también en la cuenta de la secretaria.
:::

## 5. Probar

1. En Mi Consultorio, [agenda una cita](/agenda/nueva-cita) con un paciente de prueba. Debe aparecer en Easy!Appointments.
2. En Easy!Appointments, cámbiale la hora. En unos segundos debe cambiar en Mi Consultorio.
3. [Cancélala](/agenda/cambiar-o-cancelar-una-cita#cancelar-una-cita) en Mi Consultorio. Debe desaparecer de Easy!Appointments.

Al terminar, [inactiva al paciente de prueba](/pacientes/editar-e-inactivar#inactivar).

## Más información

[Documentación oficial de Easy!Appointments](https://easyappointments.org/documentation/) (en inglés).
