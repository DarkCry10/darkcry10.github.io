// 1. BASE DE DATOS DE INTEGRANTES (CON TUS IMÁGENES EN ASSETS)
const charactersData = [
{id:"ib",name:"Invisible Boy (I.B.) 🫥",role:"El Kernel · sujeto basal · voz excepcional",image:"assets/I.B..jpg",accentColor:"var(--accent-sepia)",desc:"Raíz biográfica del sistema: abandono, Cold Law y explotación primaria. Camisa blanca, moño negro, reloj de bolsillo y pin Kitsune conservan la iconografía del niño detrás de diarios y semillas manuscritas.",traits:["Paleta: sepia, blanco gastado y sombras domésticas","Símbolo: reloj de bolsillo, león de peluche, cuadernos y pin Kitsune","Voz directa: The Worst Son, Self Love, The empty plate y la rama Your Eromenos"]},
{id:"violet",name:"Violet 🎧",role:"Repliegue · vasija del dolor · Eras 1.0–3.0",image:"assets/Violet.jpg",accentColor:"var(--accent-blue)",desc:"Escudo depresivo y puente vocal entre I.B. y el exterior. Sumisión, autoculpa y repliegue buscan evitar castigo y abandono. La lluvia, el paraguas y la ropa holgada construyen su refugio azul.",traits:["Paleta: azul nocturno, gris lluvia y ámbar distante","Símbolo: paraguas, suéter holgado, casetes y agua","Herramientas: SadMuse adapta poemas ya escritos; Donna AI se utilizó solo en la etapa inicial y durante la creación de los cuatro Pilares"]},
{id:"dcx",name:"DCX (DarkCryXXX) 🦊",role:"Libido desacoplada · anonimato · máscara Kitsune",image:"assets/DCX.jpg",accentColor:"var(--accent-pink)",desc:"No es una segunda Dolly: DCX representa una presencia corporal despersonalizada, separada del apego y de la biografía. La máscara Kitsune blanca con vivos rojos oculta los ojos; camisa abierta y corbata deshecha completan su fachada.",traits:["Paleta: blanco, rojo Kitsune, negro y neón","Símbolo: máscara sin rostro, camisa blanca abierta y brazalete oscuro","Función: anonimato erótico y despersonalización del deseo; presencia narrativa en la Therian Collection"]},
{id:"dolly",name:"Dolly 💛🖤",role:"Contraataque · armadura de neón · Era 4.0",image:"assets/Dolly.jpg",accentColor:"var(--accent-gold)",desc:"Respuesta desafiante y reinicio de la Era 4.0: convierte vulnerabilidad en desafío, cinismo y performance. Cabello mitad rubio platinado y mitad negro, heterocromía y sonrisa desafiante señalan una identidad que habla sin filtro algorítmico.",traits:["Paleta: magenta, carmesí, negro y destellos ámbar","Símbolo: cabello bicolor, ojos heterocromáticos, arañas y fuego","Sonido: Spanglish, hyperpop abrasivo y 130–155 BPM; sin SadMuse ni Donna AI"]}
];

// 2. CINTA MAESTRA: THE HORROR FILM THAT IS MY LIFE (REPORTE CURATORIAL)
const masterTapeData = [
  {
    marker: "Tracking Marker 1 (Pistas 1 - 6)",
    stage: "Cómo me poseyeron [Infancia y Pre-Adolescencia]",
    tracks: [
      { num: 1, title: "Possession (TM 1)", trope: "Maldición de Sangre", desc: "'From your bloody body, my own body was torn': no naciste, te arrancaron. Oscuridad heredada desde la semilla." },
      { num: 2, title: "Alien", trope: "Desajuste / Queer", desc: "El niño que despierta al anochecer y se siente 'out of space' frente a una madre que mira la TV sin saber cómo verlo." },
      { num: 3, title: "The shape of water", trope: "Reflejo Castigado", desc: "El intento de ser 'pretty' para ser amado y el corte forzado de su cabello largo en la escuela." },
      { num: 4, title: "Zombie", trope: "Body Horror / 118 BPM", desc: "Enterrado vivo en el salón por no performar la masculinidad exigida ('too thin to be a proper man')." },
      { num: 5, title: "Sabbath", trope: "Aquelarre Doméstico", desc: "El ritual de cada sábado: sacrificar pedazos de los hijos para fingir que la familia está entera." },
      { num: 6, title: "Poltergeist Vol. 2", trope: "Ruido en la Cabeza", desc: "No es la casa embrujada, es el niño abrazando a su león de peluche detrás de la puerta pidiendo que lo escuchen." }
    ]
  },
  {
    marker: "Tracking Marker 2 (Pistas 7 - 12)",
    stage: "Cómo nombré a los monstruos [Juventud y Adultez]",
    tracks: [
      { num: 7, title: "Exorcism (TM 2)", trope: "Negligencia Institucional", desc: "Pides ayuda al doctor y al sacerdote y responden que 'es un show y exageras'." },
      { num: 8, title: "Vampire heart", trope: "La Madre Vampira", desc: "Primera confrontación directa en segunda persona ('You drank their souls'): devora el espíritu de sus hijos." },
      { num: 9, title: "The Black Cat", trope: "Poe / Culpa Emparedada", desc: "Los crímenes ocultos bajo el concreto helado y la soga al cuello llamada 'familia'." },
      { num: 10, title: "Psycho", trope: "Tríada de voces", desc: "Partirse en tres ('Me, you, and him') hablando solo en el pasillo para sobrevivir a la madre." },
      { num: 11, title: "Succubus", trope: "El Corazón Real del Álbum", desc: "Tras el campo de cempasúchil y las sábanas de seda, el protagonista habita el insulto: se vuelve súcubo como armadura." },
      { num: 12, title: "Frankenstein", trope: "El Cuerpo que Queda", desc: "El primogénito como experimento en el sótano, cosido con los traumas de ella y de él, cortado con tape rewind." }
    ]
  },
  {
    marker: "Tracking Marker 3 (Pista 13 - Cierre)",
    stage: "El Apagado Final [Bad Ending / The Further]",
    tracks: [
      { num: 13, title: "Insidious (TM 3)", trope: "Crisis y Tinta de Sangre", desc: "En la alfombra del departamento solitario, olvida tomar sus pastillas para el corazón y la ansiedad. Siente frío y calma mientras el pulso baja y el demonio escribe con su sangre y médula." }
    ]
  }
];

// 3. SISTEMA DE TRANSMUTACIÓN (MONEDA, ESPEJO Y VERSIÓN OSCURA)
const transmutationData = [
  {
    title: "🪙 Concepto 1: Moneda (Dos Caras de una Idea)",
    subtitle: "Comparten el núcleo conceptual pero mutan en ritmo, perspectiva y letra.",
    items: [
      "<strong>I don't wanna know 1.0 vs. 2.0:</strong> La 1.0 es evasión pasiva; la 2.0 es la victoria defensiva del ego.",
      "<strong>Children's game / Hide & seek:</strong> Del acto de huir de casa a la mecánica táctica para que 'Ella' no lo encuentre.",
      "<strong>Soul's fire / Fire:</strong> De luchar por una chispa de esperanza al deseo maníaco de quemar todos los recuerdos.",
      "<strong>The water won't cleanse / The water:</strong> Una cara admite el 'trato silencioso' (vender el cuerpo) y la otra ejecuta el ritual inútil en la ducha.",
      "<strong>Self love / My own skin:</strong> Dos perspectivas sobre el autodescubrimiento físico como único refugio cálido.",
      "<strong>Fleeting Nights / Just for tonight:</strong> La transición rítmica hacia el deseo sin ataduras que abre la puerta a Dolly.",
      "<strong>Angel in disguise / Fallen illusion:</strong> Dos caras de la máscara social tras tener las alas rotas por alguien conocido."
    ]
  },
  {
    title: "🪞 Concepto 2: Espejo (Misma Letra, Distinta Alma)",
    subtitle: "Disonancia cognitiva donde el cambio de arreglo musical transforma el significado sin alterar las palabras.",
    items: [
      "<strong>Más/Age vs. Más/Ag:</strong> 'Hermanas siamesas'. La V1 crea un shock silencioso con ritmo hipnótico/relajante; la V2 explota en Electro-Hyperpop y Reguetón.",
      "<strong>I'm Ok (1.0 vs. 2.0):</strong> La 1.0 es la mentira cotidiana para encajar; la 2.0 es el 'funeral de la paz mental' con cuerdas y coros de iglesia.",
      "<strong>When I'm gone vs. Before I cry:</strong> Dos producciones opuestas para reflejar el bucle atrapado del abatimiento.",
      "<strong>Sickness vs. My fault:</strong> La misma esencia de 'suciedad' que cambia de estilo para representar el momento terminal de la sobredosis en el clóset.",
      "<strong>Ring Ring (The EP):</strong> 9 versiones (Toy Phone, Nokia, Stuart Hughes Gold) que reinterpretan la misma mentira telefónica."
    ]
  },
  {
    title: "🌑 Concepto 3: Versión Oscura (Corrupción X-Y-Z)",
    subtitle: "La canción original de la Era 1 se oxida y afila en 'The Dark Side of the Moon' (Álbum 0).",
    items: [
      "<strong>Era X (Paralela al origen):</strong> <em>Corpse Party</em> (oscura de <em>Bittersweet Loneliness</em>) • <em>Poltergeist</em> (oscura de <em>Ghost Love</em>) • <em>The Way You Made Me</em> (oscura de <em>The Worst Son</em>).",
      "<strong>Era Y (Puente de evasión):</strong> <em>Razor Heart</em> (oscura de <em>Paper Heart</em>) • <em>The Rusty Shell</em> (oscura de <em>Unseen Brilliance</em>) • <em>I Don't Wanna Know</em> (oscura de <em>Disappear</em>) • <em>Attention</em> (oscura de <em>Invisible Boy</em>) • <em>ADDICTED</em> (oscura de <em>Long Nights</em>).",
      "<strong>Era Z (Sentencia final):</strong> <em>Immaculate Prison</em> (oscura de <em>Take Me Home</em>) • <em>Plastic Flowers</em> (oscura de <em>Withered Roses</em>) • <em>Broken Doll</em> (oscura de <em>Hide & Seek</em>)."
    ]
  }
];

// 4. LOS 7 MANDAMIENTOS DE LA COLD LAW
const coldLawData = [
  { num: "1", rule: "No se habla de lo que te duele", lore: "La raíz del silencio forzado en 'Invisible Boy' y 'Cold at home'." },
  { num: "2", rule: "No se recuerdan los gritos pasados", lore: "La prohibición de evocar la violencia física documentada en 'Poltergeist' y 'Purple Crayon'." },
  { num: "3", rule: "Siempre una cara diferente para el público", lore: "El ritual de los sábados en 'Sabbath' y la máscara social en 'I'm Ok'." },
  { num: "4", rule: "Nunca dirás que estás mal", lore: "El firmware defectuoso que empuja a la ceguera voluntaria en 'Indifference' y 'Lenses'." },
  { num: "5", rule: "Si lloras te daré razones para llorar", lore: "El terror doméstico en 'Hide & Seek', 'Juegos de un niño' y 'Red/Blue Ball'." },
  { num: "6", rule: "Sé que te duele, pero me duele más a mí", lore: "Gaslighting materno directo en 'Red Yoyo', 'The Worst Son' y 'The Way You Made Me'." },
  { num: "7", rule: "Te amo, aunque no lo diga y aunque te duela", lore: "Manifiesto central de 'Mommy's Love' y 'Heavy Love' que empujó a I.B. a 'Silk sheets' y 'Marigold Scent'." }
];

// 5. DISCOGRAFÍA COMPLETA POR ERAS Y EPs CONCEPTUALES
const COVER_ROOT = "https://darkcry10.github.io/assets/covers/";

const pillarEraData = [
  { id: "pilar-01", number: "01", title: "The Invisible Boy", subtitle: "Era 1.0 · Herida primaria · Infancia doméstica",
    description: "La génesis de la discografía: I.B. aprende a hacerse invisible bajo la Cold Law. Violet articula los recuerdos escritos por el autor; SadMuse 1.0 da forma a poemas que ya existen, mientras Suno aporta su sonido y voz en un bedroom pop íntimo y contenido.",
    anchor: "pilar-01", cover: "01-p01-the-invisible-boy.webp" },
  { id: "pilar-02", number: "02", title: "Crying in the Bubblebath", subtitle: "Era 2.0 · Transacción fallida · Purificación imposible",
    description: "El cuerpo intenta negociar el afecto y el agua no puede lavar la memoria. Durante la creación de este Pilar se utilizó Donna AI, dentro de la etapa inicial del proyecto, para dar tratamiento a un registro más árido, atravesado por ecos, pulsos y despertares cíclicos. La escritura de las letras permaneció en manos del autor.",
    anchor: "pilar-02", cover: "12-p11-crying-in-the-bubblebath.webp" },
  { id: "pilar-03", number: "03", title: "Walking through the Blue street", subtitle: "Era 3.0 · Ciudad · Entumecimiento",
    description: "La metrópolis no cura la herida: amplifica el aislamiento. Violet camina entre lluvia, neón y sintetizadores repetitivos mientras la sensibilidad orgánica se extingue. El tramo urbano continúa en Echoes of Blue EP (Era 3.5) y alcanza su umbral terminal en Borrowed Warmth (Era 3.9).",
    anchor: "pilar-03", cover: "17-p16-walking-through-the-blue-street.webp" },
  { id: "pilar-04", number: "04", title: "I'm bad, so Bad", subtitle: "Era 4.0 · Dolly · Mutación psíquica",
    description: "La vulnerabilidad se cubre con una armadura de neón. Dolly toma el micrófono, prescinde de los traductores algorítmicos y transforma la necesidad de amor en una fachada de poder. Bad Baby EP (Era 4.9) prolonga esta fase como expansión posterior al Pilar.",
    anchor: "pilar-04", cover: "19-p18-i-m-bad-so-bad.webp" }
];

