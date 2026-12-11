---
sidebar_position: 4
title: Configurar el calendario de la secretaria
sidebar_label: Calendario de la secretaria
description: Cómo dejar listo Easy!Appointments, conectarlo con Mi Consultorio y revisar que sigan iguales.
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

## 6. Revisar que sigan iguales

Con el tiempo los dos sistemas pueden quedar distintos: un aviso que no llegó porque el servidor estuvo apagado, o un envío que falló. La pantalla **Sincronización** lo encuentra. Para entrar, dirígete a **Sincronización**, en la sección **Administración** del menú.

**Quién puede hacerlo:** Administrador.

Cada 5 minutos el sistema compara el calendario con Mi Consultorio: las citas desde ayer hasta seis meses adelante, y los pacientes, doctores y precios que ya están ligados. No tienes que hacer nada para que se revise; entra a esta pantalla cuando sospeches que algo no coincide, por ejemplo después de una falla de conexión.

### Qué ves en la pantalla

- **Estado de la revisión:** dice **Todo está igual** o cuántas cosas no coinciden. Si el calendario no respondió, dice **No se pudo revisar ahora** y se vuelve a intentar solo. Debajo aparece la **Última revisión** y, cuando la revisión arregló algo, cuántas cosas **se arreglaron en esa revisión**.
- **Lo que no coincide:** una lista de 5 en 5, con números de página. Cada renglón dice de qué se trata y en qué es distinto.
- **Pendientes de enviar:** las citas que todavía no llegan al calendario. Cada una dice si **se está enviando** o cuántas veces se intentó y a qué hora es el próximo intento. Se reintenta sola.

![Pantalla Sincronización con el estado de la revisión, seis diferencias y dos envíos pendientes](./img/sincronizacion.png "Pantalla Sincronización (datos de ejemplo)")

Así se lee cada renglón de **Lo que no coincide**:

| Dice | Significa |
|---|---|
| **Falta en el calendario** | La cita está en Mi Consultorio y no en Easy!Appointments. |
| **Está en el calendario y aquí no** | La cita está en Easy!Appointments y no en Mi Consultorio. |
| **Ya no existe en el calendario** | Un paciente, doctor o precio que estaba ligado ya no está en Easy!Appointments. |
| **Distinto en el calendario** | Está en los dos, pero no igual. La frase termina con lo que cambió, por ejemplo *hora*, *doctor* o *teléfono*. |

### Revisar ahora y arreglar

El botón de arriba a la derecha vuelve a revisar en el momento, sin esperar los 5 minutos. Según cómo esté configurado, dice una de dos cosas:

- **Revisar ahora:** solo compara y te muestra las diferencias. Corrígelas a mano o con ayuda de soporte.
- **Sincronizar ahora:** además arregla lo que se puede. Una cita que falta en el calendario se le envía; una cita agendada que borraron allá se cancela aquí; una cita agendada o un paciente distintos se dejan como están en el calendario. Si una cita tiene un cambio de Mi Consultorio que todavía no llega al calendario, **gana Mi Consultorio** y no se toca. Los doctores y los precios distintos no se arreglan solos: corrígelos tú. Todo lo que se arregla queda en la [bitácora](/consultas/bitacora) a nombre de *Easy!Appointments*.

![Estado de la revisión con el botón Sincronizar ahora y cuatro cosas arregladas](./img/sincronizacion-corregida.png "Después de una revisión que arregla")

:::note[Si dice que la revisión no está encendida]
La pantalla muestra *La revisión automática no está encendida en este equipo*. Pídele a soporte que la encienda; es un ajuste del servidor, no de esta pantalla.

![Aviso de que la revisión automática no está encendida](./img/sincronizacion-apagada.png "Revisión apagada")
:::

## Más información

[Documentación oficial de Easy!Appointments](https://easyappointments.org/documentation/) (en inglés).
