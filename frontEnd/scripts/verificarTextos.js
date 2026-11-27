import { readFileSync, readdirSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const directorioProyecto = fileURLToPath(new URL("..", import.meta.url));
const directorioFuente = join(directorioProyecto, "src");
const extensionesRevisadas = new Set([".js", ".jsx", ".html"]);
const patronesIncorrectos = /(?:Ã[¡-¿]|Â[¡-¿]|ðŸ|â€|ï¸|�)/u;
const archivosRevisados = [];

function recopilarArchivos(directorio) {
  for (const elemento of readdirSync(directorio, { withFileTypes: true })) {
    const rutaElemento = join(directorio, elemento.name);
    if (elemento.isDirectory()) recopilarArchivos(rutaElemento);
    else if (extensionesRevisadas.has(extname(elemento.name))) archivosRevisados.push(rutaElemento);
  }
}

recopilarArchivos(directorioFuente);
archivosRevisados.push(join(directorioProyecto, "index.html"));

const erroresEncontrados = [];
for (const rutaArchivo of archivosRevisados) {
  let contenido;
  try {
    contenido = new TextDecoder("utf-8", { fatal: true }).decode(readFileSync(rutaArchivo));
  } catch {
    erroresEncontrados.push(`${relative(directorioProyecto, rutaArchivo)}: el archivo no tiene codificación UTF-8 válida.`);
    continue;
  }

  contenido.split(/\r?\n/).forEach((linea, indice) => {
    if (patronesIncorrectos.test(linea)) {
      erroresEncontrados.push(`${relative(directorioProyecto, rutaArchivo)}:${indice + 1}: texto con caracteres mal codificados.`);
    }
  });
}

if (erroresEncontrados.length) {
  console.error(erroresEncontrados.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Codificación UTF-8 correcta en ${archivosRevisados.length} archivos.`);
}
