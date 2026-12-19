/**
 * Seguimiento de copias de HC · versión: la primera de VERSIONES (abajo). Historial: hoja Versiones y CHANGELOG.md.
 * Libro de Google Sheets (cuenta institucional). Mide el tiempo y la productividad del armado de copias de HC,
 * siempre por equipo y por etapa: no hay tablas ni gráficos por persona, ni registro de entrada/salida.
 *
 * - Libro nuevo: en un Google Sheet EN BLANCO > Extensiones > Apps Script > pegar todo > Ejecutar "prepararCopias".
 * - Libro que ya está en uso (versión sin Fecha_hora_ingreso_hospital): Ejecutar "agregarIngresoHospital" UNA sola vez.
 * - Libro sin la columna Paciente en Bloques_tiempo: Ejecutar "agregarPacienteBloques" UNA sola vez.
 * - Libro sin Fecha_pago_recibo (J): Ejecutar "agregarFechaPago" UNA sola vez.
 * - Libro 2.x, sin Fecha_sello_recepcion (K): Ejecutar "agregarSelloRecepcion" UNA sola vez.
 * - Cambios de diseño posteriores (nombres de encabezados, anchos, textos): Ejecutar "actualizarDiseno".
 */
// ---------- Versiones: fuente única de VERSION, de la hoja Versiones y de CHANGELOG.md ----------
// La más reciente primero. tipo: Agregado | Cambiado | Corregido. hacer: qué hacer en un libro en uso al actualizar.
// requiere: otra herramienta que hay que actualizar a la vez ('' si nada). En el repo, node generar_changelog.js
// reescribe CHANGELOG.md desde esta lista.
const VERSIONES = [
  {
    version: '3.3.2', fecha: '2026-12-18',
    hacer: 'Pegar el script y ejecutar actualizarDiseno.',
    requiere: '',
    cambios: [
      ['Corregido', 'Auditoría dengue: el % enviadas en plazo cuenta solo las HC que tienen fecha del pedido (como el indicador general).'],
    ],
  },
  {
    version: '3.3.1', fecha: '2026-12-18',
    hacer: 'Pegar el script y ejecutar actualizarDiseno.',
    requiere: '',
    cambios: [
      ['Corregido', 'Resumen, Auditoría dengue: "Expedientes enviados" marcaba 1 cuando aún no había ninguno.'],
    ],
  },
  {
    version: '3.3.0', fecha: '2026-12-18',
    hacer: 'Pegar el script y ejecutar actualizarDiseno.',
    requiere: '',
    cambios: [
      ['Agregado', 'Prioridad "Auditoría dengue" para los pedidos de copias por correo (una fila por HC). Salen primero en el Tablero.'],
      ['Agregado', 'Resumen: bloque Auditoría dengue (pedidas, enviadas, en plazo, mediana y por oficina). Resumen_semanal: columnas O y P.'],
      ['Agregado', 'Dashboard: sección Auditoría dengue con dos tarjetas y el gráfico semanal de pedidas y enviadas.'],
      ['Cambiado', 'La regla de expediente repetido y los avisos de recibo y sello faltantes no cuentan las filas de Auditoría dengue.'],
    ],
  },
  {
    version: '3.2.2', fecha: '2026-12-02',
    hacer: 'Pegar el script y ejecutar actualizarDiseno.',
    requiere: '',
    cambios: [
      ['Cambiado', 'Nombres de columnas más claros en Registro_HC (K, AN y AP) y Resumen_semanal (M y N). No cambian de lugar ni de fórmula.'],
      ['Cambiado', 'Textos: nombres de los tramos más claros.'],
      ['Cambiado', 'Consulta: ejemplo de búsqueda actualizado.'],
    ],
  },
  {
    version: '3.2.1', fecha: '2026-12-02',
    hacer: 'Pegar el script y ejecutar actualizarDiseno.',
    requiere: '',
    cambios: [
      ['Corregido', 'Dashboard: en los gráficos de línea faltaba la cifra del punto más alto cuando quedaba pegado al borde. Ahora el eje deja espacio arriba y se ajusta solo cuando cambian los datos.'],
    ],
  },
  {
    version: '3.2.0', fecha: '2026-12-02',
    hacer: 'Pegar el script y ejecutar actualizarDiseno.',
    requiere: '',
    cambios: [
      ['Agregado', 'Dashboard: gráficos de dónde están los pendientes, dónde se demoraron las enviadas fuera de plazo (con el número de casos) y cuántos trámites nuevos tardan 5 días o menos del sello al envío.'],
      ['Agregado', 'Dashboard: tarjeta Sin enviar.'],
      ['Cambiado', 'Dashboard en tres secciones (Hoy, Semana a semana y ¿En qué se va el tiempo?): cuatro tarjetas en lugar de doce, ocho gráficos con sus cifras y más espacio entre bloques.'],
      ['Cambiado', 'Dashboard: Minutos por etapa va de mayor a menor, y el gráfico del sello al ingreso al sistema documental muestra solo la mediana.'],
      ['Cambiado', 'Dashboard: HC armadas, minutos por folio, folios por hora y mediana del sello al envío pasan al pie. El percentil 80 por tramo, los pendientes fuera de plazo y los antiguos sin enviar quedan solo en Resumen.'],
      ['Cambiado', 'Leyenda: textos del Dashboard al día.'],
    ],
  },
  {
    version: '3.1.1', fecha: '2026-12-02',
    hacer: 'Pegar el script y ejecutar actualizarDiseno.',
    requiere: '',
    cambios: [
      ['Corregido', 'Dashboard y Resumen: el tramo del sello de recepción al envío cuenta solo los trámites nuevos, con la misma base que "% enviados en plazo". Antes incluía los pendientes antiguos.'],
      ['Corregido', 'Dashboard, gráfico semanal del sello de recepción al ingreso: las series se llaman "Sello → ingreso al sistema documental" (mediana y máximo).'],
    ],
  },
  {
    version: '3.1.0', fecha: '2026-12-02',
    hacer: 'Pegar el script y ejecutar actualizarDiseno.',
    requiere: '',
    cambios: [
      ['Agregado', 'Dashboard: tarjetas con los trámites que vencen hoy o el siguiente día hábil (incluye vencidos), la carga pendiente en horas, las HC por armar sin folios estimados y las enviadas fuera de plazo.'],
      ['Agregado', 'Dashboard: tramo del sello de recepción al envío (mediana y cuántas en 5 días hábiles o menos), solo de las enviadas con sello.'],
      ['Agregado', 'Dashboard: días por tramo (cola, armado, firma, envío) de las enviadas fuera de plazo, con el número de casos.'],
      ['Agregado', 'Resumen: los datos de esas tarjetas, y el percentil 80 y el número de casos de cada tramo junto a las medianas.'],
      ['Cambiado', 'Dashboard, días hábiles por tramo: muestra hasta cuántos días tardan 8 de cada 10 trámites (percentil 80) en lugar de la mediana, que casi siempre era 0.'],
      ['Cambiado', 'Dashboard: la última semana de los gráficos semanales dice "en curso".'],
      ['Cambiado', 'Dashboard: sin el gráfico de minutos por folio según tipo de hoja. La tabla, con el número de HC por tipo, sigue en Resumen.'],
      ['Cambiado', 'Resumen: el tramo del sello de recepción al ingreso se llama "Ingreso al sistema documental".'],
      ['Corregido', 'Folios por hora del equipo (Resumen y Resumen_semanal): folios y horas salen de las mismas HC. Antes sumaba folios de HC sin tiempo registrado y el resultado salía más alto.'],
      ['Corregido', 'Leyenda: cómo se calcula cada indicador nuevo o corregido del Dashboard.'],
    ],
  },
  {
    version: '3.0.0', fecha: '2026-12-02',
    hacer: 'Pegar el script y ejecutar agregarSelloRecepcion una sola vez (aplica actualizarDiseno).',
    requiere: 'Actualizar a 3.0.0 la automatización que pega en Registro_HC: ahora pega las columnas B a M.',
    cambios: [
      ['Agregado', 'Registro_HC, columna K (naranja, solo fecha): la fecha del sello de recepción de la solicitud, que puede ser posterior al pago. Las entidades la dejan vacía. No puede ser posterior al ingreso; si es anterior al pago, la celda se pinta de amarillo.'],
      ['Agregado', 'Registro_HC, columna AP (automática): días hábiles del pago al sello de recepción. También está como tramo en el Resumen.'],
      ['Agregado', 'Resumen, calidad del registro: particulares sin fecha del sello de recepción.'],
      ['Agregado', 'agregarSelloRecepcion: ajuste de una sola vez para pasar de 2.x a 3.0.0. Inserta la columna K y luego aplica actualizarDiseno.'],
      ['Cambiado', 'Incompatible: desde Tipo_trabajo, todas las columnas de Registro_HC se corren una posición (Tipo_trabajo pasa a L, N_HC a M, Fecha_hora_envio a T, Estado a AE, etc.). Lo que pegue o lea Registro_HC por letra de columna debe actualizarse.'],
      ['Cambiado', 'Días del sello al ingreso (ahora AN): se cuenta desde el sello de recepción, no desde el pago. Queda vacía si falta el sello. Resumen, Resumen_semanal y Dashboard usan la misma medida.'],
      ['Cambiado', 'Dias_desde_pago pasa a ser Dias_desde_recepcion (AO): cuenta desde el sello; si falta, desde el pago; si no hay recibo, desde el ingreso o la llegada.'],
      ['Cambiado', 'Tablero, En cola: "Días desde la recepción" reemplaza a "Días desde el pago" y define el orden dentro de cada grupo.'],
      ['Cambiado', 'actualizarDiseno exige que ya se haya ejecutado agregarSelloRecepcion. agregarFechaPago y agregarIngresoHospital (libros más antiguos) también insertan la columna K.'],
      ['Corregido', 'Leyenda: Fecha_pago_recibo ya no dice que ese día también se entregó la solicitud.'],
    ],
  },
  {
    version: '2.1.2', fecha: '2026-11-26',
    hacer: 'Pegar el script y ejecutar actualizarDiseno.',
    requiere: '',
    cambios: [
      ['Corregido', 'Tablero: en "Lo tiene", una HC en firma o firmada aparece a cargo de quien firma (hasta el envío), no de quien la armó.'],
      ['Corregido', 'Hoja Versiones: sin líneas de cuadrícula (antes volvían cada vez que se ejecutaba actualizarDiseno).'],
    ],
  },
  {
    version: '2.1.1', fecha: '2026-11-26',
    hacer: 'Pegar el script y ejecutar actualizarDiseno.',
    requiere: '',
    cambios: [
      ['Corregido', 'Tablero: el panel Prioritarios pendientes vuelve a mostrar Días transcurridos; las entidades no tienen recibo. En cola sigue mostrando Días desde el pago.'],
    ],
  },
  {
    version: '2.1.0', fecha: '2026-11-26',
    hacer: 'Pegar el script y ejecutar actualizarDiseno.',
    requiere: '',
    cambios: [
      ['Agregado', 'Registro_HC, columna AN Dias_desde_pago (automática): días hábiles desde el pago del recibo hasta el envío o, si aún no se envía, hasta hoy (0 = hoy). Las entidades cuentan desde el ingreso al hospital (o la llegada a la unidad). No cambia el plazo.'],
      ['Cambiado', 'Tablero: en Prioritarios pendientes y En cola, la columna "Días desde el pago" reemplaza a "Días transcurridos".'],
      ['Cambiado', 'Tablero, En cola: primero los prioritarios; entre iguales, quien pagó hace más días y, si empatan, el de menos días que quedan.'],
      ['Cambiado', 'Tablero, Prioritarios pendientes: primero el de menos días que quedan; si empatan, quien pagó hace más días.'],
      ['Cambiado', 'Leyenda: fila nueva para Dias_desde_pago y el orden del Tablero explicado.'],
    ],
  },
  {
    version: '2.0.0', fecha: '2026-11-26',
    hacer: 'Pegar el script y ejecutar agregarFechaPago una sola vez (aplica actualizarDiseno).',
    requiere: 'Actualizar a 2.0.0 la automatización que pega en Registro_HC: ahora pega las columnas B a L.',
    cambios: [
      ['Agregado', 'Registro_HC, columna J Fecha_pago_recibo (naranja, solo fecha): la fecha del recibo de pago. Va junto a Folios_estimados porque los dos salen del recibo. Las entidades no tienen recibo y la dejan vacía.'],
      ['Agregado', 'Registro_HC, columna AM (automática): días hábiles, sin feriados, desde el pago hasta el ingreso al hospital (si falta, la llegada a la unidad). 0 = el mismo día. No cambia el plazo, que se sigue contando desde el ingreso.'],
      ['Agregado', 'Resumen: el tramo del pago del recibo al ingreso entra en la tabla de medianas por tramo y en su gráfico del Dashboard. También hay una fila nueva en calidad del registro: particulares sin fecha del recibo.'],
      ['Agregado', 'Resumen_semanal: mediana y máximo del tramo del pago al ingreso, por la semana del ingreso al hospital.'],
      ['Agregado', 'Dashboard: gráfico semanal del tramo del pago al ingreso, con la mediana y el máximo.'],
      ['Agregado', 'agregarFechaPago: ajuste de una sola vez para pasar de 1.x a 2.0.0. Inserta la columna J y luego aplica actualizarDiseno.'],
      ['Agregado', 'Hoja Versiones: los cambios de cada versión y qué hacer al actualizar. La versión se ve en Inicio.'],
      ['Cambiado', 'Incompatible: desde Tipo_trabajo, todas las columnas de Registro_HC se corren una posición (Tipo_trabajo pasa a K, Fecha_hora_envio a S, Estado a AD, etc.). Lo que pegue o lea Registro_HC por letra de columna debe actualizarse.'],
      ['Cambiado', 'actualizarDiseno exige que ya se haya ejecutado agregarFechaPago.'],
      ['Cambiado', 'agregarIngresoHospital (libros muy antiguos) también inserta la columna J.'],
    ],
  },
  {
    version: '1.0.0', fecha: '2026-11-26',
    hacer: 'Libro nuevo: ejecutar prepararCopias en una hoja en blanco.',
    requiere: '',
    cambios: [
      ['Agregado', 'prepararCopias: arma el libro desde una hoja en blanco: Inicio, Tablero, Consulta, Registro_HC, Bloques_tiempo, Dashboard, Resumen, Resumen_semanal, Leyenda, Listas y Línea_base.'],
      ['Agregado', 'Registro_HC: una fila por trámite, con código correlativo, plazo en días hábiles (sin feriados, con hora de corte) y estado calculado.'],
      ['Agregado', 'Bloques_tiempo: tiempo por etapa del armado, con pausas y su motivo; muestra el paciente del código elegido para comprobarlo.'],
      ['Agregado', 'Tablero del día: prioritarios pendientes, en trabajo, firma y envío, y en cola.'],
      ['Agregado', 'Consulta para ventanilla: búsqueda por apellidos y nombres, N° de HC, final del expediente o código.'],
      ['Agregado', 'Dashboard y resúmenes del equipo (nunca por persona): plazos, folios por hora, minutos por folio y pendientes.'],
      ['Agregado', 'Expediente repetido en Registro_HC pintado de rojo (sin contar las filas de Retrabajo).'],
      ['Agregado', 'Permisos: hojas de solo lectura para el equipo y casilla de Consulta editable solo por el dueño y los correos indicados al inicio del script.'],
      ['Agregado', 'actualizarDiseno: aplica los cambios de diseño al libro en uso sin tocar los datos escritos a mano.'],
      ['Agregado', 'Ajustes de una sola vez para libros anteriores: agregarIngresoHospital y agregarPacienteBloques.'],
    ],
  },
];
const VERSION = VERSIONES[0].version;

// ---------- CONFIG: lo único que hay que editar al instalar ----------
const CONFIG = {
  responsables: ['Persona 1', 'Persona 2', 'Persona 3'], // lista Responsable (quienes arman las HC)
  quienSgd: 'Registro',  // quien carga los datos del sistema documental (encabezados naranjas)
  quienFirma: 'Firma',   // quien firma y envía (encabezados azules)
  editoresConsulta: [],  // correos que pueden escribir en la casilla de Consulta, además del dueño
  guiaUrl: '',           // enlace a la guía de registro (opcional)
};

const FILAS_HC = 500, FILAS_BLOQUES = 3000, SEMANAS = 52;
const GUIA_URL = CONFIG.guiaUrl;

