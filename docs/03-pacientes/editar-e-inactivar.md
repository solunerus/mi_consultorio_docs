---
sidebar_position: 4
title: Editar e inactivar un paciente
description: Cómo corregir los datos de un paciente y cómo inactivarlo o activarlo de nuevo.
---

# Editar e inactivar un paciente

## Editar los datos

**Para qué sirve:** corregir o completar los datos de un paciente (teléfono, domicilio, alergias, etcétera).

**Permiso necesario:** Editar paciente (perfiles Médico y Recepción, además del Administrador).

### Pasos

1. Abre la ventana de edición de cualquiera de estas formas:
   - En el [resumen del paciente](./resumen-del-paciente), haz clic en **Modificar datos**.
   - En la [búsqueda](./buscar-paciente), haz clic en **Editar** en el renglón del paciente.
2. Cambia lo que necesites. Es el mismo formulario de [Registrar un paciente](./nuevo-paciente), con los datos ya escritos.
3. Haz clic en **Guardar**.

![Formulario de edición de un paciente con sus datos](./img/editar.png)
*El formulario de edición es igual al de registro, con los datos del paciente.*

:::tip[Mantén al día el teléfono y las alergias]
Son los datos más importantes del expediente. El teléfono se muestra en la ficha y en las agendas; las alergias aparecen como aviso amarillo en cada consulta.
:::

## Inactivar a un paciente

Un paciente que ya no se atiende no se borra: se **inactiva**. Así su historial se conserva.

1. En la [búsqueda](./buscar-paciente), haz clic en **Inactivar** en el renglón del paciente.
2. El sistema pide confirmación (**Confirmar inactivar**): *«Está a punto de inactivar a este paciente. Sus citas pendientes se cancelan y vuelven si se activa de nuevo. ¿Estás seguro?»*. Haz clic en **Sí, inactivar**, o en **Cancelar** si te arrepientes.

![Ventana de confirmación para inactivar a un paciente](./img/inactivar-confirmar.png)
*Confirmar inactivar.*

Un paciente inactivo:

- aparece con el estatus **Inactivo**;
- ya **no se le pueden registrar consultas ni citas**;
- sus **citas pendientes (por confirmar y agendadas de hoy en adelante) se cancelan** con el motivo *«El paciente se inactivó»*;
- conserva todo su historial, que se puede consultar.

## Activar de nuevo

Si el paciente vuelve, en la [búsqueda](./buscar-paciente) haz clic en **Activar** en su renglón. Podrás volver a registrarle consultas y citas.

Al activarlo, el sistema **devuelve las citas que se cancelaron por inactivarlo**, siempre que su día todavía no haya pasado:

- si la hora sigue libre, la cita vuelve **agendada**;
- si otra cita ya ocupó esa hora, vuelve a **Por confirmar** para que la secretaria le ponga otra;
- las de días que ya pasaron se quedan canceladas.

:::warning[Revisa antes de inactivar]
Inactivar cancela las citas que el paciente tenga pendientes. Si solo quieres cambiar una cita, hazlo desde la [Agenda](/agenda/cambiar-o-cancelar-una-cita).
:::
