---
sidebar_position: 2
title: Agendar una cita
sidebar_label: Nueva cita
description: Agendar una cita directa, con día y hora.
---

# Agendar una cita

Es una cita directa, con día y hora, como la que pide un paciente por teléfono o en recepción. Antes de empezar, [registra al paciente](/pacientes/nuevo-paciente) y comprueba que esté activo.

**Quién puede hacerlo:** Recepción, Administración y Administrador.

## Agendar la cita

1. En la Agenda, haz clic en **Nueva cita**.
2. En la tabla **Escoge al paciente**, haz clic en **Escoger** en el renglón de la persona.

![Tabla de pacientes para escoger, con buscador, edad, próxima cita y el botón Escoger](./img/nueva-cita-paciente.png "Escoge al paciente")

3. Escoge el **Doctor**, el **día** y la **hora**.
4. Si hace falta, escribe una **Nota**.
5. Haz clic en **Agendar**.

![Formulario de nueva cita con doctor, día y hora](./img/nueva-cita.png "Nueva cita")

## Encontrar al paciente

Al abrir la pantalla ya ves a los pacientes activos, de ocho en ocho, con su edad y la fecha de su próxima cita (o *Sin cita*). Para ir a otra página, usa los números de abajo.

Si la lista es larga, escribe en **Buscar por nombre**. El buscador encuentra el nombre aunque escribas las palabras en otro orden, con mayúsculas o minúsculas y sin acentos. Por ejemplo, *morales camila* encuentra a Camila Morales.

![Buscador con las palabras morales camila y el paciente que encontró](./img/nueva-cita-buscar.png "El orden de las palabras no importa")

Solo aparecen los pacientes activos. Si no encuentras a alguien, revisa si está [inactivo](/pacientes/editar-e-inactivar#activar-de-nuevo) o [regístralo](/pacientes/nuevo-paciente).

## Si el paciente ya tiene otra cita

El sistema te avisa y te pregunta qué hacer con la anterior:

![Aviso Ya tiene otra cita, con las opciones Mantener las dos, Cancelar la anterior y Mover la anterior](./img/otra-cita.png "El paciente ya tiene otra cita")

| Opción | Qué pasa |
|---|---|
| **Mantener las dos** | Se quedan ambas citas. |
| **Cancelar la anterior y agendar esta** | La anterior se cancela y queda la nueva. |
| **Mover la anterior a este día** | La anterior cambia de fecha. Solo aparece si es con el mismo doctor y ya tiene hora. |

## Si el sistema no deja agendar

En ese caso, al hacer clic en **Agendar**, aparece un aviso con el motivo:

![Los tres avisos: hora ocupada del doctor, otra cita del paciente y paciente inactivo](./img/avisos-agendar.png "Avisos al agendar")

| Aviso | Qué hacer |
|---|---|
| *A esa hora el doctor ya tiene una cita* | Escoge otra hora. |
| *El paciente ya tiene otra cita a esa hora* | Escoge otra hora. |
| *El paciente está inactivo* | Pide que [lo activen](/pacientes/editar-e-inactivar#activar-de-nuevo). |

No puedes encimar una cita nueva sobre otra. Si es una urgencia, agéndala en una hora libre y después cámbiala a la hora ocupada como [sobrecupo](./cambiar-o-cancelar-una-cita#agendar-un-sobrecupo), algo que solo hacen Administración y Administrador.
