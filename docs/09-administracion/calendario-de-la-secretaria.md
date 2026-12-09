---
sidebar_position: 4
title: Configurar el calendario de la secretaria
sidebar_label: Calendario de la secretaria
description: Cómo dejar listo Easy!Appointments y conectarlo con Mi Consultorio.
---

# Configurar el calendario de la secretaria

La secretaria puede ver las citas en **Easy!Appointments**, un sistema de calendario aparte conectado con Mi Consultorio. Configuras la conexión **una sola vez**, siguiendo los pasos de esta página en orden.

**Quién puede hacerlo:** el administrador de Easy!Appointments, con ayuda de soporte para las claves.

:::warning[Las citas se crean en Mi Consultorio]
No des de alta citas en Easy!Appointments, porque no llegan a Mi Consultorio.
:::

## 1. Ajustar Easy!Appointments

Primero prepara el calendario. En Easy!Appointments, abre **Configuración**:

| Dónde | Qué hacer |
|---|---|
| **Configuración general** | Escoge la zona horaria *America/Mexico_City* y el idioma español. |
| **Lógica del negocio**, apartado **Opciones de estado de citas** | Deja estas: *Agendada*, *Reagendada*, *Asistió*, *Cancelada* y *No asistió*. |
| **Configuración de las citas** | Activa **Deshabilitar reservas**. |

## 2. Conectarlo con Mi Consultorio

Ahora conecta los dos sistemas para que compartan la información. Usarás dos cosas: el **Token de API**, una clave que permite a Mi Consultorio conectarse con Easy!Appointments, y un **webhook**, el aviso automático que Easy!Appointments envía cuando cambia una cita.

1. En **Integraciones**, abre **API** y copia el **Token de API** (si está vacío, escribe una clave larga y guarda). Entrégalo a soporte.
2. En **Integraciones**, abre **Webhooks** y agrega uno. Si ya existe, edítalo.

| Campo | Qué poner |
|---|---|
| **Nombre** | Mi Consultorio |
| **URL** | `https://miconsultorio.arquoscrm.com/webhooks/easy-appointments` |
| **Encabezado secreto** y **Token secreto** | Los que te entregue soporte. |
| **Verificar SSL** | Activado, para que la conexión sea segura. |
| Eventos | Los de citas, clientes, servicios y proveedores. |

Soporte termina la conexión en Mi Consultorio. Espera su confirmación antes de continuar.

## 3. Capturar precios y doctores

En Mi Consultorio, captura en este orden:

1. [Precios](/catalogos/otros-catalogos#precios). Debe haber uno llamado exactamente **Consulta Estandar** (sin acento).
2. [Doctores](/catalogos/doctores).

Al guardarlos, Mi Consultorio los crea en Easy!Appointments por ti, así que no los des de alta allá. Si ya estaban capturados antes de conectar, ábrelos con **Editar** y guarda.

## 4. Crear la cuenta de la secretaria

Con esta cuenta, la secretaria entra a ver el calendario. En Easy!Appointments, entra a **Usuarios**, abre **Secretarios/as**, agrega su cuenta y marca los doctores.

:::tip[Al agregar un doctor más adelante]
Márcalo también en la cuenta de la secretaria.
:::

## 5. Probar

Antes de usarlo con pacientes, comprueba que los dos sistemas se comunican:

1. En Mi Consultorio, [agenda una cita](/agenda/nueva-cita) con un paciente de prueba. Debe aparecer en Easy!Appointments.
2. En Easy!Appointments, cámbiale la hora. En unos segundos debe cambiar en Mi Consultorio.
3. [Cancélala](/agenda/cambiar-o-cancelar-una-cita#cancelar-una-cita) en Mi Consultorio. Debe desaparecer de Easy!Appointments.

Al terminar, [inactiva al paciente de prueba](/pacientes/editar-e-inactivar#inactivar).

## Más información

[Documentación oficial de Easy!Appointments](https://easyappointments.org/documentation/) (en inglés).
