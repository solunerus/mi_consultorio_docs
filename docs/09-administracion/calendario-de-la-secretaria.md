---
sidebar_position: 4
title: Calendario de la secretaria
description: Cómo dejar listo Easy!Appointments y conectarlo con MiConsultorio.
---

# Calendario de la secretaria

La secretaria ve las citas en **Easy!Appointments**, un sistema aparte conectado con MiConsultorio. Esto se configura **una sola vez**.

**Quién puede hacerlo:** el administrador de Easy!Appointments, con ayuda de soporte para las claves.

:::warning[Las citas se crean en MiConsultorio]
No des de alta citas en Easy!Appointments: no llegan a MiConsultorio.
:::

## 1. Ajustar Easy!Appointments

Abre **Configuración**:

| Dónde | Qué hacer |
|---|---|
| **Configuración general** | Escoge la zona horaria *America/Mexico_City* y el idioma español. |
| **Lógica del negocio ▸ Opciones de estado de citas** | Deja estas: *Agendada*, *Reagendada*, *Asistió*, *Cancelada* y *No asistió*. |
| **Configuración de las citas** | Activa **Deshabilitar reservas**. |

## 2. Conectarlo con MiConsultorio

1. En **Integraciones ▸ API**, copia el **Token de API** (si está vacío, escribe una clave larga y guarda). Entrégalo a soporte.
2. En **Integraciones ▸ Webhooks**, agrega uno. Si ya existe, edítalo.

| Campo | Qué poner |
|---|---|
| **Nombre** | MiConsultorio |
| **URL** | `https://miconsultorio.arquoscrm.com/webhooks/easy-appointments` |
| **Encabezado secreto** y **Token secreto** | Los que te entregue soporte. |
| **Verificar SSL** | Activado. |
| Eventos | Los de citas, clientes, servicios y proveedores. |

Soporte termina la conexión en MiConsultorio. Continúa cuando te confirme.

## 3. Capturar precios y doctores

En MiConsultorio, en este orden:

1. [Precios](/catalogos/otros-catalogos#precios). Debe haber uno llamado exactamente **Consulta Estandar** (sin acento).
2. [Doctores](/catalogos/doctores).

Al guardarlos se crean solos en Easy!Appointments: no los des de alta allá. Si ya estaban capturados antes de conectar, ábrelos con **Editar** y guarda.

## 4. Crear la cuenta de la secretaria

En Easy!Appointments, entra a **Usuarios ▸ Secretarios/as**, agrega su cuenta y marca los doctores.

:::tip[Al agregar un doctor más adelante]
Márcalo también en la cuenta de la secretaria.
:::

## 5. Probar

1. En MiConsultorio, [agenda una cita](/agenda/nueva-cita) con un paciente de prueba. Debe aparecer en Easy!Appointments.
2. En Easy!Appointments, cámbiale la hora. En unos segundos debe cambiar en MiConsultorio.
3. [Cancélala](/agenda/cambiar-o-cancelar-una-cita#cancelar-una-cita) en MiConsultorio. Debe desaparecer de Easy!Appointments.

Al terminar, [inactiva al paciente de prueba](/pacientes/editar-e-inactivar#inactivar).

## Más información

[Documentación oficial de Easy!Appointments](https://easyappointments.org/documentation/) (en inglés).