// Columnas de Listas: A..H listas · I Feriados · K/L parámetros
const LISTAS = [
  ['Responsable', CONFIG.responsables],                                                                    // A
  ['Etapa', ['Ordenamiento', 'Impresion_sistema', 'Foliado', 'Escaneo', 'Revision_correccion_PDF', 'Registro_final', 'Retrabajo']], // B
  ['Cuenta_en_armado', ['Sí', 'Sí', 'Sí', 'Sí', 'Sí', 'Sí', 'No']],                                        // C
  ['Tipo_hojas', ['Normal', 'Mixta', 'Difícil']],                                                           // D
  ['Tipo_trabajo', ['Digitalización completa', 'Actualización', 'Solo hoja de control', 'Solo envío (ya firmada)', 'Retrabajo']], // E
  ['Motivo_pausa', ['Atención al público', 'Trámite prioritario', 'Otra función', 'Equipo', 'Otro']],       // F
  ['Solicitante', ['Paciente', 'Hija', 'Hijo', 'Esposa', 'Esposo', 'Madre', 'Padre', 'Familiar']],          // G
  ['Prioridad', ['Entidad', 'Reclamo', 'Indicación de Dirección', 'Auditoría dengue']],                                         // H
];
// Feriados nacionales de Perú. Revisar y agregar los días no laborables que se decreten.
const FERIADOS = {
  2026: ['1/1', '2/4', '3/4', '1/5', '7/6', '29/6', '23/7', '28/7', '29/7', '6/8', '30/8', '8/10', '1/11', '8/12', '9/12', '25/12'],
  2027: ['1/1', '25/3', '26/3', '1/5', '7/6', '29/6', '23/7', '28/7', '29/7', '6/8', '30/8', '8/10', '1/11', '8/12', '9/12', '25/12'],
};

const nHC = FILAS_HC + 1, nBL = FILAS_BLOQUES + 1;
const R = c => `Registro_HC!$${c}$2:$${c}$${nHC}`;   // columna de Registro_HC
const B = c => `Bloques_tiempo!$${c}$2:$${c}$${nBL}`; // columna de Bloques_tiempo
const RETRABAJO = 'Retrabajo';
const DENGUE = 'Auditoría dengue'; // Prioridad de los pedidos de auditoría por correo: una fila por HC, el expediente se repite
const SOLO_ENVIO = 'Solo envío (ya firmada)'; // ya está completa y firmada: solo se registra el envío
const RITMO =['Digitalización completa', 'Actualización']; // tipos que entran en minutos por folio

function prepararCopias() {
  const ss = SpreadsheetApp.getActive();
  if (ss.getSheetByName('Registro_HC')) throw new Error('El libro ya fue preparado (existe Registro_HC). No se cambió nada.');
  ss.setSpreadsheetLocale('es_PE');
  ss.setSpreadsheetTimeZone('America/Lima');
  const iniciales = ss.getSheets();

  crearListas(ss);
  const reg = ss.insertSheet('Registro_HC');
  configurarRegistro(ss, reg);
  const blo = ss.insertSheet('Bloques_tiempo');
  configurarBloques(ss, blo);
  rellenarFormulas(blo, formulasBloques(), FILAS_BLOQUES);
  bloquearPacienteBloques(blo);
  rellenarFormulas(reg, formulasRegistro(), FILAS_HC); // va después de crear Bloques_tiempo
  formatoRegistro(reg);
  crearHojasDerivadas(ss);

  iniciales.forEach(h => { if (h.getLastRow() === 0) ss.deleteSheet(h); });
  ordenarPestanas(ss);
  aplicarPermisos(ss);
}

/**
 * Ajuste del 13/11/2026 para el libro que YA está en uso. Ejecutar una sola vez.
 * - Inserta Fecha_hora_ingreso_hospital como columna C (cuando entró la solicitud al hospital: primer documento
 *   del expediente en el sistema documental). Todas las columnas desde la antigua C se corren una posición a la derecha.
 * - El plazo (Dia_1_plazo) se cuenta desde el ingreso al hospital; si está vacío, desde la llegada a la unidad.
 * - Rehace validaciones, fórmulas, colores, Resumen, Resumen_semanal, Dashboard, Inicio y Leyenda.
 * No toca los datos escritos a mano (se corren solos con la columna) ni los de Bloques_tiempo.
 */
function agregarIngresoHospital() {
  const ss = SpreadsheetApp.getActive();
  const reg = ss.getSheetByName('Registro_HC');
  const blo = ss.getSheetByName('Bloques_tiempo');
  if (reg.getRange('C1').getValue() !== 'Fecha_hora_llegada_SGD') {
    throw new Error('Registro_HC no tiene la versión esperada (¿ya se agregó la columna?). No se cambió nada.');
  }

  [reg, blo].forEach(h => h.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(p => p.remove()));
  reg.insertColumnBefore(3); // nueva C; la antigua C (llegada a la unidad) pasa a D
  reg.insertColumnsBefore(10, 2); // también Fecha_pago_recibo (J) y Fecha_sello_recepcion (K): HR ya las trae

  const filas = nHC - 1;
  reg.getRange(2, 1, filas, reg.getMaxColumns()).clearDataValidations().setBackground(null);
  reg.getRange(2, 3, filas, 1).setNumberFormat('dd/mm/yyyy hh:mm'); // la columna nueva hereda el formato texto de B
  configurarRegistro(ss, reg);
  rellenarFormulas(reg, formulasRegistro(), FILAS_HC);
  formatoRegistro(reg);
  rellenarFormulas(blo, formulasBloques(), FILAS_BLOQUES);

  ['Dashboard', 'Inicio', 'Tablero', 'Consulta', 'Resumen_semanal', 'Resumen', 'Leyenda', 'Versiones'].forEach(n => {
    const h = ss.getSheetByName(n);
    if (h) ss.deleteSheet(h);
  });
  crearHojasDerivadas(ss);
  ordenarPestanas(ss);
  aplicarPermisos(ss);

  const msg = 'Listo. Pega las fechas de ingreso al hospital en Registro_HC!C2. Las horas de entrega a firma, firma y envío ahora están en R, S y T.';
  Logger.log(msg);
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) { /* sin interfaz: queda en el registro de ejecución */ }
}

/**
 * Ajuste del 14/11/2026 para el libro que YA está en uso. Ejecutar una sola vez.
 * Inserta en Bloques_tiempo la columna C "Paciente (verificar)" (automática y bloqueada): al elegir el código CP26
 * aparece el paciente. Desde Etapa, las columnas se corren una posición. Luego aplica actualizarDiseno.
 */
function agregarPacienteBloques() {
  const ss = SpreadsheetApp.getActive();
  const blo = ss.getSheetByName('Bloques_tiempo');
  if (blo.getRange('C1').getValue() !== 'Etapa') {
    throw new Error('Bloques_tiempo no tiene la versión esperada (¿ya se agregó la columna?). No se cambió nada.');
  }
  blo.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(p => p.remove());
  blo.insertColumnBefore(3);
  // Si se llegó a crear "Paciente (verificar)" al final con la versión anterior del script, se quita
  for (let c = blo.getLastColumn(); c > 13; c--) {
    if (blo.getRange(1, c).getValue() === 'Paciente (verificar)') blo.deleteColumn(c);
  }
  blo.getRange(2, 1, nBL - 1, 13).clearDataValidations().setBackground(null);
  actualizarDiseno();
}

/**
 * Ajuste del 26/11/2026 para el libro que YA está en uso. Ejecutar una sola vez.
 * Inserta Fecha_pago_recibo como columna J (naranja, al lado de Folios_estimados: los dos salen del recibo).
 * También inserta K Fecha_sello_recepcion (3.0.0): desde Tipo_trabajo, todas las columnas se corren dos posiciones.
 * Luego aplica actualizarDiseno. No toca los datos escritos a mano.
 * Después de ejecutarlo, usar la automatización que pega en Registro_HC 3.0.0 (pega B..M); las anteriores pegarían desalineado.
 */
function agregarFechaPago() {
  const ss = SpreadsheetApp.getActive();
  const reg = ss.getSheetByName('Registro_HC');
  if (reg.getRange('J1').getValue() !== 'Tipo_trabajo') {
    throw new Error('Registro_HC no tiene la versión esperada (¿ya se agregó la columna?). No se cambió nada.');
  }
  reg.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(p => p.remove());
  reg.insertColumnsBefore(10, 2); // nuevas J y K; la antigua J (Tipo_trabajo) pasa a L
  reg.getRange('J1:K1').setValues([['Fecha_pago_recibo', 'Fecha_sello_recepcion']]); // actualizarDiseno lo comprueba
  reg.getRange(2, 1, nHC - 1, reg.getMaxColumns()).clearDataValidations().setBackground(null);
  actualizarDiseno();
  const msg = 'Listo. Fecha_pago_recibo está en J y Fecha_sello_recepcion en K. Desde ahora usa la versión 3.0.0 de la automatización que pega en Registro_HC.';
  Logger.log(msg);
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) { /* sin interfaz: queda en el registro de ejecución */ }
}

/**
 * Ajuste del 02/12/2026 para el libro 2.x que YA está en uso. Ejecutar una sola vez.
 * Inserta Fecha_sello_recepcion como columna K (naranja): la fecha del sello de recepción, que puede ser
 * posterior al pago. Desde Tipo_trabajo, todas las columnas se corren una posición a la derecha.
 * Luego aplica actualizarDiseno. No toca los datos escritos a mano.
 * Después de ejecutarlo, usar la automatización que pega en Registro_HC 3.0.0 (pega B..M); la 2.x pegaría desalineado.
 */
function agregarSelloRecepcion() {
  const ss = SpreadsheetApp.getActive();
  const reg = ss.getSheetByName('Registro_HC');
  if (reg.getRange('J1').getValue() !== 'Fecha_pago_recibo' || reg.getRange('K1').getValue() !== 'Tipo_trabajo') {
    throw new Error('Registro_HC no tiene la versión esperada (¿ya se agregó la columna?). No se cambió nada.');
  }
  reg.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(p => p.remove());
  reg.insertColumnBefore(11); // nueva K; la antigua K (Tipo_trabajo) pasa a L
  reg.getRange('K1').setValue('Fecha_sello_recepcion'); // actualizarDiseno lo comprueba
  reg.getRange(2, 1, nHC - 1, reg.getMaxColumns()).clearDataValidations().setBackground(null);
  actualizarDiseno();
  const msg = 'Listo. Fecha_sello_recepcion está en K. Desde ahora usa la versión 3.0.0 de la automatización que pega en Registro_HC.';
  Logger.log(msg);
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) { /* sin interfaz: queda en el registro de ejecución */ }
}

// Aplica al libro en uso los cambios de diseño del script: encabezados, notas, validaciones, anchos, colores,
// fórmulas de las columnas automáticas (también las nuevas al final) y las hojas que solo tienen fórmulas
// (Resumen, Resumen_semanal, Dashboard, Tablero, Inicio, Leyenda). No toca los datos escritos a mano.
// Se puede ejecutar más de una vez.
function actualizarDiseno() {
  const ss = SpreadsheetApp.getActive();
  const reg = ss.getSheetByName('Registro_HC');
  if (reg.getRange('C1').getValue() !== 'Fecha_hora_ingreso_hospital') {
    throw new Error('Primero hay que ejecutar agregarIngresoHospital. No se cambió nada.');
  }
  if (reg.getRange('J1').getValue() !== 'Fecha_pago_recibo') {
    throw new Error('Primero hay que ejecutar agregarFechaPago. No se cambió nada.');
  }
  if (reg.getRange('K1').getValue() !== 'Fecha_sello_recepcion') {
    throw new Error('Primero hay que ejecutar agregarSelloRecepcion. No se cambió nada.');
  }
  const blo = ss.getSheetByName('Bloques_tiempo');
  if (blo.getRange('C1').getValue() === 'Etapa') {
    throw new Error('Primero hay que ejecutar agregarPacienteBloques. No se cambió nada.');
  }
  completarListas(ss);
  reg.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(p => p.remove()); // rellenarFormulas las vuelve a poner
  configurarRegistro(ss, reg);
  rellenarFormulas(reg, formulasRegistro(), FILAS_HC);
  formatoRegistro(reg);
  blo.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(p => p.remove()); // rellenarFormulas las vuelve a poner
  configurarBloques(ss, blo);                                // repone encabezados, validaciones y formatos (no toca datos)
  rellenarFormulas(blo, formulasBloques(), FILAS_BLOQUES);    // también las columnas automáticas nuevas
  bloquearPacienteBloques(blo);
  ['Dashboard', 'Inicio', 'Tablero', 'Consulta', 'Resumen_semanal', 'Resumen', 'Leyenda', 'Versiones'].forEach(n => {
    const h = ss.getSheetByName(n);
    if (h) ss.deleteSheet(h);
  });
  crearHojasDerivadas(ss);
  ordenarPestanas(ss);
  aplicarPermisos(ss);
}

function crearHojasDerivadas(ss) {
  crearResumen(ss);
  crearResumenSemanal(ss);
  crearDashboard(ss);
  crearLeyenda(ss);
  crearVersiones(ss);
  if (!ss.getSheetByName('Línea_base')) crearLineaBase(ss);
  crearTablero(ss);
  crearConsulta(ss);
  crearInicio(ss);
}

// Ordena las pestañas. Activar una hoja la vuelve visible, así que al final se vuelven a ocultar
// las que estaban ocultas y las de HOJAS_OCULTAS.
function ordenarPestanas(ss) {
  const ocultas = ss.getSheets().filter(h => h.isSheetHidden()).map(h => h.getName());
  ['Inicio', 'Tablero', 'Consulta', 'Registro_HC', 'Bloques_tiempo', 'Dashboard', 'Resumen', 'Resumen_semanal', 'Leyenda', 'Versiones', 'Listas', 'Línea_base']
    .forEach((n, i) => { const h = ss.getSheetByName(n); if (h) { ss.setActiveSheet(h); ss.moveActiveSheet(i + 1); } });
  ss.setActiveSheet(ss.getSheetByName('Inicio'));
  [...ocultas, ...HOJAS_OCULTAS].forEach(n => { const h = ss.getSheetByName(n); if (h) h.hideSheet(); });
}

// ---------- Permisos: se aplican cada vez que el script crea o rehace hojas ----------
const HOJAS_OCULTAS = ['Resumen', 'Resumen_semanal'];    // siempre ocultas (el Dashboard sí se ve)
// Nadie más que el dueño las puede editar (todas solo tienen fórmulas o texto fijo; los enlaces siguen funcionando)
const SOLO_DUENO = ['Inicio', 'Tablero', 'Dashboard', 'Resumen', 'Resumen_semanal', 'Leyenda', 'Versiones'];
// Correos de quienes pueden escribir en la casilla de Consulta, además del dueño (CONFIG).
const EDITORES_CONSULTA = CONFIG.editoresConsulta;

// Protección estricta: solo el dueño del libro y los correos de "extras" pueden editar.
function protegerEstricto(rango, descripcion, extras) {
  const p = rango.protect().setDescription(descripcion);
  p.addEditor(Session.getEffectiveUser());
  p.removeEditors(p.getEditors());
  if (p.canDomainEdit()) p.setDomainEdit(false);
  if (extras && extras.length) p.addEditors(extras);
  return p;
}

function aplicarPermisos(ss) {
  SOLO_DUENO.forEach(n => {
    const h = ss.getSheetByName(n);
    if (!h) return;
    h.getProtections(SpreadsheetApp.ProtectionType.SHEET).forEach(p => p.remove());
    protegerEstricto(h, `${n}: solo el dueño puede editar`);
  });
  // Consulta: todos la pueden ver; solo el dueño y EDITORES_CONSULTA escriben en la casilla (C3:F3);
  // el resto de la hoja solo el dueño.
  const con = ss.getSheetByName('Consulta');
  if (con) {
    con.getProtections(SpreadsheetApp.ProtectionType.SHEET).forEach(p => p.remove());
    con.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(p => p.remove());
    protegerEstricto(con, 'Consulta: solo el dueño y quien atiende ventanilla buscan', EDITORES_CONSULTA);
    ['A1:K2', 'A3:B3', 'G3:K3', `A4:K${6 + MAX_CONSULTA}`].forEach(r =>
      protegerEstricto(con.getRange(r), 'Consulta: se llena sola'));
  }
}

// ---------- Listas y parámetros ----------
function crearListas(ss) {
  const sh = ss.insertSheet('Listas');
  LISTAS.forEach(([nombre, valores], i) => {
    sh.getRange(1, i + 1).setValue(nombre);
    sh.getRange(2, i + 1, valores.length, 1).setValues(valores.map(v => [v]));
  });
  sh.getRange('I1').setValue('Feriados');
  const fechas = [];
  Object.keys(FERIADOS).forEach(a => FERIADOS[a].forEach(dm => {
    const [d, m] = dm.split('/');
    fechas.push([`=DATE(${a},${m},${d})`]);
  }));
  sh.getRange(2, 9, fechas.length, 1).setFormulas(fechas).setNumberFormat('dd/mm/yyyy');

  sh.getRange('K1:L1').setValues([['Parámetro', 'Valor']]);
  sh.getRange('K2:K4').setValues([['Hora de corte (lo que llega desde esta hora cuenta desde el siguiente día hábil)'],
    ['Plazo en días hábiles (si el oficio no trae otro)'], ['Inicio del sistema (lo que llegó antes es pendiente antiguo)']]);
  sh.getRange('L2:L4').setFormulas([['=TIME(13,0,0)'], ['=5'], ['=DATE(2026,11,9)']]);
  sh.getRange('L2').setNumberFormat('hh:mm');
  sh.getRange('L4').setNumberFormat('dd/mm/yyyy');
  sh.getRange('L2:L4').setBackground('#fff2cc');

  ss.setNamedRange('Feriados', sh.getRange('I2:I80'));
  ss.setNamedRange('HoraCorte', sh.getRange('L2'));
  ss.setNamedRange('Plazo', sh.getRange('L3'));
  ss.setNamedRange('InicioSistema', sh.getRange('L4'));

  encabezado(sh, 12);
  sh.setColumnWidths(1, 9, 150);
  sh.setColumnWidth(11, 420);
  sh.getRange('K2:K4').setWrap(true);
}

