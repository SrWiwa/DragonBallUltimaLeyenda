// Historia original narrada como manga: viñetas con narración, bocadillos de
// diálogo y pensamiento, gritos y onomatopeyas. Ritmo sin correprisas:
// escenas desarrolladas, Guerreros Z dialogando entre ellos y al menos un
// 40% de escenas sin combate (comidas, familia, torneos en paz, flashbacks).
//
// SAGA 1 COMPLETA: 42 capítulos y 1.474 viñetas: 30 capítulos de combate
// (1-10 aquí; 11-30 en story-saga1-late.ts) y 12 capítulos sin combate de
// solo historia/diálogos estilo DB Legends, intercalados en
// story-saga1-dialogue.ts y story-saga1-epilogue.ts para dar aire a
// relaciones y consecuencias.
// Cada combate de historia usa un EQUIPO FIJO pertinente para ese capítulo,
// nunca el mazo del jugador. Todo personaje que lucha está integrado en el
// guion y la narrativa de su capítulo.
//
// Ruta y techo de la Saga 1 (confirmado por Jesús):
// - Protagonista: SSJ2 → SSJ3 sin dominar → SSJ4 en el clímax →
//   Limit Breaker como destello final. SSJ4/Limit Breaker van ANTES que lo
//   divino: Dios, Blue, Ultra Instinto y Ultra Ego quedan para sagas
//   futuras, sin destello divino en la Saga 1.
// - Amigos sin formas finales en la Saga 1. Aka y Kaito: SOLO Kaio-ken en
//   esta saga, sin Potencial desatado (su transformCap lo impide en combate
//   y esa carta no se desbloquea aquí).
//
// Villanos reales ayudantes cerrados por Jesús: Cell con Cellion, Freezer/
// Cooler, Kid Buu/Super Buu, Baby Vegeta/Super C17, Zamasu/Goku Black con
// Morgana, Janemba desatado por Gomahra en el Reino Demoníaco, Broly usado
// por Korn y Moro/Gas insinuados. Daikon solo usa sus formas Freezer y Cell
// en esta saga; es repelido y se retira para la Saga 2.
//
// Reglas de narración de Jesús:
// - Sin describir personajes ni transformaciones.
// - Sin enumerar épocas: distintas realidades coexisten.
// - Torneos en paz, sin villanos.
// - El protagonista lleva el nombre que elige el jugador: {hero}.
import { CHAPTERS_11_30 } from "./story-saga1-late";
import { DIALOGUE_INSERTS } from "./story-saga1-dialogue";
import { EPILOGUE_INSERTS } from "./story-saga1-epilogue";
export type SceneId = "ciudad" | "paramo" | "namek" | "torneo" | "laboratorio" | "demonio" | "bills" | "vacio";
export type PanelKind = "narracion" | "dialogo" | "pensamiento" | "grito";
export type PanelMood = "calma" | "tension" | "accion" | "impacto" | "triste" | "epico";
export interface StoryPanel {
  kind: PanelKind;
  text: string;
  /** Carta que habla (su nombre sale en el bocadillo). */
  speaker?: string;
  /** Nombre a mostrar si debe ser anónimo (p. ej. «Luchadora misteriosa»). */
  speakerLabel?: string;
  /** Cartas que salen en la viñeta, de izquierda a derecha. */
  art: string[];
  sfx?: string;
  mood: PanelMood;
  scene?: SceneId;
  /** Viñeta de flashback: se lee en blanco y negro. */
  flashback?: boolean;
}
/** Luchador fijo de un capítulo: equipo pertinente y rivales, con su techo
 *  de transformación en ese combate (techo de saga/capítulo). */
export interface StoryFighter {
  cardId: string; level: number; boss?: boolean; transformCap?: string;
  /** Nombre anónimo a mostrar (torneo final: Zuke/Korn/Nasu sin revelar). */
  displayLabel?: string;
}
export interface Chapter {
  id: number; title: string; synopsis: string;
  narrative: StoryPanel[]; scene: SceneId; sceneName: string;
  /** Equipo fijo del capítulo (nunca el mazo del jugador). */
  team: StoryFighter[];
  enemies: StoryFighter[];
  rewardStones: number; rewardZeni: number; grantCard?: string; grantText?: string;
  grantCards: string[];
  after: StoryPanel[];
  /** Capítulo de solo historia/diálogos, sin combate (estilo DB Legends). */
  noBattle?: boolean;
  /** Numeración original 1-30 de los capítulos de combate, para recompensas/dificultad estables al intercalar diálogos. */
  originalId?: number;
  /** Capítulo entero en flashback (blanco y negro), salvo viñetas marcadas. */
  flashback?: boolean;
}

/** La Saga 1 completa tiene 42 capítulos y 1.474 viñetas. */
export const SAGA1_TOTAL = 42;
export const SAGA1_PANELS = 1474;
export const SAGA1_DIALOGUE_CHAPTERS = 12;

interface Opts { art?: string[]; mood?: PanelMood; sfx?: string; scene?: SceneId; label?: string; fb?: boolean }
const n = (text: string, o: Opts = {}): StoryPanel => ({
  kind: "narracion", text, art: o.art ?? ["hero-base"], mood: o.mood ?? "calma", sfx: o.sfx, scene: o.scene, flashback: o.fb,
});
const d = (speaker: string, text: string, o: Opts = {}): StoryPanel => ({
  kind: "dialogo", text, speaker, speakerLabel: o.label,
  art: o.art ?? [speaker], mood: o.mood ?? "calma", sfx: o.sfx, scene: o.scene, flashback: o.fb,
});
const p = (speaker: string, text: string, o: Opts = {}): StoryPanel => ({
  kind: "pensamiento", text, speaker, speakerLabel: o.label,
  art: o.art ?? [speaker], mood: o.mood ?? "triste", sfx: o.sfx, scene: o.scene, flashback: o.fb,
});
const g = (speaker: string, text: string, o: Opts = {}): StoryPanel => ({
  kind: "grito", text, speaker, speakerLabel: o.label,
  art: o.art ?? [speaker], mood: o.mood ?? "accion", sfx: o.sfx, scene: o.scene, flashback: o.fb,
});

