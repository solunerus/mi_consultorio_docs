import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

// Cada tarjeta lleva a la sección del manual que explica esa parte del sistema.
const FeatureList = [
  {
    title: 'Expediente del paciente',
    image: '/img/inicio/pacientes.webp',
    alt: 'Resumen de un paciente con sus datos, alergias y accesos al expediente',
    to: '/pacientes',
    description:
      'Datos, historial de consultas, vacunas, hospitalizaciones y órdenes de cada paciente, reunidos en un solo resumen.',
  },
  {
    title: 'Consulta paso a paso',
    image: '/img/inicio/consulta.webp',
    alt: 'Primer paso de una consulta con los signos vitales',
    to: '/consulta',
    description:
      'Signos vitales, diagnóstico, receta e indicaciones, con cierre e impresión al terminar.',
  },
  {
    title: 'Agenda de citas',
    image: '/img/inicio/agenda.webp',
    alt: 'Agenda del día con las citas y los doctores disponibles',
    to: '/agenda',
    description:
      'Citas de hoy y de la semana, citas por confirmar y qué doctor está disponible.',
  },
  {
    title: 'Documentos impresos',
    image: '/img/inicio/impresos.webp',
    alt: 'Receta del paciente en formato PDF',
    to: '/impresos/imprimir-documentos',
    description:
      'Receta, consulta, historial, cartilla, órdenes y corte de caja en PDF, listos para imprimir.',
  },
  {
    title: 'Catálogos',
    image: '/img/inicio/catalogos.webp',
    alt: 'Catálogo de medicamentos con sus acciones',
    to: '/catalogos',
    description:
      'Doctores, medicamentos, diagnósticos, vacunas y demás listas que alimentan al sistema.',
  },
  {
    title: 'Usuarios y permisos',
    image: '/img/inicio/administracion.webp',
    alt: 'Lista de usuarios del sistema',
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
          <span className={styles.cardLink}>Ver en el manual →</span>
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