// En un libro en uso: agrega al final de Solicitante y Prioridad los valores nuevos de LISTAS (no borra ni reordena lo que hay).
function completarListas(ss) {
  const sh = ss.getSheetByName('Listas');
  ['Solicitante', 'Prioridad'].forEach(nombre => {
    const i = LISTAS.findIndex(l => l[0] === nombre);
    const hay = sh.getRange(2, i + 1, 30, 1).getValues().map(f => f[0]).filter(v => v !== '');
    const faltan = LISTAS[i][1].filter(v => !hay.includes(v));
    if (faltan.length) sh.getRange(2 + hay.length, i + 1, faltan.length, 1).setValues(faltan.map(v => [v]));
  });
}

const enLista = (ss, col) => SpreadsheetApp.newDataValidation()
  .requireValueInRange(ss.getSheetByName('Listas').getRange(`${col}2:${col}31`), true).setAllowInvalid(false).build();
const regla = (f, ayuda) => SpreadsheetApp.newDataValidation()
  .requireFormulaSatisfied(f).setAllowInvalid(false).setHelpText(ayuda).build();
const numero = () => SpreadsheetApp.newDataValidation()
  .requireNumberGreaterThanOrEqualTo(0).setAllowInvalid(false).setHelpText('Número igual o mayor que 0.').build();
const fecha = ayuda => SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).setHelpText(ayuda).build();

// ---------- Registro_HC: una fila por trámite ----------
// [encabezado, quién lo llena, ancho en píxeles según lo que suele contener]
const HR = [
  ['Codigo', 'auto', 85],                                                                                   // A
  ['Nro_tramite_SGD', 'sgd', 125], ['Fecha_hora_ingreso_hospital', 'sgd', 120],                             // B C
  ['Fecha_hora_llegada_URM', 'sgd', 120], ['Paciente', 'sgd', 255],                                         // D E
  ['Solicitante', 'sgd', 110], ['Prioridad', 'sgd', 150], ['Plazo_oficio', 'sgd', 60],                      // F G H
  ['Folios_estimados', 'sgd', 70], ['Fecha_pago_recibo', 'sgd', 90],                                       // I J
  ['Fecha_sello_recepcion', 'sgd', 90],                                                                 // K
  ['Tipo_trabajo', 'arma', 165], ['N_HC', 'arma', 70], ['Armado_por', 'arma', 80],                          // L M N
  ['Folios_finales', 'arma', 70], ['Folios_previos', 'arma', 70], ['Tipo_hojas', 'arma', 70],               // O P Q
  ['Fecha_hora_entrega_firma', 'arma', 120],                                                                // R
  ['Fecha_hora_PDF_firmado', 'fed', 120], ['Fecha_hora_envio', 'fed', 120],                                 // S T
  ['Observaciones', 'todos', 300],                                                                          // U
  ['Fecha_inicio_trabajo', 'auto', 90], ['Folios_trabajados', 'auto', 75],                                  // V W
  ['Min_armado', 'auto', 70], ['Min_total', 'auto', 70], ['Min_por_folio', 'auto', 70],                     // X Y Z
  ['Dia_1_plazo', 'auto', 90], ['Dias_habiles', 'auto', 65], ['Plazo_aplicable', 'auto', 70], ['En_plazo', 'auto', 70],      // AA AB AC AD
  ['Estado', 'auto', 85], ['Prioritario', 'auto', 75], ['Pendiente_antiguo', 'auto', 80], ['Cuenta_para_ritmo', 'auto', 80], // AE AF AG AH
  ['Dias_cola', 'auto', 65], ['Dias_armado', 'auto', 65], ['Dias_firma', 'auto', 65], ['Dias_envio', 'auto', 65],            // AI AJ AK AL
  ['Dias_esperando_firma_envio', 'auto', 80], ['Dias_sello_a_ingreso', 'auto', 75],                       // AM AN
  ['Dias_desde_recepcion', 'auto', 75], ['Dias_pago_a_sello', 'auto', 75],                             // AO AP
];
const GRUPO = {
  sgd: ['#fce5cd', `Llena: ${CONFIG.quienSgd} (datos del sistema documental)`],
  arma: ['#d9ead3', 'Llena: quien arma la HC'],
  fed: ['#cfe2f3', `Llena: ${CONFIG.quienFirma}`],
  todos: ['#f3f3f3', 'Llena: cualquiera'],
  auto: ['#d9d9d9', 'Automático: no escribir'],
};

function configurarRegistro(ss, sh) {
  const faltan = HR.length - sh.getMaxColumns();
  if (faltan > 0) sh.insertColumnsAfter(sh.getMaxColumns(), faltan);
  const enc = sh.getRange(1, 1, 1, HR.length);
  enc.setValues([HR.map(h => h[0])]).setFontWeight('bold').setWrap(true).setVerticalAlignment('middle');
  enc.setBackgrounds([HR.map(h => GRUPO[h[1]][0])]);
  enc.setNotes([HR.map(h => GRUPO[h[1]][1])]);
  sh.setFrozenRows(1);
  sh.setFrozenColumns(1);
  sh.setRowHeight(1, 60); // tres líneas: los encabezados largos se parten dentro de columnas angostas

  sh.getRange(`C2:C${nHC}`).setDataValidation(regla('=AND(ISNUMBER(C2),OR(NOT(ISNUMBER($D2)),C2<=$D2))',
    'Cuándo entró la solicitud al hospital (primer documento del expediente en el sistema documental): dd/mm/aaaa hh:mm. No puede ser posterior a la llegada a la unidad.'));
  sh.getRange(`D2:D${nHC}`).setDataValidation(fecha('Fecha y hora en que llegó a la Unidad de Registros Médicos (URM): dd/mm/aaaa hh:mm'));
  // Solicitante: lista para particulares; si es una entidad se escribe su nombre (Sheets lo marca con un aviso, es normal).
  sh.getRange(`F2:F${nHC}`).setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInRange(ss.getSheetByName('Listas').getRange('G2:G31'), true).setAllowInvalid(true)
    .setHelpText('Particular: elige de la lista. Entidad: escribe su nombre como va en la hoja de control.').build());
  sh.getRange(`G2:G${nHC}`).setDataValidation(enLista(ss, 'H'));
  sh.getRange(`H2:H${nHC}`).setDataValidation(SpreadsheetApp.newDataValidation().requireNumberBetween(1, 60)
    .setAllowInvalid(false).setHelpText('Solo si el oficio trae su propio plazo: número de días hábiles.').build());
  sh.getRange(`I2:I${nHC}`).setDataValidation(numero());
  sh.getRange(`J2:J${nHC}`).setDataValidation(regla('=AND(ISNUMBER(J2),OR(NOT(ISNUMBER($C2)),J2<=$C2))',
    'Fecha del recibo de pago (dd/mm/aaaa). No puede ser posterior al ingreso al hospital. Las entidades no tienen recibo: vacío.'));
  sh.getRange(`K2:K${nHC}`).setDataValidation(regla('=AND(ISNUMBER(K2),OR(NOT(ISNUMBER(IF(ISNUMBER($C2),$C2,$D2))),K2<=IF(ISNUMBER($C2),$C2,$D2)))',
    'Fecha del sello de recepción (dd/mm/aaaa). No puede ser posterior al ingreso al hospital. Entidades: vacío.'));
  sh.getRange(`L2:L${nHC}`).setDataValidation(enLista(ss, 'E'));
  sh.getRange(`N2:N${nHC}`).setDataValidation(enLista(ss, 'A'));
  sh.getRange(`O2:O${nHC}`).setDataValidation(numero());
  sh.getRange(`P2:P${nHC}`).setDataValidation(regla('=AND(ISNUMBER(P2),P2>=0,OR($O2="",P2<$O2))',
    'Solo en Actualización: último folio que ya tenía la HC (menor que Folios_finales).'));
  sh.getRange(`Q2:Q${nHC}`).setDataValidation(enLista(ss, 'D'));
  sh.getRange(`R2:R${nHC}`).setDataValidation(regla('=AND(ISNUMBER(R2),OR(NOT(ISNUMBER($D2)),R2>=INT($D2)))',
    'Fecha y hora (dd/mm/aaaa hh:mm), no antes de la llegada a la unidad.'));
  sh.getRange(`S2:S${nHC}`).setDataValidation(regla('=AND(ISNUMBER(S2),ISNUMBER($R2),S2>=$R2)',
    'Primero debe estar la fecha de entrega a firma, y esta no puede ser anterior.'));
  sh.getRange(`T2:T${nHC}`).setDataValidation(regla(`=AND(ISNUMBER(T2),OR($L2="${SOLO_ENVIO}",AND(ISNUMBER($S2),INT(T2)>=INT($S2))))`,
    `Primero debe estar la fecha del PDF firmado (salvo "${SOLO_ENVIO}"), y esta no puede ser anterior.`));
}

function formulasRegistro() {
  const BL = 'Bloques_tiempo!';
  const ritmo = RITMO.map(t => `$L2="${t}"`).join(',');
  return {
    // CP = copia, 26 = año, correlativo según la fila. ponytail: depende del número de fila; no ordenar ni borrar filas.
    A: '=IF(AND($B2="",$C2="",$D2="",$E2="",$M2=""),"","CP26-"&TEXT(ROW()-1,"0000"))',
    V: `=IF($A2="","",IF(COUNTIF(${BL}$B:$B,$A2)=0,"",MINIFS(${BL}$A:$A,${BL}$B:$B,$A2)))`,
    // Solo cuentan folios donde de verdad se trabajó (completa o actualización); "Solo envío" o "Solo hoja de control" no suman.
    W: `=IF(OR(N($O2)=0,NOT(OR(${ritmo}))),"",MAX(0,$O2-N($P2)))`,
    X: `=IF($A2="","",SUMIFS(${BL}$J:$J,${BL}$B:$B,$A2,${BL}$K:$K,"Sí"))`,
    Y: `=IF($A2="","",SUMIFS(${BL}$J:$J,${BL}$B:$B,$A2))`,
    Z: '=IF(OR(N($W2)=0,N($X2)=0),"",ROUND($X2/$W2,2))',
    // El plazo corre desde el ingreso al hospital; si aún no se tiene, desde la llegada a la unidad.
    AA: '=LET(f,IF(ISNUMBER($C2),$C2,$D2),IF(NOT(ISNUMBER(f)),"",IF(MOD(f,1)>=HoraCorte,WORKDAY(INT(f),1,Feriados),WORKDAY(INT(f)-1,1,Feriados))))',
    AB: '=IF($AA2="","",MAX(0,NETWORKDAYS($AA2,IF(ISNUMBER($T2),INT($T2),TODAY()),Feriados)))',
    AC: '=IF($AA2="","",IF(N($H2)>0,$H2,Plazo))',
    AD: '=IF($AA2="","",IF(ISNUMBER($T2),IF($AB2<=$AC2,"Sí","No"),IF($AB2>$AC2,"No","En curso")))',
    AE: '=IF($A2="","",IF(ISNUMBER($T2),"Enviada",IF(ISNUMBER($S2),"Firmada",IF(ISNUMBER($R2),"En firma",IF(N($Y2)>0,"En proceso",IF($N2<>"","Asignada","En cola"))))))',
    AF: '=IF($A2="","",IF($G2<>"","Sí","No"))',
    AG: '=IF(NOT(ISNUMBER($D2)),"",IF(INT($D2)<InicioSistema,"Sí","No"))',
    AH: `=IF($A2="","",IF(AND(ISNUMBER($R2),N($W2)>0,N($X2)>0,OR(${ritmo})),"Sí","No"))`,
    AI: '=IF(OR($AA2="",$V2=""),"",MAX(0,NETWORKDAYS($AA2,$V2,Feriados)-1))',
    AJ: '=IF(OR($V2="",NOT(ISNUMBER($R2))),"",MAX(0,NETWORKDAYS($V2,INT($R2),Feriados)-1))',
    AK: '=IF(OR(NOT(ISNUMBER($R2)),NOT(ISNUMBER($S2))),"",MAX(0,NETWORKDAYS(INT($R2),INT($S2),Feriados)-1))',
    AL: '=IF(OR(NOT(ISNUMBER($S2)),NOT(ISNUMBER($T2))),"",MAX(0,NETWORKDAYS(INT($S2),INT($T2),Feriados)-1))',
    // Mientras espera la firma o el envío: días hábiles desde la firma (si falta enviar) o desde la entrega a firma (si falta firmar)
    AM: '=IF(ISNUMBER($T2),"",IF(ISNUMBER($S2),MAX(0,NETWORKDAYS(INT($S2),TODAY(),Feriados)-1),IF(ISNUMBER($R2),MAX(0,NETWORKDAYS(INT($R2),TODAY(),Feriados)-1),"")))',
    // Del sello al ingreso: días hábiles entre el sello de recepción y el registro en el sistema; 0 = el mismo día. Sin sello, vacío
    AN: '=LET(ing,IF(ISNUMBER($C2),$C2,$D2),IF(OR(NOT(ISNUMBER($K2)),NOT(ISNUMBER(ing))),"",MAX(0,NETWORKDAYS(INT($K2),INT(ing),Feriados)-1)))',
    // Antigüedad: días hábiles desde el sello (si falta, el pago; si falta, el ingreso o la llegada) hasta el envío u hoy
    AO: '=LET(ini,IF(ISNUMBER($K2),$K2,IF(ISNUMBER($J2),$J2,IF(ISNUMBER($C2),$C2,$D2))),IF(OR($A2="",NOT(ISNUMBER(ini))),"",MAX(0,NETWORKDAYS(INT(ini),IF(ISNUMBER($T2),INT($T2),TODAY()),Feriados)-1)))',
    // Del pago al sello: días hábiles; 0 = el mismo día
    AP: '=IF(OR(NOT(ISNUMBER($J2)),NOT(ISNUMBER($K2))),"",MAX(0,NETWORKDAYS(INT($J2),INT($K2),Feriados)-1))',
  };
}

function formatoRegistro(sh) {
  sh.getRange(`C2:D${nHC}`).setNumberFormat('dd/mm/yyyy hh:mm');
  sh.getRange(`R2:T${nHC}`).setNumberFormat('dd/mm/yyyy hh:mm');
  sh.getRange(`B2:B${nHC}`).setNumberFormat('@'); // conserva el cero inicial del expediente
  sh.getRange(`J2:K${nHC}`).setNumberFormat('dd/mm/yyyy'); // el recibo y el sello: solo la fecha
  sh.getRange(`P2:P${nHC}`).setNumberFormat('0');
  sh.getRange(`V2:V${nHC}`).setNumberFormat('dd/mm/yyyy');
  sh.getRange(`AA2:AA${nHC}`).setNumberFormat('dd/mm/yyyy');
  sh.getRange(`W2:Y${nHC}`).setNumberFormat('0');
  sh.getRange(`Z2:Z${nHC}`).setNumberFormat('0.00');
  sh.getRange(`AB2:AC${nHC}`).setNumberFormat('0');
  sh.getRange(`AI2:AP${nHC}`).setNumberFormat('0');

  const regla = (f, rango) => SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(f).setRanges([sh.getRange(rango)]);
  const pendiente = '$AB2<>"",NOT(ISNUMBER($T2))';
  // En cada celda manda la primera regla que se cumpla.
  sh.setConditionalFormatRules([
    regla(`=AND($B2<>"",$L2<>"${RETRABAJO}",$G2<>"${DENGUE}",COUNTIFS($B$2:$B,$B2,$L$2:$L,"<>${RETRABAJO}",$G$2:$G,"<>${DENGUE}")>1)`, `B2:B${nHC}`).setBackground('#f4c7c3').setFontColor('#990000').setBold(true).build(), // expediente repetido
    regla(`=AND($A2<>"",$C2="",$L2<>"${RETRABAJO}")`, `C2:C${nHC}`).setBackground('#fce8b2').build(),       // falta el ingreso al hospital
    regla(`=AND($A2<>"",$D2="",$L2<>"${RETRABAJO}")`, `D2:D${nHC}`).setBackground('#f4cccc').build(),       // falta la llegada a la unidad
    regla('=AND(ISNUMBER($J2),ISNUMBER($K2),$K2<$J2)', `K2:K${nHC}`).setBackground('#fce8b2').build(),              // sello anterior al pago: revisar
    regla('=AND($G2<>"",NOT(ISNUMBER($T2)))', `G2:G${nHC}`).setBackground('#f9cb9c').setFontColor('#990000').setBold(true).build(),
    regla('=AND($AF2="Sí",NOT(ISNUMBER($T2)))', `A2:U${nHC}`).setBackground('#fce5cd').build(),            // prioritario pendiente: fila naranja
    // Semáforo de pendientes según su plazo: rojo si ya lo pasó, ámbar en los 2 últimos días, verde antes.
    regla(`=AND(${pendiente},$AB2>$AC2)`, `AB2:AB${nHC}`).setBackground('#f4c7c3').build(),
    regla(`=AND(${pendiente},$AB2>=$AC2-1)`, `AB2:AB${nHC}`).setBackground('#fce8b2').build(),
    regla(`=AND(${pendiente})`, `AB2:AB${nHC}`).setBackground('#b7e1cd').build(),
  ]);
  HR.forEach((h, i) => sh.setColumnWidth(i + 1, h[2]));
  sh.getRange(2, 1, nHC - 1, HR.length).setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP); // filas de una línea; el texto largo se lee en la celda
}