const CHAPTERS_1_10: Chapter[] = [
  {
    id: 1, title: "Las realidades se rompen",
    synopsis: "Un chico tranquilo, dos leyendas en persona y el primer súbdito de Daikon.",
    scene: "ciudad", sceneName: "Ciudad en ruinas", grantCards: ["cellion"],
    grantCard: "cellion", grantText: "Cellion se desbloquea en tu colección.",
    team: [
      { cardId: "hero-base", level: 10, transformCap: "hero-ssj" },
      { cardId: "goku", level: 16 },
      { cardId: "vegeta", level: 16 },
    ],
    enemies: [
      { cardId: "cellion", level: 7, boss: true, transformCap: "cellion" },
      { cardId: "cell", level: 9 },
    ],
    rewardStones: 15, rewardZeni: 1200,
    narrative: [
      n("{hero} creció escuchando historias de Goku y Vegeta como quien escucha historias de familia. Sabía quiénes eran, sabía lo que habían hecho… y también sabía que en su época ya no hacía falta nadie como ellos.", { art: ["hero-base"] }),
      p("hero-base", "Abuelo Trunks… abuela Pan… ¿De verdad peleabais así? Yo no he peleado en serio ni una sola vez."),
      n("Era nieto de Trunks y Pan. Llevaba la sangre de los dos linajes, la de Goku y la de Vegeta, y aun así su vida era tranquila. Solo conocía el Super Saiyan, y nunca había tenido un motivo real para ir más allá."),
      n("Aquella mañana era una mañana cualquiera: desayuno con prisa, la ciudad despertando, planes pequeños para un día pequeño. Nada anunciaba que el mundo fuera a cambiar antes del mediodía."),
      p("hero-base", "Hoy no va a pasar nada especial. Como ayer. Como mañana."),
      n("Hasta que el cielo se rompió. No fue una invasión ni una guerra: fue como si varias realidades, que debían vivir separadas, empezaran a coexistir en el mismo sitio, a la misma hora.", { mood: "tension", sfx: "¡KRAK!" }),
      g("hero-base", "¿Qué… qué está pasando? ¡Ese Ki no es de este mundo!", { mood: "impacto", sfx: "¡BOOM!" }),
      n("La gente corría sin saber hacia dónde. {hero} se quedó quieto en mitad de la calle, sintiendo Ki enormes acercarse… y dos de ellos le resultaban imposiblemente familiares.", { mood: "tension" }),
      d("goku", "¡Eh, eh! ¡Esa cara es de Pan y esa mirada de Trunks! ¡Jaja! ¡Soy tu tatarabuelo o algo así, chico! ¿Has comido ya?", { art: ["goku", "hero-base"] }),
      d("hero-base", "¿G-Goku? ¿De verdad eres tú? Esto no puede estar pasando…", { art: ["hero-base", "goku"] }),
      d("vegeta", "Hmph. Sangre de mi linaje… y de Kakarotto. Yo a tu edad ya conquistaba planetas para Freezer, crío. ¿Tú qué has hecho, aparte de desayunar tranquilo?", { art: ["vegeta", "hero-base"], mood: "tension" }),
      d("goku", "Vegeta, no le metas miedo nada más vernos. Primero que coma algo, que con la barriga vacía nadie piensa bien.", { art: ["goku", "vegeta", "hero-base"] }),
      d("vegeta", "Kakarotto, un príncipe Saiyan no cría herederos a base de mimos. Si lleva mi sangre, que espabile.", { art: ["vegeta", "goku"] }),
      p("hero-base", "Están discutiendo delante de mí. Como en las historias. Como familia."),
      n("Daikon fue quien lo rompió todo, aunque nadie lo supiera aún. Movía a sus súbditos como piezas, mientras sus hijos observaban desde lejos, sin intervenir.", { art: ["zuke", "korn", "nasu"], mood: "tension" }),
      p("daikon", "Juntaré todas las realidades en una sola. Borraré a los dioses que miran sin actuar. Y héroes y villanos vivirán, por fin, bajo un solo orden: el mío.", { mood: "tension" }),
      n("Cellion fue el primero en presentarse: un bioandroide creado por la magia de Daikon para cazar Saiyans y aprender de cada derrota.", { art: ["cellion", "hero-base"], mood: "tension" }),
      d("cellion", "Objetivo localizado. Linaje doble confirmado. Procedo a medir cuánto vales… y a quedarme con lo que aprenda.", { art: ["cellion", "hero-base"], mood: "tension" }),
      d("vegeta", "Un bioandroide cazando Saiyans. Qué original. Cell ya tuvo esa idea y acabó hecho pedazos.", { art: ["vegeta", "cellion"], mood: "tension" }),
      d("goku", "Oye, tú. No sé quién eres, pero si tocas a este chico o a su ciudad, te paro. Y luego, si quieres, peleamos como es debido. ¿Vale?", { art: ["goku", "cellion"], mood: "tension" }),
      d("cellion", "Datos interesantes. Tres Saiyans. Mediré a los tres.", { art: ["cellion", "goku", "vegeta"], mood: "tension" }),
      g("hero-base", "¡No sé quién eres, pero no voy a dejar que destruyas mi ciudad!", { art: ["hero-base", "cellion"], mood: "accion" }),
      n("{hero} atacó como le habían contado que se atacaba. Y Cellion lo esquivó como quien ya ha leído el final del cuento.", { mood: "accion", sfx: "¡ZAS!" }),
      d("cellion", "Patrón registrado. Peleas como un libro de historia, Saiyan.", { art: ["cellion", "hero-base"], mood: "tension" }),
      d("goku", "¡{hero}, respira! ¡No pegues donde está, pega donde va a estar! ¡Como cuando intentas coger un pez con las manos!", { art: ["goku", "hero-base"], mood: "accion" }),
      d("vegeta", "Haz caso a Kakarotto, crío. Me duele decirlo, pero en combate ese idiota ve antes que nadie.", { art: ["vegeta", "goku", "hero-base"], mood: "tension" }),
      d("cell", "Cellion aprende de vosotros, Saiyans. Yo, el ser perfecto, vengo porque Daikon me prometió realidades nuevas que absorber. Veamos si su copia está a la altura de mi perfección… lo dudo.", { art: ["cell", "cellion", "hero-base"], mood: "tension" }),
      n("Cellion cargó un ataque contra la ciudad, no contra ellos. Quería ver qué hacían cuando no podían esquivar.", { art: ["cellion"], mood: "tension", sfx: "¡KRAK!" }),
      g("goku", "¡Ahora, {hero}! ¡Todos a la vez! ¡Tu ciudad, tus reglas: no dejes que la toque!", { art: ["goku", "hero-base", "vegeta"], mood: "epico" }),
      d("vegeta", "Demuestra que no eres solo el nieto de Trunks, crío. Que se note de quién vienes. De los dos.", { art: ["vegeta", "hero-base"], mood: "epico" }),
    ],
    after: [
      n("Ganaron. Por los pelos, con la ciudad en ruinas y {hero} temblando de cansancio, pero ganaron. Cellion se retiró sin prisa y Cell lo siguió, paciente: ambos habían apuntado todo lo que necesitaban.", { art: ["hero-base", "goku", "vegeta", "cellion", "cell"], mood: "tension" }),
      d("cellion", "Datos guardados. La próxima vez, Saiyan, sabré exactamente cómo peleas.", { art: ["cellion"], mood: "tension" }),
      d("goku", "¡Bien peleado, {hero}! ¡Me ha entrado hambre de lo emocionante que ha sido! Tienes corazón, y eso vale más que cualquier transformación.", { art: ["goku", "hero-base"] }),
      d("vegeta", "Ha sobrevivido, Kakarotto. No le des una medalla por respirar.", { art: ["vegeta", "goku"] }),
      d("goku", "Je, je. Admítelo, Vegeta: te ha gustado pelear a su lado. Se te ha notado en la cara.", { art: ["goku", "vegeta"] }),
      d("vegeta", "Cállate, Kakarotto.", { art: ["vegeta", "goku"] }),
      n("Entre los escombros, dos desconocidos ayudaban a la gente a salir. No llevaban la sangre de nadie. Y aun así estaban ahí, de pie, donde hacía falta.", { art: ["aka", "kaito", "hero-base"] }),
      d("aka", "¡Apartad! ¡Hay gente bajo estos escombros! ¡Tú, Saiyan, ayuda en vez de mirar!", { art: ["aka", "hero-base"], mood: "accion" }),
      d("kaito", "Eh, chico. Soy Kaito. Sí, estuve muerto una vez: Kaio del Norte me devolvió la vida en el Otro Mundo y llevo su nombre en su honor. Y ahora, si me dejas, te enseño a hacer guardia y a cenar como es debido.", { art: ["kaito", "hero-base", "aka"] }),
      d("hero-base", "¿Estuviste… muerto? ¿Y lo cuentas así, tan tranquilo?", { art: ["hero-base", "kaito"] }),
      d("aka", "Yo perdí a mi familia cuando mi realidad se mezcló con otra. No pienso ver cómo le pasa a nadie más. Me llamo Aka. ¿Peleas con nosotros la próxima vez, o te quedas mirando?", { art: ["aka", "hero-base"], mood: "tension" }),
      p("hero-base", "Llevo la sangre de Goku y de Vegeta. Y hoy me han enseñado más dos personas que no llevan la de nadie. El linaje no pelea por ti. Hoy empieza algo.", { mood: "epico" }),
    ],
  },
  {
    id: 2, title: "Lo que me contaba la abuela Pan",
    synopsis: "Flashback: la infancia de {hero}, las historias de Pan y Trunks y un entrenamiento en familia.",
    scene: "ciudad", sceneName: "La casa de la abuela Pan", grantCards: ["hero-ssj"], flashback: true,
    grantCard: "hero-ssj", grantText: "Tu Super Saiyan ya es una carta propia: úsala en tu equipo.",
    team: [
      { cardId: "hero-base", level: 8, transformCap: "hero-base" },
      { cardId: "pan", level: 11 },
      { cardId: "trunks-gt-ssj", level: 9 },
    ],
    enemies: [
      { cardId: "gohan-gt", level: 10 },
      { cardId: "goten-gt", level: 8 },
    ],
    rewardStones: 15, rewardZeni: 1500,
    narrative: [
      n("Años atrás, mucho antes de que el cielo se rompiera, {hero} era un niño que se dormía escuchando historias imposibles en casa de su abuela Pan.", { art: ["hero-base", "pan"] }),
      n("Para él, Goku y Vegeta no eran leyendas de un libro. Eran familia de la que se hablaba en la mesa, entre plato y plato.", { art: ["hero-base", "pan", "trunks-gt"] }),
      d("pan", "Y entonces tu abuelo Trunks se quedó atrás y yo salí la primera, como siempre. ¡Que conste que fui la valiente!", { art: ["pan", "hero-base"] }),
      d("trunks-gt", "Pan, por favor… Eso no fue exactamente así, y lo sabes.", { art: ["trunks-gt", "pan"] }),
      d("pan", "¿Perdona? ¿Quién viajó por el espacio con mi abuelo Goku, eh? ¿Quién?", { art: ["pan", "trunks-gt"] }),
      p("hero-base", "Discutían siempre así. Riéndose. Creo que era su manera de quererse."),
      n("La abuela Pan contaba que Goku era su abuelo y que comía como si cada comida fuera la última. El abuelo Trunks contaba que Vegeta era su padre y que su orgullo no cabía en ningún planeta.", { art: ["pan", "trunks-gt", "hero-base"] }),
      d("pan", "Mi abuelo Goku se reía peleando. Decía que si ya sabes cómo acaba, no tiene gracia. Y luego pedía comida, claro.", { art: ["pan", "hero-base"] }),
      d("trunks-gt", "Mi padre, en cambio, peleaba como un príncipe: perder no era una opción. Dos Saiyans, dos cabezas muy distintas, {hero}.", { art: ["trunks-gt", "hero-base"] }),
      d("hero-base", "¿Y yo de quién soy, abuelo? ¿De Goku o de Vegeta?", { art: ["hero-base", "trunks-gt", "pan"] }),
      d("pan", "¡De los dos, cariño! Y cabezota como tu abuela, que eso también cuenta. Lo demás lo decides tú.", { art: ["pan", "hero-base"] }),
      n("Los fines de semana había entrenamiento en el jardín, pero era un juego: volar bajito, sentir el Ki, caer en la hierba y volver a intentarlo entre risas.", { art: ["hero-base", "pan", "trunks-gt"] }),
      d("pan", "¡Más alto, más alto! ¡Yo a tu edad ya volaba detrás de mi abuelo! ¡Que se te note lo Saiyan!", { art: ["pan", "hero-base"], mood: "accion" }),
      g("hero-base", "¡Puedo! ¡Puedo! ¡Ay!", { art: ["hero-base", "pan"], mood: "accion", sfx: "¡POF!" }),
      d("trunks-gt", "Despacio, {hero}. Respira y escucha tu Ki, como me enseñó mi madre a escuchar una máquina antes de tocarla.", { art: ["trunks-gt", "hero-base"] }),
      d("pan", "Tu abuelo dice «despacio» y luego se encierra en Capsule Corp hasta la cena. Tú hazme caso a mí.", { art: ["pan", "trunks-gt"] }),
      n("Después venía la comida, que en aquella casa era sagrada. Nadie entrenaba con el estómago vacío: era la única regla que Pan y Trunks compartían sin discutir.", { art: ["pan", "trunks-gt", "hero-base"] }),
      n("Algunos días venían Gohan y Goten a comer. Para {hero} eran familia lejana de las historias; para Pan, simplemente su padre y su tío, llegando tarde como siempre.", { art: ["gohan-gt", "goten-gt", "pan"] }),
      d("gohan-gt", "Perdón, perdón. Estaba con un libro de insectos y se me fue la hora. Pan, no me mires así.", { art: ["gohan-gt", "pan"] }),
      d("goten-gt", "¿Un libro a una comida familiar, Gohan? Mamá te va a regañar otra vez. Sigues igual.", { art: ["goten-gt", "gohan-gt"] }),
      d("gohan-gt", "Y tú llegas el último, Goten, como cuando éramos niños y te escondías de los deberes. Algunas cosas no cambian.", { art: ["gohan-gt", "goten-gt"] }),
      d("pan", "¡Basta de charla! ¡Entrenamiento en familia, por equipos! ¡{hero} con Trunks y conmigo, y sin llorar si perdéis!", { art: ["pan", "hero-base", "trunks-gt"], mood: "accion" }),
      d("hero-base", "¿Contra Gohan y Goten? ¡Pero si son fortísimos!", { art: ["hero-base", "gohan-gt", "goten-gt"], mood: "tension" }),
      d("trunks-gt", "Con nosotros, {hero}. Mi padre me enseñó a no rendirme; Pan me enseñó a no pelear solo. Hoy toca lo segundo.", { art: ["trunks-gt", "hero-base"] }),
      p("hero-base", "No quería ganar. Quería que aquella tarde no se acabara nunca."),
      n("El sol bajaba sobre el jardín, la comida esperaba en la mesa y nadie en aquella casa imaginaba que un día las realidades se romperían. Solo había un juego, una familia y un niño feliz.", { art: ["hero-base", "pan", "trunks-gt", "gohan-gt"] }),
      d("pan", "¡Sin contenerse! Bueno… con el niño un poco sí, que luego llora. ¡A luchar!", { art: ["pan", "hero-base"], mood: "accion" }),
    ],
    after: [
      n("Perdieron, claro. Pero {hero} aguantó de pie hasta el final, protegiendo a su abuela de un golpe de juego que ni siquiera iba a darle.", { art: ["hero-base", "pan", "gohan-gt"] }),
      d("goten-gt", "¡Casi me tocas, chico! ¡Casi! Cuando crezcas te enseño a hacer la fusión, ya verás.", { art: ["goten-gt", "hero-base"] }),
      d("gohan-gt", "Cuando proteges a alguien, tu Ki se dispara, {hero}. A mí me pasaba de niño, y Piccolo lo notó antes que yo. Acuérdate.", { art: ["gohan-gt", "hero-base"] }),
      d("pan", "¡Lo ha heredado de mí! ¡Y de mi abuelo! ¡Obviamente!", { art: ["pan", "gohan-gt"] }),
      d("trunks-gt", "Y la cabezonería también es tuya, Pan. De eso no tengo ninguna duda.", { art: ["trunks-gt", "pan"] }),
      n("Aquella noche, {hero} se durmió en el sofá mientras los mayores seguían contando historias en voz baja, para no despertarlo.", { art: ["hero-base", "pan", "trunks-gt"] }),
      d("pan", "Trunks… ¿y si un día tiene que pelear de verdad, como nosotros?", { art: ["pan", "trunks-gt"], mood: "triste" }),
      d("trunks-gt", "Espero que no, Pan. Pero si llega ese día, esta familia no lo dejará solo. Te lo prometo.", { art: ["trunks-gt", "pan"] }),
      n("Años después, la primera vez que {hero} despertó el Super Saiyan no fue entrenando: fue defendiendo a un amigo, acordándose de aquella casa, de aquella mesa y de aquella tarde.", { art: ["hero-ssj"], mood: "epico" }),
      p("hero-ssj", "No fue solo rabia. Fue acordarme de casa. De por quién peleaba.", { mood: "epico" }),
      n("El flashback se cerró. En el presente, la ciudad seguía rota, Aka y Kaito esperaban en la puerta… y {hero} ya no era solo el niño de las historias.", { art: ["hero-base", "aka", "kaito"], mood: "epico", fb: false }),
    ],
  },
  {
    id: 3, title: "Entrenar en serio",
    synopsis: "Piccolo no da discursos. Gohan sí. Krilin y Tenshinhan ponen el resto.",
    scene: "paramo", sceneName: "Páramo de entrenamiento", grantCards: [],
    team: [
      { cardId: "hero-ssj", level: 16, transformCap: "hero-ssj" },
      { cardId: "aka", level: 14, transformCap: "aka" },
      { cardId: "kaito", level: 14, transformCap: "kaito" },
      { cardId: "krilin", level: 15 },
      { cardId: "tenshinhan", level: 15 },
    ],
    enemies: [
      { cardId: "piccolo", level: 20, boss: true, transformCap: "piccolo" },
      { cardId: "gohan-base", level: 19 },
    ],
    rewardStones: 20, rewardZeni: 2000,
    narrative: [
      n("Piccolo no le dio discursos. Lo llevó a un páramo al amanecer, se cruzó de brazos y le dijo que lo atacara con todo.", { art: ["piccolo", "hero-ssj"] }),
      d("piccolo", "Atácame. Sin contenerte. No he venido a perder el tiempo.", { art: ["piccolo", "hero-ssj"], mood: "tension" }),
      d("gohan-base", "Piccolo, por favor, es su primera semana. No lo dejes como me dejaste a mí de niño, ¿vale?", { art: ["gohan-base", "piccolo"] }),
      d("piccolo", "Gohan. Tú también. Sin libros. Como a los cuatro años.", { art: ["piccolo", "gohan-base"] }),
      d("krilin", "¡Buenos días! Traigo comida, semillas del ermitaño y mi Taiyoken por si la cosa se pone fea. Prioridades, chico.", { art: ["krilin", "tenshinhan"] }),
      d("tenshinhan", "Krilin. Primero se entrena. Después se come.", { art: ["tenshinhan", "krilin"] }),
      d("krilin", "Ten, tú meditas bajo una cascada y yo me encargo de que nadie se desmaye de hambre. Llevamos desde niños así, no lo estropees.", { art: ["krilin", "tenshinhan"] }),
      d("aka", "¿Estos son los famosos Guerreros Z? Parecen una familia que se reúne a pegarse.", { art: ["aka", "kaito", "hero-ssj"] }),
      d("kaito", "Familia que se pega por cariño, ¿eh? Me apunto. Yo hago las guardias y la cena; vosotros, el espectáculo.", { art: ["kaito", "aka"] }),
      n("{hero} calentó impaciente, mirando a Piccolo como si el páramo entero contuviera la respiración.", { art: ["hero-ssj", "piccolo"], mood: "tension" }),
      g("hero-ssj", "¡Allá voy!", { art: ["hero-ssj", "piccolo"], mood: "accion", sfx: "¡ZAS!" }),
      n("Piccolo lo desmontó sin enfadarse, sin casi moverse. Cada golpe lanzado con rabia acababa en el suelo, y cada caída enseñaba algo.", { mood: "accion", sfx: "¡WHAM!" }),
      d("piccolo", "Mismo error. Golpeas donde estoy, no donde estaré. Goku lo aprendió a golpes. Tú también puedes.", { art: ["piccolo", "hero-ssj"] }),
      d("gohan-base", "Respira, {hero}. Yo pasé años conteniéndome para estudiar y estar con mi familia, y cuando el peligro llegó, contenerse no protegió a nadie.", { art: ["gohan-base", "hero-ssj"] }),
      d("hero-ssj", "¿Y si no soy como vosotros? ¿Y si mi sangre no basta?", { art: ["hero-ssj", "gohan-base"], mood: "triste" }),
      d("gohan-base", "Mi padre no ganó por su sangre, ni Vegeta por ser príncipe, ni yo por ser hijo de Goku. Ganamos cuando decidimos a quién protegíamos. El resto se entrena, te lo prometo.", { art: ["gohan-base", "hero-ssj"], mood: "epico" }),
      d("krilin", "Escucha al calvo, chico: yo entrené con Goku en la Escuela Tortuga, sin una gota de sangre Saiyan, y sigo de pie entre leyendas. El miedo se lleva; lo importante es no salir corriendo.", { art: ["krilin", "hero-ssj"] }),
      d("tenshinhan", "Yo abandoné la Escuela Grulla y sigo entrenando cada amanecer, sin linaje y sin atajos. La disciplina también es poder, {hero}.", { art: ["tenshinhan", "hero-ssj"] }),
      d("aka", "Oído, Saiyan: no estás solo en esto. Aunque seas un blando.", { art: ["aka", "hero-ssj"] }),
      d("kaito", "Plan sencillo: Aka delante, {hero} en el centro y yo cubriendo los flancos. Y si sale mal, cena de consolación. La hago yo.", { art: ["kaito", "aka", "hero-ssj"] }),
      d("aka", "Kaito… como sigas de espectacular, esta noche duermes haciendo la primera guardia. Entera.", { art: ["aka", "kaito"] }),
      n("A mediodía pararon a comer, porque Krilin había traído comida para un regimiento y nadie en aquel páramo era capaz de decirle que no.", { art: ["krilin", "hero-ssj", "aka", "kaito"] }),
      d("krilin", "Goku ya habría pedido el segundo plato. Y el tercero. Es su técnica secreta, no se lo digáis a nadie.", { art: ["krilin", "gohan-base"] }),
      d("piccolo", "Vegeta ya estaría en la cámara de gravedad. Comed y callaos.", { art: ["piccolo", "krilin"] }),
      d("gohan-base", "Mi padre comería más y Vegeta entrenaría más, y los dos tendrían razón. Por eso tú, {hero}, tienes que encontrar tu propio ritmo.", { art: ["gohan-base", "piccolo", "hero-ssj"] }),
      n("Al caer la tarde, Piccolo se levantó y Gohan se puso a su lado. El entrenamiento de verdad iba a empezar.", { art: ["piccolo", "gohan-base", "hero-ssj"], mood: "tension" }),
      d("piccolo", "Ahora. Todos contra Gohan y contra mí. En equipo. Sin guardarse nada.", { art: ["piccolo", "gohan-base"], mood: "epico" }),
    ],
    after: [
      n("No ganaron. Nadie gana contra Piccolo y Gohan la primera semana. Pero aguantaron de pie hasta el final, como equipo, y Piccolo tuvo que moverse. Varias veces.", { art: ["hero-ssj", "aka", "kaito", "piccolo"], mood: "accion" }),
      d("piccolo", "Hmph. Ya no peleas como el nieto de nadie.", { art: ["piccolo", "hero-ssj"] }),
      p("hero-ssj", "¿Eso… eso ha sido un cumplido?"),
      d("kaito", "¡Eso, en idioma Piccolo, es casi un abrazo! ¡Esta noche cocino yo para celebrarlo, chico!", { art: ["kaito", "aka", "hero-ssj"] }),
      d("krilin", "Buen equipo, {hero}. Cuida a Aka y a Kaito como Goku me cuidaba a mí de niños… bueno, mejor que eso, que Goku era un desastre.", { art: ["krilin", "hero-ssj", "aka"] }),
      d("tenshinhan", "Mañana, meditación al amanecer. Sin excusas. Chaoz no las aceptaba y yo tampoco.", { art: ["tenshinhan", "aka", "kaito"] }),
      d("aka", "¿Meditar? Yo prefiero pegar.", { art: ["aka", "tenshinhan"] }),
      d("tenshinhan", "Precisamente por eso meditas, Aka. La fuerza sin control es solo ruido.", { art: ["tenshinhan", "aka"] }),
      d("gohan-base", "Piccolo, sé honesto conmigo. ¿Qué has visto en él?", { art: ["gohan-base", "piccolo"] }),
      d("piccolo", "El corazón de Goku. El orgullo de Vegeta. Peligroso para quien se le ponga delante.", { art: ["piccolo", "gohan-base"], mood: "epico" }),
      n("Cenaron en el páramo, bajo las estrellas, contando historias que {hero} ya conocía de oídas. Tenshinhan asintió en silencio: el equipo ya respiraba como equipo.", { art: ["hero-ssj", "aka", "kaito", "krilin", "tenshinhan"], mood: "calma" }),
    ],
  },
  {
    id: 4, title: "Nailo pide ayuda",
    synopsis: "Un namekiano joven, dos sombras de su propio pueblo y Piccolo entre medias.",
    scene: "namek", sceneName: "Planeta Namek", grantCards: ["nailo", "darko", "narak"],
    grantCard: "nailo", grantText: "Nailo se une a tu equipo.",
    team: [
      { cardId: "nailo", level: 16, transformCap: "nailo-potencial" },
      { cardId: "piccolo", level: 19, transformCap: "piccolo" },
      { cardId: "hero-ssj", level: 17, transformCap: "hero-ssj" },
    ],
    enemies: [
      { cardId: "darko", level: 29, transformCap: "darko" },
      { cardId: "narak", level: 29, transformCap: "narak" },
    ],
    rewardStones: 20, rewardZeni: 2200,
    narrative: [
      n("Nailo llegó pidiendo ayuda, y Piccolo reconoció en él algo familiar antes de que terminara de hablar.", { art: ["nailo", "piccolo", "hero-ssj"] }),
      d("nailo", "Por favor… En mi mundo, dos de los nuestros han empezado a corromper a mi pueblo. Dicen que nos están salvando. Pero la gente les tiene miedo.", { art: ["nailo", "hero-ssj"], mood: "triste" }),
      d("piccolo", "Darko y Narak. Daikon los creó con la rabia de un Namek destruido. No son de los nuestros… pero sienten como si lo fueran. Por eso son peligrosos.", { art: ["piccolo", "nailo"], mood: "tension" }),
      d("hero-ssj", "Vamos contigo, Nailo. Ahora mismo.", { art: ["hero-ssj", "nailo"] }),
      d("aka", "¿Ni lo preguntas? …Bien. Así me gusta. Yo también voy.", { art: ["aka", "hero-ssj", "kaito"] }),
      d("kaito", "Un planeta nuevo, dos namekianos oscuros y cero plan. Perfecto: yo reviso las salidas, monto guardia y, si hay cocina, ni tan mal.", { art: ["kaito", "nailo"] }),
      n("Namek los recibió en silencio. Un silencio raro, de pueblo que contiene la respiración.", { art: ["nailo", "hero-ssj", "piccolo"], mood: "tension" }),
      d("nailo", "Este silencio no es de mi pueblo. Mi pueblo canta cuando trabaja, ríe cuando come… Esto es miedo.", { art: ["nailo", "piccolo"], mood: "triste" }),
      d("piccolo", "Este silencio lo conozco, Nailo. Namek contiene la respiración. No dejes que te quiten tu hogar.", { art: ["piccolo", "nailo"] }),
      n("En la aldea, la gente bajaba la mirada al pasar. Y al fondo, esperándolos, estaban Darko y Narak.", { art: ["darko", "narak", "nailo"], mood: "tension" }),
      d("darko", "¿Traes Saiyans a nuestro mundo, Nailo? ¿Así proteges a tu pueblo? ¿Pidiendo limosna a los que siempre nos han usado?", { art: ["darko", "nailo"], mood: "tension" }),
      d("narak", "Escúchame, Nailo. Los namekianos siempre seremos víctimas si no nos volvemos temibles. Darko y yo solo queremos que nadie vuelva a pisarnos.", { art: ["narak", "nailo"], mood: "tension" }),
      d("nailo", "¡Pero estáis asustando a los nuestros! ¡Eso no es protegernos, eso es convertiros en lo que tememos!", { art: ["nailo", "darko", "narak"], mood: "accion" }),
      d("piccolo", "Darko. Yo fui oscuridad y sé cómo acaba: consume al pueblo que dice proteger.", { art: ["piccolo", "darko"], mood: "tension" }),
      d("darko", "¿Tú me lo dices, Piccolo? Tú también fuiste oscuridad una vez. Todos lo saben.", { art: ["darko", "piccolo"], mood: "tension" }),
      d("piccolo", "Por eso te lo digo. Yo salí. Tú aún puedes.", { art: ["piccolo", "darko"] }),
      p("hero-ssj", "Darko cree que hay que ser temible para sobrevivir. Narak solo quiere proteger a los suyos, aunque le cueste el nombre. No son monstruos. Son dos personas con miedo."),
      d("narak", "Si no somos temibles, seremos víctimas. Otra vez. No pienso verlo otra vez.", { art: ["narak", "nailo"], mood: "triste" }),
      d("nailo", "Mi pueblo no quiere ser temible, Narak. Quiere vivir. Cantar trabajando y reír comiendo. ¿Ya no te acuerdas?", { art: ["nailo", "narak"] }),
      n("Unos niños namekianos miraban desde detrás de una casa. Nailo los vio, y algo en su postura cambió: ya no pedía ayuda, estaba protegiendo.", { art: ["nailo", "hero-ssj"] }),
      d("hero-ssj", "Nailo nos pidió ayuda. Y cuando alguien pide ayuda, se le ayuda. Eso también es asunto mío.", { art: ["hero-ssj", "darko", "narak"], mood: "epico" }),
      d("darko", "Apartaos, Saiyan. Esto es asunto de namekianos.", { art: ["darko", "hero-ssj"], mood: "accion" }),
      d("piccolo", "Yo me quedo. Soy namekiano, Darko. Esta aldea también es asunto mío.", { art: ["piccolo", "nailo", "darko"], mood: "epico" }),
      g("nailo", "¡No tocaréis a mi pueblo!", { art: ["nailo", "darko", "narak"], mood: "accion" }),
      n("Darko y Narak avanzaron a la vez. Piccolo se puso junto a Nailo, y {hero} junto a los dos.", { art: ["nailo", "piccolo", "hero-ssj"], mood: "tension" }),
    ],
    after: [
      n("Darko y Narak se retiraron, pero no derrotados: se retiraron a pensar. Y eso, en boca de Piccolo, era casi peor.", { art: ["darko", "narak"], mood: "tension" }),
      d("narak", "Volveremos, Nailo. Y cuando volvamos… seremos uno solo. Aunque pierda mi nombre.", { art: ["narak", "nailo"], mood: "triste" }),
      d("nailo", "Gracias. A los tres. Mi pueblo respira otra vez… pero yo no puedo quedarme aquí sabiendo lo que viene.", { art: ["nailo", "hero-ssj", "piccolo"] }),
      d("piccolo", "Quédate un tiempo, Nailo. Entrena, crece, protege a los tuyos. Valiente ya eres; ahora hazte fuerte.", { art: ["piccolo", "nailo"] }),
      d("nailo", "¿Y si vuelven mientras no estoy, Piccolo?", { art: ["nailo", "piccolo"], mood: "triste" }),
      d("piccolo", "Si vuelven, volverás corriendo. Como hacemos todos. Eso también es proteger.", { art: ["piccolo", "nailo"] }),
      d("hero-ssj", "Ven con nosotros, Nailo. Hasta que tu mundo esté a salvo. Y después, lo que tú decidas.", { art: ["hero-ssj", "nailo"] }),
      d("aka", "Bienvenido al grupo, namekiano. Aquí se cena fuerte y se pelea más fuerte.", { art: ["aka", "nailo", "hero-ssj"] }),
      d("kaito", "El grupo crece: un Saiyan tranquilo, una humana enfadada, un cocinero de guardia y un namekiano. Normalísimo todo.", { art: ["kaito", "aka", "nailo"] }),
      p("nailo", "Un cielo que no es el mío. Una gente que no es mi pueblo. Y aun así… creo que mi sitio, de momento, está con ellos."),
      n("Nailo se quedó mirando el cielo de un mundo que no era el suyo, y decidió que su pueblo se protege también desde lejos, aprendiendo a volver.", { art: ["nailo", "hero-ssj", "aka", "kaito"], mood: "epico" }),
    ],
  },
  {
    id: 5, title: "Daikon, antes de ser Daikon",
    synopsis: "Flashback: el Saiyan al que usaron como arma y que juró reescribir las realidades.",
    scene: "vacio", sceneName: "Otra realidad, hace años", grantCards: ["daikon"],
    grantCard: "daikon", grantText: "Daikon se desbloquea en tu colección.",
    team: [{ cardId: "daikon", level: 21, transformCap: "daikon" }],
    enemies: [
      { cardId: "freezer", level: 25, boss: true },
      { cardId: "cooler", level: 23 },
    ],
    rewardStones: 25, rewardZeni: 3000,
    narrative: [
      n("Una noche de campamento, con el fuego bajo y Namek ya lejos, {hero} hizo la pregunta que todos llevaban días evitando.", { art: ["hero-ssj", "piccolo", "gohan-base"] }),
      d("hero-ssj", "¿Quién es Daikon en realidad? No el monstruo. La persona de antes.", { art: ["hero-ssj", "piccolo"], mood: "tension" }),
      d("piccolo", "Nadie lo conoce entero. Pero todos cuentan lo mismo: sobrevivió a algo que no debía sobrevivirse.", { art: ["piccolo", "hero-ssj"] }),
      d("gohan-base", "Un Saiyan usado como arma, misión tras misión, hasta creer que todas las realidades repiten las mismas guerras. Como mi padre y Vegeta bajo Freezer… pero sin nadie que lo sacara de ahí.", { art: ["gohan-base", "hero-ssj"], mood: "triste" }),
      d("vegeta", "Un Saiyan usado como arma por Freezer… Conozco esa historia, crío. La viví.", { art: ["vegeta", "goku"], mood: "triste" }),
      d("goku", "Vegeta… Oye, ¿quieres que paremos? Puedo buscar algo de comer mientras tanto.", { art: ["goku", "vegeta"], mood: "triste" }),
      n("En otra realidad, hace años, el pueblo de Daikon era vendido guerra a guerra. Peleaban para otros, morían para otros, y volvían a casa solo si los dejaban.", { art: ["daikon"], mood: "tension", fb: true }),
      n("Daikon no nació siendo un monstruo. Era un Saiyan joven que contaba a los suyos al volver de cada misión, y cada vez faltaba alguien.", { art: ["daikon"], mood: "triste", fb: true }),
      d("daikon", "¿Otra vez? ¿Por quién peleamos hoy? ¿Por qué planeta que ni conocemos?", { art: ["daikon"], mood: "tension", fb: true }),
      n("Las órdenes siempre venían de arriba, con amenazas envueltas en negocios: si los Saiyans obedecían, su planeta seguía existiendo un día más.", { art: ["daikon", "freezer"], mood: "tension", fb: true }),
      d("freezer", "Saiyans, a trabajar, por favor. Vuestro planeta seguirá existiendo mientras obedezcáis. Qué acuerdo tan… cómodo para mí. Ho, ho, ho.", { art: ["freezer", "daikon"], mood: "tension", fb: true }),
      d("cooler", "Siempre tan teatral con tus monos, hermano. Yo los habría exterminado sin discursos.", { art: ["cooler", "freezer"], fb: true }),
      d("freezer", "Cooler, no estropees mi negocio. Los Saiyans venden planetas muy bien. Son herramientas caras.", { art: ["freezer", "cooler"], mood: "tension", fb: true }),
      p("daikon", "Nos usan como armas y nos llaman salvajes por obedecer. Nos venden y nos llaman monstruos por sobrevivir.", { mood: "tension", fb: true }),
      n("En una misión que ni siquiera era suya, los compañeros de Daikon empezaron a caer. Y él entendió que nadie iba a venir a salvarlos: nunca venía nadie.", { art: ["daikon"], mood: "impacto", sfx: "¡BOOM!", fb: true }),
      d("daikon", "¡Levantaos! ¡No muráis por ellos! ¡Por ellos no!", { art: ["daikon"], mood: "accion", fb: true }),
      n("Volvieron menos de los que salieron. Y aun así, el castigo por dudar fue otra amenaza sobre su planeta, como siempre.", { art: ["daikon", "freezer"], mood: "triste", fb: true }),
      d("freezer", "Desobedecer sale caro, Daikon. Recuérdalo antes de ponerte sentimental otra vez. Sería una lástima perder una herramienta tan útil.", { art: ["freezer", "daikon"], mood: "tension", fb: true }),
      d("daikon", "Un día nadie nos dará órdenes. Ni a nosotros ni a nadie. Acuérdate tú de eso, Freezer.", { art: ["daikon", "freezer"], mood: "epico", fb: true }),
      n("Pasaron años. Daikon buscó lo que nadie le daba: poder para que nunca más pudieran usarlo. Y encontró la magia prohibida que otros ni se atrevían a nombrar.", { art: ["daikon"], mood: "tension", fb: true }),
      n("Absorbió esa magia buscando reescribir las realidades, y la magia lo mutó. Después se creó a sí mismo con el ADN de los villanos que habían aterrorizado esas realidades.", { art: ["daikon"], mood: "tension", fb: true }),
      p("daikon", "Si las realidades solo repiten las mismas guerras con distintos nombres, las juntaré en una sola. Y las reescribiré yo.", { mood: "tension", fb: true }),
      d("daikon", "Solo alguien hecho de todos los monstruos puede acabar con todos los monstruos. Eso seré yo.", { art: ["daikon"], mood: "epico", fb: true }),
      n("En el presente, junto al fuego, Vegeta llevaba un rato en silencio. Goku lo miró y no dijo nada, que en Goku era una forma de decir mucho.", { art: ["vegeta", "goku"], mood: "triste" }),
      d("vegeta", "No nació monstruo, crío. Freezer lo hizo, como intentó hacerme a mí. La diferencia es que yo tuve a Bulma, a Trunks… y a Kakarotto, maldita sea.", { art: ["vegeta", "hero-ssj"], mood: "triste" }),
      d("goku", "Eso no le da derecho a romperlo todo, Vegeta. Si quiere pelear, que pelee conmigo. Pero decidir por todos, no.", { art: ["goku", "vegeta"] }),
      d("hero-ssj", "¿Y si yo hubiera nacido ahí? ¿Y si me hubieran usado así?", { art: ["hero-ssj", "goku", "vegeta"], mood: "triste" }),
      d("aka", "No naciste ahí, Saiyan. Naciste con una abuela que te contaba historias y amigos que te cubren. Úsalo bien.", { art: ["aka", "hero-ssj", "kaito"] }),
      n("El flashback volvió una última vez: el día en que Daikon, aún sin magia ni ADN ajeno, se plantó solo delante de Freezer y Cooler.", { art: ["daikon", "freezer", "cooler"], mood: "epico" }),
    ],
    after: [
      n("Daikon sobrevivió a aquel día. No ganó: sobrevivió, que en su realidad ya era una forma de victoria que nadie le reconocía.", { art: ["daikon"], mood: "triste", fb: true }),
      d("freezer", "Interesante, Saiyan. Muy interesante. Te vigilaré… y cuando dejes de ser útil, ya sabes lo que pasa. Ho, ho.", { art: ["freezer", "daikon"], mood: "tension", fb: true }),
      d("cooler", "Volverá, hermano. Tu error fue dejarlo vivo. Yo no cometo errores así.", { art: ["cooler", "freezer"], fb: true }),
      p("daikon", "Volveré con un orden nuevo. Uno donde nadie tenga que elegir mal nunca más.", { mood: "tension", fb: true }),
      n("Con los años vinieron los súbditos, los hijos, el plan. Daikon dejó de ser un Saiyan usado y se convirtió en el que usaba a todos.", { art: ["daikon", "zuke", "korn", "nasu"], mood: "tension", fb: true }),
      n("En el presente, el fuego del campamento se apagaba y nadie tenía prisa por dormir.", { art: ["hero-ssj", "aka", "kaito", "nailo"], mood: "calma" }),
      d("piccolo", "Ahora sabéis contra qué peleamos: alguien convencido de tener razón. Eso es peor que un monstruo.", { art: ["piccolo", "hero-ssj"], mood: "tension" }),
      d("gohan-base", "Daikon no obedece a nadie, Piccolo. Cree en lo que hace. Y la gente que cree no se detiene con un solo golpe.", { art: ["gohan-base", "piccolo"] }),
      d("aka", "Pues se le quita la razón a golpes. Y con palabras, si hace falta.", { art: ["aka", "hero-ssj"] }),
      d("kaito", "Primero palabras, por favor. Si hay que pelear, peleamos, pero dejadme montar las guardias y preparar la cena antes de que Aka se lance.", { art: ["kaito", "aka"] }),
      p("hero-ssj", "Daikon quiere un mundo donde nadie elija mal. Yo quiero un mundo donde todos puedan elegir. Ahí está la pelea de verdad.", { mood: "epico" }),
    ],
  },
  {
    id: 6, title: "Dejar de contenerse",
    synopsis: "Darkarak, un demonio, un Majin oscuro… y la rabia que {hero} guardaba.",
    scene: "namek", sceneName: "Namek bajo ataque", grantCards: ["hero-ssj2", "darkarak", "gomahra", "bujin"],
    grantCard: "hero-ssj2", grantText: "Has despertado el Super Saiyan 2.",
    team: [
      { cardId: "hero-ssj2", level: 24, transformCap: "hero-ssj2" },
      { cardId: "gohan", level: 26 },
      { cardId: "piccolo-potencial", level: 25, transformCap: "piccolo-potencial" },
    ],
    enemies: [
      { cardId: "darkarak", level: 20, boss: true },
      { cardId: "gomahra", level: 18, transformCap: "gomahra" },
      { cardId: "bujin", level: 18 },
      { cardId: "kid-buu", level: 19 },
      { cardId: "super-buu", level: 18 },
    ],
    rewardStones: 30, rewardZeni: 4000,
    narrative: [
      n("Cuando Darko y Narak volvieron a Namek, ya no eran dos. Se habían fusionado en Darkarak: dos personas renunciando a ser ellas mismas por miedo.", { art: ["darkarak"], mood: "tension" }),
      d("darkarak", "Ya no hay Darko. Ya no hay Narak. Solo queda la respuesta a todo lo que nos hicieron.", { art: ["darkarak", "nailo"], mood: "tension" }),
      d("nailo", "¡No! ¡Vosotros no sois así! ¡Narak, tú querías protegernos, no esto!", { art: ["nailo", "darkarak"], mood: "triste" }),
      d("piccolo", "Nailo, detrás de mí. Ya no se habla. Se pelea.", { art: ["piccolo", "nailo"], mood: "tension" }),
      n("Y Darkarak no venía solo. Gomahra, el demonio, abrió otro frente porque Daikon le había prometido el Reino Demoníaco sin reyes.", { art: ["gomahra"], mood: "tension" }),
      d("gomahra", "Un reino sin reyes, sin dioses, sin nadie por encima de mí. ¿Y vosotros queréis que renuncie a eso por… bondad? Qué tierno.", { art: ["gomahra", "hero-ssj"], mood: "tension" }),
      n("Bujin, el Majin oscuro, no servía a nadie por lealtad. Servía porque Daikon lo alimentaba con caos, y Bujin solo quería seguir existiendo sin que lo sellaran otra vez.", { art: ["bujin"], mood: "tension" }),
      d("bujin", "¡Caos, caos, caos! ¡Si hay caos, Bujin come! ¡Y si Bujin come, nadie lo encierra!", { art: ["bujin", "aka"], mood: "accion" }),
      d("aka", "Este es mío. Bujin, ven aquí, que te enseño lo que es el caos de verdad.", { art: ["aka", "bujin"], mood: "accion" }),
      d("kaito", "Y yo cubro a {hero}. Flanco izquierdo, como en cada guardia. Aka, tú no te separes.", { art: ["kaito", "hero-ssj"] }),
      d("super-buu", "Bujin promete caos y dulces. Super Buu no obedece a nadie… pero hoy juega. Y si pierdes, te convierto en chocolate.", { art: ["super-buu", "kid-buu", "bujin"], mood: "tension" }),
      d("goku", "¡{hero}, este frente es tuyo! ¡Yo me encargo de los demás! ¡Y cuando acabemos, a comer, que tengo un hambre que no veas!", { art: ["goku", "hero-ssj"], mood: "accion" }),
      d("vegeta", "No nos decepciones, crío. Un Saiyan no retrocede delante de su familia.", { art: ["vegeta", "hero-ssj"], mood: "tension" }),
      g("kid-buu", "¡Buu juega! ¡Buu rompe! ¡Buu hace pum, pum, pum!", { art: ["kid-buu", "super-buu", "bujin", "hero-ssj"], mood: "impacto", sfx: "¡BOOM!" }),
      d("gohan", "¡{hero}, conmigo! ¡No te separes! ¡Piccolo, cubre a Nailo!", { art: ["gohan", "hero-ssj"], mood: "accion" }),
      d("piccolo", "Gohan, Gomahra es tuyo. Darkarak, mío. {hero}, aguanta y protege a Kaito.", { art: ["piccolo", "gohan"], mood: "tension" }),
      d("gohan", "Entendido, Piccolo. Como cuando me entrenabas de niño: sin dudar.", { art: ["gohan", "piccolo"] }),
      n("Y entonces Kaito cayó delante de {hero}, cubriéndolo de un golpe que no era para él.", { art: ["kaito", "hero-ssj"], mood: "impacto", sfx: "¡WHAM!" }),
      d("kaito", "Je… tranquilo, chico. Solo ha sido un golpe. Tú sigue… yo te cubro desde aquí, ¿vale?", { art: ["kaito", "hero-ssj"], mood: "triste" }),
      p("hero-ssj", "Otra vez no. Otra vez no voy a quedarme mirando mientras alguien cae por mí.", { mood: "impacto" }),
      d("aka", "¡{hero}! ¡Respira! ¡No te pierdas ahora!", { art: ["aka", "hero-ssj"], mood: "accion" }),
      n("{hero} entendió por primera vez la rabia que Goku sintió en Namek y la que Vegeta llevó toda su vida. No despertó una nueva transformación por entrenar más fuerte: la despertó porque ya no pudo seguir guardándosela.", { art: ["hero-ssj2"], mood: "epico", sfx: "¡KRAK!" }),
      p("hero-ssj2", "No voy a guardármela más. Esta rabia también es mía. Y sé por quién es.", { mood: "impacto" }),
      g("hero-ssj2", "¡ALEJAOS DE MIS AMIGOS!", { art: ["hero-ssj2", "darkarak"], mood: "impacto", sfx: "¡BOOM!" }),
      d("gohan", "Super Saiyan 2… {hero}, escúchame: yo lo desperté contra Cell y casi lo pierdo todo por rabia. Úsalo, pero no dejes que te use.", { art: ["gohan", "hero-ssj2"], mood: "epico" }),
      d("piccolo", "Apunta bien, crío. La rabia sin puntería solo quema al que la lleva.", { art: ["piccolo", "hero-ssj2"], mood: "tension" }),
      d("darkarak", "Interesante, Saiyan. Muy interesante. Ven a enseñármelo de cerca.", { art: ["darkarak", "hero-ssj2"], mood: "tension" }),
      n("{hero} se puso entre sus amigos y el enemigo, con Gohan y Piccolo a los lados. Ya no era el chico que se contenía.", { art: ["hero-ssj2", "gohan", "piccolo-potencial"], mood: "epico" }),
    ],
    after: [
      n("Namek aguantó. Gomahra y Bujin se retiraron entre risas y promesas, Kid Buu y Super Buu se fueron tras Bujin buscando más caos, y Darkarak se marchó sin decir una palabra, como si dentro de él dos voces discutieran.", { art: ["darkarak", "kid-buu", "super-buu", "bujin"], mood: "triste" }),
      d("gomahra", "Volveré a por mi reino, Saiyan. Sin reyes. Sin ti.", { art: ["gomahra"], mood: "tension" }),
      d("bujin", "¡Caos otro día! ¡Bujin volverá a comer!", { art: ["bujin"], mood: "accion" }),
      n("Kaito despertó vendado, rodeado de caras preocupadas, y lo primero que hizo fue reírse. Era su manera de decir que seguía vivo.", { art: ["kaito", "hero-ssj2", "aka"] }),
      d("kaito", "¿Ves? Sigo de una pieza, más o menos. Gracias por enfadarte por mí, chico. Esta noche, cena especial. La hago yo, vendado y todo.", { art: ["kaito", "hero-ssj2"] }),
      d("aka", "La próxima vez avisa antes de explotar, ¿vale? Casi me da algo.", { art: ["aka", "hero-ssj2"] }),
      d("gohan", "Yo desperté así contra Cell, {hero}, protegiendo a los míos. Sé lo que quema por dentro. No estás solo.", { art: ["gohan", "hero-ssj2"] }),
      d("piccolo", "Ahora domínalo. Poder sin cabeza es ruido, y ya tenemos bastante ruido.", { art: ["piccolo", "hero-ssj2"], mood: "tension" }),
      n("Goku llegó al final, cuando ya no hacía falta, y su sonrisa cambió al ver a {hero}: ya no era solo el nieto de nadie.", { art: ["goku", "hero-ssj2"], mood: "epico" }),
      d("vegeta", "Eso es lo que llevas dentro, crío. Ahora domínalo, como un príncipe Saiyan. Sin excusas.", { art: ["vegeta", "hero-ssj2"], mood: "tension" }),
      p("hero-ssj2", "La rabia no es mi enemiga si sé por quién la uso. Gohan lo sabía. Piccolo lo sabía. Ahora yo también.", { mood: "epico" }),
      n("Aquella noche cenaron en Namek, con Kaito vendado contando chistes malos y Nailo mirando a su pueblo respirar otra vez.", { art: ["hero-ssj2", "kaito", "aka", "nailo"], mood: "calma" }),
    ],
  },
  {
    id: 7, title: "Aka y Kaito",
    synopsis: "La humana que perdió a su familia, el hombre que volvió de entre los muertos y el Kaio-ken.",
    scene: "ciudad", sceneName: "Ciudad al atardecer", grantCards: ["aka-kaioken", "kaito-kaioken", "cellion-perfecto"],
    grantCard: "aka-kaioken", grantText: "Aka y Kaito dominan el Kaio-ken: sus cartas se desbloquean.",
    team: [
      { cardId: "aka-kaioken", level: 30, transformCap: "aka-kaioken" },
      { cardId: "kaito-kaioken", level: 30, transformCap: "kaito-kaioken" },
      { cardId: "hero-ssj2", level: 31, transformCap: "hero-ssj2" },
    ],
    enemies: [
      { cardId: "cellion-perfecto", level: 31, boss: true },
    ],
    rewardStones: 30, rewardZeni: 4500,
    narrative: [
      n("La ciudad se reconstruía despacio. Una tarde tranquila, de las que ya casi no tenían, {hero} hizo la pregunta que llevaba guardando desde el primer día.", { art: ["hero-ssj2", "aka", "kaito"] }),
      d("hero-ssj2", "Nunca me contasteis vuestra historia entera. Ni tú, Aka, ni tú, Kaito.", { art: ["hero-ssj2", "aka", "kaito"] }),
      d("aka", "No es bonita, Saiyan.", { art: ["aka", "hero-ssj2"], mood: "triste" }),
      d("kaito", "La mía tiene muerte, resurrección y un dios con chistes malísimos. Muy comercial. Empieza tú, Aka, que la tuya duele más.", { art: ["kaito", "aka"] }),
      n("Aka perdió a su familia cuando su realidad se mezcló con otra. Un día su calle estaba, y al siguiente era otra calle, con otra gente que no la conocía.", { art: ["aka"], mood: "triste", fb: true }),
      d("aka", "¿Mamá? ¿Dónde está…? Esta no es mi calle. Esta no es mi casa.", { art: ["aka"], mood: "triste", fb: true }),
      n("Aprendió a pelear protegiendo a desconocidos, porque proteger era la única manera de no pensar en lo que había perdido.", { art: ["aka"], mood: "triste", fb: true }),
      p("aka", "Si protejo a otros, no pienso. Si no pienso, no duele. Así sobreviví. Así sigo.", { mood: "triste", fb: true }),
      n("Kaito murió protegiendo a gente que ni conocía, en una realidad que ya no existe. Y en el Otro Mundo, Kaio del Norte lo estaba mirando.", { art: ["kaito"], mood: "triste", fb: true }),
      p("kaito", "Morí protegiendo a desconocidos y pensé: ya está. Y entonces Kaio me dijo que aún quedaba trabajo. Y que primero aprendiera a no quemar la cena.", { mood: "triste", fb: true }),
      n("Kaio le devolvió la vida, y Kaito lleva su nombre en su honor. El Kaio-ken lo aprendió muerto, entrenando con él, antes de volver.", { art: ["kaito"], mood: "epico", fb: true }),
      d("kaito", "Kaio me enseñó a no desperdiciar ni un día, chico. Ni una cena, ni una guardia, ni a la gente que quieres.", { art: ["kaito", "hero-ssj2"] }),
      n("En el presente, Kaito llevaba días intentando enseñarle el Kaio-ken a Aka. Ella, que no pedía ayuda nunca, por fin había aceptado.", { art: ["kaito", "aka", "hero-ssj2"] }),
      d("kaito", "Kaio me lo enseñó entre chistes malos y carreras detrás de Bubbles. Tú lo tienes fácil, Aka: respira y deja que el Ki suba poco a poco.", { art: ["kaito", "aka"] }),
      d("aka", "Si me rompo, Kaito, duermes en el suelo una semana. Y sin cenar.", { art: ["aka", "kaito"], mood: "tension" }),
      d("kaito", "Amenaza registrada, jefa. Respira. El Kaio-ken quema un poco al principio, como la primera guardia de la noche. Solo un poco.", { art: ["kaito", "aka"] }),
      n("Aka lo tocó por primera vez aquella tarde: un instante de Kaio-ken, torpe y brillante, antes de caer sentada riéndose de puro cansancio.", { art: ["aka-kaioken", "kaito"], mood: "epico", sfx: "¡KRAK!" }),
      g("aka-kaioken", "¡Lo tengo! ¡Kaito, lo tengo!", { art: ["aka-kaioken", "kaito"], mood: "accion" }),
      d("hero-ssj2", "Increíble. Los dos sois increíbles.", { art: ["hero-ssj2", "aka-kaioken", "kaito"] }),
      n("Y entonces el aire cambió. Cellion había vuelto solo, perfeccionado con todo lo aprendido, sin ayudante de otra realidad esta vez.", { art: ["cellion-perfecto"], mood: "tension" }),
      d("cellion-perfecto", "Datos actualizados, Saiyan. Y humanos. Hoy no necesito a Cell: vengo a registrar el Kaio-ken humano yo solo.", { art: ["cellion-perfecto", "hero-ssj2"], mood: "tension" }),
      d("cellion-perfecto", "Un bioandroide que aprende de cada derrota no necesita testigos. Solo datos. Mostradme ese Kaio-ken.", { art: ["cellion-perfecto"], mood: "tension" }),
      d("aka-kaioken", "Cellion es nuestro, {hero}. Hoy la historia es de Aka y Kaito.", { art: ["aka-kaioken", "kaito-kaioken", "hero-ssj2"], mood: "epico" }),
      d("kaito-kaioken", "Kaio, mira esto desde donde estés. Y Aka… flanco izquierdo, como hemos practicado.", { art: ["kaito-kaioken", "aka-kaioken"], mood: "epico" }),
      n("Los dos humanos se pusieron delante del Saiyan, y {hero} entendió que a veces proteger también es dejar que te protejan.", { art: ["aka-kaioken", "kaito-kaioken", "hero-ssj2"], mood: "epico" }),
    ],
    after: [
      n("Cellion se retiró otra vez a aprender, solo. Daikon seguía moviendo piezas de otras realidades, y Cell volvería a su lado en el laboratorio.", { art: ["cellion-perfecto"], mood: "tension" }),
      d("cellion-perfecto", "Registraré el Kaio-ken humano. La próxima vez no habrá sorpresa.", { art: ["cellion-perfecto"], mood: "tension" }),
      d("aka-kaioken", "Que registre esto también: no estamos solos. Ninguno de los tres.", { art: ["aka-kaioken", "kaito-kaioken", "hero-ssj2"], mood: "epico" }),
      d("kaito-kaioken", "Aka, Kaio estaría orgulloso. Yo también. Y eso que yo soy el sentimental que cocina para el grupo.", { art: ["kaito-kaioken", "aka-kaioken"] }),
      d("aka-kaioken", "No te pongas sentimental, Kaito. Cena primero, sentimientos después.", { art: ["aka-kaioken", "kaito-kaioken"] }),
      n("Cenaron los tres en la ciudad reconstruida, contando historias que ya no dolían igual contadas en voz alta.", { art: ["hero-ssj2", "aka-kaioken", "kaito-kaioken"], mood: "calma" }),
      d("hero-ssj2", "Gracias por contarme vuestra historia. De verdad.", { art: ["hero-ssj2", "aka-kaioken", "kaito-kaioken"] }),
      d("aka-kaioken", "Familia no es solo sangre, Saiyan. Tú deberías saberlo: llevas dos linajes y aun así nos elegiste a nosotros.", { art: ["aka-kaioken", "hero-ssj2"] }),
      d("kaito-kaioken", "Dicho por la humana enfadada y su cocinero de guardia. Que conste en acta.", { art: ["kaito-kaioken", "aka-kaioken"] }),
      p("hero-ssj2", "Aka perdió a su familia y creó otra. Kaito protege a todos como si siempre hubiera estado aquí. Yo nací con todo… y estoy aprendiendo de ellos.", { mood: "epico" }),
      n("La ciudad dormía tranquila por primera vez en semanas. Tres amigos, una cena y ninguna prisa: así también se gana una guerra.", { art: ["hero-ssj2", "aka-kaioken", "kaito-kaioken"], mood: "calma" }),
    ],
  },
  {
    id: 8, title: "Un torneo en paz",
    synopsis: "Por fin, pelear riéndose: Krilin, Tenshinhan, C18, Pan y ni un solo villano.",
    scene: "torneo", sceneName: "Torneo de Artes Marciales", grantCards: ["nailo-potencial"],
    grantCard: "nailo-potencial", grantText: "El potencial de Nailo despierta en el torneo.",
    team: [
      { cardId: "hero-ssj2", level: 35, transformCap: "hero-ssj2" },
      { cardId: "pan", level: 26 },
      { cardId: "nailo", level: 27, transformCap: "nailo-potencial" },
      { cardId: "aka-kaioken", level: 28, transformCap: "aka-kaioken" },
      { cardId: "kaito-kaioken", level: 28, transformCap: "kaito-kaioken" },
    ],
    enemies: [
      { cardId: "krilin", level: 22 },
      { cardId: "tenshinhan", level: 22 },
      { cardId: "c18", level: 23, boss: true },
    ],
    rewardStones: 35, rewardZeni: 5500,
    narrative: [
      n("Después vino la calma. Y con la calma, un Torneo de Artes Marciales: luchadores de distintas realidades, un tatami, público… y ni un solo villano. Solo gente que quería medirse unos a otros.", { art: ["hero-ssj2", "aka-kaioken", "kaito-kaioken", "nailo"] }),
      d("kaito-kaioken", "¡Un torneo de verdad, con público y puestos de comida! Kaito va a dar espectáculo… y luego cocina para el equipo, gane o pierda.", { art: ["kaito-kaioken", "aka-kaioken"] }),
      d("aka-kaioken", "Como hagas el ridículo, Kaito, esta noche friegas tú solo. Y sin ayuda.", { art: ["aka-kaioken", "kaito-kaioken"] }),
      d("krilin", "Eh, chico, no pienso ponértelo fácil solo porque seas familia de Goku. Bueno… si me ganas, que sea rápido, que C18 está mirando y tengo una reputación que perder.", { art: ["krilin", "hero-ssj2"] }),
      d("tenshinhan", "Krilin, llevas diciendo eso desde el primer torneo. Y sigues aquí. Eso también es disciplina.", { art: ["tenshinhan", "krilin"] }),
      d("c18", "Y perdiendo con estilo, supongo. Como siempre, cariño.", { art: ["c18", "krilin"] }),
      d("krilin", "C18, eres mi mujer. ¿No deberías animarme un poco?", { art: ["krilin", "c18"] }),
      d("c18", "En casa te animo, Krilin. Aquí, si el premio es bueno, te gano yo. Marron quiere juguetes nuevos.", { art: ["c18", "krilin"] }),
      d("pan", "¡Yo también peleo contigo, {hero}! ¡Dicen que eres fuerte! ¡Pues yo soy la nieta de Goku, así que prepárate!", { art: ["pan", "hero-ssj2"], mood: "accion" }),
      d("hero-ssj2", "Pan, ¿contra mí? ¿En serio?", { art: ["hero-ssj2", "pan"] }),
      d("pan", "¡Y te gano! ¡Sin contenerse, como me enseñó mi abuelo! ¡Y sin tratarme como a una niña!", { art: ["pan", "hero-ssj2"], mood: "accion" }),
      n("Había puestos de comida, niños con banderas, viejos luchadores contando batallas. El torneo olía a fiesta, no a guerra, y eso ya era una victoria.", { art: ["hero-ssj2", "pan", "nailo"] }),
      d("gohan", "Un torneo en paz, Piccolo. Sin invasiones ni fin del mundo. Videl no se lo va a creer cuando se lo cuente.", { art: ["gohan", "piccolo"] }),
      d("piccolo", "Disfrútalo, Gohan. Hoy no hay que salvar a nadie. Que dure.", { art: ["piccolo", "gohan"] }),
      n("En la grada, Goku comía como si el torneo fuera un bufé y Vegeta fingía no haber venido a ver nada.", { art: ["goku", "vegeta"] }),
      d("vegeta", "No he venido a ver un torneo de niños, Kakarotto. He venido a comprobar que el crío no nos deja en ridículo.", { art: ["vegeta", "goku"] }),
      d("goku", "Vegeta, llevas aquí desde el amanecer y te has comido tres bandejas. Admítelo: te lo estás pasando bien.", { art: ["goku", "vegeta"] }),
      d("vegeta", "Cállate, Kakarotto.", { art: ["vegeta", "goku"] }),
      n("Las rondas previas fueron risas y respeto: nadie peleaba por salvar el mundo, solo por el gusto de medirse. {hero} no recordaba la última vez que peleó así.", { art: ["hero-ssj2", "aka-kaioken", "kaito-kaioken"] }),
      d("nailo", "Es mi primer torneo. En Namek no hacemos esto de pegarnos por gusto.", { art: ["nailo", "hero-ssj2"] }),
      d("aka-kaioken", "Pues hoy peleas por gusto, Nailo. Sin salvar el mundo. Concepto revolucionario.", { art: ["aka-kaioken", "nailo"] }),
      d("kaito-kaioken", "Y si pierdes, Nailo, pierdes riendo y con la barriga llena. Yo me encargo de la cena; tú, de disfrutar tu primer torneo.", { art: ["kaito-kaioken", "nailo"] }),
      n("La exhibición final sería por equipos: {hero}, Pan, Nailo, Aka y Kaito contra Krilin, Tenshinhan y C18. El público ya coreaba nombres.", { art: ["hero-ssj2", "pan", "nailo", "krilin"], mood: "epico" }),
      d("tenshinhan", "Exhibición seria. Sin contenerse y sin faltar al respeto. Así se honra un torneo.", { art: ["tenshinhan", "krilin", "c18"], mood: "tension" }),
      d("krilin", "C18, por favor, no me dejes mal delante de todo el mundo. Piensa en Marron.", { art: ["krilin", "c18"] }),
      d("c18", "Eso depende de ti, Krilin. Como siempre. Y no uses a nuestra hija de escudo.", { art: ["c18", "krilin"] }),
      d("pan", "¡Equipo familia y amigos! ¡A ganar, y luego a comer!", { art: ["pan", "hero-ssj2", "nailo"], mood: "accion" }),
      p("hero-ssj2", "Pelear riéndome. Sin miedo, sin tener que salvar a nadie. Ojalá todos los días pudieran ser así."),
      n("El tatami esperaba, el público aplaudía y hasta Vegeta se había quedado a verlo. Todos los combates de {hero}. Todos.", { art: ["vegeta", "hero-ssj2"] }),
      d("hero-ssj2", "Sin miedo. Por gusto. Como me contó la abuela Pan que peleaba Goku.", { art: ["hero-ssj2", "pan"], mood: "epico" }),
      n("Krilin, Tenshinhan y C18 saludaron desde su lado del tatami, entre bromas. Esto no era una guerra: era una fiesta con golpes.", { art: ["krilin", "tenshinhan", "c18"] }),
      g("pan", "¡A luchar!", { art: ["pan", "hero-ssj2"], mood: "accion", sfx: "¡ZAS!" }),
    ],
    after: [
      n("El torneo terminó entre aplausos, comida y risas. {hero} no ganó el torneo; Aka y Kaito celebraron con él como familia. Ganó algo mejor: por primera vez, la gente lo miraba a él, no a su apellido.", { art: ["hero-ssj2", "pan", "krilin", "aka-kaioken", "kaito-kaioken"] }),
      d("krilin", "Buen combate, chico. Goku está en la grada comiendo, pero seguro que ha visto lo importante. Con la boca llena, eso sí.", { art: ["krilin", "hero-ssj2"] }),
      d("tenshinhan", "Nailo, tu Ki ha cambiado en pleno combate. Respira. No lo fuerces; deja que se asiente, como en la meditación.", { art: ["tenshinhan", "nailo"] }),
      n("Nailo había despertado algo en mitad del torneo, peleando por gusto y no por miedo: su potencial, dormido desde que dejó Namek.", { art: ["nailo-potencial", "hero-ssj2"], mood: "epico" }),
      d("nailo-potencial", "Me siento… distinto. Como si mi pueblo respirara conmigo. Gracias por este día.", { art: ["nailo-potencial", "tenshinhan"] }),
      d("c18", "Pan, la próxima vez contra mí. Sin equipo que te salve y sin llorar si pierdes.", { art: ["c18", "pan"] }),
      d("pan", "¡Vale! ¡Y gano yo! ¡Ya verás, C18! ¡No me subestimes!", { art: ["pan", "c18"], mood: "accion" }),
      d("gohan", "Míralo, Piccolo. Pelea riéndose, como mi padre. Hacía mucho que no veía a alguien disfrutar así.", { art: ["gohan", "piccolo", "hero-ssj2"] }),
      d("piccolo", "Y Vegeta se ha quedado todo el torneo. No lo admitirá. Nunca lo admite.", { art: ["piccolo", "vegeta"] }),
      d("vegeta", "Me iba ya, Kakarotto. Esto no significa nada. Y el crío… no ha estado mal.", { art: ["vegeta", "goku"] }),
      n("Y la gente empezó a hablar de un joven Saiyan con un potencial envidiable. Ese rumor viajó lejos. Muy lejos. Hasta tres hermanos que empezaron a hacer preguntas.", { art: ["zuke", "korn", "nasu"], mood: "tension" }),
      p("hero-ssj2", "Hoy he peleado riéndome. Que el rumor viaje lo que quiera: hoy, al menos, ha merecido la pena."),
    ],
  },
  {
    id: 9, title: "Zuke",
    synopsis: "El hijo mayor de Daikon viene a medir al mestizo. Y Korn trae ayuda que nadie pidió.",
    scene: "ciudad", sceneName: "Descampado a las afueras", grantCards: ["zuke", "korn", "nasu"],
    grantCard: "zuke", grantText: "Zuke, Korn y Nasu se desbloquean en tu colección.",
    team: [
      { cardId: "zuke", level: 28, transformCap: "zuke" },
      { cardId: "korn", level: 28, transformCap: "korn" },
      { cardId: "nasu", level: 28, transformCap: "nasu" },
    ],
    enemies: [
      { cardId: "hero-ssj2", level: 30, boss: true, transformCap: "hero-ssj2" },
      { cardId: "aka-kaioken", level: 28, transformCap: "aka-kaioken" },
      { cardId: "kaito-kaioken", level: 28, transformCap: "kaito-kaioken" },
    ],
    rewardStones: 40, rewardZeni: 7000,
    narrative: [
      n("Lejos del torneo, tres hermanos escuchaban el rumor del joven Saiyan como quien escucha una provocación personal.", { art: ["zuke", "korn", "nasu"], mood: "tension" }),
      d("zuke", "Un mestizo tranquilo, nieto de Trunks y Pan, con Super Saiyan 2. Eso dicen.", { art: ["zuke", "korn", "nasu"], mood: "tension" }),
      d("korn", "Je. Parece blando. Esto va a ser divertido.", { art: ["korn", "zuke"] }),
      d("nasu", "Padre dice que no lo subestimemos. Y padre no se equivoca con estas cosas.", { art: ["nasu", "zuke", "korn"], mood: "tension" }),
      n("Zuke era el hijo mayor de Daikon, Saiyan puro, criado para demostrar que su linaje estaba por encima de todos los demás.", { art: ["zuke"], mood: "tension" }),
      p("zuke", "Yo nací para demostrar que somos superiores. Si un mestizo tranquilo me supera, ¿qué soy yo?", { mood: "tension" }),
      d("daikon", "Hijos: observadlo. Medidlo. De momento, solo eso.", { art: ["daikon", "zuke", "korn", "nasu"], mood: "tension" }),
      d("zuke", "¿Solo medir, padre? ¿No apartarlo de tu camino?", { art: ["zuke", "daikon"], mood: "tension" }),
      d("daikon", "De momento, Zuke. Todo a su tiempo. Incluso hay nombres que aún no pronuncio: Moro, Gas… piezas para más adelante.", { art: ["daikon", "zuke"], mood: "tension" }),
      n("Los tres hermanos entrenaban juntos desde niños: Zuke por orgullo, Korn porque disfrutaba, Nasu porque creía. Eso los hacía más peligrosos que cualquier súbdito.", { art: ["zuke", "korn", "nasu"] }),
      d("korn", "Zuke, otra vez pensando. Se te va a gastar el cerebro.", { art: ["korn", "zuke"] }),
      d("zuke", "Y tú otra vez sin pensar, Korn. Se te va a gastar otra cosa.", { art: ["zuke", "korn"] }),
      d("nasu", "Los dos sois imposibles. Y los dos sois mis hermanos. Qué suerte la mía.", { art: ["nasu", "zuke", "korn"] }),
      n("Daikon los había criado exigente, para un orden nuevo. Zuke quería merecerlo. Nasu quería creer en él. Korn solo quería que no fuera aburrido.", { art: ["zuke", "nasu", "korn"], mood: "triste" }),
      p("zuke", "Padre nos creó para su orden. Yo quiero merecerlo. No quiero ser solo «el hijo de Daikon».", { mood: "triste" }),
      n("Llegaron a la ciudad sin anunciarse y vieron a {hero} con sus amigos, riendo en mitad de la calle como si no hubiera guerra.", { art: ["zuke", "hero-ssj2", "aka-kaioken"], mood: "tension" }),
      d("zuke", "¿Ese es el famoso mestizo? Ríe como un niño. No parece una leyenda.", { art: ["zuke", "nasu"], mood: "tension" }),
      d("nasu", "Tiene amigos que lo seguirían a cualquier parte, Zuke. Míralos. Eso también es poder.", { art: ["nasu", "zuke"], mood: "triste" }),
      d("korn", "Nosotros también nos seguiríamos, ¿no? …¿No?", { art: ["korn", "zuke", "nasu"], mood: "triste" }),
      n("El silencio entre los tres hermanos duró un segundo de más. Luego Korn sonrió como siempre, para taparlo.", { art: ["zuke", "korn", "nasu"], mood: "triste" }),
      d("korn", "Además, he traído ayuda. Un Saiyan de otra realidad, fortísimo. Lo uso yo, tranquilo.", { art: ["korn", "broly-super-base"], mood: "tension" }),
      d("zuke", "¿Usar a otro Saiyan como herramienta, Korn? Eso es lo que hacían con padre. No me gusta.", { art: ["zuke", "korn", "broly-super-base"], mood: "tension" }),
      d("nasu", "Zuke tiene razón, Korn. Pero ya está aquí… y padre querría resultados.", { art: ["nasu", "korn"], mood: "triste" }),
      d("aka-kaioken", "Estamos contigo, {hero}. Si los hijos de Daikon vienen a medirte, que nos midan a Aka y a Kaito también: peleamos en equipo.", { art: ["aka-kaioken", "kaito-kaioken", "hero-ssj2", "zuke", "korn", "nasu"], mood: "tension" }),
      d("hero-ssj2", "¿Quiénes sois? Y no me digáis que venís del torneo.", { art: ["hero-ssj2", "zuke"], mood: "tension" }),
      d("zuke", "Soy Zuke, hijo de Daikon. Ellos son Korn y Nasu. Venimos a medirte, mestizo.", { art: ["zuke", "korn", "nasu"], mood: "epico" }),
      d("zuke", "Muéstrame ese Super Saiyan 2. Quiero ver si el rumor exagera… o se queda corto.", { art: ["zuke", "hero-ssj2"], mood: "epico" }),
    ],
    after: [
      n("Los hermanos se retiraron, heridos en el orgullo más que en el cuerpo. Broly se fue con Korn, sin que nadie supiera muy bien quién usaba a quién.", { art: ["zuke", "korn", "nasu", "broly-super-base"], mood: "tension" }),
      d("zuke", "Rumor confirmado. No eres solo un apellido, mestizo.", { art: ["zuke", "hero-ssj2"], mood: "tension" }),
      d("korn", "Je. El mestizo muerde. Otra vez, otra vez, que me ha gustado.", { art: ["korn", "hero-ssj2"] }),
      d("nasu", "Tiene algo que nosotros no tenemos: elige a su gente. Y su gente lo elige a él.", { art: ["nasu", "zuke"], mood: "triste" }),
      p("zuke", "¿Envidia? No. Orgullo herido. La próxima vez no vendré a medir. Vendré a ganar.", { mood: "tension" }),
      n("Daikon escuchó el informe sin interrumpir, como escuchaba todo: calculando.", { art: ["daikon", "zuke", "korn", "nasu"], mood: "tension" }),
      d("daikon", "Bien. Pronto dejará de ser un rumor y pasará a ser un problema. Y los problemas se apartan.", { art: ["daikon", "zuke"], mood: "tension" }),
      d("zuke", "Padre, quiero ser yo quien lo aparte. Demostrar que nuestro linaje está por encima.", { art: ["zuke", "daikon"], mood: "epico" }),
      d("nasu", "Zuke… ten cuidado con lo que deseas demostrar.", { art: ["nasu", "zuke"], mood: "triste" }),
      d("kaito-kaioken", "Tres hijos de Daikon y seguimos de pie, Aka. Esta noche cocino yo y montamos guardia por turnos. Cenar después de esto ya es una victoria.", { art: ["kaito-kaioken", "aka-kaioken", "hero-ssj2"], mood: "calma" }),
      p("hero-ssj2", "Zuke no pelea por odio. Pelea por demostrar. Eso lo hace más peligroso… y más parecido a mí de lo que quiero admitir.", { mood: "epico" }),
    ],
  },
  {
    id: 10, title: "Hatchi",
    synopsis: "Un tsufur que odia a todos, un heredero que no quiere serlo y Freezer cobrando una deuda.",
    scene: "laboratorio", sceneName: "Laboratorio de Hatchi", grantCards: ["glacier", "hatchi"],
    grantCard: "glacier", grantText: "Glacier elige ponerse de tu lado y se une a tu equipo.",
    team: [
      { cardId: "hero-ssj2", level: 30, transformCap: "hero-ssj2" },
      { cardId: "glacier", level: 33, transformCap: "glacier" },
      { cardId: "vegeta-ssj", level: 33 },
      { cardId: "trunks-ssj", level: 31 },
    ],
    enemies: [
      { cardId: "hatchi", level: 21, boss: true },
      { cardId: "cellion-perfecto", level: 20 },
      { cardId: "cell", level: 21 },
      { cardId: "freezer", level: 21 },
      { cardId: "cooler", level: 20 },
    ],
    rewardStones: 45, rewardZeni: 9000,
    narrative: [
      n("La paz no duró. Hatchi era un tsufur mutante que había sobrevivido escondido en máquinas. Odiaba a los Saiyans por lo que le hicieron a su pueblo… pero odiaba todavía más a Daikon por usarlo como herramienta.", { art: ["hatchi"], mood: "tension" }),
      d("hatchi", "Daikon me prometió un cuerpo propio. Un planeta tsufur nuevo. ¿Y sabéis lo peor? Que sé que me está usando… y aun así no tengo nada más.", { art: ["hatchi"], mood: "triste" }),
      p("hatchi", "Los tsufur lo perdimos todo. Yo solo quiero que alguien, una vez, cumpla su promesa.", { mood: "triste" }),
      n("Las máquinas de Hatchi controlaban el laboratorio y media ciudad dormía bajo su zumbido. Había que pararlas sin destruir la ciudad con ellas.", { art: ["hatchi", "hero-ssj2"], mood: "tension" }),
      d("hero-ssj2", "Hatchi otra vez. Y esta vez no pienso dejar que uses a la ciudad de escudo.", { art: ["hero-ssj2", "hatchi"], mood: "tension" }),
      n("En medio de ese caos apareció Glacier. Hijo de Freezer, nacido en una realidad donde Freezer quiso un heredero que no lo traicionara como él traicionó a su padre.", { art: ["glacier"], mood: "tension" }),
      d("glacier", "Vengo a decidir de qué lado estoy. Llevo toda la vida siendo «el hijo de Freezer». Nadie me había preguntado nunca qué quiero ser yo.", { art: ["glacier", "hero-ssj2"], mood: "triste" }),
      d("vegeta", "El hijo de Freezer, aquí. Qué visita tan… familiar. No te acerques a Trunks, Glacier.", { art: ["vegeta", "glacier"], mood: "tension" }),
      d("glacier", "Y tú eres el padre de Trunks, Vegeta. Ninguno de los dos eligió a su familia. La diferencia es qué hacemos con eso.", { art: ["glacier", "vegeta", "trunks"], mood: "tension" }),
      d("trunks", "Glacier tiene razón, padre. En mi futuro también fui «el hijo de Vegeta» antes que Trunks. Sé lo que pesa ese nombre.", { art: ["trunks", "vegeta"] }),
      d("vegeta", "Trunks… No digas tonterías. Tú eres mi hijo. Eso no es un peso, es un orgullo.", { art: ["vegeta", "trunks"], mood: "triste" }),
      d("hero-ssj2", "Aquí nadie es solo «el hijo de» nadie, Glacier. Créeme, lo sé bien.", { art: ["hero-ssj2", "glacier"] }),
      n("Entre las máquinas apareció Cell, ayudante de Cellion, buscando Saiyans que absorber y una perfección que no era suya.", { art: ["cell", "hatchi"], mood: "tension" }),
      d("cell", "Cellion, aprende de tu perfección superior: yo absorbí a C17 y a C18 para ser perfecto. Tú solo copias datos. La perfección no se copia, se absorbe.", { art: ["cell", "cellion-perfecto"], mood: "tension" }),
      d("hatchi", "Cell, conmigo. Máquinas y venganza, como debe ser. Los tsufur volvemos.", { art: ["hatchi", "cell"], mood: "accion" }),
      d("glacier", "Hatchi, escúchame. Daikon te usa igual que mi padre me usaría a mí. Lo sé porque lo he visto toda mi vida.", { art: ["glacier", "hatchi"], mood: "tension" }),
      d("hatchi", "¡Cállate! ¡Tú no sabes nada! ¡Tú tienes un padre, aunque sea un tirano!", { art: ["hatchi", "glacier"], mood: "accion" }),
      n("Y entonces el laboratorio se quedó en silencio, porque dos Ki conocidos acababan de entrar. Freezer había encontrado a su hijo. Y Cooler venía a mirar.", { art: ["freezer", "cooler", "glacier"], mood: "impacto" }),
      d("freezer", "Glacier, hijo mío. Qué decepción encontrarte entre Saiyans. Ven conmigo, por favor… o aprende lo que les pasa a los que desobedecen a su padre. Ho, ho, ho.", { art: ["freezer", "glacier"], mood: "tension" }),
      d("cooler", "Mi sobrino rebelde y mi hermano sentimental. Si yo tuviera un hijo, no se me escaparía a jugar con monos.", { art: ["cooler", "freezer"] }),
      d("vegeta", "Freezer. Destruiste mi planeta y usaste a mi pueblo. Tú y yo tenemos cuentas pendientes, y hoy empiezo a cobrártelas.", { art: ["vegeta", "freezer"], mood: "tension" }),
      d("trunks", "Padre, Glacier no estará solo. Ni hoy ni cuando Freezer vuelva a por él. Te lo prometo.", { art: ["trunks", "vegeta", "glacier"], mood: "epico" }),
      d("glacier", "No, padre. No voy contigo. Ya decidí: estoy con ellos.", { art: ["glacier", "freezer"], mood: "epico" }),
      n("El laboratorio tembló, las máquinas despertaron y Hatchi, Cellion, Cell, Freezer y Cooler quedaron frente a {hero}, Glacier, Vegeta y Trunks, al otro lado de una línea que ya no se podía desdibujar.", { art: ["hatchi", "cellion-perfecto", "cell", "freezer", "cooler", "hero-ssj2"], mood: "tension", sfx: "¡KRAK!" }),
      g("glacier", "¡Hatchi, suelta las máquinas! ¡Y tú, padre, mírame bien: esto es lo que elijo ser!", { art: ["glacier", "hero-ssj2", "vegeta", "trunks"], mood: "epico" }),
    ],
    after: [
      d("cellion-perfecto", "Datos guardados. Hatchi y Cell se retiran conmigo y Cooler seguirá a Freezer: Daikon aún nos necesita. La próxima vez, {hero}, sabré cómo peleas.", { art: ["cellion-perfecto", "hatchi", "cell", "cooler"], mood: "tension" }),
      d("hatchi", "Volveré. Los tsufur no olvidamos. Ni perdonamos.", { art: ["hatchi"], mood: "tension" }),
      n("Freezer se retiró furioso, prometiendo volver a por su hijo. Glacier lo vio marcharse sin bajar la mirada. Era la primera vez que no le tenía miedo.", { art: ["glacier", "freezer"], mood: "epico" }),
      d("glacier", "Mi padre vendrá a por mí. Cuando venga, no quiero estar solo. Y no quiero ser su arma.", { art: ["glacier", "hero-ssj2"], mood: "triste" }),
      d("vegeta", "Que venga Freezer. Le debo la destrucción de mi planeta, y pienso cobrársela con intereses.", { art: ["vegeta", "glacier"], mood: "tension" }),
      d("trunks", "Aquí nadie pelea solo, Glacier. Ni el hijo de Freezer ni el hijo de Vegeta. Créeme.", { art: ["trunks", "glacier"] }),
      d("hero-ssj2", "Entonces quédate, Glacier. Aquí nadie es «el hijo de» nadie.", { art: ["hero-ssj2", "glacier"] }),
      d("glacier", "Gracias. Fuiste el primero que me trató como una persona y no como el hijo de Freezer.", { art: ["glacier", "hero-ssj2"] }),
      n("Aka, Kaito y Nailo llegaron al final, con comida y vendas, como llegaba siempre la familia que uno elige.", { art: ["aka-kaioken", "kaito-kaioken", "nailo-potencial", "glacier"] }),
      d("kaito-kaioken", "El grupo crece: Saiyan tranquilo, humana enfadada, cocinero de guardia, namekiano y ahora el hijo de Freezer. Daikon debe de estar temblando… y yo tengo que cocinar para uno más.", { art: ["kaito-kaioken", "glacier"] }),
      p("hero-ssj2", "Daikon mueve piezas de todas las realidades. Nosotros elegimos personas. Esa es nuestra ventaja… y nuestra historia.", { mood: "epico" }),
    ],
  },
];

