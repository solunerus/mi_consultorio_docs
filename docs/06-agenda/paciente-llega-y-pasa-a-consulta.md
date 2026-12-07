---
sidebar_position: 7
title: El paciente llega y pasa a consulta
description: Marcar que el paciente llegó, pasarlo con un doctor, marcar que no asistió y liberar al doctor.
---

# El paciente llega y pasa a consulta

Este es el recorrido de un paciente el día de su cita, todo desde **Agenda ▸ Hoy**:

**Llegó → Pasar a consulta → Abrir la consulta → (se guarda la consulta) → Atendida**

## Marcar que llegó

**Permiso necesario:** Agenda (Recepción y Administración).

1. En **Hoy**, busca la cita en **Próximas**.
2. Cuando el paciente llegue, haz clic en **Llegó**.

La cita pasa a **Esperando** (amarilla) y empieza a contar el tiempo que espera (*«espera hace 4 min»*). En **Doctores ahora**, su doctor aparece como *«X lo espera»*.

:::tip[Si te equivocaste]
Haz clic en **Más ▸ Deshacer «Llegó»** y la cita regresa a **Próximas**.
:::

## Pasar a consulta

**Permiso necesario:** Pasar a consulta (Recepción y Administración).

1. En la pestaña **Esperando**, haz clic en **Pasar a consulta**.
2. En la ventana **Pasar a consulta**, la pregunta es **¿Con qué doctor?**. Ya viene escogido **su doctor de la cita**, con su estado (**Disponible** o *«En consulta desde las 10:00 con…»*). Puedes escoger a otro.
3. Haz clic en **Pasar con (doctor)**. Si cambias de idea, **Que siga esperando** cierra la ventana.

![Ventana para pasar a un paciente a consulta, con los doctores y su estado](./img/pasar.png)
*Pasar a consulta.*

Qué pasa después:

- El paciente aparece **En consulta** en **Hoy** y el doctor, **En consulta** en **Doctores ahora**.
- El doctor ve en su tablero el aviso *«X pasó contigo a consulta a las HH:MM»* con el botón **Abrir la consulta**.
- En la cita aparece el botón **Abrir la consulta**, que lleva a [Nueva consulta](/consulta/nueva-consulta).

Si el paciente pasó por error o con el doctor equivocado, usa **Más ▸ Regresar a la espera** y vuelve a pasarlo.

## Marcar «No asistió»

Si el paciente no vino a su cita:

1. En **Hoy**, haz clic en **Más ▸ Marcar «No asistió»**.
2. El sistema pregunta (*«(Paciente) no vino a su cita de las 11:30 h. ¿Continuar?»*). Haz clic en **Sí, no asistió**, o en **No** para dejarlo como estaba.

![Confirmación para marcar que el paciente no asistió](./img/no-asistio.png)
*Confirmación de «No asistió».*

La cita pasa a **Terminadas** como *No asistió*.

## Liberar al doctor

**Para qué sirve:** una consulta se abrió pero **nunca se registró** (por ejemplo, el doctor abrió *Nueva consulta* y salió sin guardar). Mientras siga abierta, el doctor aparece **en consulta** y no se le pueden pasar pacientes con normalidad. **Liberar al doctor** lo regresa a **Disponible**.

**Permiso necesario:** Liberar (Recepción y Administración).

### Cuándo aparece el aviso

Cuando una consulta lleva **más de 2 horas abierta** sin registrarse, la Agenda muestra un **aviso amarillo**:

- Con una sola consulta: *«Consulta abierta sin registrar. La consulta de (paciente) con (doctor) lleva (tiempo) abierta.»*
- Con varias: una franja que dice *«N consultas abiertas sin registrar»* y la que más lleva abierta. El botón **Ver las N** la abre para verlas de 4 en 4, con búsqueda por paciente.

### Pasos

1. En el aviso, haz clic en **Liberar al doctor**.
2. Lee el aviso de la ventana: *«Al liberar, el doctor quedará disponible. La consulta no se registra; para registrarla deberá abrirse de nuevo desde «Nueva consulta».»*
3. En **Estado de la cita**, escoge qué pasa con la cita del paciente: **Mantener agendada**, **Marcar «No asistió»** o **Cancelar**.
4. Haz clic en **Liberar al doctor**. Para no hacerlo, usa **Cancelar**.

![Ventana para liberar al doctor con el estado de la cita](./img/liberar.png)
*Liberar al doctor.*

:::warning[La consulta no se registra]
Al liberar, **no se guarda nada**: lo que el doctor haya escrito en esa consulta abierta se pierde. Si hace falta registrarla, el doctor debe abrir **Nueva consulta** de nuevo.
:::

## Resumen de botones del día

| Quiero… | Dónde |
|---|---|
| Avisar que el paciente llegó | **Hoy ▸ Próximas ▸ Llegó** |
| Mandarlo con el doctor | **Hoy ▸ Esperando ▸ Pasar a consulta** |
| Abrir su consulta | **Hoy ▸ En consulta ▸ Abrir la consulta** |
| Marcar que no vino | **Más ▸ Marcar «No asistió»** |
| Deshacer un «Llegó» | **Más ▸ Deshacer «Llegó»** |
| Regresarlo a la espera | **Más ▸ Regresar a la espera** |
| Dejar disponible a un doctor | **Liberar al doctor** (en el aviso amarillo) |