// ---------- Bloques_tiempo: una fila por HC, etapa y día ----------
// A Fecha · B Codigo · C Paciente (automático, bloqueado) · D Etapa · E Hora_inicio · F Hora_fin · G Min_pausa
// H Motivo_pausa · I Observaciones · J Minutos · K Cuenta_en_armado · L Cuenta_para_ritmo · M N_HC (verificar)
function configurarBloques(ss, sh) {
  const H = ['Fecha', 'Codigo', 'Paciente (verificar)', 'Etapa', 'Hora_inicio', 'Hora_fin', 'Min_pausa', 'Motivo_pausa',
    'Observaciones', 'Minutos', 'Cuenta_en_armado', 'Cuenta_para_ritmo', 'N_HC (verificar)'];
  sh.getRange(1, 1, 1, H.length).setValues([H]);
  encabezado(sh, H.length);
  sh.getRange('C1').setBackground('#d9d9d9');
  sh.getRange(1, 10, 1, H.length - 9).setBackground('#d9d9d9');

  const reg = ss.getSheetByName('Registro_HC');
  sh.getRange(`A2:A${nBL}`).setDataValidation(fecha('Fecha: dd/mm/aaaa (Ctrl + ;)'));
  sh.getRange(`B2:B${nBL}`).setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInRange(reg.getRange(`A2:A${nHC}`), true).setAllowInvalid(false)
    .setHelpText('Código de Registro_HC (CP26-...). La HC debe estar registrada antes. Al lado aparece el paciente para comprobar.').build());
  sh.getRange(`D2:D${nBL}`).setDataValidation(enLista(ss, 'B'));
  // E con su propia regla: si alguien copia la hora de fin (F) y la pega aquí, actualizarDiseno la deja bien otra vez.
  sh.getRange(`E2:E${nBL}`).setDataValidation(regla('=OR(E2="",AND(ISNUMBER(E2),E2<1))', 'Hora de inicio: hh:mm (Ctrl + Shift + ;).'));
  sh.getRange(`F2:F${nBL}`).setDataValidation(regla('=OR(F2="",F2>E2)', 'La hora de fin debe ser mayor que la de inicio.'));
  sh.getRange(`G2:G${nBL}`).setDataValidation(regla('=OR(G2="",AND(ISNUMBER(G2),G2>=0,OR(F2="",E2="",G2<(F2-E2)*1440)))',
    'Minutos de pausa: menor que el tiempo entre inicio y fin.'));
  sh.getRange(`H2:H${nBL}`).setDataValidation(enLista(ss, 'F'));

  sh.getRange(`A2:A${nBL}`).setNumberFormat('dd/mm/yyyy');
  sh.getRange(`E2:F${nBL}`).setNumberFormat('hh:mm');
  sh.getRange(`G2:G${nBL}`).setNumberFormat('0');
  sh.getRange(`J2:J${nBL}`).setNumberFormat('0'); // si no, hereda hh:mm

  const cf = (f, rango) => SpreadsheetApp.newConditionalFormatRule()
    .whenFormulaSatisfied(f).setBackground('#f4cccc').setRanges([sh.getRange(rango)]).build();
  sh.setConditionalFormatRules([
    cf('=AND(N($G2)>0,$H2="")', `H2:H${nBL}`),                         // pausa sin motivo
    cf('=AND($B2<>"",$F2="",ISNUMBER($A2),$A2<TODAY())', `F2:F${nBL}`), // bloque de un día pasado sin hora de fin
  ]);
  sh.setColumnWidths(1, H.length, 110);
  sh.setColumnWidth(3, 265);  // Paciente
  sh.setColumnWidth(4, 170);  // Etapa
  sh.setColumnWidth(9, 220);  // Observaciones
  sh.getRange(`C2:C${nBL}`).setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);
}

function formulasBloques() {
  return {
    C: `=IF($B2="","",IFERROR(VLOOKUP($B2,Registro_HC!$A$2:$E$${nHC},5,FALSE),""))`,   // E = Paciente
    J: '=IF(OR($E2="",$F2=""),"",ROUND(($F2-$E2)*1440)-N($G2))',
    K: '=IF($D2="","",IFERROR(VLOOKUP($D2,Listas!$B$2:$C$31,2,FALSE),""))',
    L: `=IF($B2="","",IFERROR(VLOOKUP($B2,Registro_HC!$A$2:$AH$${nHC},34,FALSE),""))`, // AH = Cuenta_para_ritmo
    M: `=IF($B2="","",IFERROR(VLOOKUP($B2,Registro_HC!$A$2:$M$${nHC},13,FALSE),""))`,  // M = N_HC
  };
}

// La columna Paciente de Bloques_tiempo no se puede editar: solo el dueño del libro (las demás columnas automáticas
// tienen protección de advertencia). Se llama después de rellenarFormulas.
function bloquearPacienteBloques(sh) {
  const p = sh.getRange(`C2:C${nBL}`).protect().setDescription('Paciente: se llena solo al elegir el código');
  p.addEditor(Session.getEffectiveUser());
  p.removeEditors(p.getEditors());
  if (p.canDomainEdit()) p.setDomainEdit(false);
}

// ---------- Resumen: solo totales del equipo ----------
function crearResumen(ss) {
  const sh = ss.insertSheet('Resumen');
  const ritmo = `${R('AH')},"Sí"`;
  const nuevos = `${R('AG')},"No"`;
  const titulo = (r, t) => sh.getRange(r, 1).setValue(t).setFontWeight('bold').setFontSize(12).setFontColor('#1f4e79');
  const fila = (r, etiqueta, formula, formato) => {
    sh.getRange(r, 1).setValue(etiqueta);
    sh.getRange(r, 2).setFormula(formula).setNumberFormat(formato);
  };
  const cabecera = (r, valores) => sh.getRange(r, 1, 1, valores.length).setValues([valores])
    .setFontWeight('bold').setBackground('#d9e2f3').setWrap(true);
  // Columnas B, C, D = todos, prioritarios, no prioritarios
  const grupos = ['', `,${R('AF')},"Sí"`, `,${R('AF')},"No"`];
  const triple = (r, etiqueta, f, formato) => {
    sh.getRange(r, 1).setValue(etiqueta);
    grupos.forEach((g, i) => sh.getRange(r, 2 + i).setFormula(f(g, 'BCD'[i])).setNumberFormat(formato));
  };

  sh.getRange('A1').setValue('Resumen del equipo · copias de HC').setFontWeight('bold').setFontSize(14);

  titulo(3, 'Ritmo de armado (digitalizaciones completas y actualizaciones entregadas a firma)');
  fila(4, 'HC armadas', `=COUNTIF(${ritmo})`, '0');
  fila(5, 'Folios trabajados', `=SUMIFS(${R('W')},${ritmo})`, '#,##0');
  fila(6, 'Minutos de armado', `=SUMIFS(${R('X')},${ritmo})`, '#,##0');
  fila(7, 'Minutos por folio (armado)', '=IFERROR(ROUND(B6/B5,2),"")', '0.00');
  fila(8, 'Horas del equipo registradas (todas las etapas)', `=ROUND(SUM(${B('J')})/60,1)`, '0.0');
  // Folios y minutos de las mismas HC: entregadas a firma, con folios trabajados y con tiempo registrado
  const conTodo = `${R('R')},"<>",${R('W')},">0",${R('Y')},">0"`;
  fila(9, 'Folios por hora del equipo (HC entregadas a firma con tiempo registrado)',
    `=IFERROR(ROUND(SUMIFS(${R('W')},${conTodo})*60/SUMIFS(${R('Y')},${conTodo}),1),"")`, '0.0');

  titulo(11, 'Plazo (trámites que llegaron desde el inicio del sistema)');
  sh.getRange('B11:D11').setValues([['Todos', 'Prioritarios', 'No prioritarios']]).setFontWeight('bold').setBackground('#d9e2f3');
  triple(12, 'Trámites nuevos', g => `=COUNTIFS(${nuevos}${g})`, '0');
  triple(13, 'Enviados', g => `=COUNTIFS(${nuevos},${R('AE')},"Enviada"${g})`, '0');
  triple(14, 'Enviados en plazo', g => `=COUNTIFS(${nuevos},${R('AE')},"Enviada",${R('AD')},"Sí"${g})`, '0');
  triple(15, '% enviados en plazo', (g, c) => `=IFERROR(${c}14/${c}13,"")`, '0%');
  triple(16, 'Pendientes que ya pasaron su plazo', g => `=COUNTIFS(${nuevos},${R('AE')},"<>Enviada",${R('AD')},"No"${g})`, '0');
  fila(17, 'Pendientes antiguos (llegaron antes del inicio)', `=COUNTIF(${R('AG')},"Sí")`, '0');
  fila(18, 'Pendientes antiguos aún sin enviar', `=COUNTIFS(${R('AG')},"Sí",${R('AE')},"<>Enviada")`, '0');

  // B..D mediana · E..G percentil 80 (8 de cada 10 tardan hasta ese número de días) · H casos
  cabecera(19, ['Tramo (días hábiles, trámites nuevos)', 'Mediana: todos', 'Mediana: prioritarios', 'Mediana: no prioritarios',
    'Todos', 'Prioritarios', 'No prioritarios', 'Casos (todos)']);
  const cond = ['', `,${R('AF')}="Sí"`, `,${R('AF')}="No"`];
  [['Cola (día 1 del plazo → inicio)', 'AI'], ['Armado (inicio → entrega a firma)', 'AJ'],
    ['Firma (entrega → PDF firmado)', 'AK'], ['Envío (firmado → envío)', 'AL'],
    ['Ingreso al sistema documental (sello de recepción → ingreso)', 'AN'],
    ['Del pago al sello (pago del recibo → sello de recepción)', 'AP']].forEach(([t, c], i) => {
    sh.getRange(20 + i, 1).setValue(t);
    cond.forEach((k, j) => {
      const datos = `FILTER(${R(c)},${R('AG')}="No",${R(c)}<>""${k})`;
      sh.getRange(20 + i, 2 + j).setFormula(`=IFERROR(MEDIAN(${datos}),"")`).setNumberFormat('0.0');
      sh.getRange(20 + i, 5 + j).setFormula(`=IFERROR(PERCENTILE(${datos},0.8),"")`).setNumberFormat('0.0');
    });
    sh.getRange(20 + i, 8).setFormula(`=COUNTIFS(${R('AG')},"No",${R(c)},">=0")`).setNumberFormat('0');
  });

  titulo(26, 'Por etapa');
  cabecera(27, ['Etapa', 'Minutos (todas las HC)', '% del tiempo', 'Min por folio (ritmo de armado)']);
  sh.getRange('A28').setFormula('=IFERROR(FILTER(Listas!$B$2:$B$31,Listas!$B$2:$B$31<>""),"")');
  sh.getRange('C28').setFormula('=ARRAYFORMULA(IF(A28:A42="","",IFERROR(B28:B42/SUM(B28:B42),"")))');
  formulasTablasResumen(sh);
  sh.getRange('B28:B42').setNumberFormat('#,##0');
  sh.getRange('C28:C42').setNumberFormat('0%');
  sh.getRange('D28:D42').setNumberFormat('0.000');

  titulo(44, 'Por tipo de hoja (ritmo de armado)');
  cabecera(45, ['Tipo_hojas', 'HC', 'Folios trabajados', 'Min por folio']);
  sh.getRange('A46').setFormula('=IFERROR(FILTER(Listas!$D$2:$D$11,Listas!$D$2:$D$11<>""),"")');
  sh.getRange('D46:D50').setNumberFormat('0.00');

  titulo(52, 'Por tipo de trabajo (HC entregadas a firma)');
  cabecera(53, ['Tipo_trabajo', 'HC', 'Folios trabajados', 'Min por folio', 'Min por HC (con tiempo registrado)']);
  sh.getRange('A54').setFormula('=IFERROR(FILTER(Listas!$E$2:$E$11,Listas!$E$2:$E$11<>""),"")');
  sh.getRange('D54:D58').setNumberFormat('0.00');
  sh.getRange('E54:E58').setNumberFormat('0');

  titulo(60, 'Calidad del registro (para la prueba)');
  const vivo = `(LEN(${R('A')})>0)*(${R('L')}<>"${RETRABAJO}")`;
  fila(61, 'Trámites sin fecha de llegada a la URM', `=SUMPRODUCT(${vivo}*(${R('D')}=""))`, '0');
  fila(62, 'Trámites sin Solicitante', `=SUMPRODUCT(${vivo}*(${R('F')}=""))`, '0');
  fila(63, 'HC con tiempo registrado pero sin N_HC o sin Armado_por',
    `=SUMPRODUCT(ISNUMBER(${R('Y')})*(${R('Y')}>0)*(((${R('M')}="")+(${R('N')}=""))>0))`, '0');
  fila(64, 'HC entregadas a firma sin Tipo_trabajo, Folios_finales o Tipo_hojas',
    `=SUMPRODUCT((${R('R')}<>"")*(((${R('L')}="")+(${R('O')}="")+(${R('Q')}=""))>0))`, '0');
  fila(65, 'Actualizaciones sin Folios_previos', `=SUMPRODUCT((${R('L')}="Actualización")*(${R('P')}=""))`, '0');
  fila(66, 'Bloques de días pasados sin hora de fin',
    `=SUMPRODUCT((${B('B')}<>"")*(${B('F')}="")*ISNUMBER(${B('A')})*(${B('A')}<TODAY()))`, '0');
  fila(67, 'Bloques sin etapa', `=SUMPRODUCT((${B('B')}<>"")*(${B('D')}=""))`, '0');
  fila(68, 'Pausas sin motivo', `=SUMPRODUCT(ISNUMBER(${B('G')})*(${B('G')}>0)*(${B('H')}=""))`, '0');
  fila(69, 'Particulares sin fecha del recibo de pago', `=SUMPRODUCT(${vivo}*(${R('G')}<>"Entidad")*(${R('G')}<>"${DENGUE}")*(${R('J')}=""))`, '0');
  fila(70, 'Particulares sin fecha del sello de recepción', `=SUMPRODUCT(${vivo}*(${R('G')}<>"Entidad")*(${R('G')}<>"${DENGUE}")*(${R('K')}=""))`, '0');
  fila(71, 'Total de datos incompletos', '=SUM(B61:B70)', '0');
  sh.getRange('A71:B71').setFontWeight('bold');

  titulo(73, 'Pendientes y espera (tarjetas del Dashboard)');
  // Dias_habiles cuenta hoy: plazo − días = 0 vence hoy, 1 vence el siguiente día hábil, negativo ya venció
  fila(74, 'Sin enviar que vencen hoy o el siguiente día hábil (incluye vencidos)',
    `=SUMPRODUCT((1-ISNUMBER(${R('T')}))*IF(ISNUMBER(${R('AB')}),IF(${R('AC')}-${R('AB')}<=1,1,0),0))`, '0');
  const porArmar = ['En cola', 'Asignada', 'En proceso'];
  fila(75, 'Folios estimados por armar (En cola, Asignada y En proceso)',
    '=' + porArmar.map(e => `SUMIFS(${R('I')},${R('AE')},"${e}")`).join('+'), '#,##0');
  fila(76, 'Carga pendiente en horas (folios por armar × minutos por folio)', '=IFERROR(ROUND(B75*B7/60,1),"")', '0.0');
  fila(77, 'HC por armar sin Folios_estimados (no suman en la carga)',
    `=SUMPRODUCT((${porArmar.map(e => `(${R('AE')}="${e}")`).join('+')})*(${R('I')}=""))`, '0');
  // Dias_desde_recepcion: 0 = el mismo día del sello (no es la cuenta del plazo, donde el primer día es 1)
  // Solo trámites nuevos, como "% enviados en plazo"
  const conSello = `${nuevos},${R('K')},">0",${R('T')},">0"`;
  fila(78, 'Enviadas con fecha del sello (trámites nuevos)', `=COUNTIFS(${conSello})`, '0');
  fila(79, 'Sello → envío: mediana de días hábiles (nuevos; 0 = el mismo día)',
    `=IFERROR(MEDIAN(FILTER(${R('AO')},${R('AG')}="No",ISNUMBER(${R('K')}),ISNUMBER(${R('T')}))),"")`, '0.0');
  fila(80, 'Sello → envío: enviadas en 5 días hábiles o menos (nuevos)', `=COUNTIFS(${conSello},${R('AO')},"<=5")`, '0');

  cabecera(82, ['Enviadas fuera de plazo, por tramo (trámites nuevos)', 'Mediana de días hábiles', 'Casos con dato']);
  const tarde = [[R('AG'), 'No'], [R('AE'), 'Enviada'], [R('AD'), 'No']];
  [['Cola', 'AI'], ['Armado', 'AJ'], ['Firma', 'AK'], ['Envío', 'AL']].forEach(([t, c], i) => {
    sh.getRange(83 + i, 1).setValue(t);
    sh.getRange(83 + i, 2).setFormula(`=IFERROR(MEDIAN(FILTER(${R(c)},${tarde.map(([r, v]) => `${r}="${v}"`).join(',')},${R(c)}<>"")),"")`).setNumberFormat('0.0');
    sh.getRange(83 + i, 3).setFormula(`=COUNTIFS(${tarde.map(([r, v]) => `${r},"${v}"`).join(',')},${R(c)},">=0")`).setNumberFormat('0');
  });
  fila(87, 'Total enviadas fuera de plazo', '=B13-B14', '0');

  // Pedidos por correo para auditoría de casos de dengue: una fila por HC (Prioridad = DENGUE)
  titulo(89, 'Auditoría dengue (una fila por HC)');
  const dg = `${R('G')},"${DENGUE}"`, esDg = `${R('G')}="${DENGUE}"`;
  fila(90, 'HC pedidas', `=COUNTIFS(${dg})`, '0');
  fila(91, 'HC enviadas', `=COUNTIFS(${dg},${R('AE')},"Enviada")`, '0');
  fila(92, 'HC pendientes', '=B90-B91', '0');
  fila(93, 'Enviadas en plazo', `=COUNTIFS(${dg},${R('AE')},"Enviada",${R('AD')},"Sí")`, '0');
  fila(94, '% enviadas en plazo (de las que tienen fecha del pedido)', '=IFERROR(B93/B97,"")', '0%');
  fila(95, 'Días hábiles del plazo usados hasta el envío (mediana)', `=IFERROR(MEDIAN(FILTER(${R('AB')},${esDg},ISNUMBER(${R('T')}))),"")`, '0.0');
  fila(97, 'Enviadas con fecha del pedido (las que se pueden medir)',
    `=COUNTIFS(${dg},${R('AE')},"Enviada",${R('AD')},"Sí")+COUNTIFS(${dg},${R('AE')},"Enviada",${R('AD')},"No")`, '0');
  fila(96, 'Expedientes enviados', `=IFERROR(ROWS(UNIQUE(FILTER(${R('B')},${esDg},${R('B')}<>""))),0)`, '0');
  cabecera(98, ['Oficina solicitante', 'HC pedidas', 'HC enviadas']);
  sh.getRange('A99').setFormula(`=IFERROR(SORT(UNIQUE(FILTER(${R('F')},${esDg},${R('F')}<>""))),"")`);
  sh.getRange('B99').setFormula(`=MAP(A99:A108,LAMBDA(x,IF(x="","",COUNTIFS(${dg},${R('F')},x))))`);
  sh.getRange('C99').setFormula(`=MAP(A99:A108,LAMBDA(x,IF(x="","",COUNTIFS(${dg},${R('F')},x,${R('AE')},"Enviada"))))`);
  sh.getRange('B99:C108').setNumberFormat('0');

  sh.setColumnWidth(1, 430);
  sh.setColumnWidths(2, 7, 150);
}

