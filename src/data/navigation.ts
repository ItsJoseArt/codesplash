/**
 * Navegación global del sitio (RF-01).
 * Las rutas siguen el mapa de Documentacion/UI.md §2.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterGroup {
  title: string;
  links: NavLink[];
}

export const mainNav: NavLink[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Herramientas', href: '/herramientas/' },
  { label: 'Blog', href: '/blog/' },
];

export const searchLink: NavLink = { label: 'Buscar', href: '/buscar/' };

export const footerNav: FooterGroup[] = [
  {
    title: 'Blog',
    links: [
      { label: 'Programación', href: '/blog/programacion/' },
      { label: 'Informática', href: '/blog/informatica/' },
      { label: 'Software', href: '/blog/software/' },
      { label: 'Móviles', href: '/blog/moviles/' },
    ],
  },
  {
    title: 'Herramientas',
    links: [
      { label: 'Formateador JSON', href: '/herramientas/formateador-json/' },
      { label: 'Compresor de imágenes', href: '/herramientas/compresor-imagenes/' },
      { label: 'Generador de contraseñas', href: '/herramientas/generador-contrasenas/' },
    ],
  },
  {
    title: 'CodeSplash',
    links: [
      { label: 'Sobre nosotros', href: '/sobre-nosotros/' },
      { label: 'Contacto', href: '/contacto/' },
      { label: 'Privacidad', href: '/privacidad/' },
    ],
  },
];
