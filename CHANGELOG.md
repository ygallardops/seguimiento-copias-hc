# Cambios

Generado por `node generar_changelog.js` desde la lista `VERSIONES` de [`src/Codigo.gs`](src/Codigo.gs), la misma que llena la hoja Versiones del libro: no se edita a mano. Formato: [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Versiones: [versionado semántico](https://semver.org/lang/es/), con el criterio del [README](README.md#versiones).

## [3.3.2] - 2026-12-18

### Corregido

- Auditoría dengue: el % enviadas en plazo cuenta solo las HC que tienen fecha del pedido (como el indicador general).

**Al actualizar:** Pegar el script y ejecutar actualizarDiseno.

## [3.3.1] - 2026-12-18

### Corregido

- Resumen, Auditoría dengue: "Expedientes enviados" marcaba 1 cuando aún no había ninguno.

**Al actualizar:** Pegar el script y ejecutar actualizarDiseno.

## [3.3.0] - 2026-12-18

### Agregado

- Prioridad "Auditoría dengue" para los pedidos de copias por correo (una fila por HC). Salen primero en el Tablero.
- Resumen: bloque Auditoría dengue (pedidas, enviadas, en plazo, mediana y por oficina). Resumen_semanal: columnas O y P.
- Dashboard: sección Auditoría dengue con dos tarjetas y el gráfico semanal de pedidas y enviadas.

### Cambiado

- La regla de expediente repetido y los avisos de recibo y sello faltantes no cuentan las filas de Auditoría dengue.

**Al actualizar:** Pegar el script y ejecutar actualizarDiseno.

## [3.2.2] - 2026-12-02

### Cambiado

- Nombres de columnas más claros en Registro_HC (K, AN y AP) y Resumen_semanal (M y N). No cambian de lugar ni de fórmula.
- Textos: nombres de los tramos más claros.
- Consulta: ejemplo de búsqueda actualizado.

**Al actualizar:** Pegar el script y ejecutar actualizarDiseno.

## [3.2.1] - 2026-12-02

### Corregido

- Dashboard: en los gráficos de línea faltaba la cifra del punto más alto cuando quedaba pegado al borde. Ahora el eje deja espacio arriba y se ajusta solo cuando cambian los datos.

**Al actualizar:** Pegar el script y ejecutar actualizarDiseno.

## [3.2.0] - 2026-12-02

### Agregado

- Dashboard: gráficos de dónde están los pendientes, dónde se demoraron las enviadas fuera de plazo (con el número de casos) y cuántos trámites nuevos tardan 5 días o menos del sello al envío.
- Dashboard: tarjeta Sin enviar.

### Cambiado

- Dashboard en tres secciones (Hoy, Semana a semana y ¿En qué se va el tiempo?): cuatro tarjetas en lugar de doce, ocho gráficos con sus cifras y más espacio entre bloques.
- Dashboard: Minutos por etapa va de mayor a menor, y el gráfico del sello al ingreso al sistema documental muestra solo la mediana.
- Dashboard: HC armadas, minutos por folio, folios por hora y mediana del sello al envío pasan al pie. El percentil 80 por tramo, los pendientes fuera de plazo y los antiguos sin enviar quedan solo en Resumen.
- Leyenda: textos del Dashboard al día.

**Al actualizar:** Pegar el script y ejecutar actualizarDiseno.

## [3.1.1] - 2026-12-02

### Corregido

- Dashboard y Resumen: el tramo del sello de recepción al envío cuenta solo los trámites nuevos, con la misma base que "% enviados en plazo". Antes incluía los pendientes antiguos.
- Dashboard, gráfico semanal del sello de recepción al ingreso: las series se llaman "Sello → ingreso al sistema documental" (mediana y máximo).

**Al actualizar:** Pegar el script y ejecutar actualizarDiseno.

## [3.1.0] - 2026-12-02

### Agregado

- Dashboard: tarjetas con los trámites que vencen hoy o el siguiente día hábil (incluye vencidos), la carga pendiente en horas, las HC por armar sin folios estimados y las enviadas fuera de plazo.
- Dashboard: tramo del sello de recepción al envío (mediana y cuántas en 5 días hábiles o menos), solo de las enviadas con sello.
- Dashboard: días por tramo (cola, armado, firma, envío) de las enviadas fuera de plazo, con el número de casos.
- Resumen: los datos de esas tarjetas, y el percentil 80 y el número de casos de cada tramo junto a las medianas.

### Cambiado

- Dashboard, días hábiles por tramo: muestra hasta cuántos días tardan 8 de cada 10 trámites (percentil 80) en lugar de la mediana, que casi siempre era 0.
- Dashboard: la última semana de los gráficos semanales dice "en curso".
- Dashboard: sin el gráfico de minutos por folio según tipo de hoja. La tabla, con el número de HC por tipo, sigue en Resumen.
- Resumen: el tramo del sello de recepción al ingreso se llama "Ingreso al sistema documental".

### Corregido

- Folios por hora del equipo (Resumen y Resumen_semanal): folios y horas salen de las mismas HC. Antes sumaba folios de HC sin tiempo registrado y el resultado salía más alto.
- Leyenda: cómo se calcula cada indicador nuevo o corregido del Dashboard.

**Al actualizar:** Pegar el script y ejecutar actualizarDiseno.

## [3.0.0] - 2026-12-02

### Agregado

- Registro_HC, columna K (naranja, solo fecha): la fecha del sello de recepción de la solicitud, que puede ser posterior al pago. Las entidades la dejan vacía. No puede ser posterior al ingreso; si es anterior al pago, la celda se pinta de amarillo.
- Registro_HC, columna AP (automática): días hábiles del pago al sello de recepción. También está como tramo en el Resumen.
- Resumen, calidad del registro: particulares sin fecha del sello de recepción.
- agregarSelloRecepcion: ajuste de una sola vez para pasar de 2.x a 3.0.0. Inserta la columna K y luego aplica actualizarDiseno.

### Cambiado

- **Incompatible:** desde Tipo_trabajo, todas las columnas de Registro_HC se corren una posición (Tipo_trabajo pasa a L, N_HC a M, Fecha_hora_envio a T, Estado a AE, etc.). Lo que pegue o lea Registro_HC por letra de columna debe actualizarse.
- Días del sello al ingreso (ahora AN): se cuenta desde el sello de recepción, no desde el pago. Queda vacía si falta el sello. Resumen, Resumen_semanal y Dashboard usan la misma medida.
- Dias_desde_pago pasa a ser Dias_desde_recepcion (AO): cuenta desde el sello; si falta, desde el pago; si no hay recibo, desde el ingreso o la llegada.
- Tablero, En cola: "Días desde la recepción" reemplaza a "Días desde el pago" y define el orden dentro de cada grupo.
- actualizarDiseno exige que ya se haya ejecutado agregarSelloRecepcion. agregarFechaPago y agregarIngresoHospital (libros más antiguos) también insertan la columna K.

### Corregido

- Leyenda: Fecha_pago_recibo ya no dice que ese día también se entregó la solicitud.

**Al actualizar:** Pegar el script y ejecutar agregarSelloRecepcion una sola vez (aplica actualizarDiseno).

**Requiere:** Actualizar a 3.0.0 la automatización que pega en Registro_HC: ahora pega las columnas B a M.

## [2.1.2] - 2026-11-26

### Corregido

- Tablero: en "Lo tiene", una HC en firma o firmada aparece a cargo de quien firma (hasta el envío), no de quien la armó.
- Hoja Versiones: sin líneas de cuadrícula (antes volvían cada vez que se ejecutaba actualizarDiseno).

**Al actualizar:** Pegar el script y ejecutar actualizarDiseno.

## [2.1.1] - 2026-11-26

### Corregido

- Tablero: el panel Prioritarios pendientes vuelve a mostrar Días transcurridos; las entidades no tienen recibo. En cola sigue mostrando Días desde el pago.

**Al actualizar:** Pegar el script y ejecutar actualizarDiseno.

## [2.1.0] - 2026-11-26

### Agregado

- Registro_HC, columna AN Dias_desde_pago (automática): días hábiles desde el pago del recibo hasta el envío o, si aún no se envía, hasta hoy (0 = hoy). Las entidades cuentan desde el ingreso al hospital (o la llegada a la unidad). No cambia el plazo.

### Cambiado

- Tablero: en Prioritarios pendientes y En cola, la columna "Días desde el pago" reemplaza a "Días transcurridos".
- Tablero, En cola: primero los prioritarios; entre iguales, quien pagó hace más días y, si empatan, el de menos días que quedan.
- Tablero, Prioritarios pendientes: primero el de menos días que quedan; si empatan, quien pagó hace más días.
- Leyenda: fila nueva para Dias_desde_pago y el orden del Tablero explicado.

**Al actualizar:** Pegar el script y ejecutar actualizarDiseno.

## [2.0.0] - 2026-11-26

### Agregado

- Registro_HC, columna J Fecha_pago_recibo (naranja, solo fecha): la fecha del recibo de pago. Va junto a Folios_estimados porque los dos salen del recibo. Las entidades no tienen recibo y la dejan vacía.
- Registro_HC, columna AM (automática): días hábiles, sin feriados, desde el pago hasta el ingreso al hospital (si falta, la llegada a la unidad). 0 = el mismo día. No cambia el plazo, que se sigue contando desde el ingreso.
- Resumen: el tramo del pago del recibo al ingreso entra en la tabla de medianas por tramo y en su gráfico del Dashboard. También hay una fila nueva en calidad del registro: particulares sin fecha del recibo.
- Resumen_semanal: mediana y máximo del tramo del pago al ingreso, por la semana del ingreso al hospital.
- Dashboard: gráfico semanal del tramo del pago al ingreso, con la mediana y el máximo.
- agregarFechaPago: ajuste de una sola vez para pasar de 1.x a 2.0.0. Inserta la columna J y luego aplica actualizarDiseno.
- Hoja Versiones: los cambios de cada versión y qué hacer al actualizar. La versión se ve en Inicio.

### Cambiado

- **Incompatible:** desde Tipo_trabajo, todas las columnas de Registro_HC se corren una posición (Tipo_trabajo pasa a K, Fecha_hora_envio a S, Estado a AD, etc.). Lo que pegue o lea Registro_HC por letra de columna debe actualizarse.
- actualizarDiseno exige que ya se haya ejecutado agregarFechaPago.
- agregarIngresoHospital (libros muy antiguos) también inserta la columna J.

**Al actualizar:** Pegar el script y ejecutar agregarFechaPago una sola vez (aplica actualizarDiseno).

**Requiere:** Actualizar a 2.0.0 la automatización que pega en Registro_HC: ahora pega las columnas B a L.

## [1.0.0] - 2026-11-26

### Agregado

- prepararCopias: arma el libro desde una hoja en blanco: Inicio, Tablero, Consulta, Registro_HC, Bloques_tiempo, Dashboard, Resumen, Resumen_semanal, Leyenda, Listas y Línea_base.
- Registro_HC: una fila por trámite, con código correlativo, plazo en días hábiles (sin feriados, con hora de corte) y estado calculado.
- Bloques_tiempo: tiempo por etapa del armado, con pausas y su motivo; muestra el paciente del código elegido para comprobarlo.
- Tablero del día: prioritarios pendientes, en trabajo, firma y envío, y en cola.
- Consulta para ventanilla: búsqueda por apellidos y nombres, N° de HC, final del expediente o código.
- Dashboard y resúmenes del equipo (nunca por persona): plazos, folios por hora, minutos por folio y pendientes.
- Expediente repetido en Registro_HC pintado de rojo (sin contar las filas de Retrabajo).
- Permisos: hojas de solo lectura para el equipo y casilla de Consulta editable solo por el dueño y los correos indicados al inicio del script.
- actualizarDiseno: aplica los cambios de diseño al libro en uso sin tocar los datos escritos a mano.
- Ajustes de una sola vez para libros anteriores: agregarIngresoHospital y agregarPacienteBloques.

**Al actualizar:** Libro nuevo: ejecutar prepararCopias en una hoja en blanco.