// Tablas por etapa, tipo de hoja y tipo de trabajo. Se usa MAP porque SUMIFS/COUNTIFS dentro de ARRAYFORMULA
// no se calculan fila por fila: repiten el valor de la primera fila.
function formulasTablasResumen(sh) {
  const ritmo = `${R('AH')},"Sí"`, entregada = `${R('R')},"<>"`, conTiempo = `${R('Y')},">0"`;
  const map = (rango, cuerpo) => `=MAP(${rango},LAMBDA(x,IF(x="","",${cuerpo})))`;
  const f = {
    B28: map('A28:A42', `SUMIFS(${B('J')},${B('D')},x)`),
    D28: map('A28:A42', `IFERROR(1/(1/ROUND(SUMIFS(${B('J')},${B('D')},x,${B('L')},"Sí")/$B$5,3)),"")`),
    B46: map('A46:A50', `COUNTIFS(${R('Q')},x,${ritmo})`),
    C46: map('A46:A50', `SUMIFS(${R('W')},${R('Q')},x,${ritmo})`),
    D46: map('A46:A50', `IFERROR(ROUND(SUMIFS(${R('X')},${R('Q')},x,${ritmo})/SUMIFS(${R('W')},${R('Q')},x,${ritmo}),2),"")`),
    B54: map('A54:A58', `COUNTIFS(${R('L')},x,${entregada})`),
    C54: map('A54:A58', `SUMIFS(${R('W')},${R('L')},x,${entregada})`),
    D54: map('A54:A58', `IFERROR(ROUND(SUMIFS(${R('X')},${R('L')},x,${ritmo})/SUMIFS(${R('W')},${R('L')},x,${ritmo}),2),"")`),
    E54: map('A54:A58', `IFERROR(ROUND(SUMIFS(${R('Y')},${R('L')},x,${entregada},${conTiempo})/COUNTIFS(${R('L')},x,${entregada},${conTiempo}),0),"")`),
  };
  Object.keys(f).forEach(celda => sh.getRange(celda).setFormula(f[celda]));
}

// Corrige en el libro en uso las tablas del Resumen que repetían el mismo valor. Se puede ejecutar más de una vez.
function corregirResumen() {
  const sh = SpreadsheetApp.getActive().getSheetByName('Resumen');
  sh.getRange('B28:B42').clearContent();
  sh.getRange('D28:D42').clearContent();
  sh.getRange('B46:D50').clearContent();
  sh.getRange('B54:E58').clearContent();
  formulasTablasResumen(sh);
}

// ---------- Resumen_semanal: una fila por semana (lunes a domingo), sin filtro por persona ----------
function crearResumenSemanal(ss) {
  const sh = ss.insertSheet('Resumen_semanal');
  sh.getRange('A1').setValue('Semana a semana · equipo de copias').setFontWeight('bold').setFontSize(14);
  sh.getRange('A3:P3').setValues([['Semana_del_lunes', 'Llegaron_a_la_URM', 'Enviadas', 'Nuevas_enviadas_en_plazo',
    '%_en_plazo (nuevas)', 'Antiguas_enviadas', 'Entregadas_a_firma', 'Folios_trabajados_entregados', 'Horas_del_equipo',
    'Folios_por_hora_del_equipo', 'Min_por_folio (armado)', 'Pendientes_al_cierre',
    'Sello_a_ingreso_mediana', 'Sello_a_ingreso_maximo', 'Dengue_pedidas', 'Dengue_enviadas']])
    .setFontWeight('bold').setBackground('#d9e2f3').setWrap(true);
  sh.setFrozenRows(3);

  const sem = rango => `${rango},">="&$A4,${rango},"<"&$A4+7`;
  const si = f => `=IF($A4="","",${f})`;
  sh.getRange('A4').setFormula('=InicioSistema-WEEKDAY(InicioSistema,3)');
  sh.getRange('A5').setFormula('=IF(A4="","",IF(A4+7>TODAY(),"",A4+7))');
  sh.getRange('A5').copyTo(sh.getRange(`A6:A${3 + SEMANAS}`), SpreadsheetApp.CopyPasteType.PASTE_FORMULA, false);
  // Del sello al ingreso (M, N): días hábiles, por la semana del ingreso al hospital
  const espera = `FILTER(${R('AN')},${R('C')}>=$A4,${R('C')}<$A4+7,${R('AN')}<>"")`;
  const conTodo = `${sem(R('R'))},${R('W')},">0",${R('Y')},">0"`;
  sh.getRange('B4:P4').setFormulas([[
    si(`COUNTIFS(${sem(R('D'))})`),
    si(`COUNTIFS(${sem(R('T'))})`),
    si(`COUNTIFS(${sem(R('T'))},${R('AG')},"No",${R('AD')},"Sí")`),
    si(`IFERROR(D4/COUNTIFS(${sem(R('T'))},${R('AG')},"No"),"")`),
    si(`COUNTIFS(${sem(R('T'))},${R('AG')},"Sí")`),
    si(`COUNTIFS(${sem(R('R'))})`),
    si(`SUMIFS(${R('W')},${sem(R('R'))})`),
    si(`ROUND(SUMIFS(${B('J')},${sem(B('A'))})/60,1)`),
    // Mismo criterio que Resumen!B9: folios y minutos de las mismas HC, por la semana de entrega a firma
    si(`IFERROR(ROUND(SUMIFS(${R('W')},${conTodo})*60/SUMIFS(${R('Y')},${conTodo}),1),"")`),
    si(`IFERROR(ROUND(SUMIFS(${R('X')},${sem(R('R'))},${R('AH')},"Sí")/SUMIFS(${R('W')},${sem(R('R'))},${R('AH')},"Sí"),2),"")`),
    si(`SUMPRODUCT(ISNUMBER(${R('D')})*(${R('D')}<$A4+7)*(((${R('T')}="")+(${R('T')}>=$A4+7))>0))`),
    si(`IFERROR(MEDIAN(${espera}),"")`),
    si(`IFERROR(MAX(${espera}),"")`),
    // Auditoría dengue: HC pedidas por la semana de llegada y enviadas por la semana de envío
    si(`COUNTIFS(${sem(R('D'))},${R('G')},"${DENGUE}")`),
    si(`COUNTIFS(${sem(R('T'))},${R('G')},"${DENGUE}")`),
  ]]);
  sh.getRange('B4:P4').copyTo(sh.getRange(`B5:P${3 + SEMANAS}`), SpreadsheetApp.CopyPasteType.PASTE_FORMULA, false);

  const filas = c => sh.getRange(`${c}4:${c}${3 + SEMANAS}`);
  filas('A').setNumberFormat('dd/mm/yyyy');
  ['B', 'C', 'D', 'F', 'G', 'H', 'L'].forEach(c => filas(c).setNumberFormat('0'));
  filas('E').setNumberFormat('0%');
  filas('I').setNumberFormat('0.0');
  filas('J').setNumberFormat('0.0');
  filas('K').setNumberFormat('0.00');
  filas('M').setNumberFormat('0.0');
  ['N', 'O', 'P'].forEach(c => filas(c).setNumberFormat('0'));
  sh.setColumnWidths(1, 16, 120);
}