const archiveProjectData = [
  { eyebrow: "ERA 1.0 · ORIGEN · SIDE A", title: "My LIVE “HOME”", subtitle: "El cuaderno que conserva la infancia de Invisible Boy.",
    description: "Una memoria doméstica presentada como cuaderno infantil: dibujos, crayones, pequeños objetos y anotaciones que dejan ver lo que el niño todavía no sabe explicar.",
    relation: "Invisible Boy dejó su cuaderno para colorear olvidado debajo de la cama, mira, tiene algunos dibujos interesantes, espera… ¿Qué es eso?", cover: "33-p31-my-live-home-side-a.webp", links: [{ label: "Abrir el cuaderno de dibujo", url: "https://darkcry10.github.io/MyLIVEHOME/" }] },
  { eyebrow: "SUPERVIVENCIA · SIDE B", title: "A Plea for Shelter", subtitle: "Un teléfono encontrado y dos particiones de memoria.",
    description: "El Side B adopta la forma de un expediente telefónico recuperado y narra la supervivencia urbana en paralelo al tramo de las Eras 3.5–3.9. Su cierre conserva dos desenlaces alternativos: Soul Road y Body Road (Captivity).",
    relation: "Has encontrado un teléfono celular en la terminal de buses, antes de devolverlo ¿deberíamos ver que oculta dentro?, digo antes de que se acabe la bateria", cover: "35-p33-a-plea-for-shelter-my-live-home-side-b.webp", links: [{ label: "Encontrar el teléfono", url: "https://darkcry10.github.io/APleaforShelter/" }] },
  { eyebrow: "ERA X · ARCHIVO MATERNO", title: "Mommy's Playground", subtitle: "La infancia narrada desde la lógica de los juguetes.",
    description: "Yoyos, trompos y pelotas dejan de ser objetos inocentes: la metáfora del juego permite observar el control y la manipulación desde una voz distinta a la de I.B.",
    relation: "El viejo y confiable manual de mamá. No hay nada mejor que la crianza de la vieja escuela, ¿o tú qué opinas?", cover: "34-p32-mommy-s-playground.webp",
    links: [
      { label: "Abrir la guía disciplinaria", url: "https://darkcry10.github.io/MommysPlayground/" }
    ] },
  { eyebrow: "TRANSVERSAL · ÁLBUM 0", title: "The Invisible Boy 2.0: The Dark Side of the Moon", subtitle: "Una dimensión no lineal organizada en X, Y y Z.",
    description: "Las versiones oscuras no se colocan como una continuación cronológica sencilla. Reescriben motivos de la obra original en coordenadas paralelas, puentes de evasión y sentencias finales.",
    relation: "¿Creías que ya conocías toda la historia del niño invisible? Qué curioso… La Luna también tiene una cara que casi nadie mira. Hay tres caminos esperando al otro lado: X, Y y Z. ¿Cuál vas a seguir?", cover: "29-p27-the-invisible-boy-2-0-the-dark-side-of-the-moon.webp" },
  { eyebrow: "ARCHIVO DE PERSONAJE · KERNEL", title: "The Invisible Boy", subtitle: "El archivo central de I.B.: identidad, símbolos, cronología y colección visual.",
    description: "Un expediente artístico dedicado al personaje que funciona como núcleo biográfico de DarkCry 1.0. Reúne su ficha, evolución, discografía, símbolos y archivo visual en un sitio independiente.",
    relation: "Antes de abrir los diarios, las cintas y los secretos, quizá deberías conocer al niño que dejó todo esto atrás. Aunque, entre nosotros, no estoy seguro de que él quisiera que encontraras su expediente.", cover: "01-p01-the-invisible-boy.webp", links: [{ label: "Abrir el archivo de I.B.", url: "https://darkcry10.github.io/TheInvisibleBoy/" }] },
  { eyebrow: "DIARIO · ARCHIVO RELACIONAL", title: "Your Eromenos", subtitle: "Confesión, doce entradas y una segunda historia en las láminas.",
    description: "Un manifiesto íntimo construido con apuntes escolares, llaves, espejos, puertas y referencias clásicas. El diario cuenta una versión; los objetos y las imágenes conservan indicios que no siempre se verbalizan.",
    relation: "Un secreto de un amor prohibido que I.B. estuvo mucho tiempo investigando y descubrió que en la antigua Grecia era normal", cover: "Your Eromenos.webp", coverThumb: "01-webp-alta/Your Eromenos.webp",
    links: [{ label: "Abrir la investigación escolar", url: "https://darkcry10.github.io/YourEromenos/" }] },
  { eyebrow: "DIARIO · ERA 1.9", title: "When the sky turned crimson (and warm)", subtitle: "Una libreta perdida organizada por días, semanas y meses.",
    description: "El relato de I.B. y Toño se despliega como un doble acto: ilusión de refugio, encuentro, conflicto religioso, memoria corporal y pérdida. Es un vínculo distinto al de Your Eromenos.",
    relation: "Cuando has vivido tan frío y triste por mucho tiempo, incluso una pequeña chispa puede encender un gran calor dentro de ti, tu corazón e incluso mucho más.", cover: "10-p09-when-the-sky-turned-crimson-and-warm-side-a.webp", links: [{ label: "Leer el diario perdido", url: "https://darkcry10.github.io/CrimsonSky/" }] },
  { eyebrow: "MASTER TAPE · 13 PISTAS", title: "The Horror Film That Is My Life", subtitle: "La biografía convertida en una cinta VHS de terror.",
    description: "Trece películas y tres Tracking Markers organizan experiencias de infancia, juventud y adultez. El terror funciona como lenguaje para nombrar aquello que antes no podía explicarse.",
    relation: "Son las 3:33 AM en algún lugar del mundo, así que… Ven y reproduce la cinta, ¿Que podría salir mal? ", cover: "30-p28-the-horror-film-that-is-my-life.webp", links: [{ label: "Explorar la cinta maestra", url: "https://darkcry10.github.io/HorrorFilm/" }] },
  { eyebrow: "ERA Z · EXPANSIONES DE RUTA", title: "Dolly & DCX — The Ice Throne / Shadow & Ban",
    subtitle: "Identidad, máscara, autonomía y conflicto con la interfaz.",
    description: "Las obras complementarias de la adultez amplían las rutas y las tensiones conyugales sin sustituir el Pilar I'm bad, so Bad. The Ice Throne se vincula con la Ruta A de Dolly; An Oxbow Made, from Me y The End of My Blue Hell desarrollan la Ruta B de Violet. Shadow & Ban permanece como expansión visual conectada.",
    relation: "Dos rutas, varias máscaras y un trono que no garantiza el control. La corona parece tener dueña, pero ¿quién está escribiendo las reglas esta vez?", covers: ["38-p36-the-ice-throne.webp", "59-p49-shadow-ban.webp"] },
  { eyebrow: "COLECCIÓN ANIMAL · ERA 4", title: "Therian Collection",
    subtitle: "Tres ramas animales, nueve pistas y una metamorfosis simbólica.",
    description: "Doggy / Wao, Kittens / Miau y Panthera / Feral organizan una colección musical y narrativa sobre deseo, fidelidad, autoridad, consentimiento, vulnerabilidad y territorialidad. Sus portadas originales, las convergencias con otras obras y la lectura de sus símbolos se reúnen en un sitio propio. Es una expansión complementaria de la Era 4, no un quinto Pilar.",
    relation: "¿Sabes que es un Therian?, bueno nosotros tampoco, pero en su lugar puedes explorar la colección de canciones de la gatita traviesa Dolly o su posterior evolución a toda una fiera, ¿Te adentraras a su fauces?" ,
    covers: ["49-p45-therian-collection-daddy-s-big-c-ck.webp", "51-p46-therian-collection-kitty-kitty.webp", "52-p47-therian-collection-grrr-grrr.webp"],
    links: [
      { label: "Visitar el sitio", url: "https://darkcry10.github.io/TherianCollection/" }
    ] },
  { eyebrow: "ERA Z · RAMA MATERIAL", title: "Black Tuesday EP", subtitle: "La asfixia económica y el cansancio de la vida adulta.",
    description: "Cadenas de números, deudas, intereses y trabajo convierten la precariedad en una presión cotidiana. Es una obra conectada con la dimensión material de la Era Z, sin ser uno de los cuatro Pilares matrices.",
    relation: "Es martes. El banco no está de humor, las cuentas tampoco y parece que hasta respirar tiene intereses. ¿Listo para revisar cuánto cuesta seguir adelante?", cover: "60-black-tuesday-ep.webp" },
  { eyebrow: "SUB-ERA 3.5 · FRACTURA EXTERNA", title: "Echoes of Blue EP", subtitle: "El umbral nocturno de la ciudad hacia los moteles.",
    description: "Tres canciones —Midnight steps, Hotel bed y Walking through the blue Street— registran el impacto material del desamparo y la inanición. I.B. y Violet cruzan el umbral de los moteles y formalizan el intercambio somático por resguardo.",
    relation: "La noche tiene sus propias direcciones; algunas terminan en una habitación de motel y otras no llevan a ninguna parte. La ciudad no ofrece refugio gratis. ¿Vas a cruzar el umbral?", cover: "18-p17-echoes-in-blue.webp" },
  { eyebrow: "SUB-ERA 3.9 · UMBRAL TERMINAL", title: "Borrowed Warmth", subtitle: "Trece canciones sobre calor prestado y deterioro identitario.",
    description: "Desde los 16 años hasta rozar los 20, I.B. pasa de la supervivencia desamparada al papel instrumental del falso cazador. Violet, Dolly, DCX e I.B. aparecen en una secuencia que culmina en Poisoned Fire. El CT definitivo de esta sub-era queda pendiente de integración.",
    relation: "Trece canciones, varias presencias y un calor que nunca fue completamente tuyo. Al principio solo querías sobrevivir al frío; ¿en qué momento empezaste a parecerte al cazador?", cover: "" },
  { eyebrow: "ERA 4.9 · EXPANSIÓN DEL PILAR 4", title: "Bad Baby EP", subtitle: "Seis pistas bajo la etapa ejecutiva de DCX.",
    description: "Double Trouble, Grrr grrr, Married dared, In your car, More/Dame más y Another prolongan la mutación de Era 4.0 sin reemplazar el cuarto Pilar I'm bad, so Bad.",
    relation: "Dolly, sonríe. El guion ya está escrito y alguien ha decidido qué papel te toca interpretar. Pero dime: ¿la muñeca sigue el juego o está aprendiendo a manejar los hilos?", cover: "20-p19-bad-baby.webp" },
  { eyebrow: "ERA Z · ESTRENADO", title: "Smoke In The Kitchen", subtitle: "Un recetario doméstico que se abre en dos decisiones.",
    description: "Cinco recetas forman el tronco común. Después, Dolly's Path aviva el fuego y Violet's Decision permanece entre humo y anestesia. El álbum articula el conflicto conyugal de la Era Z mediante la metáfora del hambre, la mesa y el hogar.",
    relation: "La cocina está encendida, el fuego es lento pero, ¿alcanzarás a salir antes de que el humo llene la casa o te quedarás dentro?", cover: "61-smoke-in-the-kitchen.webp", links: [{ label: "Abrir el recetario", url: "https://darkcry10.github.io/SmokeInTheKitchen/" }] },
   { eyebrow: "JUEGO TÁCTICO · PLAYTEST 1.0", title: "El Altar de las Bestias", subtitle: "Un simulador asimétrico del bestiario de DarkCry 1.0.",
     description: "Experiencia táctica local con modo contra IA o para dos personas en el mismo dispositivo. Una adaptación digital de prueba basada en el Manual Oficial Homologado v2.0; no es multijugador en línea.",
     relation: "El bestiario ya está abierto y las criaturas esperan su turno. Escoge tus piezas, mide el terreno y no confundas una partida de prueba con una victoria segura. ¿Te enfrentarás a la máquina o a alguien sentado a tu lado?", links: [{ label: "Jugar en el navegador", url: "https://darkcry10.github.io/altar-de-las-bestias/" }] }
];

