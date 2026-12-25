# Seguimiento de Copias de Historia Clínica

[![Licencia MIT](.github/badges/licencia-mit.svg)](LICENSE)
![Google Apps Script](.github/badges/google-apps-script.svg)
![Sin dependencias](.github/badges/sin-dependencias.svg)

Libro de Google Sheets para llevar el seguimiento de las solicitudes de copias de historia clínica en una unidad de registros médicos: desde que el trámite llega hasta que la copia firmada se envía al solicitante.

Mide el plazo de cada trámite y el tiempo por etapa del armado, siempre por equipo: no hay tablas ni gráficos por persona. Funciona con Google Sheets y Apps Script, sin instalar software.

> [!NOTE]
> Recién implementado (noviembre de 2026). No es un desarrollo oficial de ninguna institución.

## Contenido

- [Cómo funciona](#cómo-funciona)
- [Arquitectura](#arquitectura)
- [Qué hace](#qué-hace)
- [Hojas](#hojas)
- [Instalación](#instalación)
- [Uso](#uso)
- [Estructura](#estructura)
- [Versiones](#versiones)
- [Datos](#datos)
- [Caso de estudio](#caso-de-estudio)
- [Licencia](#licencia)

## Cómo funciona

```mermaid
flowchart LR
    A[Llega el trámite<br>al sistema documental] --> B[Fila en Registro_HC]
    B --> C[Se arma la copia<br>por etapas]
    C --> D[Bloques de tiempo<br>por etapa]
    C --> E[Entrega a firma]
    E --> F[Envío al solicitante]
    F --> G[Plazo y estado<br>calculados]
```

1. Cada solicitud se registra en Registro_HC con su fecha de ingreso y de llegada a la unidad. El código correlativo (`CP26-0000`) se genera solo.
2. Quien arma la copia anota en Bloques_tiempo el inicio y el fin de cada etapa (ordenamiento, foliado, escaneo, revisión…).
3. Al registrar la entrega a firma, la firma y el envío, el libro calcula los días hábiles, si se cumplió el plazo y el estado del trámite.

Los trámites nuevos se cargan a mano o pegando filas preparadas por una automatización de solo lectura de la bandeja documental (no incluida en este repositorio).

## Arquitectura

[![Personas, hojas del libro, script y sistema documental](docs/arquitectura/1-uso-del-libro.png)](docs/arquitectura/1-uso-del-libro.png)

| Diagrama | Qué responde |
| --- | --- |
| [Uso del libro](docs/arquitectura/1-uso-del-libro.png) | Qué partes tiene y qué ocurre al usarlo (C4, contenedores) |
| [Desarrollo y publicación](docs/arquitectura/2-publicacion.png) | Cómo llega un cambio del script a un libro en uso |

Siguen las recomendaciones del [modelo C4](https://c4model.com/diagrams/notation). Se editan en [`arquitectura.drawio`](docs/arquitectura/arquitectura.drawio), una página por diagrama; al cambiar uno, se vuelve a exportar su imagen.

## Qué hace

- Cuenta el plazo en días hábiles, sin feriados y con hora de corte; respeta el plazo propio de un oficio si lo trae.
- Pinta de rojo un expediente repetido en Registro_HC (sin contar las filas de Retrabajo).
- Muestra en el Tablero qué tomar primero, quién tiene cada HC, qué espera firma o envío y qué sigue en cola.
- Busca en Consulta por apellidos y nombres (sin importar tildes ni orden), N° de HC, final del expediente o código.
- Resume por semana y por mes los plazos, los folios por hora y los minutos por folio del equipo.
- Protege las hojas calculadas y deja escribir en la casilla de Consulta solo a las personas indicadas.

## Hojas

| Hoja | Contenido | Se edita a mano |
| --- | --- | --- |
| Inicio | Botones a cada hoja y versión del libro | No |
| Tablero | Cuatro listas del día | No |
| Consulta | Búsqueda para ventanilla | Solo la casilla amarilla |
| Registro_HC | Una fila por trámite | Sí, en las celdas blancas |
| Bloques_tiempo | Una fila por etapa trabajada | Sí, en las celdas blancas |
| Dashboard, Resumen, Resumen_semanal | Indicadores del equipo | No |
| Leyenda | Qué significa cada columna y quién la llena | No |
| Versiones | Cambios de cada versión, qué hacer al actualizar y qué más hay que actualizar | No |
| Listas | Listas desplegables, feriados y parámetros | Solo el dueño |
| Línea_base | Medición anterior al sistema, para comparar | Solo el dueño |

## Instalación

1. Crear una hoja de Google Sheets en blanco con la cuenta que será propietaria.
2. En <kbd>Extensiones</kbd> → <kbd>Apps Script</kbd>, pegar [`src/Codigo.gs`](src/Codigo.gs).
3. Editar el bloque `CONFIG` del inicio del script:

   | Campo | Contenido |
   | --- | --- |
   | `responsables` | Nombres de quienes arman las HC (lista Responsable) |
   | `quienSgd` | Quien carga los datos del sistema documental |
   | `quienFirma` | Quien firma y envía las copias |
   | `editoresConsulta` | Correos que pueden escribir en la casilla de Consulta, además del dueño |
   | `guiaUrl` | Enlace a una guía de registro (opcional) |

4. Ejecutar `prepararCopias` desde el editor. Solo funciona con la hoja vacía.
5. Revisar en Listas los feriados del año y los parámetros (hora de corte, plazo normal, inicio del sistema).

> [!TIP]
> Para pasar a una versión nueva un libro en uso: pegar el script nuevo, volver a poner los valores de `CONFIG` y ejecutar `actualizarDiseno`. No toca los datos escritos a mano. Si la versión MAYOR trae un ajuste de una sola vez (columna Al actualizar de la hoja Versiones, o [CHANGELOG.md](CHANGELOG.md)), se ejecuta ese ajuste en lugar de `actualizarDiseno`: por ejemplo, `agregarSelloRecepcion` para pasar de 2.x a 3.0.0. Desde 1.x se ejecuta `agregarFechaPago`, que ya inserta las columnas de las dos versiones.

<details>
<summary>Permisos que solicita el script</summary>

La primera vez, Google pide autorizar el script para ver y modificar la hoja de cálculo y sus protecciones, y para ver la dirección de correo de quien lo ejecuta (queda como editor de las hojas protegidas). No usa Gmail, Drive ni servicios externos.

</details>

## Uso

1. Al llegar un trámite: una fila nueva en Registro_HC (encabezados naranjas).
2. Al trabajar una HC: una fila en Bloques_tiempo por etapa, con hora de inicio y de fin.
3. Al entregar a firma, al firmar y al enviar: la fecha y hora en Registro_HC.
4. El Tablero y el Dashboard se actualizan solos.

La hoja Leyenda explica cada columna.

## Estructura

```text
.
├── src
│   └── Codigo.gs      Crea y actualiza el libro: hojas, fórmulas, validaciones, formatos y permisos
├── generar_changelog.js  Reescribe CHANGELOG.md desde la lista VERSIONES de Codigo.gs
├── CHANGELOG.md       Cambios de cada versión (generado)
└── LICENSE
```

## Versiones

Se usa [versionado semántico](https://semver.org/lang/es/): `MAYOR.MENOR.PARCHE`. El historial vive en un solo lugar: la lista `VERSIONES`, al inicio de `src/Codigo.gs`. De ahí salen la versión que se ve en Inicio, la hoja Versiones del libro y `CHANGELOG.md`.

Para sacar una versión nueva:

1. Agregar arriba de `VERSIONES` la versión, la fecha, los cambios (Agregado, Cambiado o Corregido), qué hacer al actualizar y qué más hay que actualizar.
2. `node generar_changelog.js` reescribe `CHANGELOG.md`. Con `--revisar`, solo comprueba que esté al día.
3. Publicar el Release con la misma sección del CHANGELOG.

| Cambio | Ejemplo | Sube |
| --- | --- | --- |
| Obliga a cambiar las hojas o los datos ya registrados, o pide ejecutar un ajuste de una sola vez | Una columna nueva en Registro_HC | MAYOR |
| Función nueva o cambio visible que no toca los datos | Un panel nuevo en el Tablero | MENOR |
| Corrección sin funciones nuevas | Una fórmula mal escrita | PARCHE |

Los cambios de cada versión están en [CHANGELOG.md](CHANGELOG.md) y en [Releases](../../releases).

## Datos

Los trámites y los tiempos viven en la hoja de quien la usa; el repositorio no contiene datos.

> [!WARNING]
> **Datos personales.** El libro almacena datos personales de salud de los solicitantes. Úsalo solo en la cuenta institucional, con acceso restringido al personal autorizado, y conforme a la normativa de protección de datos personales aplicable (en Perú, Ley N° 29733).

## Caso de estudio

El problema, las decisiones, los resultados y los límites de este proyecto están explicados en [su caso de estudio](https://yersongallardo.com/proyectos/seguimiento-copias-hc/), en mi sitio [yersongallardo.com](https://yersongallardo.com/).

## Licencia

[MIT](LICENSE)
