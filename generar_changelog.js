// Reescribe CHANGELOG.md desde la lista VERSIONES de src/Codigo.gs (la misma que llena la hoja Versiones).
// Uso: node generar_changelog.js            → escribe CHANGELOG.md
//      node generar_changelog.js --revisar  → falla si CHANGELOG.md no está al día (para antes de un commit)
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const codigo = fs.readFileSync(path.join(__dirname, 'src', 'Codigo.gs'), 'utf8');
const m = /^const VERSIONES = (\[[\s\S]*?\n\]);$/m.exec(codigo);
if (!m) { console.error('No se encontró "const VERSIONES = [...];" en src/Codigo.gs.'); process.exit(1); }
const versiones = vm.runInNewContext(m[1]);

const TITULOS = ['Agregado', 'Cambiado', 'Corregido'];
const linea = t => '- ' + t.replace(/^Incompatible:/, '**Incompatible:**');

let md = `# Cambios

Generado por \`node generar_changelog.js\` desde la lista \`VERSIONES\` de [\`src/Codigo.gs\`](src/Codigo.gs), la misma que llena la hoja Versiones del libro: no se edita a mano. Formato: [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versiones: [versionado semántico](https://semver.org/lang/es/), con el criterio del [README](README.md#versiones).
`;
for (const v of versiones) {
  md += `\n## [${v.version}] - ${v.fecha}\n`;
  for (const tipo of TITULOS) {
    const items = v.cambios.filter(([t]) => t === tipo).map(([, c]) => linea(c));
    if (items.length) md += `\n### ${tipo}\n\n${items.join('\n')}\n`;
  }
  if (v.hacer) md += `\n**Al actualizar:** ${v.hacer}\n`;
  if (v.requiere) md += `\n**Requiere:** ${v.requiere}\n`;
}

const destino = path.join(__dirname, 'CHANGELOG.md');
if (process.argv.includes('--revisar')) {
  if (!fs.existsSync(destino) || fs.readFileSync(destino, 'utf8') !== md) {
    console.error('CHANGELOG.md no está al día: ejecuta node generar_changelog.js');
    process.exit(1);
  }
  console.log('CHANGELOG.md al día (v' + versiones[0].version + ')');
} else {
  fs.writeFileSync(destino, md, 'utf8');
  console.log('CHANGELOG.md escrito: ' + versiones.length + ' versiones, la última v' + versiones[0].version);
}