const songLoreDatabase = [
  // THE HORROR FILM THAT IS MY LIFE
  {
    title: "Possession & Alien (TM 1 - Pistas 1 y 2)",
    category: "horror",
    album: "The horror film that is my life",
    character: "I.B. 🫥",
    analysis: "En 'Possession', el nacimiento es retratado como un desgarramiento ('From your bloody body, my own body was torn') que hereda la oscuridad materna desde la semilla. En 'Alien', el niño queer despierta al anochecer sintiéndose fuera de este planeta mientras su madre mira la televisión sin comprender su naturaleza.",
    lyrics: `[Possession - Chorus]
But me, oh what happened to me?
The shadows took over, possessed since a seed
Inheriting your blood, the scars and the pain
Hiding the sorrow while going insane
This is my cursed possession!

[Alien - Chorus]
You hear the moon calling through whispers of gray,
Deep down you know that the cold is okay.
You stare at the stars, wishing for another place,
'Cause down here on Earth, you just feel out of space.`
  },
  {
    title: "The shape of water & Zombie (Pistas 3 y 4)",
    category: "horror",
    album: "The horror film that is my life",
    character: "I.B. 🫥",
    analysis: "La escuela como segundo escenario de tortura: en 'The shape of water' le prohíben entrar al aula hasta que se corte el cabello largo, castigando su intento de verse 'pretty'. En 'Zombie', su delgadez e insomnio hacen que lo llamen muerto en vida, pero el puente revela que prefiere las piedras de los niños antes que enfrentar la sombra de 'Ella' en casa.",
    lyrics: `[The shape of water - Verse 3]
I asked the teachers to let me look pretty,
My short hair just makes me feel so gritty.
But a boy with long hair is their biggest fear,
They forced me to cut it to keep me here.

[Zombie - Bridge]
Their words are sharp, but they are only kids 
It’s nothing compared to the things that She says 
I'd rather take their stones and their silent bids 
Than face Her dark shadow when the daylight ends.`
  },
  {
    title: "Sabbath & Poltergeist Vol. 2 (Pistas 5 y 6)",
    category: "horror",
    album: "The horror film that is my life",
    character: "I.B. 🫥",
    analysis: "Cierre del Tracking Marker 1. 'Sabbath' expone las reuniones familiares de los sábados como un aquelarre donde sacrifican la juventud de los hijos para fingir perfección. 'Poltergeist Vol. 2' muestra al niño escondido tras la puerta de madera abrazando a su león de peluche mientras los gritos retumban en su cráneo.",
    lyrics: `[Sabbath - Chorus]
Every Saturday you call the session
Where we sacrifice a piece of who we are
Bound together in a dark confession
Every Saturday we wear the disguise
At least we get to fake that we are whole

[Poltergeist Vol. 2 - Bridge]
I hide behind the wooden door, trying to block her name
My only friend, my stuffed lion toy
Heard my wild crying, a broken little boy`
  },
  {
    title: "Exorcism, Vampire heart & The Black Cat (Pistas 7, 8 y 9)",
    category: "horror",
    album: "The horror film that is my life (TM 2)",
    character: "I.B. 🫥 / Violet 🎧",
    analysis: "El acto de nombrar a los monstruos. 'Exorcism' denuncia al médico que llama 'exageración' al trauma; 'Vampire heart' señala en segunda persona a la madre que devora el espíritu de sus hijos; y 'The Black Cat' invoca a Edgar Allan Poe para describir a la familia como una soga alrededor del cuello.",
    lyrics: `[Vampire heart - Chorus]
Lady of the night with a vampire heart,
Feeding on the innocence of youth and grace,
Draining those who loved you right from the start,
Leaving them cold, hollowed out, erased.

[The Black Cat - Chorus]
As dark as the night, but warm as the dawn
It’s the hell that will swallow us before too long
Losing the spark in my eye, watching it fall
With a rope around my neck that you call family after all`
  },
  {
    title: "Psycho & Succubus (Pistas 10 y 11)",
    category: "horror",
    album: "The horror film that is my life (TM 2)",
    character: "Tríada I.B. • Violet • Dolly",
    analysis: "'Psycho' documenta la partición de la mente en tres ('Me, you, and him') hablando a solas en el pasillo. 'Succubus' es el corazón real del álbum: conectando directamente el campo de cempasúchil (Era 1.5) y el amante de otoño en sábanas de seda (Era 1.9), el joven al que llamaron 'demonio' decide habitar el insulto y volverse súcubo para devorar a los hombres antes de ser destruido.",
    lyrics: `[Psycho]
1, 2, 3 Tell me what do you see?
When you talk to yourself in the hall...
Me, you, and him, we all know what it means

[Succubus - Intro & Verse 2]
In a field of marigolds, where the colors used to bloom...
Where my quiet innocence was buried in the gloom.
Then came the autumn lover, the one who claimed he cared,
on sheets of heavy silk, he showed me how to be impaired...
And I’ll be... the demon in the night eating souls to make them pay.`
  },
  {
    title: "Frankenstein & Insidious (TM 3 - Pistas 12 y 13)",
    category: "horror",
    album: "The horror film that is my life",
    character: "I.B. 🫥 (Cierre de la Cinta)",
    analysis: "En 'Frankenstein', el primogénito se reconoce como un experimento de sótano cosido con la frialdad de ella y el caos de él. En 'Insidious' (Bad Ending), tras olvidar sus pastillas para el corazón y la ansiedad en medio de una crisis de llanto en la alfombra de su sala, siente frío y calma mientras el reloj se detiene y el demonio usa su sangre y médula como tinta.",
    lyrics: `[Frankenstein - Chorus]
I am not complete, there’s a piece I’m always missing,
She left me shattered, but overflowing...
Built with different traumas taking their toll.

[Insidious - Chorus & Outro]
I wanna be okay, I swear to God
But my hands and my feet are freezing cold...
But they never pulled the demon out of me
The one who uses my blood as its ink
Uses my marrow to write what it sees
Torturing my soul... I'm addicted on the brink...`
  },

  // MOMMY'S PLAYGROUND
  {
    title: "Red Yoyo & Blue Yoyo",
    category: "mommy",
    album: "Mommy's playground",
    character: "'Ella' (La Madre) hacia I.B.",
    analysis: "Canciones cantadas desde la escalofriante perspectiva de 'Ella'. El niño es reducido a un yo-yo que la madre sube cuando quiere jugar y estrella contra el suelo cuando llega cansada o aburrida, culpándolo por estar cerca ('you are the toy where my demons collide').",
    lyrics: `[Red Yoyo - Chorus]
Up and down, high and low, my little yoyo,
Today I give you love, tomorrow I lose control.
I say "I love you" only when I want to play,
And when I get tired, on the floor you will stay.
Down, go down, and drop to the floor,
I'll pull you right up when I'm wanting some more.

[Blue Yoyo - Verse 2]
What is a little blood between just us two?
If I make you bleed, it's to show my love for you.`
  },
  {
    title: "Blue Top & Red Top",
    category: "mommy",
    album: "Mommy's playground",
    character: "'Ella' (La Madre)",
    analysis: "La metáfora del trompo ('Spin, spin around again'): el gaslighting materno exigiendo que el hijo deje de hacer preguntas, no mire las sonrisas de otras familias y adapte su mente a los deseos de ella, asegurándole que 'sin mí no eres nadie y no sobrevivirás afuera'.",
    lyrics: `[Blue Top - Chorus]
Spin, spin, and spin around again,
I promise one day I'll change how I think then.
Spin, spin, do it just one more time,
Settle for this reality, fall into line...
You're foolish if you think that I'll rearrange,
It's your way of thinking my desires will change.`
  },
  {
    title: "Red Ball, Blue Ball, Mommy's Love & Heavy Love",
    category: "mommy",
    album: "Mommy's playground",
    character: "'Ella' (La Madre)",
    analysis: "La culminación de la Cold Law (Mandamientos 6 y 7). En 'Red/Blue Ball' destruye la autoestima del hijo ('Eres un tonto, un inútil... solo lo dije porque estaba enojada, ¿quién podría amarte sino yo?'). En 'Mommy's Love' y 'Heavy Love' declara que los abrazos son para débiles y que su amor es frío y pesado, pero nunca cambiará.",
    lyrics: `[Red Ball - Chorus]
Will anyone ever love someone like you?
I do it, you should be grateful that I do...
You are a fool (I only said it 'cause I was mad).
You're useless (I said it 'cause I was tired and sad).
Just look at you, who'd love you? (I said it without a thought).

[Heavy Love - Chorus]
I am this way, and I am never gonna change...
My love, although it's cold, is tough but it is real,
Deep inside my heart, it's a heavy love to feel.`
  },

  // BLACK TUESDAY EP
  {
    title: "Chains of numbers, Drowning in Dues & Caught in the haze",
    category: "tuesday",
    album: "Black Tuesday EP",
    character: "I.B. Adulto / Violet",
    analysis: "El trauma de la precariedad económica en la adultez. Los números en rojo se vuelven cadenas, el sueldo desaparece como un fantasma apenas llega y la pantalla rota del celular refleja un estado interno fracturado mientras espera el autobús bajo la lluvia.",
    lyrics: `[Chains of numbers - Chorus]
The numbers are chains now, a fear I can't dismiss
They treated me like a criminal, misunderstanding my bliss...
Money, money, for God's sake, why do I lack?
It's not that I wanted, I just want to survive this track.

[Drowning in Dues - Chorus]
And I'm drowning in dues, a Phantom I choose.
A ghost inside my very room, watching all my money bloom
Just to vanish into empty gloom.`
  },
  {
    title: "The sound of debt, High interest lonely & Black Tuesday",
    category: "tuesday",
    album: "Black Tuesday EP",
    character: "I.B. Adulto",
    analysis: "Desmonta la promesa rota de la infancia ('Mamá dijo: obtén un título para ser alguien'). A pesar de haberse desvelado estudiando y trabajando sin descanso, las tasas de interés, el desempleo y una economía salvaje lo dejan hundido en el sofá bajo un 'sol negro' en un Martes Negro.",
    lyrics: `[High interest lonely - Chorus]
Stop swallowing my life, stop eating my gold,
I curse this plastic card and the lies I was told...
Mom said "get a degree to be someone, my dear,"
But the classroom was silenced by hunger and fear.

[Black Tuesday - Chorus]
In the endless pouring rain of the bills I have to pay
In a wild economy, where the bottom is where I stay
Underneath the cruelest light, of a black sun shining down
My sweet honey money's gone, before I even hit the town.`
  },

  // SHADOW & BAN
  {
    title: "Algorithm, Ghost in the Interface & System error",
    category: "shadowban",
    album: "Shadow & Ban",
    character: "DarkCry 1.0 / DCX",
    analysis: "La confrontación directa contra la tiranía digital. En 'Ghost in the Interface' (evolución de Book of faces) y 'System error', denuncia cómo un juez algorítmico invisible cierra y borra su cuenta y más de cien almas conectadas por un pequeño error de una cuenta antigua de hace tres años, justo cuando había decidido hacer las cosas bien.",
    lyrics: `[Ghost in the Interface - Chorus]
Who gave you the power to act like a king?
To wipe out my world and to tear off my wings?
I did nothing wrong, so why do you hate?
Your book of faces has written my end,
and now I’m a ghost to every single friend.

[System error - Verse 2]
It’s a delayed sentence you threw in my face,
an algorithm judge that erased my whole space.
An invisible world, and more than a hundred besides,
erased in a second where logic divides.`
  },
  {
    title: "Whit arrow, red box / You, Tu & A shot of fake love / An Instant, A gram",
    category: "shadowban",
    album: "Shadow & Ban",
    character: "DarkCry 1.0 / Dolly & DCX",
    analysis: "Doble par de canciones Espejo bilingües sobre las grandes plataformas. 'Whit arrow, red box' y 'You, Tu' atacan a la 'flecha blanca en el cuadro rojo' (YouTube) por volverse un juez de cristal insensible que apaga la luz del cuarto del artista. 'A shot of fake love' y 'An Instant, A gram' exponen la adicción a los corazones en pantalla (Instagram) que primero alimentan el ego y luego te silencian de un clic.",
    lyrics: `[You, Tu - Coro & Verso 2]
You, Tu, You, Tu... Tell me why you're so cruel.
¿Por qué ahora apagas mi luz?
Y me encierras de golpe en el fondo de tu baúl.
Una flecha blanca en un cuadro rojo,
¿Por qué tengo que existir ahora a tu antojo?

[An Instant, A gram - Coro]
Instant (Shot, shot, shot) - Un instante para este amor.
(You have an instant, you have a gram)
Have an instant, have a gram. (Insta... Gram)`
  },

  // MY LIVE HOME & A PLEA FOR SHELTER
  {
    title: "Cold at home, Purple Crayon & Stuffed Lion (Side A)",
    category: "home",
    album: "My LIVE 'HOME' (Side A)",
    character: "I.B. 🫥 (Niñez)",
    analysis: "El núcleo del Side A. Usa elementos infantiles (crayones morados, cuadernos de dibujo y el león de peluche con ojos de botón) para narrar cómo el niño oculta los moretones en los brazos diciendo que 'se cayó' y se refugia en el rincón del clóset antes de decidir escapar en 'Scape'.",
    lyrics: `[Purple Crayon - Chorus]
You painted my arms with a purple crayon
And stained my mouth red when I spoke for too long
If they see the blue, I will say that I fell
It hurts me a little, but it's love, so you tell.

[Stuffed Lion - Chorus]
Crying right here underneath all my covers,
hugging my little stuffed lion so tight.
Hiding away in the dark closet corner,
where only my lion can watch as I cry.`
  },
  {
    title: "Cold All Around, Eat Cigarettes, Locked Door & Need The Green (Side B)",
    category: "home",
    album: "A Plea for Shelter (Side B · paralelo a Eras 3.5–3.9)",
    character: "I.B. 🫥",
    analysis: "La novela sonora de la supervivencia urbana, narrada en paralelo al tramo de las Eras 3.5–3.9: Noche 0 en el asfalto helado ('Cold All Around'); fumar un cigarro para calmar el hambre conservando los poemas ('Eat Cigarettes'); el engaño del hombre que cierra con llave para cobrar el techo con su cuerpo ('Locked Door'); y la decisión de cobrar dólares para no dormir en la estación ('Need The Green'). Sus dos rutas finales —Soul Road y Body Road/Captivity— son desenlaces alternativos, no una secuencia lineal.",
    lyrics: `[Eat Cigarettes - Chorus]
I've got nothing left but a single cigarette,
So I'll smoke and I'll smoke to forget the regret...
At least I brought my poems, no matter what the cost.

[Locked Door - Chorus]
He called you inside, and the door was closed tight.
He told you "you can stay," promising the light,
(But you know that the shelter was part of the scam.)`
  },
  {
    title: "Crying In The Bubblebath (9a) vs. Captivity (9b)",
    category: "home",
    album: "A Plea for Shelter (Side B - Los Dos Caminos Finales)",
    character: "I.B. 🫥 / Semilla de Dolly 💛🖤",
    analysis: "El doble clímax del Side B: 'Soul Road' (9a) donde el daño se interioriza y el alma se rinde en la bañera, frente a 'Body Road' (9b - Captivity), donde el joven león queda enjaulado pero jura que algún día 'volteará todo este juego' (el easter egg pre-nacimiento de Dolly).",
    lyrics: `[9a: Soul Road - Crying In The Bubblebath]
I’ll fill the bathtub with water to the brim
With delicate bubbles while the lights go dim
I know I had a whole lifetime ahead
But I don't want to suffer in this porcelain bed

[9b: Body Road - Captivity]
Now I'm just a young lion locked in a cage,
Caught in his bed by the hunter's dark rage...
I'm just a foolish young boy, making a show,
But someday I'll flip this whole game, that's for sure.`
  },

  // WHEN THE SKY TURNED CRIMSON
  {
    title: "Honey lonely, Otoño & Silk sheets (Lado A)",
    category: "crimson",
    album: "When the sky turned crimson (and warm)",
    character: "I.B. (16 años)",
    analysis: "La construcción de la ilusión en la Era 1.9: el adolescente de 16 años conoce por internet a Toño (20 años), ignora la diferencia de edad por su hambre de afecto, viaja a conocerlo en otoño y acepta el dolor físico en las sábanas de seda del hotel con tal de no quedarse solo.",
    lyrics: `[Honey lonely - Bridge]
You're twenty years old, turned to a new page
If I am sixteen, what does it mean?
Just tell me you love me behind the screen...

[Silk sheets - Final Chorus]
Stripping me down, wrapped in silk on the bed
You tell me you love it, taking the lead
It hurts just a little... but I love that you're here instead.`
  },
  {
    title: "The cross of love, Ocean abyss & Burn the heaven (Lado B)",
    category: "crimson",
    album: "When the sky turned crimson (and warm)",
    character: "I.B. 🫥",
    analysis: "El descenso a las cenizas. En 'The cross of love', la madre fanática de Toño lo hace arrodillarse y lo golpea con una vara frente a la cruz de plata. En 'Ocean abyss' intenta lavar en la ducha el cempasúchil previo de la Era 1.5. En 'Burn the heaven', la madre quema sus cuadernos de poemas y su león de peluche mientras Toño permanece arrodillado sin defenderlo.",
    lyrics: `[Ocean abyss - Verse 1]
The water tried one day to wash the marigold scent away
From something I let happen, being young and so naive...

[Burn the heaven - Climax]
Please tell me, tell them to stop, I'm just a foolish boy!
My stuffed lion was my everything, my only joy!
The only thing that kept the lonely child in me!
Why is my stuffed lion burning in this mess?!`
  },

  // ÁLBUM 0 (X-Y-Z) & DOLLY / DCX
  {
    title: "Corpse party, Poltergeist & The way you made me (Era X)",
    category: "darkside",
    album: "The Dark Side of the Moon (Álbum 0 - Índices X1, X2, X3)",
    character: "I.B. (Sombra Paralela)",
    analysis: "Las Versiones Oscuras paralelas al Álbum 1: mientras el I.B. original lloraba en silencio, la Era X convertía la cena solitaria en una fiesta de cadáveres ('Corpse party'), el amor fantasma en golpes contra el suelo ('Poltergeist') y la culpa de 'The Worst Son' en acusación directa a la madre ('The way you made me').",
    lyrics: `[Corpse party - Chorus]
You built a party out of hollow bones,
Look at their eyes, just empty stones.
If I leave, you’re nothing on your own,
One day you’ll reap the grief you've shown.

[The way you made me - Verse 3]
But you won't always be able to show that face,
Mother, I'll tell you, the time has come.`
  },
  {
    title: "Razor heart, The rusty shell & Attention (Era Y)",
    category: "darkside",
    album: "The Dark Side of the Moon (Álbum 0 - Índices Y1, Y2, Y4)",
    character: "I.B. / Violet",
    analysis: "El puente de endurecimiento: el corazón de papel se afila en cuchilla ('Razor heart'), el brillo académico ignorado se oxida en un caparazón que usa el dolor como combustible ('The rusty shell') y la invisibilidad se transforma en exigencia voraz de ser mirado por hombres ('Attention').",
    lyrics: `[Razor heart - Chorus]
I own a paper heart that turned into a blade,
cutting everyone through the mess I've made.

[The rusty shell - Chorus]
I struggle so much just to understand you,
The pain I carry is the strength I cling to.
It’s the heavy fuel for this rusty old shell,
the one that protects me from this living hell.`
  },
  {
    title: "Immaculate prison, Plastic flowers & Broken doll (Era Z)",
    category: "darkside",
    album: "The Dark Side of the Moon (Álbum 0 - Índices Z1, Z2, Z3)",
    character: "I.B. Adulto",
    analysis: "La Sentencia Final (Parte 9 de la cronología, posterior a Bad Baby). Al obtener finalmente un hogar real y un esposo, el protagonista descubre que crecer entre 'flores de plástico' le impide habitar la paz, sintiéndola como una cárcel inmaculada que sabotea mediante la infidelidad y tratando a quien lo ama como una muñeca rota.",
    lyrics: `[Immaculate prison - Chorus]
Now my comfort and my perfect little life
Are nothing but an immaculate jail.
I grew up surrounded by flowers of plastic,
In a home where the love was never quite real.

[Broken doll - Chorus]
Just like a toy, I treated you so,
Tossing you high, then letting you go.
Loving you cruelly... I’m the one to blame.`
  },
  {
    title: "More/Dame más, Double Trouble, DELETE My Age & Under my thumb",
    category: "dolly-dcx",
    album: "I'm bad, so bad / Bad Baby / The Ice Throne",
    character: "Dolly 💛🖤 & DCX 🦊",
    analysis: "La Era de la Liberación. Dolly y DCX rompen sistemáticamente los 7 mandamientos de la Cold Law: de la invisibilidad pasan al exhibicionismo en Full HD ('Under my thumb'), y del vacío paterno pasan al dominio sobre figuras de autoridad ('Double Trouble', 'DELETE My Age').",
    lyrics: `[More/Dame más - Chorus]
Baby yo no soy tuya,
Yo no soy de tu propieda-a-a-a-ad
Así que me busco a otro papi
Que en la cama me haga grita-ah-ah-ah-ar

[Delete My Age - Chorus]
Delete my age, pretend I'm danger
Say my name like I'm a stranger
You're not my father, but you could be my man.`
  },
  {
    title: "Echoes of Blue EP (Era 3.5)",
    category: "chronology",
    album: "Echoes of Blue EP · Era 3.5",
    character: "Invisible Boy / Violet",
    analysis: "Sub-era de fractura externa entre el Pilar 3.0 y el siguiente umbral. Midnight steps presenta el deambular nocturno y el intercambio de unas horas de calor; Hotel bed profundiza en el cuerpo como pago por refugio temporal; Walking through the blue Street muestra el intento de amortiguar los recuerdos con pastillas, audífonos y música. El EP registra el impacto material del desamparo y la inanición, no el colapso terminal de la Era 3.",
    lyrics: ""
  },
  {
    title: "Borrowed Warmth (Era 3.9)",
    category: "chronology",
    album: "Borrowed Warmth · Era 3.9",
    character: "Violet / Dolly / DCX / Invisible Boy",
    analysis: "Sub-era de umbral terminal y puente hacia la adultez. Su secuencia oficial de trece pistas es: Concrete Jungle, Hunter, Don't make the party stop, The Warm of Youth, Dead inside but still horny, Turn Off, The Dark Room, Red light, Dark room, A hug after sex, Drunk call, Ctrl+C, Bored y Poisoned Fire. El recorrido abarca desde los 16 años, pasa por los 18 y se aproxima a los 20; la confrontación de las vertientes Azul y Carmesí culmina en Poisoned Fire. El cuestionario técnico definitivo de esta sub-era continúa pendiente.",
    lyrics: ""
  },

];

