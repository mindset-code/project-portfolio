// Deja la compilacion «sitio» lista para vivir dentro de mindset-code.com/demos.
//
//   uso:  node scripts/preparar-sitio.mjs <carpeta-compilada> [carpeta-destino]
//
// Lo lanza `npm run build:sitio` despues de `vite build`. Hace cuatro cosas que
// Vite no hace y sin las cuales la copia no funciona en ese servidor:
//
//  1. UNA PAGINA POR RUTA. El Apache de mindset-code.com no devuelve el index a
//     cualquier ruta, como hace Firebase con su «rewrites **»: una direccion sin
//     fichero propio responde 404. Lo unico que entrega es <ruta>/index.html
//     cuando existe. Asi que /demos/etl necesita un etl/index.html en disco, o
//     el enlace «Abrir la demo» de cada ficha abre una pagina de error. Las
//     rutas se leen de src/App.jsx y de src/data/projects.js, no de una lista
//     escrita aqui: una ruta nueva recibe su pagina sin acordarse de nada.
//
//  2. NOINDEX. Las demos son la herramienta que acompana a cada ficha de
//     /codigo, que es la que se posiciona. Todas las rutas comparten titulo y
//     descripcion, de modo que indexadas serian paginas duplicadas dentro del
//     dominio principal.
//
//  3. SIN JSON-LD. El sitio principal declara la empresa una sola vez por
//     pagina y lo vigila al compilar. Una segunda declaracion desde aqui, con
//     otros campos, es justo lo que ese control existe para impedir.
//
//  4. COMPROBAR. Ninguna pagina puede pedir nada a la raiz del dominio (salvo
//     /fonts/, que el sitio principal sirve con los mismos nombres), ni llevar
//     scripts en linea, de terceros o manejadores on*: su politica de
//     contenidos los bloquea sin dar error en ninguna parte.
//
// Con [carpeta-destino] ademas la copia alli, vaciandola antes. Es como llega
// al repositorio del sitio: public/demos.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const BASE = '/demos/'
const URL_PUBLICA = 'https://mindset-code.com/demos'

const [, , argDist, argDestino] = process.argv
if (!argDist) {
  console.error('uso: node scripts/preparar-sitio.mjs <carpeta-compilada> [carpeta-destino]')
  process.exit(2)
}
const DIST = resolve(RAIZ, argDist)

function abortar(mensaje) {
  console.error(`FALLO — ${mensaje}`)
  process.exit(1)
}

// --- las rutas ---------------------------------------------------------------
const app = readFileSync(join(RAIZ, 'src/App.jsx'), 'utf8')
const declaradas = [...app.matchAll(/<Route\s+path="([^"]+)"/g)].map((m) => m[1])
if (declaradas.length < 5) abortar(`solo se leen ${declaradas.length} rutas de src/App.jsx`)

const proyectos = readFileSync(join(RAIZ, 'src/data/projects.js'), 'utf8')
const ids = [...proyectos.matchAll(/^\s*id:\s*'([^']+)'/gm)].map((m) => m[1])

const rutas = []
for (const ruta of declaradas) {
  if (ruta === '/') continue
  if (!ruta.includes(':')) {
    rutas.push(ruta)
  } else if (ruta === '/portfolio/:projectId') {
    if (ids.length === 0) abortar('no se lee ningun id de src/data/projects.js')
    for (const id of ids) rutas.push(`/portfolio/${id}`)
  } else {
    abortar(`la ruta ${ruta} lleva un parametro que este script no sabe desplegar`)
  }
}

// --- la plantilla ------------------------------------------------------------
const plantilla = join(DIST, 'index.html')
if (!existsSync(plantilla)) abortar(`no existe ${plantilla}: ¿ha corrido vite build?`)
let html = readFileSync(plantilla, 'utf8')

function sustituir(patron, nuevo, que) {
  const veces = (html.match(patron) ?? []).length
  if (veces !== 1) abortar(`index.html: «${que}» aparece ${veces} veces, se esperaba 1`)
  html = html.replace(patron, nuevo)
}

