---
id: intro
slug: /bienvenida
sidebar_position: 1
title: Bienvenida
description: Qué es MiConsultorio, para quién es este manual y cómo encontrar lo que buscas.
---

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

<div className="portada-logo">
  <img className="portada-logo-claro" src={useBaseUrl('/img/logo-claro.png')} alt="Logotipo de MiConsultorio: un estetoscopio" />
  <img className="portada-logo-oscuro" src={useBaseUrl('/img/logo-oscuro.png')} alt="Logotipo de MiConsultorio: un estetoscopio" />
</div>

# Manual de usuario de MiConsultorio

**MiConsultorio** es el sistema de gestión del consultorio. En un solo lugar permite:

- guardar el **expediente de cada paciente** (datos, historial de consultas, vacunas, hospitalizaciones y órdenes);
- **atender una consulta** paso a paso, con receta e indicaciones, y **imprimirla**;
- llevar la **agenda de citas** del consultorio, con la hora de cada doctor;
- ver de un vistazo **quién está disponible, quién espera y cuántas citas hay hoy**;
- mantener al día los **catálogos** (doctores, medicamentos, diagnósticos, precios, etcétera) y las **cuentas** de quienes usan el sistema.

Este manual explica cada pantalla y cada botón, en el orden en que normalmente se usan.

:::info[Los datos de las imágenes son de ejemplo]
Los nombres de pacientes, doctores y teléfonos que ves en las capturas son inventados. Lo que verás en tu pantalla dependerá de tu perfil y de los datos de tu consultorio.
:::

## ¿Por dónde empiezo?

<div className="tarjetas">
  <Link to="/primeros-pasos/iniciar-sesion">
    <strong>Entrar por primera vez</strong>
    Inicia sesión y conoce el menú.
  </Link>
  <Link to="/pacientes">
    <strong>Buscar o registrar un paciente</strong>
    El expediente es el centro del sistema.
  </Link>
  <Link to="/consulta/nueva-consulta">
    <strong>Atender una consulta</strong>
    Signos, receta, cierre e impresión.
  </Link>
  <Link to="/agenda">
    <strong>Agendar y confirmar citas</strong>
    Hoy, Semana y Por confirmar.
  </Link>
  <Link to="/ayuda/solucion-de-problemas">
    <strong>Algo no funciona</strong>
    Problemas comunes y qué hacer.
  </Link>
</div>

## Cómo está organizado el manual

| Sección | Qué encontrarás | Quién la usa más |
|---|---|---|
| [Primeros pasos](/primeros-pasos) | Entrar al sistema, el menú, tu cuenta y qué puede hacer cada perfil | Todos |
| [Inicio](/inicio) | El tablero con doctores, citas y números del día | Todos |
| [Pacientes](/pacientes) | Buscar, registrar y editar pacientes; el resumen del paciente | Recepción, doctores |
| [Consulta](/consulta) | Nueva consulta, receta, cierre e historia clínica | Doctores |
| [Expediente del paciente](/expediente) | Vacunas, hospitalizaciones y órdenes de estudios | Doctores, enfermería |
| [Agenda](/agenda) | Citas de hoy, de la semana y por confirmar | Recepción |
| [Visitas de representantes](/visitas-de-representantes) | Registro de las visitas de laboratorios | Recepción |
| [Catálogos](/catalogos) | Las listas que alimentan el sistema | Administración, doctores |
| [Administración](/administracion) | Usuarios, perfiles, bitácora y calendario | Administrador |
| [Impresos](/impresos) | Receta, consulta, historial, cartilla y órdenes en PDF | Todos |
| [Ayuda](/ayuda) | Preguntas frecuentes, problemas comunes y glosario | Todos |

## Cómo leer este manual

Cada página sigue el mismo orden: **para qué sirve**, **antes de empezar** (qué permiso necesitas), **los pasos** y, al final, **notas y consejos**.

- Los nombres de **botones, pestañas y campos** aparecen en negrita, tal como los ves en pantalla.
- Una ruta como **Operación ▸ Pacientes** significa: abre el grupo *Operación* del menú lateral y luego haz clic en *Pacientes*.
- Un asterisco (\*) junto a un campo significa que es **obligatorio**.

Estos recuadros te avisan de cosas importantes:

:::tip[Consejo]
Una forma más rápida o cómoda de hacer algo.
:::

:::info[Para saber]
Información que ayuda a entender lo que ves.
:::

:::warning[Cuidado]
Algo que no se puede deshacer o que puede confundirse.
:::

## Si no ves una opción

El sistema muestra a cada persona **solo lo que su perfil permite**. Si en este manual aparece una pantalla o un botón que no ves en el menú, probablemente tu perfil no lo incluye. Pídele al administrador que revise tus permisos (consulta [Perfiles y permisos](/primeros-pasos/perfiles-y-permisos)).
