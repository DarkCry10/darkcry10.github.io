# DarkCry 1.0 — Portal maestro

Portal principal del universo musical, poético y narrativo de DarkCry 1.0.

El portal deja constancia pública de la autoría, de la existencia de las obras y de sus conexiones narrativas. La navegación abierta presenta información editorial, títulos y fragmentos seleccionados; las letras completas y documentos no publicados se solicitan directamente al artista.

## Estructura del repositorio

- `index.html`: portal principal, navegación, personajes, proyectos conectados, archivo lírico y contacto.
- `pilares.html`: archivo editorial ampliado de los cuatro Pilares.
- `pilares.css`: diseño responsive del archivo de Pilares.
- `LOS-CUATRO-PILARES.md`: documento maestro en Markdown con la definición canónica, portadas, tracklists, lectura general y función narrativa de los cuatro Pilares.
- `styles.css`: sistema visual responsive del portal principal.
- `app.js`: datos de personajes, cuatro Pilares, Master Tape, archivos conectados, transmutación, Cold Law y buscador.
- `assets/`: escudo, isologo, retratos y documentos de archivo.

## Los cuatro Pilares

Un Pilar es una de las cuatro obras discográficas matrices e inamovibles que sostienen el eje troncal de Invisible Boy (I.B.). Cada una inaugura formalmente una Era y concentra una fase crítica del colapso, fragmentación o mutación psicológica del protagonista.

| Pilar | Era | Álbum matriz | Fase |
| --- | --- | --- | --- |
| 01 | 1.0 | The Invisible Boy | Herida primaria, infancia doméstica y génesis de Violet |
| 02 | 2.0 | Crying in the Bubblebath | Transacción fallida, purificación imposible y colapso del traductor |
| 03 | 3.0 | Walking through the Blue street | Alienación urbana, entumecimiento y muerte de la sensibilidad orgánica |
| 04 | 4.0 | I'm bad, so Bad | Mutación psíquica, armadura de neón y voz de Dolly |

La jerarquía detallada, las descripciones de las portadas, los tracklists y la lectura narrativa se mantienen en `pilares.html` y `LOS-CUATRO-PILARES.md`.

## Pilares y obras satélite

Un álbum satélite, EP o entrega intermedia puede documentar detonantes específicos, puentes somáticos, líneas alternativas convergentes o desgloses transversales. Su peso narrativo no lo convierte en un Pilar.

| Obra satélite | Ubicación consignada |
| --- | --- |
| The Day I Told You | Era 1.5 |
| When the sky turned crimson (and warm) | Era 1.9 |
| In hell, I'm well | Era 2.9 |
| Echoes in Blue | Era 3.9 |
| Bad baby | Obra satélite de la Era 4 |

No se deben forzar todos los proyectos a una secuencia lineal. La fecha de publicación de una página o de un commit no equivale a la cronología interna de la historia.

## Archivo lírico y fragmentos públicos

El índice contiene 169 títulos procedentes de la compilación. Las fichas del portal contienen fragmentos y análisis agrupados; no equivalen a 169 análisis individuales ni a la publicación de todas las letras completas.

Los botones de las fichas dirigen a una solicitud de acceso al artista y ya no enlazan directamente con las ediciones completas desde la interfaz del portal.

## Documentos completos

El repositorio ya no aloja la compilación completa del poemario (ni en PDF ni en HTML). El portal muestra solo fragmentos curatoriales seleccionados de cada letra. Las solicitudes de lectura completa o de documentos no publicados deben dirigirse a **mriospard@gmail.com**.

**Nota técnica:** este sitio es estático y se publica desde un repositorio público, así que cualquier archivo que se suba aquí queda accesible por su ruta. Los documentos completos deben permanecer fuera del repositorio.

## Criterios de mantenimiento

1. Mantener separados los cuatro Pilares y las obras satélite.
2. No inventar canciones faltantes; marcar expresamente los tracklists parciales.
3. Conservar los títulos originales y sus grafías aprobadas.
4. Diferenciar títulos registrados, fichas analíticas, fragmentos públicos y letras completas.
5. No convertir los detalles de los personajes o sus relaciones en afirmaciones no documentadas.
6. Antes de sustituir imágenes, comparar peso, dimensiones, legibilidad y calidad; preservar la fuente maestra.
7. Verificar identificadores HTML, enlaces internos, rutas de recursos y comportamiento móvil después de cada cambio.

## Contacto

Consultas sobre el proyecto, solicitudes de acceso y contacto directo con el artista detrás de DarkCry 1.0:

**mriospard@gmail.com**


## Renovación editorial 1.5

La versión editorial 1.5 amplía el portal sin alterar la jerarquía del canon ni eliminar documentos preexistentes. Incorpora el modelo Kernel/avatares; la doctrina de Transmutación con ejemplos concretos; la semiótica cromática y textil; y la lectura de la colección Therian. La numeración editorial 1.5 identifica una revisión del portal, no una nueva Era narrativa. La terminología psiquiátrica se presenta como lenguaje simbólico del lore, no como diagnóstico clínico.

## Sitios hermanos

- **Therian Collection:** colección complementaria de la Era 4, organizada en tres ramas animales (Doggy/Wao, Kittens/Miau y Panthera/Feral) y nueve pistas. Reúne sus portadas, convergencias narrativas y lectura simbólica. [Visitar sitio](https://darkcry10.github.io/TherianCollection/) · [Repositorio GitHub](https://github.com/DarkCry10/TherianCollection)
- Los cuatro Pilares: https://github.com/DarkCry10/los4pilares
- The Atlas: https://github.com/DarkCry10/theatlas


## Registro de portadas
[Consultar inventario, correspondencia editorial y notas de canon](./COVER-REGISTER.md).


## Autoría textual y proceso creativo

La escritura narrativa, poética y lírica de las letras de DarkCry 1.0 es 100 % obra de Jesús Ríos Vásquez. La mayoría de las canciones se basa en experiencias propias, narradas y compuestas por el artista mediante su trabajo de composición, poesía y escritura de letras. SadMuse no redacta ni inventa letras: únicamente da forma y adapta poemas que ya existen. Suno aporta sonido, voz y realización musical para dar vida a esos textos. Donna AI se utilizó solo durante la etapa inicial del proyecto y en la creación de los cuatro Pilares. La tecnología participa en la adaptación y producción; no sustituye la autoría humana del texto.

## Fragmentos públicos de letras y datos estructurados

- El portal publica fragmentos cortos seleccionados (coro o estrofa representativa, incluyendo los versos publicados en las imágenes líricas de Instagram/Pinterest cuando existen) para **122 de las 169 obras** del compendio oficial (`2026-A-8311`), manteniendo **47 obras** únicamente como título registrado sin fragmento público por criterio editorial (contenido íntimo/sensible).
- Los fragmentos están presentes en el HTML estático de `index.html` (agrupados por era y álbum con enlaces directos `https://darkcry10.github.io/#<slug>`), en el buscador interactivo de `app.js` y en el bloque JSON-LD (`MusicGroup` + `MusicComposition`) para su indexación en buscadores.
- Para regenerar el HTML estático, el JSON-LD y los datos en `app.js` desde `data/fragments-169.json`:

```bash
python3 scripts/build_fragments.py
```

- Nunca se suben letras completas ni compilaciones íntegras al repositorio. La letra completa se facilita previa autorización del artista.
