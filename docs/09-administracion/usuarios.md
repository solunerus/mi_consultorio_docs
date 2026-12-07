---
sidebar_position: 1
title: Usuarios
description: Crear las cuentas de las personas que usan el sistema, asignarles perfil, ligarlas a un doctor e inactivarlas.
---

# Usuarios

**Para qué sirve:** administrar las **cuentas** de las personas que usan el sistema: quién entra, con qué perfil y si está activo.

**Cómo llegar:** menú lateral ▸ **Administración ▸ Usuarios**.

**Permiso necesario:** Usuarios (Administrador; el perfil Administración puede **ver y cambiar el perfil**).

![Lista de usuarios con su perfil y su último inicio de sesión](./img/usuarios.png)
*Lista de usuarios.*

## La lista

| Columna | Qué es |
|---|---|
| **Email** | El correo con el que entra. |
| **Perfil** | Su perfil (Administrador, Médico, Recepción…). |
| **Nombre** y **Teléfono** | Sus datos. |
| **Fecha de nacimiento** | La que registró. |
| **Inicio de sesión** | La última vez que entró. |

## Crear una cuenta

1. Haz clic en **Nuevo**.
2. Llena el formulario **Nuevo Usuario**:
   - **Nombre de Usuario\***.
   - **Email\***: con el que entrará.
   - **Contraseña\***: al menos 12 caracteres, con mayúscula, minúscula y número.
   - **Perfil\***: escoge de la lista.
   - **Doctor**: si la persona es uno de los doctores, escógelo. Con eso ve los avisos de **sus** citas y queda escogido al abrir una consulta. Si no es doctor, deja **No es doctor**.
   - **Teléfono** y **Fecha de nacimiento**.
3. Haz clic en **Guardar**.

![Formulario para crear un usuario](./img/usuario-nuevo.png)
*Formulario de nuevo usuario.*

:::info[Cada doctor, una sola cuenta]
Un doctor solo puede estar ligado a **una** cuenta. Si intentas ligarlo a otra, el sistema avisa *«Ese doctor ya es de otro usuario»*.
:::

## Cambiar el perfil o los datos

- **Editar** abre los datos de la cuenta (perfil, doctor, nombre, teléfono…).
- **Cambiar**, según tu perfil, abre solo el cambio de perfil.

## Inactivar una cuenta

**Inactivar** impide que la persona vuelva a entrar y **cierra al momento** las pantallas que tenga abiertas. Sus movimientos anteriores se conservan en la [Bitácora](./bitacora). Para devolverle el acceso, usa **Activar**.

:::warning[Reglas de protección]
- **Nadie puede inactivar su propia cuenta** (*«No puedes inactivar tu propia cuenta.»*).
- La cuenta del **Administrador** está protegida: su perfil no se cambia ni se inactiva.
- Nadie, salvo el Administrador, se cambia a sí mismo de perfil ni le da más permisos a su propio perfil.
:::

## Cuentas que se registran solas

Quien se [registra por su cuenta](/primeros-pasos/iniciar-sesion#crear-una-cuenta) queda con el perfil **Cliente**, sin permisos. Para que pueda trabajar, **edita su cuenta y escoge su perfil**.
