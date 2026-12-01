/**
 * Registro maestro de herramientas (RF-09, RF-11, RNF-07).
 * Para añadir una herramienta basta con registrarla aquí y crear su módulo en src/tools/<slug>/.
 */
import type { IconName } from '../lib/icons';

export const toolFamilySlugs = ['developer', 'image', 'security', 'pdf', 'converter', 'productivity'] as const;

export type ToolFamilySlug = (typeof toolFamilySlugs)[number];

export interface ToolFamily {
  slug: ToolFamilySlug;
  name: string;
  description: string;
  /** Las familias futuras se muestran como "Próximamente" en el directorio. */
  comingSoon: boolean;
}

/**
 * - `available`: herramienta funcional y publicada.
 * - `in-development`: página creada, interfaz en construcción (no se indexa).
 */
export type ToolStatus = 'available' | 'in-development';

export interface Tool {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  family: ToolFamilySlug;
  icon: IconName;
  status: ToolStatus;
  keywords: string[];
  /** Pasos breves para la guía de uso bajo la herramienta (RF-11). */
  howTo: string[];
}

export const toolFamilies: Record<ToolFamilySlug, ToolFamily> = {
  developer: {
    slug: 'developer',
    name: 'Developer Tools',
    description: 'Utilidades para trabajar con código y datos.',
    comingSoon: false,
  },
  image: {
    slug: 'image',
    name: 'Image Tools',
    description: 'Optimiza y transforma imágenes sin subirlas a ningún servidor.',
    comingSoon: false,
  },
  security: {
    slug: 'security',
    name: 'Security Tools',
    description: 'Utilidades de seguridad y privacidad.',
    comingSoon: false,
  },
  pdf: {
    slug: 'pdf',
    name: 'PDF Tools',
    description: 'Unir, dividir, comprimir y rotar archivos PDF.',
    comingSoon: true,
  },
  converter: {
    slug: 'converter',
    name: 'File Converter',
    description: 'Conversión entre formatos de documentos y hojas de cálculo.',
    comingSoon: true,
  },
  productivity: {
    slug: 'productivity',
    name: 'Productivity Tools',
    description: 'Generador QR, subredes IP, conversor de colores y más.',
    comingSoon: true,
  },
};

export const tools: Tool[] = [
  {
    slug: 'formateador-json',
    name: 'Formateador y Validador JSON',
    shortName: 'Formateador JSON',
    description:
      'Formatea, valida y minifica JSON al instante. Detecta errores de sintaxis e indica la posición aproximada del fallo.',
    family: 'developer',
    icon: 'braces',
    status: 'in-development',
    keywords: ['json', 'formatear', 'validar', 'minificar', 'prettify', 'beautify', 'api'],
    howTo: [
      'Pega tu JSON o carga un archivo .json desde tu equipo.',
      'Pulsa «Formatear» para indentarlo o «Minificar» para compactarlo.',
      'Si hay un error de sintaxis, verás el mensaje y la posición aproximada.',
      'Copia el resultado o descárgalo como archivo .json.',
    ],
  },
  {
    slug: 'compresor-imagenes',
    name: 'Compresor y Redimensionador de Imágenes',
    shortName: 'Compresor de imágenes',
    description:
      'Reduce el peso de imágenes JPG, PNG y WebP, cambia sus dimensiones y conviértelas de formato sin perder el control de la calidad.',
    family: 'image',
    icon: 'image',
    status: 'in-development',
    keywords: ['imagen', 'comprimir', 'redimensionar', 'webp', 'png', 'jpg', 'optimizar', 'convertir'],
    howTo: [
      'Arrastra una imagen JPG, PNG o WebP o selecciónala desde tu dispositivo.',
      'Ajusta la calidad y, si quieres, el ancho y alto en píxeles.',
      'Elige el formato de salida y compara el peso original con el final.',
      'Descarga la imagen optimizada con un clic.',
    ],
  },
  {
    slug: 'generador-contrasenas',
    name: 'Generador de Contraseñas Seguras',
    shortName: 'Generador de contraseñas',
    description:
      'Crea contraseñas aleatorias y robustas con criptografía nativa del navegador. Elige longitud y tipos de caracteres.',
    family: 'security',
    icon: 'key',
    status: 'in-development',
    keywords: ['contraseña', 'password', 'seguridad', 'generador', 'aleatoria', 'entropía', 'clave'],
    howTo: [
      'Elige la longitud de la contraseña (entre 8 y 64 caracteres).',
      'Marca los tipos de caracteres que quieres incluir.',
      'Revisa el indicador de fortaleza y genera una nueva si lo necesitas.',
      'Cópiala al portapapeles con un clic.',
    ],
  },
];

export const toolFamilyList: ToolFamily[] = toolFamilySlugs.map((slug) => toolFamilies[slug]);

export function getToolsByFamily(family: ToolFamilySlug): Tool[] {
  return tools.filter((tool) => tool.family === family);
}

export function getToolUrl(tool: Pick<Tool, 'slug'>): string {
  return `/herramientas/${tool.slug}`;
}