// 7. ÍNDICE OFICIAL DE LAS 169 OBRAS REGISTRADAS (CERTIFICADO Nº 2026-A-8311)
const registered169Works = [
  "1. Book of faces", "2. System error", "3. Don't make me go", "4. He Was Older", "5. He was much older",
  "6. Find me", "7. Little Puppy Need Rest", "8. Easy Way Out", "9. Caught in the haze", "10. Chains of numbers",
  "11. Drowning in Dues", "12. The sound of debt", "13. High interest lonely", "14. Black Tuesday", "15. Ring Ring",
  "16. Pendulum heart", "17. Sugar-Coated Lies", "18. These Mirrors", "19. Ashes and Goodbye", "20. Kiss and forget",
  "21. I don't want", "22. In the end", "23. Though It Hurts", "24. The Last Call", "25. I'm Ok",
  "26. Fallen illusion", "27. Cold Exit", "28. Too late, for me", "29. Crystal logic", "30. I don't want to cry",
  "31. Paper Vows", "32. Síndrome de Sombra", "33. Shattered Life", "34. A Bitter Slip", "35. Don't call me back",
  "36. Dwell in the Dark", "37. Chasing Seconds", "38. Tan tarde", "39. Dear AI", "40. Tell me",
  "41. Echoes in the neon", "42. Memories of Last Party", "43. Poli/Amor", "44. Searching for light", "45. Dead wings",
  "46. A brand new headache", "47. Soy tu perro", "48. Band-Aids", "49. A word, love", "50. El Chico invisible",
  "51. Soy el chico Invisible", "52. El peor hijo", "53. Soy el peor hijo", "54. Rosas marchitas", "55. 3:00 AM",
  "56. Juegos de un niño", "57. Corazon de papel", "58. Agridulce soledad", "59. I miss the dirt", "60. Angel del invierno",
  "61. 11:11", "62. Once once", "63. Let you go", "64. Forbidden bite", "65. Delete My Age",
  "66. Man better be hung", "67. Cream/Pie", "68. Invisible Boy", "69. Paper Heart", "70. Children's Game",
  "71. Hide & Seek", "72. Unseen Brilliance", "73. Bittersweet Loneliness", "74. Disappear", "75. Ghost Love",
  "76. Long Nights", "77. Withered Roses", "78. Take me home", "79. The Worst Son", "80. My own skin",
  "81. Self love", "82. Curious for love", "83. Marigold Scent", "84. Sickness", "85. After the shame",
  "86. Moving on", "87. Fleeting Warmth", "88. Fire", "89. Soul's fire", "90. Drenched",
  "91. The water", "92. Wake up at 3:00 AM", "93. The awakening", "94. The same awakening", "95. Waking in circles",
  "96. Indifference", "97. Blurred view", "98. In my tears", "99. More than just letters", "100. A hundred lines",
  "101. Angel in disguise", "102. S.O.S", "103. When I'm gone", "104. I'm Sorry", "105. Find me in every tree",
  "106. I'm down", "107. Erase You", "108. Run from home", "109. Lonely nights", "110. Bitter Fumes",
  "111. Lost", "112. Lost in the city", "113. Fleeting Nights", "114. Just for tonight", "115. Broken",
  "116. Midnight steps", "117. Hotel bed", "118. Walking through the blue Street", "119. ¡Oh my!", "120. ¡Oh more!",
  "121. ¡Oh ah!/Tonight", "122. Go go", "123. Come & Go", "124. I like so much", "125. Grays pants",
  "126. Más/AG", "127. Double Trouble", "128. Grrr grrr", "129. Married dared", "130. In your car",
  "131. More/Dame más", "132. Another", "133. Miau miau", "134. Wao wao daddy", "135. Bigger than my",
  "136. Lover", "137. Attention", "138. Razor heart", "139. Broken doll", "140. The rusty shell",
  "141. Corpse party", "142. I don't wanna know", "143. Poltergeist", "144. ADDICTED", "145. Immaculate prison",
  "146. The way you made me", "147. Seed of my own hell", "148. Lenses", "149. Armor", "150. Runaway",
  "151. Broke down", "152. Sunglasses at midnight", "153. Fog and conformity", "154. Hidden fire", "155. Ashes of my own hell",
  "156. Dante's inferno PT 1 'Mommy tell me'", "157. Dante's inferno PT 2 'fall'", "158. On my own", "159. Bla bla bla", "160. Rose-Colored glasses",
  "161. Drive", "162. I'M BAD, SO BAD", "163. High, Stay", "164. The ruler", "165. Back to bad",
  "166. Under my thumb", "167. Nopor Queen", "168. Algorithm", "169. Marigold tears"
];