// ---------- Dashboard: indicadores y gráficos del equipo ----------
function crearDashboard(ss) {
  const sh = ss.insertSheet('Dashboard');
  const AZUL = '#2a78d6', NARANJA = '#eb6834', GRIS = '#898781', TITULO = '#1f4e79';
  const FILA = 21; // alto de las filas que quedan debajo de los gráficos
  sh.setHiddenGridlines(true);
  const ULTIMA = 53; // BA: última columna de datos auxiliares
  if (sh.getMaxColumns() < ULTIMA) sh.insertColumnsAfter(sh.getMaxColumns(), ULTIMA - sh.getMaxColumns());
  // B..M = 1080 px. Cada tarjeta mide 255 px; D, G y J (20 px) son la separación entre tarjetas. H empieza en 550 px.
  [20, 128, 127, 20, 128, 127, 20, 128, 127, 20, 85, 85, 85].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  sh.setRowHeights(1, 100, FILA);

  // ---------- Datos para los gráficos, a la derecha (Z..AW). Sin semanas vacías ----------
  const hay = `Resumen_semanal!$A$4:$A$${3 + SEMANAS}<>""`;
  const col = c => `Resumen_semanal!$${c}$4:$${c}$${3 + SEMANAS}`;
  const n = conteosPaneles(); // los mismos grupos que Inicio y Tablero
  sh.getRange('Z3:AE3').setValues([['Semana', 'Llegaron', 'Enviadas', 'Pendientes al cierre', 'Horas del equipo', 'Sello → ingreso al sistema documental (mediana)']]);
  sh.getRange('Z4').setFormula(`=IFERROR(FILTER(TEXT(${col('A')},"dd/mm")&IF(${col('A')}=MAX(${col('A')})," (en curso)",""),${hay}),"")`);
  [['AA', 'B'], ['AB', 'C'], ['AC', 'L'], ['AD', 'I'], ['AE', 'M']].forEach(([d, o]) =>
    sh.getRange(`${d}4`).setFormula(`=IFERROR(FILTER(${col(o)},${hay}),"")`));
  sh.getRange('AG3:AH3').setValues([['Etapa', 'Minutos']]);
  sh.getRange('AG4').setFormula('=IFERROR(SORT(FILTER(Resumen!$A$28:$B$42,Resumen!$A$28:$A$42<>""),2,FALSE),"")'); // de mayor a menor
  sh.getRange('AJ3:AK3').setValues([['Dónde está', 'Trámites']]);
  sh.getRange('AJ4:AJ6').setValues([['En cola'], ['En trabajo'], ['Firma y envío']]);
  sh.getRange('AK4:AK6').setFormulas([[`=${n.cola}`], [`=${n.trab}`], [`=${n.firma}`]]);
  sh.getRange('AM3:AN3').setValues([['Tramo', 'Mediana de días hábiles']]);
  sh.getRange('AM4:AN7').setFormulas([83, 84, 85, 86].map(r =>
    [`=Resumen!A${r}&" ("&Resumen!C${r}&IF(Resumen!C${r}=1," caso)"," casos)")`, `=Resumen!B${r}`]));
  sh.getRange('AP3:AQ3').setValues([['Del sello al envío', 'Trámites']]);
  sh.getRange('AP4:AP5').setValues([['5 días o menos'], ['Más de 5 días']]);
  sh.getRange('AQ4:AQ5').setFormulas([['=Resumen!B80'], ['=Resumen!B78-Resumen!B80']]);
  sh.getRange('AS3:AT3').setValues([['Sin enviar', 'Comprobación: suma de Dónde está']]);
  sh.getRange('AS4:AT4').setFormulas([[`=SUMPRODUCT((${R('A')}<>"")*(${R('AE')}<>"Enviada"))`, '=SUM(AK4:AK6)']]);
  // Techo de los gráficos de línea: un solo punto invisible, 25% sobre el máximo, para que quepa la cifra del punto más alto.
  // Es una fórmula y no un máximo fijo del eje para que siga a los datos.
  sh.getRange('AV3:AW3').setValues([['Techo: pendientes al cierre', 'Techo: sello → ingreso']]);
  sh.getRange('AV4:AW4').setFormulas([['AC', 'AE'].map(c => {
    const serie = `${c}4:${c}${3 + SEMANAS}`;
    return `=IF(COUNT(${serie})=0,"",MAX(1,1.25*MAX(${serie})))`;
  })]);
  // Auditoría dengue por semana, desde la semana del primer pedido (sin pedidos aún: todas las semanas)
  sh.getRange('AY3:BA3').setValues([['Semana (dengue)', 'Pedidas', 'Enviadas']]);
  const desde = `${col('A')}+7>MINIFS(${R('D')},${R('G')},"${DENGUE}")`;
  sh.getRange('AY4').setFormula(`=IFERROR(FILTER(TEXT(${col('A')},"dd/mm")&IF(${col('A')}=MAX(${col('A')})," (en curso)",""),${hay},${desde}),"")`);
  [['AZ', 'O'], ['BA', 'P']].forEach(([d, o]) =>
    sh.getRange(`${d}4`).setFormula(`=IFERROR(FILTER(${col(o)},${hay},${desde}),"")`));
  sh.getRange(`Z3:BA${4 + SEMANAS}`).setFontColor('#999999');

  // ---------- Piezas ----------
  const seccion = (r, t) => {
    sh.setRowHeight(r, 32);
    sh.getRange(r, 2, 1, 12).merge().setValue(t).setFontSize(15).setFontWeight('bold').setFontColor(TITULO).setVerticalAlignment('middle');
  };
  // o: {tipo, rangos, titulo, colores, leyenda}. Con una sola serie no hay leyenda. La cifra va sobre cada barra o punto.
  const grafico = (fila, columna, ancho, alto, o) => {
    let b = sh.newChart().setChartType(o.tipo);
    o.rangos.forEach(r => { b = b.addRange(sh.getRange(r)); });
    b = b.setMergeStrategy(Charts.ChartMergeStrategy.MERGE_COLUMNS).setNumHeaders(1)
      .setOption('title', o.titulo).setOption('titleTextStyle', { fontSize: 13, bold: true, color: TITULO })
      .setOption('legend', { position: o.leyenda ? 'top' : 'none' })
      .setOption('colors', o.colores).setOption('width', ancho).setOption('height', alto)
      .setOption('hAxis', { textStyle: { color: GRIS }, gridlines: { color: '#eeeeee' }, viewWindow: o.tipo === T.BAR ? { min: 0 } : {} })
      .setOption('vAxis', { textStyle: { color: GRIS }, gridlines: { color: '#eeeeee' }, viewWindow: o.tipo === T.BAR ? {} : { min: 0 } });
    o.colores.forEach((c, i) => { b = b.setOption(`series.${i}.dataLabel`, 'value'); });
    if (o.tipo === T.LINE) {
      b = b.setOption('pointSize', 7).setOption('lineWidth', 2);
      // La segunda serie es el techo: blanca por si Sheets no respeta el tamaño 0
      [['color', '#ffffff'], ['lineWidth', 0], ['pointSize', 0], ['visibleInLegend', false]].forEach(([k, v]) => { b = b.setOption(`series.1.${k}`, v); });
    }
    sh.insertChart(b.setPosition(fila, columna, 0, 0).build());
  };
  const T = Charts.ChartType, finSem = 4 + SEMANAS;
  const MEDIO = 530, TODO = 1080, IZQ = 2, DER = 8;
  const filas = alto => Math.ceil((alto + 10) / FILA); // filas que ocupa un gráfico, con al menos 10 px libres debajo
  const dato = c => `IF(Resumen!${c}="","–",Resumen!${c})`;

  // ---------- Encabezado ----------
  sh.setRowHeight(1, 10);
  sh.setRowHeight(2, 50);
  sh.getRange('B2:M2').merge().setValue('Copias de HC').setFontSize(18).setFontWeight('bold').setFontColor('#ffffff')
    .setBackground(TITULO).setHorizontalAlignment('center').setVerticalAlignment('middle');

  // ---------- Hoy: cuatro tarjetas (etiqueta, número y nota) ----------
  seccion(4, 'Hoy');
  [[5, 28], [6, 54], [7, 26]].forEach(([r, alto]) => sh.setRowHeight(r, alto));
  [
    ['Vencen hoy o el siguiente día hábil', '=Resumen!B74', '0', '="incluye vencidos"'],
    ['Sin enviar', '=AS4', '0', '="trámites"'],
    ['Por armar', `=${dato('B76')}`, '0.0" h"', '=Resumen!B77&" HC sin folios"'],
    ['Enviados en plazo', `=${dato('B15')}`, '0%', '=Resumen!B14&" de "&Resumen!B13'],
  ].forEach(([etiqueta, numero, formato, nota], i) => {
    const c = 2 + i * 3, ancho = i < 3 ? 2 : 3;
    const celda = r => sh.getRange(r, c, 1, ancho).merge().setBackground('#f3f4f6').setHorizontalAlignment('center').setVerticalAlignment('middle');
    celda(5).setValue(etiqueta).setFontSize(10).setFontColor('#595959');
    celda(6).setFormula(numero).setNumberFormat(formato).setFontSize(28).setFontWeight('bold').setFontColor(TITULO);
    celda(7).setFormula(nota).setFontSize(9).setFontColor(GRIS);
  });
  sh.setConditionalFormatRules([SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$B$6>0')
    .setBackground('#fde8e6').setFontColor('#b3261e').setRanges([sh.getRange('B5:C7')]).build()]);

  let r = 9;
  grafico(r, IZQ, MEDIO, 260, { tipo: T.BAR, rangos: ['AJ3:AK6'], titulo: 'Dónde están los pendientes', colores: [AZUL] });
  grafico(r, DER, MEDIO, 260, { tipo: T.BAR, rangos: ['AM3:AN7'], titulo: 'Dónde se demoraron las enviadas fuera de plazo (mediana, días)', colores: [AZUL] });

  // ---------- Semana a semana ----------
  r += filas(260) + 1;
  seccion(r, 'Semana a semana');
  r += 1;
  grafico(r, IZQ, TODO, 300, { tipo: T.COLUMN, rangos: [`Z3:AB${finSem}`], titulo: 'Trámites que llegan y copias enviadas', colores: [NARANJA, AZUL], leyenda: true });
  r += filas(300);
  grafico(r, IZQ, MEDIO, 280, { tipo: T.LINE, rangos: [`Z3:Z${finSem}`, `AC3:AC${finSem}`, `AV3:AV${finSem}`], titulo: 'Pendientes al cierre de cada semana', colores: [AZUL] });
  grafico(r, DER, MEDIO, 280, { tipo: T.COLUMN, rangos: [`Z3:Z${finSem}`, `AD3:AD${finSem}`], titulo: 'Horas del equipo dedicadas a copias', colores: [AZUL] });

  // ---------- ¿En qué se va el tiempo? ----------
  r += filas(280) + 1;
  seccion(r, '¿En qué se va el tiempo?');
  r += 1;
  grafico(r, IZQ, TODO, 320, { tipo: T.BAR, rangos: ['AG3:AH18'], titulo: 'Minutos por etapa', colores: [AZUL] });
  r += filas(320);
  grafico(r, IZQ, MEDIO, 260, { tipo: T.BAR, rangos: ['AP3:AQ5'], titulo: 'Del sello al envío (trámites nuevos)', colores: [AZUL] });
  grafico(r, DER, MEDIO, 260, { tipo: T.LINE, rangos: [`Z3:Z${finSem}`, `AE3:AE${finSem}`, `AW3:AW${finSem}`], titulo: 'Del sello al ingreso al sistema documental (mediana, días hábiles)', colores: [AZUL] });

  // ---------- Auditoría dengue: dos tarjetas y el gráfico semanal ----------
  r += filas(260) + 1;
  seccion(r, 'Auditoría dengue');
  [[r + 1, 28], [r + 2, 54], [r + 3, 26]].forEach(([f, alto]) => sh.setRowHeight(f, alto));
  [
    ['HC pendientes', '=Resumen!B92', '0', '="de "&Resumen!B90&" pedidas"'],
    ['Enviadas en plazo', `=${dato('B94')}`, '0%', '=Resumen!B93&" de "&Resumen!B97&" con fecha del pedido · "&Resumen!B96&" exp."'],
  ].forEach(([etiqueta, numero, formato, nota], i) => {
    const celda = f => sh.getRange(f, 2 + i * 3, 1, 2).merge().setBackground('#f3f4f6').setHorizontalAlignment('center').setVerticalAlignment('middle');
    celda(r + 1).setValue(etiqueta).setFontSize(10).setFontColor('#595959');
    celda(r + 2).setFormula(numero).setNumberFormat(formato).setFontSize(28).setFontWeight('bold').setFontColor(TITULO);
    celda(r + 3).setFormula(nota).setFontSize(9).setFontColor(GRIS);
  });
  r += 5;
  grafico(r, IZQ, TODO, 280, { tipo: T.COLUMN, rangos: [`AY3:BA${finSem}`], titulo: 'HC de auditoría dengue pedidas y enviadas, por semana', colores: [NARANJA, AZUL], leyenda: true });

  // ---------- Pie ----------
  r += filas(280) + 1;
  const pie = r2 => sh.getRange(r2, 2, 1, 12).merge().setFontSize(9).setFontColor(GRIS).setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true);
  pie(r).setFormula(`="HC armadas: "&${dato('B4')}&"   ·   Minutos por folio: "&${dato('B7')}&"   ·   Folios por hora: "&${dato('B9')}&"   ·   Sello → envío, mediana: "&${dato('B79')}&" días hábiles"`);
  sh.setRowHeight(r + 1, 32);
  pie(r + 1).setValue('Totales del equipo. El plazo se cuenta en días hábiles desde el ingreso al hospital (o, si falta, desde la llegada a la unidad) hasta el envío al solicitante (o el plazo del oficio, si trae uno).');
}

// ---------- Leyenda ----------
function crearLeyenda(ss) {
  const sh = ss.insertSheet('Leyenda');
  const filas = [
    ['Hoja', 'Campo', 'Quién', 'Cómo llenarlo'],
    ['General', 'Colores del encabezado', '—', `Naranja: ${CONFIG.quienSgd} (datos del sistema documental) · Verde: quien arma la HC · Azul: ${CONFIG.quienFirma} · Gris: automático, no escribir.`],
    ['General', 'Atajos', '—', 'Fecha: Ctrl + ;   ·   Hora: Ctrl + Shift + ;   ·   Fecha y hora: Ctrl + Alt + Shift + ;'],
    ['General', 'Filas', '—', 'No ordenar ni borrar filas: el código de cada trámite depende de su fila. Para buscar, usa Ctrl + F o un filtro.'],
    ['General', 'Prioritarios', '—', 'Mientras no se envían, su fila se ve naranja y aparecen en el panel de Inicio, ordenados por los días que les quedan. Se toman primero.'],
    ['General', 'Auditoría dengue', `${CONFIG.quienFirma} o ${CONFIG.quienSgd}`, 'Pedidos por correo de copias de HC para auditoría de casos de dengue. Una fila por HC, al llegar el correo: fecha y hora del correo en C y D, la oficina en Solicitante y Prioridad = Auditoría dengue. Sin recibo ni sello. El expediente del sistema documental se escribe al enviar, el mismo en todas las HC de esa Nota (no sale en rojo). Salen primero en el Tablero.'],
    ['Registro_HC', '(una fila por trámite)', CONFIG.quienSgd, 'Se crea cuando el trámite llega al sistema documental. Los trámites que ya estaban en la bandeja al iniciar el sistema también se cargan: cuentan como pendientes antiguos.'],
    ['Registro_HC', 'Codigo', 'Automático', 'CP = copia, 26 = año 2026, y un número correlativo. Aparece solo. Es el código que se usa en Bloques_tiempo.'],
    ['Registro_HC', 'Nro_tramite_SGD', CONFIG.quienSgd, 'Número de expediente del sistema documental. Se pinta de rojo si está repetido (sin contar filas de Retrabajo ni de Auditoría dengue).'],
    ['Registro_HC', 'Fecha_hora_ingreso_hospital', CONFIG.quienSgd, 'Fecha y hora en que la solicitud entró al hospital: el primer documento del expediente en el sistema documental (dd/mm/aaaa hh:mm). En particulares suele ser el proveído; en entidades, su oficio. El plazo se cuenta desde aquí: si entra en día hábil antes de la 1:00 p. m., ese día es el día 1; si no, el día 1 es el siguiente día hábil.'],
    ['Registro_HC', 'Fecha_hora_llegada_URM', CONFIG.quienSgd, 'Fecha y hora en que el trámite llegó a la Unidad de Registros Médicos: el primer documento dirigido a URM. En particulares suele coincidir con el ingreso; en oficios de entidades puede ser posterior. Si falta el ingreso al hospital, el plazo se cuenta desde esta fecha.'],
    ['Registro_HC', 'Paciente', CONFIG.quienSgd, 'Apellidos y nombres del paciente, como en el sistema documental (ej. PEREZ RAMOS JUAN). El libro está en la cuenta institucional: no copiarlo a cuentas personales.'],
    ['Registro_HC', 'Solicitante', CONFIG.quienSgd, 'Lo que va en la hoja de control. Particular: Paciente, Hija, Hijo, Esposa, Esposo, Madre, Padre o Familiar (de la lista). Entidad: escribe su nombre (ej. 3° Juzgado de Paz Letrado...); Sheets lo marca con un aviso, es normal.'],
    ['Registro_HC', 'Prioridad', CONFIG.quienSgd, 'Entidad, Reclamo, Indicación de Dirección o Auditoría dengue. Vacío = trámite normal.'],
    ['Registro_HC', 'Plazo_oficio', CONFIG.quienSgd, 'Solo si el oficio trae su propio plazo: número de días hábiles. Si está vacío se usa el plazo normal (5 días hábiles).'],
    ['Registro_HC', 'Folios_estimados', CONFIG.quienSgd, 'Cantidad del recibo, si se tiene. Las entidades no tienen recibo: se deja vacío.'],
    ['Registro_HC', 'Fecha_pago_recibo', CONFIG.quienSgd, 'Fecha del recibo de pago (dd/mm/aaaa), del mismo recibo que da los folios. Es solo el día en que el solicitante pagó: puede entregar su solicitud después. Las entidades no tienen recibo: se deja vacío. No cambia el plazo.'],
    ['Registro_HC', 'Fecha_sello_recepcion', CONFIG.quienSgd, 'Fecha del sello de recepción de la solicitud (dd/mm/aaaa): el día en que se recibió el expediente físico. No es la fecha escrita a mano arriba, que la pone el solicitante y puede ser la del pago. No puede ser posterior al ingreso al hospital; si es anterior al pago, la celda se pinta de amarillo para revisarla. Entidades: vacío. No cambia el plazo.'],
    ['Registro_HC', 'Tipo_trabajo', 'Quien arma', 'Digitalización completa: la HC no tenía PDF. Actualización: ya había PDF y se agregan las atenciones posteriores al último escaneo. Solo hoja de control: ya digitalizada, sin atenciones nuevas; solo se actualiza la contraportada. Solo envío (ya firmada): ya está completa y firmada, no se toca nada; solo se registra el envío (basta con la fecha de envío). Retrabajo: corregir una HC ya entregada.'],
    ['Registro_HC', 'N_HC', 'Quien arma', `Número de historia clínica. Si viene en el trámite, ${CONFIG.quienSgd} puede adelantarlo.`],
    ['Registro_HC', 'Armado_por', 'Quien arma', 'Quien tiene la HC ahora. Al tomar una HC "En cola", pon tu nombre. Si se la pasas a otra persona, cambia el nombre.'],
    ['Registro_HC', 'Folios_finales', 'Quien arma', 'Último folio de la copia (el total). Ej.: estaba foliada hasta 60, se agregan 20 → 80.'],
    ['Registro_HC', 'Folios_previos', 'Quien arma', 'Solo en Actualización: último folio que ya tenía (en el ejemplo, 60). Con esto se calculan los folios trabajados (20).'],
    ['Registro_HC', 'Tipo_hojas', 'Quien arma', 'Normal: hojas uniformes. Mixta: tamaños o caras distintas. Difícil: necesita vidrio, tiene cinta o está maltratada.'],
    ['Registro_HC', 'Fecha_hora_entrega_firma', 'Quien arma', `Cuando se entrega el PDF a ${CONFIG.quienFirma} para la firma.`],
    ['Registro_HC', 'Fecha_hora_PDF_firmado', CONFIG.quienFirma, 'Cuando el PDF queda firmado. No se puede llenar sin la fecha de entrega a firma.'],
    ['Registro_HC', 'Fecha_hora_envio', CONFIG.quienFirma, 'Cuando se envía la copia al solicitante. Con esto el trámite queda "Enviada".'],
    ['Registro_HC', 'Folios_trabajados / Min_por_folio', 'Automático', 'Folios_finales − Folios_previos. Los minutos por folio solo se calculan en Digitalización completa y Actualización.'],
    ['Registro_HC', 'Dia_1_plazo / Dias_habiles / Plazo_aplicable / En_plazo', 'Automático', 'Días hábiles (lunes a viernes, sin feriados) desde el día 1 (según el ingreso al hospital) hasta el envío, contando ambos días; si aún no se envía, hasta hoy. Plazo_aplicable es el del oficio o, si no hay, 5. Semáforo de pendientes: verde con tiempo, ámbar en los 2 últimos días del plazo, rojo si ya se pasó.'],
    ['Registro_HC', 'Estado', 'Automático', 'En cola → Asignada → En proceso → En firma → Firmada → Enviada.'],
    ['Registro_HC', 'Prioritario', 'Automático', 'Sí cuando Prioridad tiene algo.'],
    ['Registro_HC', 'Dias_cola / armado / firma / envio', 'Automático', 'Días hábiles que pasaron en cada tramo (0 = el mismo día).'],
    ['Registro_HC', 'Dias_esperando_firma_envio', 'Automático', `Mientras la HC espera a ${CONFIG.quienFirma}: días hábiles desde la entrega a firma (si falta firmar) o desde la firma (si falta enviar). Se vacía al registrar el envío. Lo usa el panel Firma y envío del Tablero.`],
    ['Registro_HC', 'Dias_desde_recepcion', 'Automático', 'Días hábiles desde el sello de recepción hasta el envío o, si aún no se envía, hasta hoy (0 = hoy). Si falta el sello, desde el pago; si no hay recibo (entidades), desde el ingreso al hospital o la llegada a la unidad. El panel En cola del Tablero lo muestra y pone primero a quien lleva más días. No cambia el plazo.'],
    ['Registro_HC', 'Dias_sello_a_ingreso', 'Automático', 'Del sello al ingreso: días hábiles entre el sello de recepción y el registro en el sistema (el ingreso al hospital; si falta, la llegada a la unidad). 0 = el mismo día. Vacío si falta el sello. No entra en el plazo.'],
    ['Registro_HC', 'Dias_pago_a_sello', 'Automático', 'Del pago al sello: días hábiles entre el pago del recibo y el sello de recepción. 0 = el mismo día. Vacío si falta el recibo o el sello.'],
    ['Registro_HC', 'Pendiente_antiguo / Cuenta_para_ritmo', 'Automático', 'Separan la bandeja antigua del plazo, y lo que no es digitalización completa ni actualización del cálculo de minutos por folio.'],
    ['Bloques_tiempo', '(una fila por HC, etapa y día)', 'Quien trabaja la etapa', 'Al empezar una etapa: fecha, código, etapa y hora de inicio. Al terminarla o al irte: hora de fin. Si al día siguiente sigues, es una fila nueva.'],
    ['Bloques_tiempo', 'Min_pausa / Motivo_pausa', 'Quien trabaja la etapa', 'Pausas cortas (menos de 30 min) dentro de la misma fila, con su motivo. Si cambias a otra HC o paras más de 30 min, cierra la fila y abre otra cuando vuelvas.'],
    ['Bloques_tiempo', 'Etapa', '—', 'Ordenamiento (orden físico) · Impresion_sistema (revisar e imprimir atenciones faltantes) · Foliado · Escaneo · Revision_correccion_PDF (revisar, unir, rotar, quitar duplicados, comprimir; también la revisión antes de la firma) · Registro_final (registrar, actualizar la hoja de control y entregar a firma) · Retrabajo (corregir una HC ya entregada).'],
    ['Bloques_tiempo', 'Minutos y columnas grises', 'Automático', 'Minutos = fin − inicio − pausa. N_HC (verificar) y Paciente (verificar) muestran la HC y el paciente del código elegido, para comprobar que es la fila correcta (útil cuando una HC pasa de una persona a otra: se busca por paciente).'],
    ['Consulta', 'Casilla amarilla', 'Cualquiera (ventanilla)', 'Escribe apellidos y/o nombres (en cualquier orden, sin importar tildes), el N° de HC, el final del expediente o el código CP26. Muestra hasta 10 HC, de la más reciente: estado, una frase con la situación (en cola, vencida, etapa en que va y quién la tiene, en firma, enviada y cuándo), la fecha en que vence el plazo y los días que quedan (negativos = vencida). Solo se escribe en la casilla.'],
    ['Tablero', '—', 'Automático', `Cuatro listas que se actualizan solas, en el orden en que avanza una HC: Prioritarios pendientes (qué tomar primero), En trabajo ahora (quién tiene cada HC), Firma y envío (lo que espera a ${CONFIG.quienFirma}: por firmar o por enviar) y En cola (nadie la ha tomado; la de arriba es la siguiente: primero los prioritarios y, entre iguales, el del sello de recepción más antiguo). Prioritarios muestra los días transcurridos del plazo (casi todos son entidades, sin recibo) y se ordena por los días que quedan, con Auditoría dengue primero. No cuenta ni compara cuántas HC tiene cada persona.`],
    ['Resumen / Resumen_semanal / Dashboard', '—', 'Automático', 'Solo totales del equipo, por etapa, por tipo de hoja, por tipo de trabajo y por tipo de trámite (prioritario o no).'],
    ['Dashboard', 'Folios por hora del equipo', 'Automático', 'Folios trabajados ÷ horas de todas las etapas, de las mismas HC: entregadas a firma, con folios trabajados y con tiempo registrado en Bloques_tiempo. Una HC sin minutos no suma folios, y las horas de HC aún no entregadas tampoco cuentan. En Resumen_semanal se usa el mismo criterio, por la semana de entrega a firma.'],
    ['Resumen', 'Días hábiles por tramo', 'Automático', '8 de cada 10 trámites nuevos tardan hasta ese número de días (percentil 80). Al lado están las medianas, que casi siempre son 0, y el número de casos: con pocos casos, un valor extremo lo distorsiona.'],
    ['Dashboard', 'Vencen hoy o el siguiente día hábil', 'Automático', 'Trámites sin enviar a los que les queda un día hábil o menos (Plazo_aplicable − Dias_habiles ≤ 1): 0 = vence hoy, 1 = vence el siguiente día hábil, negativo = ya venció.'],
    ['Dashboard', 'Sin enviar / Dónde están los pendientes', 'Automático', 'Trámites con Estado distinto de Enviada, repartidos como en Inicio: En cola, En trabajo (Asignada y En proceso) y Firma y envío (En firma y Firmada). Las tres barras suman Sin enviar.'],
    ['Dashboard', 'Por armar', 'Automático', 'Horas: Folios_estimados de las HC En cola, Asignada y En proceso × minutos por folio del equipo. Es orientativa: las que están en proceso cuentan todos sus folios y las que no tienen folios no suman (debajo se ve cuántas son).'],
    ['Dashboard', 'Sello → envío', 'Automático', 'Días hábiles desde el sello de recepción hasta el envío (Dias_desde_recepcion), solo de los trámites nuevos enviados con sello (sin pendientes antiguos). 0 = el mismo día; no es la cuenta del plazo (Dias_habiles), donde el primer día es 1.'],
    ['Dashboard', 'Dónde se demoraron las enviadas fuera de plazo', 'Automático', 'Trámites nuevos enviados después de su plazo: mediana de días hábiles en cada tramo (cola, armado, firma, envío) y, entre paréntesis, los casos que tienen el dato. Con pocos casos, tomarlo como referencia.'],
    ['Listas', '—', CONFIG.quienSgd, 'Listas desplegables, feriados y parámetros (hora de corte, plazo normal, inicio del sistema). Para agregar una etapa, escríbela al final de Etapa e indica en Cuenta_en_armado si suma al tiempo de armado.'],
  ];
  sh.getRange(1, 1, filas.length, 4).setValues(filas).setWrap(true).setVerticalAlignment('top');
  encabezado(sh, 4);
  sh.setColumnWidth(1, 150); sh.setColumnWidth(2, 230); sh.setColumnWidth(3, 130); sh.setColumnWidth(4, 650);
}

