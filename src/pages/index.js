import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import ThemedImage from '@theme/ThemedImage';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  // Una versión del logo para cada tema.
  const logo = {
    light: useBaseUrl('/img/inicio/logo-claro-arriba.png'),
    dark: useBaseUrl('/img/inicio/logo-oscuro-arriba.png'),
  };
  return (
    <header className={styles.heroBanner}>
      <div className={clsx('container', styles.heroGrid)}>
        <div className={styles.heroTexto}>
          <Heading as="h1" className={styles.heroTitulo}>
            Manual de Mi Consultorio
          </Heading>
          <p className={styles.heroSubtitulo}>{siteConfig.tagline}</p>
          <p className={styles.heroDescripcion}>
            Aprende a usar el sistema pantalla por pantalla: pacientes, consultas, agenda e
            impresos, con ejemplos y capturas.
          </p>
          <div className={styles.botones}>
            <Link className={clsx('button button--lg', styles.botonPrincipal)} to="/primeros-pasos/iniciar-sesion">
              Empezar
            </Link>
            <Link className={clsx('button button--lg', styles.botonSecundario)} to="/bienvenida">
              Ver el manual
            </Link>
          </div>
        </div>
        <div className={styles.heroImagen}>
          <ThemedImage className={styles.heroLogo} sources={logo} alt="Logotipo de Mi Consultorio" />
        </div>
      </div>
    </header>
  );
}

// Cada columna explica una tecnología sin tecnicismos. Para agregar o quitar una,
// basta con añadir o borrar un elemento de esta lista (y su imagen en static/img/inicio).
const Tecnologias = [
  {
    titulo: 'Programado con Elixir',
    imagen: '/img/inicio/icono_elixir.png',
    alt: 'Logotipo de Elixir',
    descripcion:
      'Elixir y su herramienta Phoenix están hechos para atender a muchas personas al mismo tiempo, algo útil cuando recepción, doctores y caja trabajan a la vez.',
  },
  {
    titulo: 'Pantallas que se actualizan solas',
    imagen: '/img/inicio/icono_phoenix.png',
    alt: 'Logotipo de Phoenix LiveView',
    descripcion:
      'Phoenix LiveView actualiza lo que ves en pantalla sin recargar la página, para que trabajes de forma fluida.',
  },
  {
    titulo: 'Información guardada en PostgreSQL',
    imagen: '/img/inicio/icono_postgres.png',
    alt: 'Logotipo de PostgreSQL',
    descripcion:
      'PostgreSQL es una base de datos abierta y muy usada. Ahí se guardan los pacientes, las consultas y las citas del consultorio.',
  },
];

function Tecnologia({titulo, imagen, alt, descripcion}) {
  const imagenUrl = useBaseUrl(imagen);
  return (
    <div className={styles.tecnologia}>
      <img className={styles.tecnologiaImagen} src={imagenUrl} alt={alt} loading="lazy" />
      <Heading as="h3" className={styles.tecnologiaTitulo}>
        {titulo}
      </Heading>
      <p className={styles.tecnologiaTexto}>{descripcion}</p>
    </div>
  );
}

function Desarrollo() {
  return (
    <section className={styles.desarrollo}>
      <div className="container">
        <Heading as="h2" className={styles.desarrolloTitulo}>
          Con qué está hecho Mi Consultorio
        </Heading>
        <p className={styles.desarrolloIntro}>
          El sistema usa tecnologías abiertas y muy conocidas.
        </p>
        <div className={styles.tecnologias}>
          {Tecnologias.map((props) => (
            <Tecnologia key={props.imagen} {...props} />
          ))}
        </div>
        <p className={styles.desarrolloAutor}>
          Mi Consultorio fue desarrollado por <strong>Soluciones Nerus</strong>.{' '}
          <Link className={styles.desarrolloEnlace} href="https://www.nerus.com.mx">
            Conoce más sobre Soluciones Nerus
          </Link>
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Inicio" description={`${siteConfig.title}. ${siteConfig.tagline}.`}>
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <Desarrollo />
      </main>
    </Layout>
  );
}