/* FRAGMENTS_DATA:START */
const workFragments169 = [{"n":1,"r":"1. Book of faces","t":"Book of faces","s":"book-of-faces","a":"Shadow & Ban","l":"en","f":"Who gave you the power to act like a king?\nTo wipe out my world and to tear off my wings?\nI did nothing wrong, so why do you hate?\nWhy won't you just let me accept my own fate?\nYour book of faces has written my end,\nand now I’m a ghost to every single friend."},{"n":2,"r":"2. System error","t":"System error","s":"system-error","a":"Shadow & Ban","l":"en","f":"I didn't want to, but you forced my hand.\nWho let you be a tyrant and ruin my plans?\nIf I did nothing wrong, why are you so cold?\nWhy won't you let my own story unfold?\nFor a mistake from three years or so back,\nyou’ve chosen to wipe me and fade into black.\nTell me, who do you think you are to decree,\nthat people can no longer listen to me?"},{"n":3,"r":"3. Don't make me go","t":"Don't make me go","s":"don-t-make-me-go","a":"Compilación · Poemas y canciones del archivo","l":"en","x":1},{"n":4,"r":"4. He Was Older","t":"He Was Older","s":"he-was-older","a":"Compilación · Poemas y canciones del archivo","l":"en","x":1},{"n":5,"r":"5. He was much older","t":"He was much older","s":"he-was-much-older","a":"Compilación · Poemas y canciones del archivo","l":"en","x":1},{"n":6,"r":"6. Find me","t":"Find me","s":"find-me","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"Look for me in every tree or just plant a seed between the marble walls or in the sand where\nwe used to breathe\nFind me in the sunset's glow, a memory that won't let go"},{"n":7,"r":"7. Little Puppy Need Rest","t":"Little Puppy Need Rest","s":"little-puppy-need-rest","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"My little puppy, you need some rest,\nLean on my shoulder, put your heart to the test.\nI can’t give you everything, I wish that I could,\nBut I hear your frustration, and it's understood."},{"n":8,"r":"8. Easy Way Out","t":"Easy Way Out","s":"easy-way-out","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"If the easy way out is a door\nI’m standing here with shaking hands\nTracing every crack in the floor\nLike a map I don’t understand\nI don’t wanna go\nI don’t wanna stay\nSomeone pull me out\nOf this halfway place"},{"n":9,"r":"9. Caught in the haze","t":"Caught in the haze","s":"caught-in-the-haze","a":"Black Tuesday EP","l":"en","u":"https://open.spotify.com/track/5ydA9nxXUzRGZdiVqcj6Tv","f":"Bills piled high like mountains, I can't breathe\nLiving life in shades of gray, I'm losing the light\nFinancial chains around me, oh, they won't sway"},{"n":10,"r":"10. Chains of numbers","t":"Chains of numbers","s":"chains-of-numbers","a":"Black Tuesday EP","l":"en","u":"https://open.spotify.com/track/5HJo0OIGWT8h86OASYL97S","f":"Waiting for the bus in the grey rain\nDrenched from head to toe, my soul feels pain\nThe numbers are chains now, a fear I can't dismiss\nThey treated me like a criminal, misunderstanding my bliss"},{"n":11,"r":"11. Drowning in Dues","t":"Drowning in Dues","s":"drowning-in-dues","a":"Black Tuesday EP","l":"en","u":"https://open.spotify.com/track/1LTnK6uYdpqissGEg0fPDO","f":"I see the zeroes on the screen,\nA number that just feels unclean.\nMy credit card's a monster's gentle hold,\nAnd I'm drowning in dues, A Phantom I choose."},{"n":12,"r":"12. The sound of debt","t":"The sound of debt","s":"the-sound-of-debt","a":"Black Tuesday EP","l":"en","u":"https://open.spotify.com/track/09mweg38L0qcRjR4z5Bz53","f":"Noise, noise, so much noise... does the money have a voice?\nThe water's at my neck and the debts are rising high,\nMoney, oh God, it's a need, not a greed...\nWorking 'til the dark just to sow a hollow seed."},{"n":13,"r":"13. High interest lonely","t":"High interest lonely","s":"high-interest-lonely","a":"Black Tuesday EP","l":"en","u":"https://open.spotify.com/track/3u6jKY1k7c7ff1xXHTRkeB","f":"Mom said \"get a degree to be someone, my dear,\"\nBut the classroom was silenced by hunger and fear.\nStop swallowing my life, stop eating my gold,\nI curse this credit trap, I'm bought and I'm sold."},{"n":14,"r":"14. Black Tuesday","t":"Black Tuesday","s":"black-tuesday","a":"Black Tuesday EP","l":"en","u":"https://open.spotify.com/track/2VoDRfR5aXlxmd2IRTsOdT","f":"Underneath the cruelest light, of a black sun shining down\nMy sweet honey money's gone, before I even hit the town\nI'm depressed upon my sofa, drowning deep in this dismay\nWith no other options left on this heavy Black Tuesday"},{"n":15,"r":"15. Ring Ring","t":"Ring Ring","s":"ring-ring","a":"Compilación · Poemas y canciones del archivo","l":"es","x":1},{"n":16,"r":"16. Pendulum heart","t":"Pendulum heart","s":"pendulum-heart","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"And now it’s on me, I’m wearing the blame,\nEverything’s broken, it’s always the same.\nI don’t know what else you wanted to see,\nOr why you stayed just to torture me.\nYou’ve got me running in circles, all over the floor,\nIt’s the only game you play anymore."},{"n":17,"r":"17. Sugar-Coated Lies","t":"Sugar-Coated Lies","s":"sugar-coated-lies","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"There are hidden truths inside this heart of mine,\nThat shouldn’t see the light, that crossed the line.\nTears are falling down on the looking glass,\nGuilt is just the price for the hours that pass.\nSugar-coated lies, tasting oh so sweet,\nForbidden secrets that the grave will keep."},{"n":18,"r":"18. These Mirrors","t":"These Mirrors","s":"these-mirrors","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"I don’t want to look into these mirrors,\nIt’s too cruel, the way my heart delivers.\nThe tears start to fall upon these mirrors,\n’Cause nobody sees the good, just my shivers.\nMirrors that lie, mirrors made of ice,\nShowing me shadows, making me pay the price."},{"n":19,"r":"19. Ashes and Goodbye","t":"Ashes and Goodbye","s":"ashes-and-goodbye","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"Things, for a long time, have been\nIn such a bitter and cruel way.\nI'm only hurting myself within,\nWith this stupid, empty hope, I stray."},{"n":20,"r":"20. Kiss and forget","t":"Kiss and forget","s":"kiss-and-forget","a":"Compilación · Poemas y canciones del archivo","l":"en","x":1},{"n":21,"r":"21. I don't want","t":"I don't want","s":"i-don-t-want","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"I don't want more, even if I don't know why\nI don't want to go back, that I know, I won't deny\nI don't want to cry, and I won't, it's true\nNor remember all that I've been through"},{"n":22,"r":"22. In the end","t":"In the end","s":"in-the-end","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"And in the end, you'll be alright\nI know you'll find someone better, shining bright\nWhen I can finally find my happy place\nAnd won't remember what we had to face"},{"n":23,"r":"23. Though It Hurts","t":"Though It Hurts","s":"though-it-hurts","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"And it hurts to be so foolish,\nfor not being able to ignore you.\nWhen you call, I exhort myself,\nand I still can't forget you, it's true."},{"n":24,"r":"24. The Last Call","t":"The Last Call","s":"the-last-call","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"And I still love you, yeah, I miss you,\nI know it's wrong to cry, I do.\nAnd I still love you, you don't know how much,\nI'm still waiting, but you're not here to touch."},{"n":25,"r":"25. I'm Ok","t":"I'm Ok","s":"i-m-ok","a":"Compilación · Poemas y canciones del archivo","l":"en","u":"https://open.spotify.com/track/179OqVBoUkw55hk99XuQv7","f":"\"I'm okay,\" that's the lie I'm selling,\nBut inside my chest, there's a hollow dwelling.\n\"I'm okay,\" I promise, it's a habit now,\nEven if I'm breaking, I won't show you how."},{"n":26,"r":"26. Fallen illusion","t":"Fallen illusion","s":"fallen-illusion","a":"Compilación · Poemas y canciones del archivo","l":"en","u":"https://open.spotify.com/track/78v7R4880PxLgV8eSLw9sM","f":"A demon that dresses as an angel,\nmy wings were broken by someone I knew.\nTruths are written all on paper,\nand things that no one else ever knew."},{"n":27,"r":"27. Cold Exit","t":"Cold Exit","s":"cold-exit","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"I don't wanna die\nI just want a door\nSomewhere I can step through\nNot be here anymore\nIf leaving is the easy way\nWhy's it feel like stone\nI don't wanna die\nI just can't stay alone"},{"n":28,"r":"28. Too late, for me","t":"Too late, for me","s":"too-late-for-me","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"In my nightmares, even when I wake,\nIt’s too late now for my own sake.\nIn my dreams, I keep crying for you,\nMother, mother, what can I do?\nTo forgive you now, it’s far too late,\nI’m just a prisoner of this fate."},{"n":29,"r":"29. Crystal logic","t":"Crystal logic","s":"crystal-logic","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"But my mind won't process it that way,\nIn my own bubble, I’m led astray.\nDo I have to apologize for being me?\nIn my reflection, no villain I see.\nI don't see the bad, I don't feel the flaw,\nJust the silence of a broken law."},{"n":30,"r":"30. I don't want to cry","t":"I don't want to cry","s":"i-don-t-want-to-cry","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"I'm so tired, I swear\nI just don't like to fight\nI don't mean to remember, I promise\nI don't want to make things right"},{"n":31,"r":"31. Paper Vows","t":"Paper Vows","s":"paper-vows","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"Broken promises, here we go again,\nIs it just a joke or is this how it ends?\nYou said you loved me, said you’d always stay,\nBut now everything is grey and you’re away.\nAll the things we dreamed of, all we were to be,\nYou threw them in the trash, far away from me."},{"n":32,"r":"32. Síndrome de Sombra","t":"Síndrome de Sombra","s":"sindrome-de-sombra","a":"Compilación · Poemas y canciones del archivo","l":"es","f":"Esa manera cruel de amar, esa fría forma de ser,\ncreo que voy a extrañarte cuando ya no te pueda ver.\nEsos momentos de hielo cuando nunca me abrazabas,\nse quedarán en el cuarto donde tú me encerrabas.\nAun con el dolor que en mi alma provocaste,\nvoy a extrañar la sombra que conmigo dejaste."},{"n":33,"r":"33. Shattered Life","t":"Shattered Life","s":"shattered-life","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"A shattered life, and cold people too, it’s all my spirit ever knew,\nMy shattered life, cotton candy dreams and a despair that’s growing true.\nOh, shattered life, filled with agony and filled with so much pain,\nSearching through the shadows for a shelter from the rain.\nDifficult hearts and cruel souls that I meet along the way,\nIt’s my shattered life, the price I have to pay."},{"n":34,"r":"34. A Bitter Slip","t":"A Bitter Slip","s":"a-bitter-slip","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"There are shadows in the questions that I can’t quite define,\nLooking at the constellations, waiting for a sign.\nCloudy skies are overhead, and it looks like rain,\nBut soon the warmth will find us and wash away the pain."},{"n":35,"r":"35. Don't call me back","t":"Don't call me back","s":"don-t-call-me-back","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"You said you’d call me back in just a little while,\nNow I’m just staring at the ghost of your smile.\nIt’s getting late and the moon looks like you,\nHolding my hand when the sky was still blue.\nWhat did I do wrong? Why the silence tonight?\nI’m losing my mind in the soft screen light."},{"n":36,"r":"36. Dwell in the Dark","t":"Dwell in the Dark","s":"dwell-in-the-dark","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"Living in the darkness, where the pain is real,\nWhere love isn't always the thing that we feel.\nBut I’ll be positive through every heavy storm,\nIn a world of problems where we’re never warm.\nIt’s a lie to say that the trouble ends here,\nBut facing the truth is the end of the fear."},{"n":37,"r":"37. Chasing Seconds","t":"Chasing Seconds","s":"chasing-seconds","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"I think I’m trapped in time, I can feel the weight,\nOf dark emotions and a heavy fate.\nI’m trying to run, but it’s hard to break free,\nFrom the shadow of who I used to be.\nI’m trapped in time, but I’m finding the key,\nTo forgive the past and finally be me."},{"n":38,"r":"38. Tan tarde","t":"Tan tarde","s":"tan-tarde","a":"Compilación · Poemas y canciones del archivo","l":"es","f":"En pesadillas, aun al despertar,\npara mí ya es tarde para empezar.\nEn mis sueños te sigo buscando,\nmadre, madre, sigo llorando.\nPara perdonar, siento que es tarde,\naunque el recuerdo todavía me arde."},{"n":39,"r":"39. Dear AI","t":"Dear AI","s":"dear-ai","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"Oh, dear AI, you gather the world's longing\nA beacon of hope, yet the silence is daunting\nI wanted AI, the one who knows it all\nYou hold the answer before we ever fall"},{"n":40,"r":"40. Tell me","t":"Tell me","s":"tell-me","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"Tell me where you'll go\nWhere you are who you're with\nTell me what you do at night when you're all alone\nTell me where you'll go what you'll tell me what you'll do\nWhen I make you don't speak what are you thinking now"},{"n":41,"r":"41. Echoes in the neon","t":"Echoes in the neon","s":"echoes-in-the-neon","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"Under the flashing,\nas the graveyards fall In this lively night,\nI'm lost in the dark\nIf only we could find a way to mend\nThis dance floor dream, it feels like the end"},{"n":42,"r":"42. Memories of Last Party","t":"Memories of Last Party","s":"memories-of-last-party","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"The memories linger, they never fade\nOh, remember that party, we were alive\nNow I'm just dancing, trying to survive\nHe said he'd be with me, but that was a lie"},{"n":43,"r":"43. Poli/Amor","t":"Poli/Amor","s":"poli-amor","a":"Compilación · Poemas y canciones del archivo","l":"es","x":1},{"n":44,"r":"44. Searching for light","t":"Searching for light","s":"searching-for-light","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"I don't wanna cry, not again\nErase my mind, and let me begin"},{"n":45,"r":"45. Dead wings","t":"Dead wings","s":"dead-wings","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"With dead wings, the feelings\nThat once used to fail\nI tried to fill my emptiness\nWith dead butterfly wings\nBecause of what had happened\nBut guilt was so deceitful"},{"n":46,"r":"46. A brand new headache","t":"A brand new headache","s":"a-brand-new-headache","a":"Compilación · Poemas y canciones del archivo","l":"en","f":"But now the new year will be certain,\nAlong with a brand new headache.\nOh God! They stole my phone,\nTell me, what else is left for me to take?"},{"n":47,"r":"47. Soy tu perro","t":"Soy tu perro","s":"soy-tu-perro","a":"Compilación · Poemas y canciones del archivo","l":"es","f":"Soy tu perro, sí, tu perro, lo confieso aquí\nPero el miedo a la cadena que se suelta de ti\nMe abandona el alma herida al borde de un confín\nCon quién estarás cuando abandones, dime, ¿qué harás?"},{"n":48,"r":"48. Band-Aids","t":"Band-Aids","s":"band-aids","a":"Compilación · Poemas y canciones del archivo","l":"es","f":"Aprendí a amar, aunque no a tiempo, rompí en llanto a quien no lo merecía. Nunca será\nsuficiente un \"lo siento\" porque yo soy quien sufrir a él lo hacía."},{"n":49,"r":"49. A word, love","t":"A word, love","s":"a-word-love","a":"Compilación · Poemas y canciones del archivo","l":"en","x":1},{"n":50,"r":"50. El Chico invisible","t":"El Chico invisible","s":"el-chico-invisible","a":"Era 1.0 · Versiones en español y ecos","l":"es","f":"Soy el chico invisible al que nadie ve, siempre me ignoran, parece ser.\nNadie me quiso, ¡qué cruel la fe!, mi miedo me hace los sueños perder.\nSoy el chico invisible, al cual nunca jamas vio. Mi corazón esta tan solo, una ley fría lo\nrompió.\nAquella que debio ser amor"},{"n":51,"r":"51. Soy el chico Invisible","t":"Soy el chico Invisible","s":"soy-el-chico-invisible","a":"Era 1.0 · Versiones en español y ecos","l":"es","f":"Soy el chico invisible que nadie ve, siempre me ignoran, así se siente. Nadie me quiso, no\nsé por qué, mi miedo fue un juego, ya lo acepté. Yo soy el chico al que nadie miró, un papel\nfrágil que el viento rompió. Sensible y eterno, bajo una ley fría, mi corazón hoy se quebró."},{"n":52,"r":"52. El peor hijo","t":"El peor hijo","s":"el-peor-hijo","a":"Era 1.0 · Versiones en español y ecos","l":"es","f":"Ahora, después de tanto tiempo, soy yo el peor hijo. Después de tratar de ser perfecto, ni\nlas gracias me dijo."},{"n":53,"r":"53. Soy el peor hijo","t":"Soy el peor hijo","s":"soy-el-peor-hijo","a":"Era 1.0 · Versiones en español y ecos","l":"es","f":"Y ahora que el tiempo ya pasó soy el peor hijo que pudo existir.\nIntenté ser perfecto y no bastó ni un \"gracias\" pude recibir.\nAhora que he logrado crecer y mi mente ya no piensa igual,\nsoy lo peor que pudiste ver en tu boca, mi nombre sabe a mal."},{"n":54,"r":"54. Rosas marchitas","t":"Rosas marchitas","s":"rosas-marchitas","a":"Era 1.0 · Versiones en español y ecos","l":"es","f":"Pero aún caminando entre rosas marchitas,\ncreyendo que nadie jamás me querría.\nAún sigo caminando entre rosas marchitas,\nporque según ella no soy lo que debería."},{"n":55,"r":"55. 3:00 AM","t":"3:00 AM","s":"3-00-am","a":"Era 1.0 · Versiones en español y ecos","l":"es","x":1},{"n":56,"r":"56. Juegos de un niño","t":"Juegos de un niño","s":"juegos-de-un-nino","a":"Era 1.0 · Versiones en español y ecos","l":"es","f":"(Escóndete y juega, no importa si no tienes nada, solo finge y escapa, la vida seguirá asi de\nmala).\nEn la oscuridad, sigue ocultándote, ella no te encontrará, si no sabe donde buscarte."},{"n":57,"r":"57. Corazon de papel","t":"Corazon de papel","s":"corazon-de-papel","a":"Era 1.0 · Versiones en español y ecos","l":"es","f":"Todos observaban su debilidad,\nla forma en que solía mostrar su verdad,\nen sus ojos el llanto de su corazón,\nun frágil encanto en un oscuro rincón."},{"n":58,"r":"58. Agridulce soledad","t":"Agridulce soledad","s":"agridulce-soledad","a":"Era 1.0 · Versiones en español y ecos","l":"es","f":"Estoy tan cansado\nde esta agridulce soledad,\nque solo en el almuerzo\nme suele dejar."},{"n":59,"r":"59. I miss the dirt","t":"I miss the dirt","s":"i-miss-the-dirt","a":"Era 1.0 · Versiones en español y ecos","l":"en","f":"Oh\nI know it's always been good\nOh\nBut I miss the dirt\nOh\nThe pull of it all hurts\nOh\nI miss the dirt"},{"n":60,"r":"60. Angel del invierno","t":"Angel del invierno","s":"angel-del-invierno","a":"Era 1.0 · Versiones en español y ecos","l":"es","f":"Quemé tus alas en mi fuego cruel,\nY ahora sin ellas, el ángel depende de mí.\nUn huracán yo provoqué dentro de ti,\nNo me puedo redimir, ya no eres feliz.\nPerdón por ser cruel, por ser así."},{"n":61,"r":"61. 11:11","t":"11:11","s":"11-11","a":"Era 1.0 · Versiones en español y ecos","l":"en","f":"11:11 and my wish is you, midnight hits and I’m still feeling blue. 11:11, what is left to say?\nWhen every clock is just a reminder of the way..."},{"n":62,"r":"62. Once once","t":"Once once","s":"once-once","a":"Era 1.0 · Versiones en español y ecos","l":"es","f":"11:11 y te deseo a ti, medianoche llega y no estás aquí. 11:11, ¿qué podría pasar? si cada\nmadrugada es tu nombre recordar."},{"n":63,"r":"63. Let you go","t":"Let you go","s":"let-you-go","a":"Era 1.0 · Versiones en español y ecos","l":"en","f":"And now I'm the one who has to apologize, for not having done everything, for not being\nbetter. Even when I didn't want to see you anymore, you said that you needed me and more."},{"n":64,"r":"64. Forbidden bite","t":"Forbidden bite","s":"forbidden-bite","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":65,"r":"65. Delete My Age","t":"Delete My Age","s":"delete-my-age","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":66,"r":"66. Man better be hung","t":"Man better be hung","s":"man-better-be-hung","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":67,"r":"67. Cream/Pie","t":"Cream/Pie","s":"cream-pie","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":68,"r":"68. Invisible Boy","t":"Invisible Boy","s":"invisible-boy","a":"Era 1.0 · The Invisible Boy","l":"en","u":"https://open.spotify.com/track/7nygRbfWduKuFyCvgYjKoI","f":"I am the invisible boy,\nthe one nobody ever saw.\nMy heart was like a toy,\nit broke under a cold law."},{"n":69,"r":"69. Paper Heart","t":"Paper Heart","s":"paper-heart","a":"Era 1.0 · The Invisible Boy","l":"en","u":"https://open.spotify.com/track/6YhJCoewG3vtSVE5hPGMOt","f":"Fragile like a leaf,\na paper heart that cries at night.\nFragile like a broken chandelier crystal,\ndamaged in the light."},{"n":70,"r":"70. Children's Game","t":"Children's Game","s":"children-s-game","a":"Era 1.0 · The Invisible Boy","l":"en","u":"https://open.spotify.com/track/53SNOf3Qf2WutERDxJ4Gqu","f":"Run, run, or she'll give you reasons to cry.\nChildren's games are running away,\nbecause they might come for you."},{"n":71,"r":"71. Hide & Seek","t":"Hide & Seek","s":"hide-seek","a":"Era 1.0 · The Invisible Boy","l":"en","u":"https://open.spotify.com/track/1lSAC7jS2rIJQu6AJQjxcr","f":"Inside the darkness,\nkeep yourself well hid,\nshe won't be able to find you,\nif you close the lid."},{"n":72,"r":"72. Unseen Brilliance","t":"Unseen Brilliance","s":"unseen-brilliance","a":"Era 1.0 · The Invisible Boy","l":"en","u":"https://open.spotify.com/track/0ncI5IvETMqhocXXqic3ca","f":"What's the use of being so bright,\nif no one ever sees the light?\nWhat's the worth of being the first,\nif loneliness is the thirst?"},{"n":73,"r":"73. Bittersweet Loneliness","t":"Bittersweet Loneliness","s":"bittersweet-loneliness","a":"Era 1.0 · The Invisible Boy","l":"en","u":"https://open.spotify.com/track/2cMeOAX2fllw3NNK7dRp5e","f":"I'm so exhausted by this bitter-sweet loneliness.\nI wish I had a friend, someone real in my space,\nto share a quiet meal, just a warm embrace."},{"n":74,"r":"74. Disappear","t":"Disappear","s":"disappear","a":"Era 1.0 · The Invisible Boy","l":"en","u":"https://open.spotify.com/track/2xqwis7c2p0X6D64wmsmmz","f":"I wish that for a single moment,\nI could just disappear from the ground,\nescape from this torment."},{"n":75,"r":"75. Ghost Love","t":"Ghost Love","s":"ghost-love","a":"Era 1.0 · The Invisible Boy","l":"en","u":"https://open.spotify.com/track/1xYbry750iuTxUpZFUCCdB","f":"And this ghost love I can feel on my skin,\nit floods me with despair, 'cause I can't win."},{"n":76,"r":"76. Long Nights","t":"Long Nights","s":"long-nights","a":"Era 1.0 · The Invisible Boy","l":"en","u":"https://open.spotify.com/track/0GFOmM8AzCCrTLOn8k5XKk","f":"My mind is the cruel storm, relentlessly it beats.\nMy long, endless nights, all drowned in agony."},{"n":77,"r":"77. Withered Roses","t":"Withered Roses","s":"withered-roses","a":"Era 1.0 · The Invisible Boy","l":"en","u":"https://open.spotify.com/track/5NnQeMDYwYcS32ATfcx9re","f":"I'm still walking among withered roses,\nbelieving that nobody will ever want me."},{"n":78,"r":"78. Take me home","t":"Take me home","s":"take-me-home","a":"Era 1.0 · The Invisible Boy","l":"en","u":"https://open.spotify.com/track/2u7IpJ1tyqdSnayZU8Oiqa","f":"What to do when... this house is not a home?\nTake me to a home,\nmaybe, just maybe, someone will love me."},{"n":79,"r":"79. The Worst Son","t":"The Worst Son","s":"the-worst-son","a":"Era 1.0 · The Invisible Boy","l":"en","u":"https://open.spotify.com/track/53uW4YxXB1mqAwF7WEPvnb","f":"Now after so much time,\nI am the worst son.\nAfter trying to be perfect,\nThey said not a single thank you, none."},{"n":80,"r":"80. My own skin","t":"My own skin","s":"my-own-skin","a":"Era 2.0 · When We Were Young / Ceniza y fuego","l":"en","x":1},{"n":81,"r":"81. Self love","t":"Self love","s":"self-love","a":"Era 2.0 · When We Were Young / Ceniza y fuego","l":"en","x":1},{"n":82,"r":"82. Curious for love","t":"Curious for love","s":"curious-for-love","a":"Era 2.0 · When We Were Young / Ceniza y fuego","l":"en","f":"And all I felt with her was only the ache\nShe made me feel worse with every loud shout\nNow I am so curious for love's sweet sake\nBecause I feel like she never cared about it."},{"n":83,"r":"83. Marigold Scent","t":"Marigold Scent","s":"marigold-scent","a":"Era 2.0 · When We Were Young / Ceniza y fuego","l":"en","x":1},{"n":84,"r":"84. Sickness","t":"Sickness","s":"sickness","a":"Era 2.0 · When We Were Young / Ceniza y fuego","l":"en","f":"I feel so sick right now\nI know it was my fault, the defeat\nMy body accepts it now\n'Cause it knows there's no way to retreat."},{"n":85,"r":"85. After the shame","t":"After the shame","s":"after-the-shame","a":"Era 2.0 · When We Were Young / Ceniza y fuego","l":"en","f":"And it hurts to recall what I went through\nBut it hurts more if I stay here, confined\nWhere every rejected hug makes me blue\nAnd now, even if it's just warmth, I want to find."},{"n":86,"r":"86. Moving on","t":"Moving on","s":"moving-on","a":"Era 2.0 · When We Were Young / Ceniza y fuego","l":"en","f":"I'm leaving, I will go if I want to,\n'Cause I'm tired of all that I see,\nThe truth is, my feelings are through,\nNothing ever moves on here for me."},{"n":87,"r":"87. Fleeting Warmth","t":"Fleeting Warmth","s":"fleeting-warmth","a":"Era 2.0 · When We Were Young / Ceniza y fuego","l":"en","x":1},{"n":88,"r":"88. Fire","t":"Fire","s":"fire","a":"Era 2.0 · When We Were Young / Ceniza y fuego","l":"en","u":"https://www.youtube.com/watch?v=ya_a-ZxlCPs","f":"They burn, the people in fire they burn,\nThe flames consume every soul, you see.\nThey fall, just waiting for my guard to turn,\nAnd let this sadness take control of me."},{"n":89,"r":"89. Soul's fire","t":"Soul's fire","s":"soul-s-fire","a":"Era 2.0 · When We Were Young / Ceniza y fuego","l":"en","u":"https://www.youtube.com/watch?v=2ZkBX1sCIyw","f":"Oh, light me slowly\nIgnite my soul's fire\nI crave a warmth\nTo lift me higher\nIn every spark there's a world to gain\nBut the smoky memories still linger like pain"},{"n":90,"r":"90. Drenched","t":"Drenched","s":"drenched","a":"Era 2.0 · When We Were Young / Ceniza y fuego","l":"en","x":1},{"n":91,"r":"91. The water","t":"The water","s":"the-water","a":"Era 2.0 · When We Were Young / Ceniza y fuego","l":"en","x":1},{"n":92,"r":"92. Wake up at 3:00 AM","t":"Wake up at 3:00 AM","s":"wake-up-at-3-00-am","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","x":1},{"n":93,"r":"93. The awakening","t":"The awakening","s":"the-awakening","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://www.youtube.com/watch?v=Ay0HfyQu-Sc","f":"I wake up in the same old way,\nIn a different place each night.\nWhen I try, the only thing that stays,\nIs the mark of my one single plight."},{"n":94,"r":"94. The same awakening","t":"The same awakening","s":"the-same-awakening","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://www.youtube.com/watch?v=0XG-ZIOVvfU","f":"I wake up the same way\nIn a different place every night\nWhen I try, the only thing that remains\nIs the mark of my sole regret"},{"n":95,"r":"95. Waking in circles","t":"Waking in circles","s":"waking-in-circles","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","f":"Same old routine, like clockwork I rise,\nIn a stranger's bed with a million goodbyes.\nDragging my heart through the mud and the grime,\nEvery sunday breaks, feels like a crime."},{"n":96,"r":"96. Indifference","t":"Indifference","s":"indifference","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/7aMdzt1YNZHOWCYFJWDatt","f":"And I prefer to be the one who fakes it,\nThe one who makes you think that I don't care.\nAnd even if my eyes need glasses for it,\nThe truth is too much now to bear."},{"n":97,"r":"97. Blurred view","t":"Blurred view","s":"blurred-view","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/7wTEh1th4D8p2lXgDHzjDM","f":"Without my glasses, the whole world is a blur\nBut my mind insists that everything's the same.\nIf I just manage not to think of her,\nAll the misery and the cruelest pain will cease."},{"n":98,"r":"98. In my tears","t":"In my tears","s":"in-my-tears","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/22MCZ9ENptJfzgFll3nMc8","f":"I'm already a rock, if I'm dead inside,\nI could go crazy with what I feel in my soul.\nWithin my tears, made of venom,\nthey plan to leave me empty inside."},{"n":99,"r":"99. More than just letters","t":"More than just letters","s":"more-than-just-letters","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","f":"Just simple letters, they'd be simple letters,\nI don't want them to stay like this.\nBut they, they speak for me,\nEverything I cannot express."},{"n":100,"r":"100. A hundred lines","t":"A hundred lines","s":"a-hundred-lines","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","f":"Call it pathetic, call it too dark,\nBut I'm the one fanning the spark.\nThe notes that I wrote in the dead of the night,\nAre the dreams that are finally catching the light.\nIt doesn't matter if they don't see the worth,\nI'm giving these melodies physical birth."},{"n":101,"r":"101. Angel in disguise","t":"Angel in disguise","s":"angel-in-disguise","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/0ei7DTwlzCmhlCABfco9YP","f":"I'm just a shadow of who I used to be\nAn angel's disguised, yet no one can see\nWatch me laugh and dance through the pain\nBut deep down inside, it's all in vain"},{"n":102,"r":"102. S.O.S","t":"S.O.S","s":"s-o-s","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/1ZSExBdMXtFAtpzvSfQxsG","f":"And I cry for help, help, S.O.S\nThere's so much more than what you see\nIn the silence, so ethereal, S.O.S\nThere is no place to hide for me"},{"n":103,"r":"103. When I'm gone","t":"When I'm gone","s":"when-i-m-gone","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/4Ac0s3K92xfECe3pyhsUXz","f":"When I'm gone, when I'm gone,\nI still hope someday to see you again.\nI know it's all my fault, my own regret,\nBut I never stopped loving you, not yet."},{"n":104,"r":"104. I'm Sorry","t":"I'm Sorry","s":"i-m-sorry","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/1E5CHXeOJMW6k5OIvcyyi5","f":"I'm so sorry for not being able to be\nThat version I once said I would see.\nI'm so sorry, I'm truly sorry, for real,\nI just assure you not everything's a lie, that's how I feel."},{"n":105,"r":"105. Find me in every tree","t":"Find me in every tree","s":"find-me-in-every-tree","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","f":"When the night feels cold and long, remember me within your song\nIn every corner of your mind, our love forever intertwined\nThough the silence speaks of pain, I'll love you through the rain\nThough the silence speaks of pain, I'll love you through the rain"},{"n":106,"r":"106. I'm down","t":"I'm down","s":"i-m-down","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/44u3GbPJmeHV9H9xGSotyd","f":"I'm down, down, down, down,\nIn this quiet little town, town, town\nI'm down, down, down, down,\nYeah, the silence is my only crown."},{"n":107,"r":"107. Erase You","t":"Erase You","s":"erase-you","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/1sOOZ6zmW49Tt9l8Zwa7x8","f":"I want, I want, please, I want to\nMeet somebody, somebody new.\nI want, I want, please, I want to\nFind someone to erase you."},{"n":108,"r":"108. Run from home","t":"Run from home","s":"run-from-home","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/54sWY8gRvSkL7kfX26Fvz2","f":"I'm still a kid, and I know it's true\nI have so much more to see and know\nSo to the city, I will move\nEven if I don't know where I'm going."},{"n":109,"r":"109. Lonely nights","t":"Lonely nights","s":"lonely-nights","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/7fisws0Jzgu2gyJPS2FzjJ","f":"So many lonely nights\nI don't want them, please, no more\nEven if my soul's accustomed to these sights\nIt's just too much pain, at my heart's door"},{"n":110,"r":"110. Bitter Fumes","t":"Bitter Fumes","s":"bitter-fumes","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/6uj8nKzGVaG0fxbHQNqCoj","f":"And the mirror is a lie to me\nIt swears that everything's the way it should be\nI tell myself that nothing could go wrong\nBut I know that I've been failing all along"},{"n":111,"r":"111. Lost","t":"Lost","s":"lost","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/76HU98dEA1nDq65JSev83R","f":"Lost in the city,\nYou said \"never alone.\"\nYou were gonna leave me,\nI'm struggling to go on."},{"n":112,"r":"112. Lost in the city","t":"Lost in the city","s":"lost-in-the-city","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/6urT8KuKdPypA9SgwV4IGZ","f":"Lost in the city, shadows wrap around me\nFor we were together, yet I'm on shaky ground\nTaste the tears falling, drowning out the light\nIn this dance with sorrow, endlessly I fight"},{"n":113,"r":"113. Fleeting Nights","t":"Fleeting Nights","s":"fleeting-nights","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","x":1},{"n":114,"r":"114. Just for tonight","t":"Just for tonight","s":"just-for-tonight","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","x":1},{"n":115,"r":"115. Broken","t":"Broken","s":"broken","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://open.spotify.com/track/1MJ5fFjBAKiZKgHFqqCOel","f":"I'm broken, so completely shattered,\nAnd now I don't know what to do.\nSearching for something that truly mattered,\nA love that I should find in me, not in you."},{"n":116,"r":"116. Midnight steps","t":"Midnight steps","s":"midnight-steps","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","x":1},{"n":117,"r":"117. Hotel bed","t":"Hotel bed","s":"hotel-bed","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","x":1},{"n":118,"r":"118. Walking through the blue Street","t":"Walking through the blue Street","s":"walking-through-the-blue-street","a":"Era 3.0 · The Awakening / Echoes of Blue","l":"en","u":"https://www.youtube.com/watch?v=_YmkMrTmnYc","f":"Is it possible to forget the past?\nWalking down this lonely Blue Street\nIs it possible to make it last?\nLet the music numb the bitter beat"},{"n":119,"r":"119. ¡Oh my!","t":"¡Oh my!","s":"oh-my","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":120,"r":"120. ¡Oh more!","t":"¡Oh more!","s":"oh-more","a":"Archivo Dolly / Bad Baby (solo registro)","l":"es","x":1},{"n":121,"r":"121. ¡Oh ah!/Tonight","t":"¡Oh ah!/Tonight","s":"oh-ah-tonight","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":122,"r":"122. Go go","t":"Go go","s":"go-go","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":123,"r":"123. Come & Go","t":"Come & Go","s":"come-go","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":124,"r":"124. I like so much","t":"I like so much","s":"i-like-so-much","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":125,"r":"125. Grays pants","t":"Grays pants","s":"grays-pants","a":"Archivo Dolly / Bad Baby (solo registro)","l":"es","x":1},{"n":126,"r":"126. Más/AG","t":"Más/AG","s":"mas-ag","a":"Archivo Dolly / Bad Baby (solo registro)","l":"es","x":1},{"n":127,"r":"127. Double Trouble","t":"Double Trouble","s":"double-trouble","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":128,"r":"128. Grrr grrr","t":"Grrr grrr","s":"grrr-grrr","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":129,"r":"129. Married dared","t":"Married dared","s":"married-dared","a":"Archivo Dolly / Bad Baby (solo registro)","l":"es","x":1},{"n":130,"r":"130. In your car","t":"In your car","s":"in-your-car","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":131,"r":"131. More/Dame más","t":"More/Dame más","s":"more-dame-mas","a":"Archivo Dolly / Bad Baby (solo registro)","l":"es","x":1},{"n":132,"r":"132. Another","t":"Another","s":"another","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":133,"r":"133. Miau miau","t":"Miau miau","s":"miau-miau","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":134,"r":"134. Wao wao daddy","t":"Wao wao daddy","s":"wao-wao-daddy","a":"Archivo Dolly / Bad Baby (solo registro)","l":"es","x":1},{"n":135,"r":"135. Bigger than my","t":"Bigger than my","s":"bigger-than-my","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":136,"r":"136. Lover","t":"Lover","s":"lover","a":"Archivo Dolly / Bad Baby (solo registro)","l":"en","x":1},{"n":137,"r":"137. Attention","t":"Attention","s":"attention","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"I want attention, I want it from men,\nI need them to know I’m breathing again.\nIt isn't love, no, that’s not the chase,\nJust want to be seen, to have a place."},{"n":138,"r":"138. Razor heart","t":"Razor heart","s":"razor-heart","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"Should I offer an apology?\nFor being \"bad\", for this personality?\nDid I do something wrong, a sin I can't see?\n'Cause my mind doesn't work with your morality."},{"n":139,"r":"139. Broken doll","t":"Broken doll","s":"broken-doll","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"Just like a toy, I treated you so,\nTossing you high, then letting you go.\nJust like a toy, it was all just a game,\nLoving you cruelly... I’m the one to blame.."},{"n":140,"r":"140. The rusty shell","t":"The rusty shell","s":"the-rusty-shell","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"I struggle so much just to understand you,\nThe pain I carry is the strength I cling to.\nIt’s the heavy fuel for this rusty old shell,\nthe one that protects me from this living hell."},{"n":141,"r":"141. Corpse party","t":"Corpse party","s":"corpse-party","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"You built a party out of hollow bones,\nLook at their eyes, just empty stones.\nIf I leave, you’re nothing on your own,\nOne day you’ll reap the grief you've shown."},{"n":142,"r":"142. I don't wanna know","t":"I don't wanna know","s":"i-don-t-wanna-know","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"I don’t wanna know\nI just want to fall\nI don’t want to know\nThat all I do is wrong"},{"n":143,"r":"143. Poltergeist","t":"Poltergeist","s":"poltergeist","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"The banging and the screaming,\nIs a Poltergeist in sight?\nWas love just a dreaming\nThat died before the light?"},{"n":144,"r":"144. ADDICTED","t":"ADDICTED","s":"addicted","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","x":1},{"n":145,"r":"145. Immaculate prison","t":"Immaculate prison","s":"immaculate-prison","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"And I have it all, I have everything from you,\nA beautiful life and a love that is real.\nBut I don't know if this is what I should do,\nOr if there's even a heart left to feel."},{"n":146,"r":"146. The way you made me","t":"The way you made me","s":"the-way-you-made-me","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"And you filled me with so much pain,\nAnd darkness crept right into me.\nI saw everything in a dark stain,\nUntil it destroyed every part of me."},{"n":147,"r":"147. Seed of my own hell","t":"Seed of my own hell","s":"seed-of-my-own-hell","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"Broken hearts and empty spaces,\nhappiness is all I’m fighting for.\nLosing hope in crowded places,\nburning in this hell right on the floor."},{"n":148,"r":"148. Lenses","t":"Lenses","s":"lenses","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"There are so many issues I'd rather just ignore,\nEven though I know I won't get far anymore.\nAnd I prefer to be the one who just pretends,\nThe one who doesn't care about how the story ends."},{"n":149,"r":"149. Armor","t":"Armor","s":"armor","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"It is so hard for me to understand you,\nthis heavy pain is buried deep within my core.\nIt is the only thing that's giving strength to\nthe heavy armor that protected me before."},{"n":150,"r":"150. Runaway","t":"Runaway","s":"runaway","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"The mirror is a liar on the wall,\ntelling me that I must be perfect for all.\nI tell myself \"there’s nothing that can go wrong\",\nbut honestly it’s getting worse all along."},{"n":151,"r":"151. Broke down","t":"Broke down","s":"broke-down","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"I broke down and did it all again,\nseeking in someone what I desired.\nI had it, and I was so afraid back then,\nI didn't know what it required."},{"n":152,"r":"152. Sunglasses at midnight","t":"Sunglasses at midnight","s":"sunglasses-at-midnight","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"And I wanna wear sunglasses at night,\nat the midnight of my worst mistakes.\nI know I'll never get it right,\n'cause my fears decide the path I take."},{"n":153,"r":"153. Fog and conformity","t":"Fog and conformity","s":"fog-and-conformity","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"Without my lenses, I see life in a blur,\nBut my mind just wants things the way that they were.\nIf I just stop thinking 'bout the things that are wrong,\nThe cruelty and evil won't stick around long."},{"n":154,"r":"154. Hidden fire","t":"Hidden fire","s":"hidden-fire","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","x":1},{"n":155,"r":"155. Ashes of my own hell","t":"Ashes of my own hell","s":"ashes-of-my-own-hell","a":"Álbum 0 · The Dark Side of the Moon & DCX","l":"en","f":"Broken hearts and bodies, hollow and so cold,\nchasing after happiness I’ll never hold.\nLosing all my hope, I’m falling uncontrolled,\nin the warmth of strangers, my own hell unfolds."},{"n":156,"r":"156. Dante's inferno PT 1 'Mommy tell me'","t":"Dante's inferno PT 1 'Mommy tell me'","s":"dante-s-inferno-pt-1-mommy-tell-me","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"en","f":"Mommy, why doesn't daddy love me?\nWhy does he choose her over you and I?\n(Guess we aren't enough to keep him happy),\n(But it's okay if he just comes back by)."},{"n":157,"r":"157. Dante's inferno PT 2 'fall'","t":"Dante's inferno PT 2 'fall'","s":"dante-s-inferno-pt-2-fall","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"en","f":"I will fall, I will fall, I’ve climbed way too high,\nI will silence the noise beneath this heavy sky.\nI will end this weight burning in my chest,\nI am sorry for the flaws that I possessed."},{"n":158,"r":"158. On my own","t":"On my own","s":"on-my-own","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"en","f":"I want it all, all, all\nEven if I'm on my own, my own, my own\nI want it all, all, all\nEven if I'm on my own, my own, my own"},{"n":159,"r":"159. Bla bla bla","t":"Bla bla bla","s":"bla-bla-bla","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"en","f":"bla bla bla you're talking to me now\nbla bla bla I don't know how\nbla bla bla you speak every night\nbla bla bla the same every time"},{"n":160,"r":"160. Rose-Colored glasses","t":"Rose-Colored glasses","s":"rose-colored-glasses","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"en","f":"They warned me 'bout the vows and the promises made\nA glittering prison, a silent cage\nYou told me: \"just let go, let me love you now\"\nBut loving doesn't mean that I have to bow."},{"n":161,"r":"161. Drive","t":"Drive","s":"drive","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"en","f":"Drive, ride, inside my mind,\nI'm fine inside, let's take a far away drive.\nYou know, I know, I don't deserve this,\nI fell in love, but it's enough for me."},{"n":162,"r":"162. I'M BAD, SO BAD","t":"I'M BAD, SO BAD","s":"i-m-bad-so-bad","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"en","f":"I'm bad, I'm so bad, right down to the bone,\nI try and I fight it, but I'm sinking like a stone.\nThe darkness inside me has overgrown.\nI'm bad, I'm so bad, and that is never gonna change,\nAnd even though it breaks my soul, I have to walk out of range."},{"n":163,"r":"163. High, Stay","t":"High, Stay","s":"high-stay","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"en","f":"I am not coming down, I'm not coming down\nI’ll stay right here till the walls fall down,\nI gave my heart a chance to breathe,\nThere's no more lies that I'll believe."},{"n":164,"r":"164. The ruler","t":"The ruler","s":"the-ruler","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"en","f":"Men always claim they are the ones to save the day,\nThe ones to guard the house and chase the fears away.\nBut tell me, why are they so terrified to let it go?\nTo lose control just for a second, moving slow."},{"n":165,"r":"165. Back to bad","t":"Back to bad","s":"back-to-bad","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"en","x":1},{"n":166,"r":"166. Under my thumb","t":"Under my thumb","s":"under-my-thumb","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"en","x":1},{"n":167,"r":"167. Nopor Queen","t":"Nopor Queen","s":"nopor-queen","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"es","x":1},{"n":168,"r":"168. Algorithm","t":"Algorithm","s":"algorithm","a":"Shadow & Ban","l":"en","u":"https://open.spotify.com/track/5Hd1fQLVfUnELYbHC1yVNc","f":"If you're not different, they won't even see\nIf you're not unique, they will just pass you by\nIf you don't have something to make you break free\nYou'll watch them all leave as the time passes by\nBut darling, the algorithm isn't on your side\nBecause you know that you're nothing special at all"},{"n":169,"r":"169. Marigold tears","t":"Marigold tears","s":"marigold-tears","a":"Era 4.0 · The Ice Throne / I'm Bad, So Bad","l":"en","x":1}];
/* FRAGMENTS_DATA:END */

const workFragmentsByRaw = new Map(workFragments169.map(w => [w.r, w]));
const workFragmentsBySlug = new Map(workFragments169.map(w => [w.s, w]));

function buildIndex169Entry(title) {
  const meta = workFragmentsByRaw.get(title);
  if (!meta) {
    return {
      title, category: "index169",
      album: "Compilación oficial · El Chico Invisible",
      character: "Índice de 169 obras", analysis: "", lyrics: "", slug: ""
    };
  }
  return {
    title: meta.r,
    cleanTitle: meta.t,
    slug: meta.s,
    category: "index169",
    album: meta.a,
    character: "Índice oficial · 2026-A-8311",
    inLanguage: meta.l,
    listenUrl: meta.u || "",
    analysis: "",
    lyrics: meta.f || "",
    excluded: Boolean(meta.x)
  };
}

function openSongByHash(hashValue, shouldScroll) {
  const slug = String(hashValue || "").replace(/^#/, "").trim();
  if (!slug) return false;
  const meta = workFragmentsBySlug.get(slug);
  if (!meta) return false;

  const entry = buildIndex169Entry(meta.r);
  const idxBtn = document.querySelector('[data-filter="index169"]');
  filterSongList("index169", idxBtn, true);

  const list = window._currentSongList || [];
  const pos = list.findIndex(item => item.slug === slug);
  if (pos >= 0) {
    selectSongByIndex(pos, true);
  } else {
    displayTrackDetail(entry, true);
  }

  const card = document.getElementById(slug);
  if (card) {
    const details = card.closest("details");
    if (details) details.open = true;
    if (shouldScroll) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
  return true;
}

// 8. INICIALIZACIÓN DEL DOM
document.addEventListener("DOMContentLoaded", () => {
  renderCharacters();
  renderMasterTape();
  renderTransmutation();
  renderColdLaw();
  renderPillarEras();
  renderArchiveProjects();
  filterSongList("all", document.querySelector('[data-filter="all"]'));

  const searchInput = document.getElementById("song-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const query = normalizeSearch(searchInput.value);
      if (!query) {
        filterSongList("all", document.querySelector('[data-filter="all"]'));
        return;
      }
      const detailed = songLoreDatabase.filter(song =>
        normalizeSearch([song.title, song.album, song.character, song.analysis, song.lyrics].join(" ")).includes(query)
      );
      const indexMatches = registered169Works
        .map(buildIndex169Entry)
        .filter(entry => normalizeSearch([entry.title, entry.album, entry.lyrics].join(" ")).includes(query));
      renderSongSelector([...detailed, ...indexMatches]);
      setSearchCount(detailed.length, indexMatches.length, query);
    });
  }

  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      siteNav.classList.toggle("is-open", !isOpen);
    });
    siteNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("is-open");
      });
    });
  }

  const workCount = document.getElementById("work-count");
  if (workCount) workCount.textContent = String(registered169Works.length);
  const detailCount = document.getElementById("detail-count");
  if (detailCount) detailCount.textContent = String(songLoreDatabase.length);

  if (window.location.hash) {
    openSongByHash(window.location.hash, true);
  }
  window.addEventListener("hashchange", () => {
    openSongByHash(window.location.hash, true);
  });
});

