---
sidebar_position: 2
title: Registrar un paciente
description: Cómo dar de alta a un paciente nuevo, qué datos son obligatorios y qué pasa al guardar.
---

# Registrar un paciente

**Para qué sirve:** abrir el expediente de un paciente que viene por primera vez.

**Cómo llegar (cualquiera de estas):**

- Desde el tablero: **Nuevo paciente**.
- Desde la búsqueda: **Nuevo** (arriba a la izquierda).
- Desde el resumen de un paciente: **Nuevo paciente** (arriba a la derecha).

**Permiso necesario:** Nuevo paciente (perfiles Médico y Recepción, además del Administrador).

## Pasos

1. Abre el formulario **Nuevo paciente**. Se abre una ventana encima de la pantalla en la que estabas.
2. Llena los datos obligatorios, marcados con asterisco (\*):
   - **Nombre\***, **Sexo\*** y **Fecha de nacimiento\***.
   - **Dirección\***, **Colonia\***, **Ciudad\*** y **CP\***.
   - **Nombre del padre\*** y **Nombre de la madre\***.
3. Llena los datos opcionales que tengas (ver la tabla de abajo).
4. Haz clic en **Guardar**. Para salir sin guardar, haz clic en **Cancelar** o en la **X**.

![Formulario para registrar un paciente nuevo](./img/nuevo.png)
*Formulario de nuevo paciente.*

Al guardar, el sistema te lleva al [resumen del paciente](./resumen-del-paciente) recién creado.

## Los datos del formulario

| Parte | Campos |
|---|---|
| **Datos personales** | Nombre\*, Sexo\*, Fecha de nacimiento\*, Lugar de nacimiento, Peso al nacer (kg). |
| **Contacto** | Dirección\*, Colonia\*, Ciudad\*, CP\*, Teléfono, Email. |
| **Datos familiares** | Nombre del padre\*, Fecha de nacimiento del padre, Nombre de la madre\*, Fecha de nacimiento de la madre, Ocupación del padre y de la madre, ¿Asiste a guardería?, tipo de sangre de la madre y del padre. |
| **Antecedentes médicos** | Alergias, Antecedentes, Meonato, De importancia. |
| **Medidas iniciales** | Peso (kg), Talla, Perímetro cefálico (cm), Temperatura (°C). |
| **Otros** | Tipo de sangre, Tipo de paciente, y los datos fiscales (Razón social, RFC, Dirección fiscal) para facturar. |

:::tip[Alergias a la vista]
Lo que escribas en **Alergias** aparece como una **franja amarilla** arriba del expediente y de cada consulta, para que nadie la pase por alto. Escríbelas con claridad (por ejemplo, *Penicilina*).
:::

:::info[La talla no lleva unidad]
En **Talla** se escribe un solo número, tal como lo mide el doctor (por ejemplo, 1.05 si lo anota en metros). Usa siempre la misma forma para que las gráficas sean comparables.
:::

## Si el sistema no deja guardar

- Revisa que todos los campos con \* estén llenos: los que faltan se marcan en rojo.
- Si el sistema dice que el paciente ya existe o que un dato no es válido (por ejemplo, un correo mal escrito), corrígelo y vuelve a guardar.
