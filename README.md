# Editor de AMV

Editor de video gratis para hacer AMV y edits, con un gato que edita por ti. Sin anuncios y sin marca de agua.

- **Abrir en el navegador (PC, netbook, tablet, celular):** https://centehusunagi-web.github.io/Editor-AMV/
- **Bajar la app para Android (8 o más nuevo):** https://centehusunagi-web.github.io/Editor-AMV/Editor-AMV.apk

En la compu usa Chrome o Edge. Para tenerlo como programa, abre la página y toca el ícono de instalar en la barra de direcciones. Después funciona sin internet.

## Michi, el gato editor

Pásale tus videos y una canción y pídele el edit con tus palabras: "hazme un edit triste de 30 segundos con lluvia". Mira los videos, busca dónde explota la canción, elige escenas sin repetirlas y corta sobre los golpes. Después le pides cambios: "más rápido", "sin temblor", "cambia la escena 3", "ponle pétalos en el coro", "nieve del segundo 5 al 10", "guárdalo en 1080". Cada video y cada escena llevan su número en pantalla, para que sepas cuál nombrar. Si algo no lo entiende, se lo muestras una vez con botones y lo aprende.

**Recuerda partes de los videos:** "guarda esta parte", "guarda del 1:20 al 1:35 del video 2", "usa mis partes", "no uses el opening, del 1:20 al 2:50". También recuerda dónde quedaste en cada capítulo.

**Aprende de otros AMV:** muéstrale un edit que te guste y saca la receta: cada cuánto corta, si sigue los golpes, qué efectos y colores usa. No copia sus escenas.

Trabaja dentro de tu equipo con reglas de edición, sin internet. Los videos no se suben a ningún lado.

## Subtítulos

- Los busca adentro de los capítulos (MKV, MP4 y WebM) o los abre de un archivo `.srt`, `.ass`, `.vtt` o `.lrc`.
- Los traduce del inglés al español sin internet. Para otros idiomas usa el traductor de Chrome si está disponible, o copia y pega el texto en otra IA.
- La letra de la canción se marca tocando un botón mientras suena.
- Sirven para ver el capítulo entero o para ponerlos en el edit.

No puede sacar subtítulos que ya están pegados en la imagen ni escribirlos escuchando el audio.

## A mano

Línea de tiempo, cortes al ritmo, velocity, cámara al revés, 24 efectos, 24 transiciones, 20 filtros, nieve, pétalos y otras partículas, texto animado, efectos de sonido, partes guardadas, varios proyectos y exportación en MP4 hasta 1080p y 60 cuadros.

## Archivos

| Archivo | Qué es |
| --- | --- |
| `index.html` | El editor completo |
| `traductor.bin` | El traductor de inglés a español |
| `Editor-AMV.apk` | La app para Android |
| `sw.js`, `manifest.json`, `icono.png` | Para instalarlo y que abra sin internet |

Si cambias `index.html`, sube el número de `VERSION` en `sw.js`.

## Créditos

`traductor.bin` contiene, sin cambios, el motor [Bergamot Translator](https://github.com/browsermt/bergamot-translator) y el modelo inglés-español de [Firefox Translations](https://github.com/mozilla/firefox-translations), los dos con licencia [MPL 2.0](https://www.mozilla.org/MPL/2.0/).