sustituir(/<meta name="robots" content="[^"]*"\s*\/?>/g, '<meta name="robots" content="noindex, follow" />', 'meta robots')
sustituir(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '', 'JSON-LD')

const CANONICA = `<link rel="canonical" href="${URL_PUBLICA}/" />`
const OG_URL = `<meta property="og:url" content="${URL_PUBLICA}/" />`
if (!html.includes(CANONICA)) abortar(`index.html no lleva la canonica ${URL_PUBLICA}/ (¿falta .env.sitio?)`)
if (!html.includes(OG_URL)) abortar('index.html no lleva el og:url esperado')

// La portada se sirve en /demos, sin barra: el servidor redirige la barra final.
const portada = html
  .replace(CANONICA, `<link rel="canonical" href="${URL_PUBLICA}" />`)
  .replace(OG_URL, `<meta property="og:url" content="${URL_PUBLICA}" />`)
writeFileSync(plantilla, portada)

for (const ruta of rutas) {
  const carpeta = join(DIST, ruta)
  const destino = join(carpeta, 'index.html')
  // Una ruta que coincidiera con un fichero estatico lo pisaria en silencio.
  if (existsSync(destino)) abortar(`${ruta}/index.html ya existe en la compilacion: ruta y fichero chocan`)
  mkdirSync(carpeta, { recursive: true })
  writeFileSync(
    destino,
    html
      .replace(CANONICA, `<link rel="canonical" href="${URL_PUBLICA}${ruta}" />`)
      .replace(OG_URL, `<meta property="og:url" content="${URL_PUBLICA}${ruta}" />`),
  )
}

// --- comprobaciones ----------------------------------------------------------
function ficheros(dir) {
  return readdirSync(dir).flatMap((nombre) => {
    const ruta = join(dir, nombre)
    return statSync(ruta).isDirectory() ? ficheros(ruta) : [ruta]
  })
}