const COMBAT_CHAPTERS: Chapter[] = [...CHAPTERS_1_10, ...CHAPTERS_11_30];

/** Intercala los capítulos sin combate tras el capítulo de combate indicado
 *  (`after` usa la numeración original 1-30) y renumera la saga completa
 *  1-42 en orden de lectura. Los equipos fijos no cambian. */
export const CHAPTERS: Chapter[] = (() => {
  const merged: Chapter[] = [];
  for (const chapter of COMBAT_CHAPTERS) {
    merged.push(chapter);
    for (const insert of [...DIALOGUE_INSERTS, ...EPILOGUE_INSERTS].filter((d) => d.after === chapter.id)) {
      merged.push({
        id: 0,
        title: insert.title,
        synopsis: insert.synopsis,
        scene: insert.scene,
        sceneName: insert.sceneName,
        narrative: [...insert.narrative, ...(insert.afterPanels ?? [])],
        team: [],
        enemies: [],
        rewardStones: insert.rewardStones ?? 5,
        rewardZeni: insert.rewardZeni ?? 1000,
        grantCards: [],
        after: [],
        flashback: insert.flashback,
        noBattle: true,
      });
    }
  }
  return merged.map((chapter, index) => ({
    ...chapter,
    id: index + 1,
    originalId: chapter.noBattle ? undefined : chapter.id,
  }));
})();
