---
sidebar_position: 4
title: Perfiles y permisos
description: Qué puede hacer cada perfil (Administrador, Administración, Médico, Recepción, Enfermería y Consulta).
---

# Perfiles y permisos

Cada cuenta tiene un **perfil**. El perfil decide **qué pantallas ves y qué puedes hacer en ellas** (ver, crear, editar, inactivar, imprimir…). Así cada persona trabaja solo con lo que le corresponde.

## Los perfiles del consultorio

| Perfil | Pensado para | Lo principal que puede hacer |
|---|---|---|
| **Administrador** | Quien maneja el sistema | Todo, incluidos usuarios, perfiles y menú. Su perfil no se puede cambiar ni inactivar. |
| **Administración** | Quien lleva la parte administrativa | Buscar pacientes, la **Agenda** completa, visitas de representantes, y los catálogos de doctores, precios, hospitales, representantes, tipos de paciente y de visita, médicos externos y empresa. Ve y cambia **Usuarios** y ve la **Bitácora**. |
| **Médico** | Los doctores | **Pacientes** completo: registrar y editar pacientes, historia clínica, **Nueva consulta**, recetas, vacunas, hospitalizaciones, órdenes e impresos. También indicaciones, diagnósticos, vacunas, medicamentos y análisis. No tiene la Agenda. |
| **Recepción** | La secretaria | **Agenda** completa (incluido pasar al paciente a consulta y liberar al doctor), registrar y editar pacientes, y visitas de representantes. No registra consultas ni ve la historia clínica. |
| **Enfermería** | Enfermería | Buscar pacientes y llevar sus **vacunas** y **hospitalizaciones**. |
| **Consulta (solo lectura)** | Quien solo necesita revisar | Ver la historia clínica, imprimir, y mirar los catálogos y la bitácora. No cambia nada. |
| **Cliente** | Cuentas recién registradas | Ninguno: solo ve el inicio. Es el perfil de quien se registra por su cuenta hasta que el administrador le asigna otro. |

:::info[Un doctor que también administra]
Si una persona es doctor y además administra el sistema, usa **dos cuentas**: una con el perfil Médico para atender y otra con el perfil que necesite para administrar.
:::

## Cuando algo no aparece

- Si falta una pantalla en el menú, tu perfil no la incluye.
- Si falta un botón dentro de una pantalla (por ejemplo **Editar** o **Imprimir**), tu perfil no tiene esa acción.
- Si intentas entrar a una pantalla que no te corresponde, el sistema te regresa al inicio con un aviso.

En cualquiera de los casos, **pídele al administrador** que revise tu perfil. Él puede [cambiar el perfil de un usuario](/administracion/usuarios) o [ajustar los permisos de un perfil](/administracion/perfiles).

## Cada cuenta, un doctor

Si la cuenta pertenece a uno de los doctores del consultorio, el administrador puede ligarla a ese doctor (campo **Doctor** al crear o editar el usuario). Con eso:

- en la campana y el tablero ves **sus** citas;
- al abrir una consulta, sale **escogido** como quien atiende;
- recibes el aviso de *«pasó contigo a consulta»* cuando la secretaria te manda un paciente.
