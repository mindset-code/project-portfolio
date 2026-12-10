/** La carpeta desde la que se sirve el portafolio.
 *
 *  El mismo codigo se publica en la raiz de un dominio propio y dentro de
 *  mindset-code.com, bajo /demos/. Todo lo que el navegador pide por ruta
 *  absoluta —los JSON de public/data, los paneles HTML, el retrato— tiene que
 *  llevar ese prefijo, o en /demos/ se lo pide a la raiz del sitio principal y
 *  recibe su 404.
 *
 *  Vite ya antepone la base a lo que procesa el: los imports, las url() del CSS
 *  y los enlaces de index.html. Lo que NO ve son las cadenas escritas a mano en
 *  JavaScript, que es justo lo que pasa por aqui.
 *
 *      npm run build         -> base "/"        (dominio propio)
 *      npm run build:sitio   -> base "/demos/"  (dentro de mindset-code.com)
 */

/** Siempre acaba en barra: "/" o "/demos/". */
export const BASE = import.meta.env.BASE_URL

/** Lo que espera el enrutador: sin la barra final, y vacio en la raiz. */
export const BASE_RUTAS = BASE.replace(/\/$/, '')

/** Convierte una ruta escrita desde la raiz ("/data/x.json") en la real. */
export function publico(ruta) {
  return BASE + ruta.replace(/^\//, '')
}
