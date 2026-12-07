// Presenta cada imagen del manual: con marco, pie centrado y ampliación con un clic.
// Se usa sola con la sintaxis normal de Markdown: ![descripción](./img/archivo.png "Pie")
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import clsx from 'clsx';
import styles from './styles.module.css';

// Ancho aproximado del texto y alto a partir del cual una imagen se muestra recortada.
const ANCHO_TEXTO = 760;
const ALTO_MAXIMO = 720;

function esMuyAlta(ancho, alto) {
  if (!ancho || !alto) return false;
  return (alto / ancho) * Math.min(ancho, ANCHO_TEXTO) > ALTO_MAXIMO;
}

function Ampliada({src, alt, ancho, cerrar}) {
  const botonCerrar = useRef(null);

  useEffect(() => {
    const alPulsar = (evento) => evento.key === 'Escape' && cerrar();
    const desbordeAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', alPulsar);
    botonCerrar.current?.focus();
    return () => {
      document.body.style.overflow = desbordeAnterior;
      document.removeEventListener('keydown', alPulsar);
    };
  }, [cerrar]);

  return createPortal(
    <div className={styles.fondo} role="dialog" aria-modal="true" aria-label={alt} onClick={cerrar}>
      <button ref={botonCerrar} type="button" className={styles.cerrar} onClick={cerrar}>
        Cerrar ✕
      </button>
      <img className={styles.imagenAmpliada} src={src} alt={alt} style={{width: ancho || undefined}} />
    </div>,
    document.body,
  );
}

export default function Captura({title, alt, src, width, height, className, ...resto}) {
  const [abierta, setAbierta] = useState(false);
  const boton = useRef(null);
  const ancho = Number(width) || undefined;
  const alto = Number(height) || undefined;
  const recortada = esMuyAlta(ancho, alto);

  const cerrar = useCallback(() => {
    setAbierta(false);
    boton.current?.focus();
  }, []);

  return (
    <>
      <span className={clsx('captura', styles.captura)}>
        <button
          ref={boton}
          type="button"
          className={clsx(styles.marco, recortada && styles.recortada)}
          onClick={() => setAbierta(true)}
          aria-label={`Ampliar imagen: ${alt}`}>
          <img
            {...resto}
            className={clsx(className, styles.imagen)}
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
          />
          <span className={styles.etiqueta} aria-hidden="true">
            {recortada ? 'Ver imagen completa' : 'Ampliar'}
          </span>
        </button>
        {title && <span className={styles.pie}>{title}</span>}
      </span>
      {abierta && <Ampliada src={src} alt={alt} ancho={ancho} cerrar={cerrar} />}
    </>
  );
}
