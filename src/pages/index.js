import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const imagen = useBaseUrl('/img/inicio/principal_arriba.png');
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
          <img src={imagen} alt="Consulta médica en la que se toman notas frente al paciente" />
        </div>
      </div>
    </header>
  );
}

function Desarrollo() {
  return (
    <section className={styles.desarrollo}>
      <div className="container">
        <p className={styles.desarrolloTexto}>
          Mi Consultorio fue desarrollado por <strong>Soluciones Nerus</strong>. Este manual forma
          parte de su documentación.
        </p>
        <Link className={styles.desarrolloEnlace} href="https://www.nerus.com.mx">
          Conoce Soluciones Nerus
        </Link>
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
