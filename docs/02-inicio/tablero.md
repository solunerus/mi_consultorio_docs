---
sidebar_position: 1
title: El tablero de inicio
description: Qué muestra el tablero (Dashboard) y cómo usarlo para ver el día del consultorio de un vistazo.
---

# El tablero de inicio

El **Dashboard** es la pantalla de bienvenida. Resume **lo que pasa hoy en el consultorio** y te lleva con un clic a lo que más se usa.

**Cómo llegar:** menú lateral ▸ **Dashboard**.

:::info[Cada perfil ve lo suyo]
El tablero solo muestra los datos de pacientes y consultas a quienes tienen permiso para verlos. Una cuenta recién registrada, sin perfil, solo ve un mensaje que explica que aún no tiene permisos.
:::

## Parte superior: saludo, avisos y accesos

![Parte superior del tablero con el saludo, el aviso de citas por confirmar, los accesos y Doctores ahora](./img/tablero-arriba.png)
*Parte superior del tablero.*

- **Saludo y fecha.** Arriba aparece el día de hoy y tu nombre.
- **Aviso de citas por confirmar** (franja amarilla). Dice cuántas citas esperan que la secretaria les ponga hora. Se pone más llamativo si alguna lleva **2 días o más** esperando. Al hacer clic abre [Por confirmar](/agenda/por-confirmar). Solo lo ven quienes tienen la Agenda, y se actualiza **solo**: aparece, cambia o desaparece sin recargar la página.
- **Aviso «pasó contigo a consulta».** Si tu cuenta está ligada a un doctor y la secretaria le pasa un paciente, aparece *«X pasó contigo a consulta a las HH:MM»* con el botón **Abrir la consulta**. Se actualiza solo.
- **Cuatro accesos rápidos:**

| Acceso | Qué hace |
|---|---|
| **Buscar paciente** (naranja) | Abre la [búsqueda de pacientes](/pacientes/buscar-paciente). |
| **Nuevo paciente** | Abre el formulario para [registrar un paciente](/pacientes/nuevo-paciente), sin salir del tablero. |
| **Último paciente** | Abre el resumen del último paciente que se atendió. |
| **Agenda** | Abre la [Agenda](/agenda) (citas por confirmar y de hoy). |

## Doctores ahora

Una tarjeta por doctor, para saber **quién puede atender** en este momento.

![Tarjetas de los doctores con su estado](./img/doctores-ahora.png)
*Doctores ahora: uno disponible y otro en consulta.*

Cada doctor puede estar:

- **Disponible**: no está atendiendo a nadie.
- **En consulta**: la tarjeta dice *«con (paciente) desde las HH:MM h»*.
- **Esperando** (en la Agenda): un paciente ya llegó y espera a ese doctor.

Los botones de arriba (**Todos**, **Disponibles**, **En consulta**) filtran la lista y muestran cuántos doctores hay en cada caso. La lista muestra **4 doctores por página**; si hay más, aparecen los números de página y un cuadro para **buscar un doctor**.

:::info[Si tu cuenta es de un doctor]
A quien tiene su cuenta [ligada a un doctor](/administracion/usuarios) el tablero **no le muestra** la franja *Doctores ahora*: solo ve lo que le toca a él (su aviso *«pasó contigo»*, sus citas próximas y sus consultas). El resto del consultorio lo ve la secretaria en la [Agenda](/agenda/citas-de-hoy).
:::

## Números del día

![Tres paneles con los números de hoy, del mes y de seguimiento](./img/tablero-numeros.png)
*Los tres paneles de números.*

Tres paneles, todos del mismo tamaño:

- **Hoy**: **Citas para hoy** (con la siguiente cita), **Consultas hoy** (con la hora de la última) y **Órdenes hoy** (con las del mes). El enlace **Ver las citas próximas** baja a la lista de citas.
- **Mes actual** (por ejemplo, *Noviembre 2026*): **Consultas**, **Pacientes nuevos** y **Vacunas aplicadas**, cada uno comparado con el mes anterior (*«En octubre: 2»*).
- **Seguimiento**: **Pacientes activos**, **Hospitalizados ahora** (con sus nombres) y **Citas esta semana** (con la próxima).

## Gráficas, citas próximas y últimas consultas

![Gráfica de consultas por día, citas próximas y últimas consultas](./img/tablero-graficas.png)
*Gráfica de consultas, citas próximas y últimas consultas.*

- **Consultas por día (últimos 30 días)**: una gráfica con las consultas de cada día.
- **Citas próximas**: botones **Hoy**, **Mañana** y **Pasado** con el número de citas de cada día. Debajo, la lista de citas (hora, paciente y doctor) de a 4 por página. Si tu cuenta es de un doctor, ves **solo sus citas**.
- **Vacunas aplicadas por mes**: otra gráfica con las vacunas de cada mes.
- **Últimas consultas**: las 5 más recientes. Al hacer clic en una, se abre la historia clínica de ese paciente.

## Qué se actualiza solo

- **Doctores ahora**, **Citas próximas**, el aviso de **citas por confirmar** y el aviso **«pasó contigo»** se actualizan **solos**, sin recargar la página.
- Lo demás se actualiza **cada vez que abres el tablero**, y a la medianoche cambia al día siguiente. Si quieres ver cifras nuevas, abre de nuevo **Dashboard**.