const problemas = []
const todos = ficheros(DIST)
for (const fichero of todos) {
  const ext = extname(fichero)
  if (!['.html', '.css', '.js'].includes(ext)) continue
  const texto = readFileSync(fichero, 'utf8')
  const corto = fichero.slice(DIST.length + 1).replace(/\\/g, '/')

  if (ext === '.html') {
    const sinComentarios = texto.replace(/<!--[\s\S]*?-->/g, '')
    for (const m of sinComentarios.matchAll(/<script\b([^>]*)>/g)) {
      if (!/\bsrc=/.test(m[1])) problemas.push(`${corto}: script en linea`)
      if (/\bsrc="https?:/.test(m[1])) problemas.push(`${corto}: script de otro dominio`)
    }
    if (/<[a-z][^>]*\son[a-z]+\s*=\s*["']/i.test(sinComentarios)) problemas.push(`${corto}: manejador on* en linea`)
    for (const m of sinComentarios.matchAll(/\s(?:src|href)="(\/[^"/][^"]*)"/g)) {
      if (!m[1].startsWith(BASE) && !m[1].startsWith('/fonts/')) problemas.push(`${corto}: pide ${m[1]} a la raiz del dominio`)
    }
  }
  if (ext === '.html' || ext === '.css') {
    for (const m of texto.matchAll(/url\(\s*['"]?(\/[^'")\s]+)/g)) {
      if (!m[1].startsWith(BASE) && !m[1].startsWith('/fonts/')) problemas.push(`${corto}: url(${m[1]}) apunta a la raiz del dominio`)
    }
  }
}

// Las rutas a public/ escritas a mano en JavaScript tienen que pasar por
// publico() de src/base.js. Se mira en el fuente y no en lo compilado: alli la
// cadena sigue siendo la misma y lo unico que cambia es quien la envuelve, con
// el nombre ya minificado.
const CARPETAS_PUBLICAS = readdirSync(join(RAIZ, 'public'))
  .filter((n) => !n.includes('.') || statSync(join(RAIZ, 'public', n)).isDirectory())
  .filter((n) => n !== 'fonts')
const FICHEROS_PUBLICOS = readdirSync(join(RAIZ, 'public')).filter((n) => statSync(join(RAIZ, 'public', n)).isFile())
const rutaPublica = new RegExp(
  `(.{0,8})(["'\`])(/(?:(?:${CARPETAS_PUBLICAS.join('|')})/|(?:${FICHEROS_PUBLICOS.map((n) => n.replace(/\./g, '\\.')).join('|')})\\2))`,
  'g',
)
for (const fichero of ficheros(join(RAIZ, 'src'))) {
  if (!/\.jsx?$/.test(fichero)) continue
  const corto = fichero.slice(RAIZ.length + 1).replace(/\\/g, '/')
  readFileSync(fichero, 'utf8').split('\n').forEach((linea, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(linea)) return
    for (const m of linea.matchAll(rutaPublica)) {
      // `to="/dashboards"` es una ruta del enrutador, que ya lleva la base.
      if (/\bto[=:]\s*\{?$/.test(m[1]) || /path=$/.test(m[1])) continue
      // `screenshotPath: '/screenshots/…'` es un dato de projects.js: la base
      // se le pone donde se pinta, en PortfolioProjectPage.jsx.
      if (/Path:\s$/.test(m[1])) continue
      if (!m[1].endsWith('publico(')) problemas.push(`${corto}:${i + 1}: ${m[3]} se pide sin publico()`)
    }
  })
}

const paginas = todos.filter((f) => f.endsWith('index.html') && !f.includes('simulador-revenue'))
for (const pagina of paginas) {
  const texto = readFileSync(pagina, 'utf8')
  const corto = pagina.slice(DIST.length + 1).replace(/\\/g, '/')
  if (!texto.includes('content="noindex, follow"')) problemas.push(`${corto}: sin noindex`)
  if (texto.includes('application/ld+json')) problemas.push(`${corto}: lleva JSON-LD`)
  if (!texto.includes(`src="${BASE}assets/`)) problemas.push(`${corto}: no carga el codigo desde ${BASE}assets/`)
}
// Los HTML estaticos de public/ (el simulador, los tres paneles) no pasan por
// la plantilla: cada uno tiene que traer su propio noindex. El simulador se
// publico sin el y era la unica pagina de /demos que un buscador podia indexar.
for (const fichero of todos.filter((f) => f.endsWith('.html') && !paginas.includes(f))) {
  const corto = fichero.slice(DIST.length + 1).replace(/\\/g, '/')
  if (!/<meta name="robots" content="noindex[^"]*"/.test(readFileSync(fichero, 'utf8'))) problemas.push(`${corto}: HTML estatico sin noindex`)
}
if (paginas.length !== rutas.length + 1) {
  problemas.push(`hay ${paginas.length} paginas y deberian ser ${rutas.length + 1} (rutas + portada)`)
}

if (problemas.length > 0) {
  console.error(`FALLO — la compilacion no sirve para ${URL_PUBLICA}:`)
  for (const p of problemas) console.error(`   ${p}`)
  process.exit(1)
}
console.log(`sitio: ${rutas.length + 1} paginas (portada + ${rutas.length} rutas), noindex, sin scripts en linea ni rutas a la raiz`)

// --- la copia ----------------------------------------------------------------
if (argDestino) {
  const destino = resolve(process.cwd(), argDestino)
  // Se vacia antes de copiar: los ficheros de assets/ llevan un hash en el
  // nombre y, sin borrar, cada compilacion dejaria los de la anterior.
  if (!/[\\/]public[\\/]demos$/.test(destino)) abortar(`${destino} no acaba en public/demos: no se vacia una carpeta que no es esa`)
  rmSync(destino, { recursive: true, force: true })
  cpSync(DIST, destino, { recursive: true })
  console.log(`sitio: copiado a ${destino} (${ficheros(destino).length} ficheros)`)
}
