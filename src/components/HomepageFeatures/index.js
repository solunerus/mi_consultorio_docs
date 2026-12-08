import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

// Cada tarjeta lleva a la sección del manual que explica esa parte del sistema.
const FeatureList = [
  {
    title: 'Expediente del paciente',
    image: '/img/inicio/expediente_paciente.png',
    alt: 'Estetoscopio y pluma sobre un expediente',
    to: '/pacientes',
    description:
      'Datos, historial de consultas, vacunas, hospitalizaciones y órdenes de cada paciente, reunidos en un solo resumen.',
  },
  {
    title: 'Consulta paso a paso',
    image: '/img/inicio/consulta.png',
    alt: 'Revisión de datos en una tableta durante una consulta',
    to: '/consulta',
    description:
      'Signos vitales, diagnóstico, receta e indicaciones, con cierre e impresión al terminar.',
  },
  {
    title: 'Agenda de citas',
    image: '/img/inicio/agendar_citas.png',
    alt: 'Anotación de una cita en un calendario',
    to: '/agenda',
    description:
      'Citas de hoy y de la semana, citas por confirmar y qué doctor está disponible.',
  },
  {
    title: 'Documentos impresos',
    image: '/img/inicio/impresiones_documentos.png',
    alt: 'Una impresora entregando documentos',
    to: '/impresos/imprimir-documentos',
    description:
      'Receta, consulta, historial, cartilla, órdenes y corte de caja en PDF, listos para imprimir.',
  },
  {
    title: 'Catálogos',
    image: '/img/inicio/catalogos_imagen.png',
    alt: 'Carpetas y documentos ordenados en una computadora',
    to: '/catalogos',
    description:
      'Doctores, medicamentos, diagnósticos, vacunas y demás listas que alimentan al sistema.',
  },
  {
    title: 'Usuarios y permisos',
    image: '/img/inicio/usuarios_permisos.png',
    alt: 'Fichas de personas revisadas en una computadora',
    to: '/administracion',
    description:
      'Cuentas de quienes usan el sistema, perfiles con permisos y bitácora de lo que se hace.',
  },
];

function Feature({title, image, alt, to, description}) {
  const imageUrl = useBaseUrl(image);
  return (
    <div className="col col--4 margin-bottom--lg">
      <Link to={to} className={styles.card}>
        <img className={styles.cardImage} src={imageUrl} alt={alt} loading="lazy" />
        <div className={styles.cardBody}>
          <Heading as="h3" className={styles.cardTitle}>
            {title}
          </Heading>
          <p className={styles.cardText}>{description}</p>
          <span className={styles.cardLink}>Ver en el manual</span>
        </div>
      </Link>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Qué puedes hacer con el sistema
        </Heading>
        <p className={styles.sectionIntro}>
          Elige una parte del sistema para ver cómo se usa.
        </p>
        <div className="row">
          {FeatureList.map((props) => (
            <Feature key={props.to} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