// ---------- Línea_base: se llena después con el estudio anterior, sin nombres ----------
function crearLineaBase(ss) {
  const sh = ss.insertSheet('Línea_base');
  sh.getRange('A1').setValue('Línea base del estudio anterior (OBS). Se llena cuando estén completas las fechas pendientes: solo totales y valores por etapa, sin nombres ni datos por persona.')
    .setWrap(true).setFontStyle('italic');
  sh.setColumnWidth(1, 700);
  const p = sh.protect().setDescription('Línea base: solo lectura');
  p.removeEditors(p.getEditors());
  if (p.canDomainEdit()) p.setDomainEdit(false);
}

// ---------- Tablero: los paneles del día, en el orden en que avanza una HC ----------
// [clave, título, color del título, fondo de la cabecera, letra de la cabecera, máximo de filas]
const PANELES = [
  ['prio', 'Prioritarios pendientes', '#c55a11', '#fce5cd', '#7f3f00', 12],
  ['trab', 'En trabajo ahora', '#2e75b6', '#d9e2f3', '#1f4e79', 20],
  ['firma', `Firma y envío (${CONFIG.quienFirma})`, '#674ea7', '#e6e0f3', '#351c75', 12],
  ['cola', 'En cola (nadie la ha tomado)', '#5f6b6d', '#e8eaeb', '#3c4043', 30],
];
const colReg = x => `Registro_HC!$${x}$2:$${x}$${nHC}`;

// Fila del título de cada panel en Tablero. Cada panel: título, subtítulo, cabecera, filas, aviso y un espacio.
function filasPaneles() {
  const ini = {};
  let r = 3;
  PANELES.forEach(p => { ini[p[0]] = r; r += 3 + p[5] + 2; });
  return ini;
}

// Cuántas HC hay en cada panel (también se muestran en Inicio)
function conteosPaneles() {
  const c = colReg;
  return {
    prio: `SUMPRODUCT((${c('AF')}="Sí")*(1-ISNUMBER(${c('T')})))`,
    trab: `SUMPRODUCT((${c('AE')}="Asignada")+(${c('AE')}="En proceso"))`,
    firma: `SUMPRODUCT((${c('AE')}="En firma")+(${c('AE')}="Firmada"))`,
    cola: `COUNTIF(${c('AE')},"En cola")`,
  };
}

function crearTablero(ss) {
  const sh = ss.insertSheet('Tablero');
  sh.setHiddenGridlines(true);
  // A margen · B Código · C Paciente · D N° HC · E Prioridad · F..H según el panel · I Días que quedan
  [15, 85, 265, 70, 125, 95, 125, 100, 85].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  const c = colReg, n = conteosPaneles(), ini = filasPaneles();
  const ultima = ini.cola + 3 + PANELES[3][5] + 1;
  sh.setRowHeights(1, ultima, 26);
  sh.setRowHeight(1, 34);
  sh.getRange('C1:I1').merge().setValue('Tablero del día · copias de HC')
    .setFontSize(14).setFontWeight('bold').setFontColor('#1f4e79').setVerticalAlignment('middle');
  sh.setFrozenRows(1); // B1 lleva el enlace a Inicio (lo pone crearInicio, que se crea después)

  const quedan = `IF(ISNUMBER(${c('AB')}),${c('AC')}-${c('AB')},"")`;
  const base = `${c('A')},${c('E')},${c('M')},${c('G')}`; // Código, Paciente, N° HC, Prioridad
  // Lo tiene: en firma o firmada la tiene quien firma (hasta el envío); si hay minutos registrados (En proceso)
  // pero nadie puso su nombre en Armado_por, avisa
  const tiene = `IF((${c('AE')}="En firma")+(${c('AE')}="Firmada"),"${CONFIG.quienFirma}",` +
    `IF((${c('N')}="")*(${c('AE')}="En proceso"),"(sin nombre)",${c('N')}))`;
  // Ordena las filas filtradas: claves = [[columna, ascendente], ...]; 'prio' = prioritarios primero.
  // Se ordena por número de columna (funciona aunque quede una sola fila). La columna 9 (2 = auditoría dengue, 1 = otro prioritario) solo sirve
  // para ordenar: ARRAY_CONSTRAIN se queda con las 8 primeras y corta en el máximo del panel.
  const ordenado = (datos, cond, claves, max, vacio) =>
    `=IFERROR(ARRAYFORMULA(ARRAY_CONSTRAIN(SORT(FILTER({${datos},IF(${c('G')}="${DENGUE}",2,IF(${c('G')}<>"",1,0))},${cond}),` +
    claves.map(([col, asc]) => col === 'prio' ? '9,FALSE' : `${col},${asc ? 'TRUE' : 'FALSE'}`).join(',') +
    `),${max},8)),"${vacio}")`;
  const enFirma = `(${c('AE')}="En firma")+(${c('AE')}="Firmada")`;
  const def = {
    prio: {
      sub: `="Se toman primero · "&${n.prio}&" pendientes · días negativos = plazo vencido"`,
      cab: ['Estado', 'Lo tiene', 'Días transcurridos'],
      // Casi todos son entidades (sin recibo): días hábiles del plazo. Primero el de menos días que quedan; si empatan, el de más días transcurridos
      f: ordenado(`${base},${c('AE')},${tiene},${c('AB')},${quedan}`, `${c('AF')}="Sí",NOT(ISNUMBER(${c('T')}))`,
        [['prio'], [8, true], [7, false]], PANELES[0][5], 'No hay prioritarios pendientes'),
    },
    trab: {
      sub: `="Asignadas o en proceso · "&${n.trab}&" HC · ordenadas por quien la tiene"`,
      cab: ['Estado', 'Lo tiene', 'Días transcurridos'],
      f: ordenado(`${base},${c('AE')},${tiene},${c('AB')},${quedan}`, `(${c('AE')}="Asignada")+(${c('AE')}="En proceso")`,
        [[6, true], [8, true]], PANELES[1][5], 'Nadie tiene HC asignadas ahora'),
    },
    firma: {
      sub: `="Para ${CONFIG.quienFirma} · "&${n.firma}&" HC · primero las prioritarias y las de menos días"`,
      cab: ['Etapa', 'Entregada / firmada', 'Días esperando'],
      // Días esperando sale de la columna automática AM de Registro_HC (NETWORKDAYS no funciona fila por fila dentro de un arreglo)
      f: ordenado(`${base},IF(${c('AE')}="En firma","Por firmar","Por enviar"),IF(${c('AE')}="En firma",${c('R')},${c('S')}),` +
        `${c('AM')},${quedan}`, enFirma, [['prio'], [8, true], [7, false]], PANELES[2][5], 'No hay HC esperando firma ni envío'),
      fecha: true,
    },
    cola: {
      sub: `="Nadie la ha tomado · "&${n.cola}&" HC · la de arriba es la siguiente"`,
      cab: ['Folios estimados', 'Ingreso al hospital', 'Días desde la recepción'],
      // Prioritarios primero; dentro de cada grupo, el del sello de recepción más antiguo (sin sello: desde el pago; entidades: desde su ingreso)
      f: ordenado(`${base},${c('I')},IF(ISNUMBER(${c('C')}),${c('C')},${c('D')}),${c('AO')},${quedan}`, `${c('AE')}="En cola"`,
        [['prio'], [7, false], [8, true]], PANELES[3][5], 'No hay HC en cola'),
      fecha: true,
    },
  };

  const datos = [];
  PANELES.forEach(([k, titulo, color, fondo, letra, max]) => {
    const r = ini[k], d = def[k], desde = r + 3, hasta = r + 2 + max;
    sh.setRowHeight(r, 36);
    sh.getRange(r, 2, 1, 8).merge().setValue(titulo)
      .setFontSize(14).setFontWeight('bold').setFontColor('#ffffff').setBackground(color)
      .setHorizontalAlignment('center').setVerticalAlignment('middle');
    sh.getRange(r + 1, 2, 1, 8).merge().setFormula(d.sub)
      .setFontColor(color).setFontStyle('italic').setHorizontalAlignment('center').setVerticalAlignment('middle');
    sh.getRange(r + 2, 2, 1, 8).setValues([['Código', 'Paciente', 'N° HC', 'Prioridad', ...d.cab, 'Días que quedan']])
      .setFontWeight('bold').setBackground(fondo).setFontColor(letra).setWrap(true)
      .setHorizontalAlignment('center').setVerticalAlignment('middle');
    sh.setRowHeight(r + 2, 34);
    sh.getRange(desde, 2).setFormula(d.f);
    sh.getRange(`B${desde}:I${hasta}`).setFontSize(10).setVerticalAlignment('middle')
      .setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);
    sh.getRange(`D${desde}:I${hasta}`).setHorizontalAlignment('center');
    sh.getRange(`I${desde}:I${hasta}`).setFontWeight('bold');
    if (d.fecha) sh.getRange(`G${desde}:G${hasta}`).setNumberFormat('dd/mm hh:mm');
    sh.getRange(hasta + 1, 2, 1, 8).merge()
      .setFormula(`=IF(${n[k]}>${max},"… y "&(${n[k]}-${max})&" más: ver Registro_HC","")`)
      .setFontColor('#990000').setFontSize(9).setHorizontalAlignment('center');
    datos.push([desde, hasta]);
  });

  // Semáforo de los días que quedan y filas alternas, en todos los paneles.
  // Con varios rangos, Sheets toma la fórmula relativa a la primera celda del primer rango.
  const p = datos[0][0];
  const rangos = (de, a) => datos.map(([d, h]) => sh.getRange(`${de}${d}:${a}${h}`));
  const cf = (f, de, a, fondo, letra) => {
    const b = SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(f).setBackground(fondo).setRanges(rangos(de, a));
    return (letra ? b.setFontColor(letra) : b).build();
  };
  sh.setConditionalFormatRules([
    cf(`=AND(ISNUMBER($I${p}),$I${p}<0)`, 'I', 'I', '#f4c7c3', '#990000'),
    cf(`=AND(ISNUMBER($I${p}),$I${p}<=1)`, 'I', 'I', '#fce8b2', '#7f6000'),
    cf(`=ISNUMBER($I${p})`, 'I', 'I', '#d9ead3', '#274e13'),
    cf(`=$G${p}="(sin nombre)"`, 'G', 'G', '#f4c7c3', '#990000'),
    cf(`=AND($B${p}<>"",ISEVEN(ROW()))`, 'B', 'H', '#f3f6fa'),
  ]);
}

// ---------- Consulta: búsqueda para ventanilla (por apellidos y nombres, N° de HC, expediente o código CP26) ----------
const MAX_CONSULTA = 10;

// Texto en minúsculas y sin tildes (para buscar "munoz" y encontrar MUÑOZ)
const sinTildes = t => [['[ÁáÀà]', 'a'], ['[ÉéÈè]', 'e'], ['[ÍíÌì]', 'i'], ['[ÓóÒò]', 'o'], ['[ÚúÙùÜü]', 'u'], ['[Ññ]', 'n']]
  .reduce((f, [de, a]) => `REGEXREPLACE(${f},"${de}","${a}")`, `LOWER(TO_TEXT(${t}))`);

