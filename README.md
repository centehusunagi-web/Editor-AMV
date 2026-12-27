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

## Seguir un edit en otro equipo

Cada equipo guarda sus propios proyectos. Para pasar uno a otro celular o a la compu:

1. En **Proyecto** toca **Pasar a otro equipo** y elige con los videos o sin ellos. Queda un archivo que se llama `Proyecto` y termina en `.zip`.
2. Mándalo al otro equipo por Quick Share, WhatsApp, un cable o la nube.
3. Allá abre el editor, toca **Proyecto**, después **Traer de otro equipo**, y elige ese archivo.

Llega todo: los cortes, la música, los textos, los subtítulos y lo que Michi ya había mirado. Si allá había un proyecto con el mismo nombre, se quedan los dos y el nuevo lleva un 2. El archivo también sirve como copia de seguridad, y es un `.zip` común: en la compu se pueden sacar los videos de adentro.

## A mano

Línea de tiempo, cortes al ritmo, velocity, cámara al revés, 24 efectos, 24 transiciones, 20 filtros, nieve, pétalos y otras partículas, texto animado, efectos de sonido, partes guardadas, varios proyectos y exportación en MP4 hasta 1080p y 60 cuadros.

## Seguridad

No hay cuentas, servidor ni base de datos: los videos y los proyectos quedan en tu equipo. Además:

| Protección | Cómo funciona |
| --- | --- |
| Solo corre el programa del editor | `index.html` lleva escrita la huella de su propio programa, y el navegador no corre ningún otro que se cuele en la página. |
| No se conecta con otros sitios | La página solo puede pedir sus propios archivos, y las letras viajan adentro. La app de Android no tiene permiso para usar internet. |
| Un archivo no puede traer código | Los nombres, los subtítulos y los textos se limpian antes de mostrarse. |
| Un proyecto de otro equipo no trae sorpresas | Se revisa dato por dato antes de abrirlo, nunca reemplaza lo que ya tienes, y si llegó roto o incompleto te lo dice. |
| Un archivo trampa no lo traba | Hay un límite de tamaño para fotos, canciones, subtítulos e índices, y lo comprimido se corta si no termina nunca. |
| El traductor es el original | Se compara con su huella cada vez que se carga. |
| No se puede meter en otra página | Ahí no arranca, para que nadie te engañe con toques escondidos. |
| Cámara, micrófono y ubicación | Apagados. El dictado de la app lo hace Android. |

En **Proyecto, Seguridad** el editor se ataca a sí mismo en el momento y muestra si aguanta. En la app de Android, ahí también puedes hacer que pida tu huella o la clave del teléfono para abrirse.

Todo esto cuida el editor, no la cuenta donde está guardado: quien entre a tu GitHub podría cambiar los archivos. Activa ahí la verificación en dos pasos.

Huella SHA-256 de `Editor-AMV.apk`, para comprobar que es la original:
<!--apk-->`31162394f4ce201d7c2eeca6cd09c7317cf6aa25c5fef0a8e8ebcc8fd6c68d7e`

Firma de la app: <!--cert-->`057803d74f41e425cc33205e58afebd81d5a2012db417a4b7a996d965a6b5232`. Android no deja instalar encima una app que tenga otra firma.

## Archivos

| Archivo | Qué es |
| --- | --- |
| `index.html` | El editor completo |
| `traductor.bin` | El traductor de inglés a español |
| `Editor-AMV.apk` | La app para Android |
| `sw.js`, `manifest.json`, `icono.png` | Para instalarlo y que abra sin internet |

Con internet se abre siempre el último `index.html` que subiste; sin internet, el último que se abrió. No hace falta tocar `sw.js`.
Si cambias algo dentro de su `<script>`, cambia también la huella `sha256-…` que está al principio del archivo. Hasta que coincida la página no arranca, y la consola del navegador (F12) te muestra la nueva.

## Créditos

`traductor.bin` contiene, sin cambios, el motor [Bergamot Translator](https://github.com/browsermt/bergamot-translator) y el modelo inglés-español de [Firefox Translations](https://github.com/mozilla/firefox-translations), los dos con licencia [MPL 2.0](https://www.mozilla.org/MPL/2.0/).

Las letras van dentro de `index.html`: Barlow Semi Condensed, Anton, Bangers, Dela Gothic One, Caveat, Pacifico, Cinzel, Orbitron, Creepster, Press Start 2P y Shippori Mincho, con licencia [SIL OFL 1.1](https://openfontlicense.org), y Permanent Marker, con licencia [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). Los nombres de sus autores están escritos dentro de cada letra.