function normalizeSearch(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function setSearchCount(detailed, index, query) {
  const element = document.getElementById("search-count");
  if (!element) return;
  element.textContent = `${detailed + index} coincidencias para “${query}” · ${detailed} fichas agrupadas y ${index} títulos del índice`;
}

function renderCharacters() {
  const container = document.getElementById("characters-container");
  if (!container) return;

  container.innerHTML = charactersData.map(c => `
    <article class="character-card" style="--card-accent: ${c.accentColor};">
      <div class="char-img-wrapper">
        <img src="${c.image}" alt="${c.name}" class="char-img" loading="lazy">
      </div>
      <div class="char-body">
        <div class="char-badge">${c.id.toUpperCase()}</div>
        <h3 class="char-name">${c.name}</h3>
        <p class="char-role">${c.role}</p>
        <p class="char-desc">${c.desc}</p>
        <ul class="char-traits">
          ${c.traits.map(t => `<li>• ${t}</li>`).join('')}
        </ul>
      </div>
    </article>
  `).join('');
}

function renderMasterTape() {
  const container = document.getElementById("master-tape-container");
  if (!container) return;
  container.innerHTML = masterTapeData.map((block, blockIndex) => `
    <article class="marker-card marker-card--${blockIndex + 1}">
      <div class="marker-card__header">
        <span class="marker-card__eyebrow">${escapeHTML(block.marker)}</span>
        <h3>${escapeHTML(block.stage)}</h3>
      </div>
      <ol class="marker-tracklist">
        ${block.tracks.map(track => `
          <li>
            <button type="button" class="marker-track" data-track-title="${escapeHTML(track.title)}">
              <span class="marker-track__number">${String(track.num).padStart(2, "0")}</span>
              <span class="marker-track__body">
                <strong>${escapeHTML(track.title)}</strong>
                <span class="marker-track__trope">${escapeHTML(track.trope)}</span>
                <span class="marker-track__description">${escapeHTML(track.desc)}</span>
              </span>
              <span class="marker-track__arrow" aria-hidden="true">↗</span>
            </button>
          </li>
        `).join("")}
      </ol>
    </article>
  `).join("");

  container.querySelectorAll(".marker-track").forEach(button => {
    button.addEventListener("click", () => jumpToHorrorSong(button.dataset.trackTitle));
  });
}

function renderTransmutation() {
  const container = document.getElementById("transmutation-container");
  if (!container) return;

  container.innerHTML = transmutationData.map(box => `
    <div class="motif-card">
      <h4>${box.title}</h4>
      <p style="color: var(--text-main); font-weight: 600; margin-bottom: 0.8rem;">${box.subtitle}</p>
      ${box.items.map(item => `<p>• ${item}</p>`).join('')}
    </div>
  `).join('');
}

function jumpToHorrorSong(titleQuery) {
  const query = normalizeSearch(String(titleQuery || "").replace(/\bTM\s+\d+\b/ig, ""));
  if (!query) return;
  const terms = query.split(/\s+/);
  const matchesOrdered = title => {
    const words = normalizeSearch(title).split(/\s+/);
    let cursor = 0;
    for (const term of terms) {
      const position = words.indexOf(term, cursor);
      if (position < 0) return false;
      cursor = position + 1;
    }
    return true;
  };
  const detailed = songLoreDatabase.find(song => normalizeSearch(song.title) === query)
    || songLoreDatabase.find(song => normalizeSearch(song.title).includes(query))
    || songLoreDatabase.find(song => matchesOrdered(song.title));
  if (detailed) {
    filterSongList(detailed.category, document.querySelector('[data-filter="' + detailed.category + '"]'));
    selectSongByIndex(window._currentSongList.indexOf(detailed));
  } else {
    const indexedTitle = registered169Works.find(title => matchesOrdered(title));
    if (indexedTitle) renderSongSelector([{
      title: indexedTitle, category: "index169",
      album: "Compilación oficial · El Chico Invisible",
      character: "Índice de 169 obras", analysis: "", lyrics: ""
    }]);
  }
  const archive = document.getElementById("archivo");
  if (archive) archive.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderColdLaw() {
  const container = document.getElementById("cold-law-container");
  if (!container) return;

  container.innerHTML = coldLawData.map(law => `
    <div class="law-card">
      <div class="law-number">MANDAMIENTO 0${law.num}</div>
      <div class="law-rule">"${law.rule}"</div>
      <div class="law-lore">${law.lore}</div>
    </div>
  `).join('');
}

function renderPillarEras() {
  const container = document.getElementById("pillar-eras");
  if (!container) return;
  container.innerHTML = pillarEraData.map(pillar => `
    <article class="era-card era-card--${pillar.number}">
      ${pillar.cover ? `<a class="era-card__cover" href="${COVER_ROOT}01-webp-alta/${pillar.cover}" target="_blank" rel="noopener noreferrer"><img src="${COVER_ROOT}02-miniaturas/${pillar.cover}" alt="Portada oficial de ${escapeHTML(pillar.title)}" loading="lazy" decoding="async"></a>` : ""}
      <div class="era-card__top">
        <span class="era-card__number">${escapeHTML(pillar.number)}</span>
        <span class="era-card__eyebrow">PILAR FUNDACIONAL · ${escapeHTML(pillar.subtitle.split(" · ")[0])}</span>
      </div>
      <h3>${escapeHTML(pillar.title)}</h3>
      <p class="era-card__subtitle">${escapeHTML(pillar.subtitle)}</p>
      <p class="era-card__description">${escapeHTML(pillar.description)}</p>
      <a class="pillar-card-link" href="pilares.html#${escapeHTML(pillar.anchor)}">Leer la ficha completa <span aria-hidden="true">↗</span></a>
    </article>
  `).join("");
}

function renderArchiveProjects() {
  const container = document.getElementById("archive-projects");
  if (!container) return;
  container.innerHTML = archiveProjectData.map((project, index) => `
    <article class="archive-card">
      ${project.covers?.length ? `<div class="archive-card__cover-strip" style="grid-template-columns:repeat(${project.covers.length},minmax(0,1fr))">${project.covers.map((file, coverIndex) => `<a href="${COVER_ROOT}01-webp-alta/${file}" target="_blank" rel="noopener noreferrer"><img src="${COVER_ROOT}02-miniaturas/${file}" alt="Imagen ${coverIndex + 1} de la colección ${escapeHTML(project.title)}" loading="lazy" decoding="async"></a>`).join("")}</div>` : project.cover ? `<a class="archive-card__cover" href="${COVER_ROOT}01-webp-alta/${project.cover}" target="_blank" rel="noopener noreferrer"><img src="${COVER_ROOT}${project.coverThumb || `02-miniaturas/${project.cover}`}" alt="Portada de ${escapeHTML(project.title)}" loading="lazy" decoding="async"></a>` : ""}
      <div class="archive-card__top">
        <span class="archive-card__number">${String(index + 1).padStart(2, "0")}</span>
        <span class="archive-card__eyebrow">${escapeHTML(project.eyebrow)}</span>
      </div>
      <h3>${escapeHTML(project.title)}</h3>
      <p class="archive-card__subtitle">${escapeHTML(project.subtitle)}</p>
      <p class="archive-card__description">${escapeHTML(project.description)}</p>
      ${project.relation ? `<p class="archive-card__relation">${escapeHTML(project.relation)}</p>` : ""}
      ${project.links?.length ? `
        <div class="archive-card__links">
          ${project.links.map(link => `
            <a href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.label)} <span aria-hidden="true">↗</span></a>
          `).join("")}
        </div>
      ` : ""}
    </article>
  `).join("");
}

function filterSongList(category, btn, skipHash) {
  document.querySelectorAll(".filter-chip").forEach(button => button.classList.remove("is-active"));
  if (btn) btn.classList.add("is-active");
  if (category === "all") {
    renderSongSelector(songLoreDatabase, skipHash);
  } else if (category === "index169") {
    renderSongSelector(registered169Works.map(buildIndex169Entry), skipHash);
  } else {
    renderSongSelector(songLoreDatabase.filter(song => song.category === category), skipHash);
  }
  const searchCount = document.getElementById("search-count");
  if (searchCount) searchCount.textContent = category === "index169"
    ? `${registered169Works.length} títulos del índice oficial`
    : category === "all"
      ? `${songLoreDatabase.length} fichas agrupadas con análisis y extractos`
      : `${songLoreDatabase.filter(song => song.category === category).length} fichas agrupadas`;
}

function renderSongSelector(list, skipHash) {
  const selector = document.getElementById("track-selector");
  if (!selector) return;
  if (!list.length) {
    selector.innerHTML = `<p class="empty-state">No hay coincidencias en esta categoría.</p>`;
    const detail = document.getElementById("track-detail");
    if (detail) detail.innerHTML = `<div class="detail-placeholder"><span>∅</span><h3>Sin resultados</h3><p>Prueba con otro título o categoría.</p></div>`;
    window._currentSongList = [];
    return;
  }
  window._currentSongList = list;
  selector.innerHTML = list.map((item, index) => `
    <button type="button" class="track-btn ${index === 0 ? "is-active" : ""}" onclick="selectSongByIndex(${index})">
      <span class="track-btn__title">${escapeHTML(item.title)}</span>
      <span class="track-btn__category">${escapeHTML(item.category === "index169" ? "ÍNDICE" : item.category.toUpperCase())}</span>
    </button>
  `).join("");
  displayTrackDetail(list[0], true);
}

function selectSongByIndex(index, skipHash) {
  const list = window._currentSongList || [];
  const buttons = document.querySelectorAll(".track-btn");
  buttons.forEach(button => button.classList.remove("is-active"));
  if (buttons[index]) buttons[index].classList.add("is-active");
  if (list[index]) displayTrackDetail(list[index], skipHash);
}

function displayTrackDetail(song, skipHash) {
  const container = document.getElementById("track-detail");
  if (!container || !song) return;
  if (!skipHash && song.slug && window.history && window.history.replaceState) {
    window.history.replaceState(null, "", "#" + song.slug);
  }
  if (song.category === "index169") {
    const permalink = song.slug ? "#" + song.slug : "#archivo";
    const listenLink = song.listenUrl
      ? '<a class="detail-listen-link" href="' + escapeHTML(song.listenUrl) + '" target="_blank" rel="noopener noreferrer">Escuchar en ' + (song.listenUrl.includes("spotify.com") ? "Spotify" : "YouTube") + " ↗</a>"
      : "";
    const bodyHtml = song.lyrics
      ? '<div class="detail-section-title">Fragmento público seleccionado</div><pre class="lyrics-box">' + escapeHTML(song.lyrics) + '</pre><p class="detail-source-note">La letra completa se facilita previa autorización del artista.</p>'
      : '<div class="detail-section-title">Estado del archivo</div><p class="detail-text">Este título aparece en el índice oficial de la compilación registrada (2026-A-8311) y se conserva sin fragmento público en el portal.</p><p class="detail-source-note">La letra completa se facilita previa autorización del artista.</p>';
    container.innerHTML =
      '<div class="detail-badge">' + escapeHTML(song.album) + " · 2026-A-8311</div>" +
      '<h3 class="detail-title">' + escapeHTML(song.title) + "</h3>" +
      bodyHtml +
      '<div class="detail-document-link"><span>ENLACE DIRECTO Y CONSULTA</span><div class="detail-link-actions">' +
      '<a href="' + escapeHTML(permalink) + '">Ver en archivo estático (#' + escapeHTML(song.slug || "archivo") + ") ↓</a>" +
      listenLink +
      '<a href="mailto:mriospard@gmail.com?subject=Solicitud%20de%20acceso%20a%20' + encodeURIComponent(song.cleanTitle || song.title) + '">Solicitar acceso autorizado ↗</a>' +
      "</div></div>";
    return;
  }
  container.innerHTML = `
    <div class="detail-badge">${escapeHTML(song.album)} · ${escapeHTML(song.character)}</div>
    <h3 class="detail-title">${escapeHTML(song.title)}</h3>
    <div class="detail-section-title">Lectura y posición narrativa</div>
    <p class="detail-text">${escapeHTML(song.analysis)}</p>
    ${song.lyrics ? `
      <div class="detail-section-title">Fragmento público seleccionado</div>
      <pre class="lyrics-box">${escapeHTML(song.lyrics)}</pre>
      <p class="detail-source-note">Fragmento curatorial del archivo. La letra completa se facilita previa autorización del artista.</p>
    ` : `
      <div class="detail-section-title">Estado del archivo</div>
      <p class="detail-text">Esta ficha resume la secuencia oficial y su posición narrativa; no incluye un fragmento lírico público.</p>
      <p class="detail-source-note">Ficha curatorial de cronología. Consulta las fuentes documentales para ampliar el contexto de esta obra.</p>
    `}
    <div class="detail-document-link">
      <span>FUENTE COMPLETA</span>
      <a href="mailto:mriospard@gmail.com?subject=Solicitud%20de%20acceso%20a%20${encodeURIComponent(song.title)}">Solicitar permiso al artista ↗</a>
    </div>
  `;
}

