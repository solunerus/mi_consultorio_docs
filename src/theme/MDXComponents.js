// Todas las imágenes escritas en Markdown se muestran con el componente Captura.
import MDXComponents from '@theme-original/MDXComponents';
import Captura from '@site/src/components/Captura';

export default {
  ...MDXComponents,
  img: Captura,
};