// Fórmula que da VERDADERO por cada fila de Registro_HC que coincide con lo buscado en Consulta!C3.
// Solo números: N° de HC exacto o el final del expediente. "cp26…": código. Si no: todas las palabras dentro del paciente.
function coincidenciasConsulta() {
  const c = colReg;
  return `MAP(${c('A')},${c('B')},${c('E')},${c('M')},LAMBDA(cod,ex,pac,hc,IF(cod="",FALSE,` +
    `IF(REGEXMATCH(qn,"^\\d+$"),OR(TO_TEXT(hc)=qn,RIGHT(TO_TEXT(ex),LEN(qn))=qn),` +
    `IF(REGEXMATCH(qn,"^cp26"),ISNUMBER(SEARCH(qn,cod)),` +
    `SUMPRODUCT(--ISNUMBER(SEARCH(w,${sinTildes('pac')})))=COLUMNS(w))))))`;
}

function crearConsulta(ss) {
  const sh = ss.insertSheet('Consulta');
  sh.setHiddenGridlines(true);
  // A margen · B Paciente · C N° HC · D Expediente · E Ingresó · F Estado · G Situación · H Etapa · I Lo tiene · J Vence el · K Días
  [15, 220, 70, 120, 90, 80, 330, 120, 80, 80, 55].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  sh.setRowHeight(1, 10);
  sh.setRowHeight(2, 40);
  sh.setRowHeight(3, 40);
  sh.setRowHeight(4, 24);
  sh.setRowHeight(5, 10);
  sh.setRowHeight(6, 32);
  sh.setRowHeights(7, MAX_CONSULTA, 48);

  sh.getRange('B2:K2').merge().setValue('Consulta de HC · ventanilla')
    .setFontSize(16).setFontWeight('bold').setFontColor('#ffffff').setBackground('#674ea7')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sh.getRange('B3').setValue('Buscar:').setFontSize(13).setFontWeight('bold').setFontColor('#351c75')
    .setHorizontalAlignment('right').setVerticalAlignment('middle');
  sh.getRange('C3:F3').merge().setBackground('#fff2cc').setFontSize(13).setVerticalAlignment('middle')
    .setBorder(true, true, true, true, false, false, '#674ea7', SpreadsheetApp.BorderStyle.SOLID_MEDIUM)
    .setNote('Escribe apellidos y/o nombres (en cualquier orden, sin importar tildes), el N° de HC, el final del expediente o el código CP26. Para una nueva búsqueda, borra y escribe de nuevo.');
  sh.getRange('G3:K3').merge()
    .setValue('Ej.: "perez ramos" · "garcia" · 123456 (N° HC) · 0042 (final del expediente) · CP26-0000')
    .setFontColor('#7f7f7f').setFontStyle('italic').setFontSize(9).setVerticalAlignment('middle').setWrap(true);

  const c = colReg, b = x => `Bloques_tiempo!$${x}$2:$${x}$${nBL}`;
  const q = `qn,TRIM(${sinTildes('$C$3')}),w,SPLIT(qn," ")`;
  sh.getRange('B4:K4').merge()
    .setFormula(`=IF(TRIM($C$3)="","Escribe en la casilla amarilla y presiona Enter",` +
      `LET(${q},num,COUNTIF(${coincidenciasConsulta()},TRUE),` +
      `IF(num=0,"No se encontró ninguna HC con ese dato",num&IF(num=1," HC encontrada"," HC encontradas")&IF(num>${MAX_CONSULTA},` +
      `" (se muestran las ${MAX_CONSULTA} más recientes: escribe más datos para afinar)",""))))`)
    .setFontColor('#351c75').setFontStyle('italic').setVerticalAlignment('middle');

  sh.getRange('B6:K6').setValues([['Paciente', 'N° HC', 'Expediente', 'Ingresó', 'Estado', 'Situación',
    'Etapa actual', 'Lo tiene', 'Vence el', 'Días que quedan']])
    .setFontWeight('bold').setBackground('#e6e0f3').setFontColor('#351c75').setWrap(true)
    .setHorizontalAlignment('center').setVerticalAlignment('middle');

  // Columnas de la selección (t): 1 cod · 2 exp · 3 pac · 4 hc · 5 ingreso · 6 llegada · 7 estado · 8 armador
  // 9 día 1 · 10 días transcurridos · 11 plazo · 12 entrega a firma · 13 firmado · 14 envío · 15 en plazo
  const col = n => `CHOOSECOLS(tt,${n})`;
  const fecha = x => `TEXT(${x},"dd/mm hh:mm")`;
  const situacion =
    `MAP(${col(7)},${col(10)},${col(11)},${col(12)},${col(13)},${col(14)},${col(15)},${col(8)},et,etf,ven,` +
    `LAMBDA(est,dh,pl,pe,fi,en,ep,arm,eta,etaf,vn,LET(` +
    `txp,IF(NOT(ISNUMBER(dh)),"",IF(dh>pl," VENCIDA hace "&(dh-pl)&IF(dh-pl=1," día hábil"," días hábiles")&" (venció el "&TEXT(vn,"dd/mm")&").",` +
    `IF(dh=pl," Vence HOY ("&TEXT(vn,"dd/mm")&").",` +
    `" Quedan "&(pl-dh)&IF(pl-dh=1," día hábil"," días hábiles")&"; vence el "&TEXT(vn,"dd/mm")&"."))),` +
    `IFS(est="Enviada","Enviada el "&${fecha('en')}&IF(ep="Sí",", en plazo.",", fuera de plazo."),` +
    `est="Firmada","Firmada el "&${fecha('fi')}&"; falta enviar."&txp,` +
    `est="En firma","Lista: entregada a firma el "&${fecha('pe')}&"."&txp,` +
    `est="En proceso","Se está trabajando"&IF(eta<>""," · etapa "&eta&" (último registro "&${fecha('etaf')}&")","")&IF(arm<>""," · la tiene "&arm,"")&"."&txp,` +
    `est="Asignada","Asignada a "&arm&", aún no se empieza."&txp,` +
    `est="En cola",IF(AND(ISNUMBER(dh),dh>pl),"Aún no se empieza y está"&txp&" Conviene darle prioridad.","Aún no se empieza a trabajar (en cola)."&txp),` +
    `TRUE,est))))`;
  sh.getRange('B7').setFormula(
    `=IF(TRIM($C$3)="","",IFERROR(LET(${q},` +
    `m,${coincidenciasConsulta()},` +
    `tt,ARRAY_CONSTRAIN(SORT(FILTER({${c('A')},${c('B')},${c('E')},${c('M')},${c('C')},${c('D')},${c('AE')},${c('N')},` +
    `${c('AA')},${c('AB')},${c('AC')},${c('R')},${c('S')},${c('T')},${c('AD')}},m),6,FALSE),${MAX_CONSULTA},15),` +
    // Última etapa registrada en Bloques_tiempo para cada código, y cuándo
    `etf,MAP(${col(1)},LAMBDA(k,IFERROR(INDEX(SORT(FILTER({ARRAYFORMULA(${b('A')}+${b('E')}),${b('D')}},${b('B')}=k),1,FALSE),1,1),""))),` +
    `et,MAP(${col(1)},LAMBDA(k,IFERROR(INDEX(SORT(FILTER({ARRAYFORMULA(${b('A')}+${b('E')}),${b('D')}},${b('B')}=k),1,FALSE),1,2),""))),` +
    `ven,MAP(${col(9)},${col(11)},LAMBDA(d,p,IF(ISNUMBER(d),WORKDAY(d,p-1,Feriados),""))),` +
    `HSTACK(${col(3)},${col(4)},${col(2)},MAP(${col(5)},${col(6)},LAMBDA(a,d,IF(ISNUMBER(a),a,d))),${col(7)},${situacion},` +
    `et,${col(8)},ven,MAP(${col(7)},${col(10)},${col(11)},LAMBDA(es,d,p,IF(OR(es="Enviada",NOT(ISNUMBER(d))),"",p-d))))),""))`);

  const fin = 6 + MAX_CONSULTA;
  sh.getRange(`B7:K${fin}`).setVerticalAlignment('middle').setFontSize(10).setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);
  sh.getRange(`G7:G${fin}`).setWrap(true);
  sh.getRange(`C7:F${fin}`).setHorizontalAlignment('center');
  sh.getRange(`H7:K${fin}`).setHorizontalAlignment('center');
  sh.getRange(`E7:E${fin}`).setNumberFormat('dd/mm hh:mm');
  sh.getRange(`J7:J${fin}`).setNumberFormat('dd/mm/yyyy');
  sh.getRange(`K7:K${fin}`).setNumberFormat('0').setFontWeight('bold');

  // Color de cada fila según su situación
  const cf = (f, fondo, letra) => SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied(f)
    .setBackground(fondo).setFontColor(letra).setRanges([sh.getRange(`B7:K${fin}`)]).build();
  sh.setConditionalFormatRules([
    cf('=AND($B7<>"",$F7="Enviada")', '#eeeeee', '#595959'),
    cf('=AND($B7<>"",ISNUMBER($K7),$K7<0)', '#f4c7c3', '#990000'),
    cf('=AND($B7<>"",ISNUMBER($K7),$K7<=1)', '#fce8b2', '#7f6000'),
    cf('=$B7<>""', '#d9ead3', '#274e13'),
  ]);

  // Los permisos (quién puede escribir en la casilla) los pone aplicarPermisos
}

// ---------- Inicio: menú a la izquierda y cuatro indicadores que llevan al Tablero ----------
// Pensado para monitores de 1366 px: todo cabe en ~1000 px.
function crearInicio(ss) {
  const sh = ss.insertSheet('Inicio');
  sh.setHiddenGridlines(true);
  // A margen · B botón · C descripción · D separación · E..H indicadores
  [15, 150, 190, 25, 150, 150, 150, 150].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  sh.setRowHeight(1, 10);
  sh.setRowHeight(2, 46);
  sh.setRowHeights(3, 15, 28);

  sh.getRange('B2:C2').merge().setValue('Copias de HC')
    .setFontSize(18).setFontWeight('bold').setFontColor('#ffffff').setBackground('#1f4e79')
    .setVerticalAlignment('middle').setHorizontalAlignment('center');
  sh.getRange('B3:C3').merge().setValue('Registros Médicos · 2026 · v' + VERSION)
    .setFontColor('#1f4e79').setFontStyle('italic').setHorizontalAlignment('center').setVerticalAlignment('middle');

  const gid = n => `#gid=${ss.getSheetByName(n).getSheetId()}`;
  const botones = [
    ['Guía de registro', GUIA_URL, 'Léela antes de empezar', '#188038'],
    ['Tablero del día', gid('Tablero'), 'Prioritarios, en trabajo, firma y envío, en cola', '#1f4e79'],
    ['Consulta de HC', gid('Consulta'), 'Ventanilla: buscar por nombre, N° de HC o expediente', '#674ea7'],
    ['Registro de HC', gid('Registro_HC'), 'Al llegar, al tomar la HC, al entregarla a firma y al enviarla', '#2e75b6'],
    ['Bloques de tiempo', gid('Bloques_tiempo'), 'Al empezar y al terminar cada etapa', '#2e75b6'],
    ['Dashboard', gid('Dashboard'), 'Indicadores y gráficos del equipo', '#c55a11'],
    ['Leyenda', gid('Leyenda'), 'Qué significa cada columna', '#595959'],
    ['Versiones', gid('Versiones'), 'Qué cambió en cada versión', '#595959'],
  ].filter(b => b[1]);
  sh.getRange('B4:C4').setValues([['Ir a', 'Cuándo']]).setFontWeight('bold').setFontColor('#1f4e79')
    .setBackground('#d9e2f3').setVerticalAlignment('middle');
  botones.forEach(([texto, url, desc, color], i) => {
    const r = 5 + i;
    sh.getRange(r, 2).setFormula(`=HYPERLINK("${url}","${texto}")`)
      .setBackground(color).setFontColor('#ffffff').setFontWeight('bold').setFontSize(11).setFontLine('none')
      .setHorizontalAlignment('center').setVerticalAlignment('middle')
      .setBorder(true, true, true, true, false, false, '#ffffff', SpreadsheetApp.BorderStyle.SOLID_THICK);
    sh.getRange(r, 3).setValue(desc).setFontColor('#404040').setFontSize(9).setWrap(true)
      .setVerticalAlignment('middle').setBackground('#f3f6fa')
      .setBorder(true, false, true, false, false, false, '#ffffff', SpreadsheetApp.BorderStyle.SOLID_THICK);
  });
  sh.getRange(6 + botones.length, 2, 2, 2).merge()
    .setValue('Anota la hora en el momento · escribe solo en celdas blancas · no ordenes ni borres filas')
    .setFontSize(9).setFontColor('#7f7f7f').setHorizontalAlignment('center').setVerticalAlignment('top').setWrap(true);

  // Indicadores: cuántas HC hay en cada panel; el número lleva al panel en el Tablero
  const tab = ss.getSheetByName('Tablero');
  const n = conteosPaneles(), ini = filasPaneles();
  sh.getRange('E2:H2').merge().setValue('Hoy').setFontSize(16).setFontWeight('bold').setFontColor('#1f4e79')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  sh.getRange('E3:H3').merge().setValue('Haz clic en un número para ver la lista')
    .setFontColor('#7f7f7f').setFontStyle('italic').setHorizontalAlignment('center').setVerticalAlignment('middle');
  PANELES.forEach(([k, titulo, color], i) => {
    const col = 5 + i;
    sh.getRange(4, col).setValue(titulo).setFontWeight('bold').setFontColor('#ffffff').setBackground(color)
      .setFontSize(10).setWrap(true).setHorizontalAlignment('center').setVerticalAlignment('middle');
    sh.getRange(5, col, 2, 1).merge()
      .setFormula(`=HYPERLINK("#gid=${tab.getSheetId()}&range=B${ini[k]}",${n[k]})`)
      .setFontSize(28).setFontWeight('bold').setFontColor(color).setFontLine('none').setBackground('#f3f6fa')
      .setHorizontalAlignment('center').setVerticalAlignment('middle');
    sh.getRange(4, col, 3, 1).setBorder(true, true, true, true, false, false, '#ffffff', SpreadsheetApp.BorderStyle.SOLID_THICK);
  });
  sh.setRowHeight(4, 40);

  // Enlace de vuelta desde el Tablero
  tab.getRange('B1').setFormula(`=HYPERLINK("${gid('Inicio')}","← Inicio")`)
    .setFontWeight('bold').setFontColor('#1f4e79').setVerticalAlignment('middle');
  SpreadsheetApp.getActive().setActiveSheet(sh);
}

// ---------- Ayudas ----------
// Hoja Versiones desde VERSIONES. "Al actualizar" y "Requiere" van solo en la primera fila de cada versión.
function crearVersiones(ss) {
  const sh = ss.insertSheet('Versiones');
  sh.setHiddenGridlines(true); // la hoja se recrea en cada actualizarDiseno: sin esto vuelven las cuadrículas
  const fecha = f => f.split('-').reverse().join('/');
  const filas = [['Versión', 'Fecha', 'Tipo', 'Cambio', 'Al actualizar', 'Requiere']];
  VERSIONES.forEach(v => v.cambios.forEach(([tipo, cambio], i) =>
    filas.push([v.version, fecha(v.fecha), tipo, cambio, i ? '' : v.hacer, i ? '' : v.requiere])));
  sh.getRange(1, 1, filas.length, 6).setNumberFormat('@').setValues(filas).setWrap(true).setVerticalAlignment('top');
  encabezado(sh, 6);
  [70, 85, 85, 560, 260, 240].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  let r = 2; // línea entre versiones
  VERSIONES.forEach(v => {
    sh.getRange(r, 1, 1, 6).setBorder(true, null, null, null, null, null, '#1f4e79', SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
    sh.getRange(r, 1).setFontWeight('bold');
    r += v.cambios.length;
  });
}

function encabezado(sh, n) {
  sh.getRange(1, 1, 1, n).setFontWeight('bold').setBackground('#d9e2f3').setWrap(true);
  sh.setFrozenRows(1);
}

// Escribe cada fórmula en la fila 2, la copia hacia abajo, pinta la columna de gris y la protege (solo advertencia).
function rellenarFormulas(sh, formulas, filas) {
  Object.keys(formulas).forEach(col => {
    sh.getRange(`${col}2`).setFormula(formulas[col]);
    sh.getRange(`${col}2`).copyTo(sh.getRange(`${col}3:${col}${filas + 1}`), SpreadsheetApp.CopyPasteType.PASTE_FORMULA, false);
    const rango = sh.getRange(`${col}2:${col}${filas + 1}`);
    rango.setBackground('#eeeeee');
    rango.protect().setWarningOnly(true).setDescription('Columna automática');
  });
}
