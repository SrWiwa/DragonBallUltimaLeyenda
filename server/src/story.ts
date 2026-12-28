// Historia original narrada como manga: viñetas con narración, bocadillos de
// diálogo y pensamiento, gritos y onomatopeyas. Ritmo sin correprisas:
// escenas desarrolladas, Guerreros Z dialogando entre ellos y al menos un
// 40% de escenas sin combate (comidas, familia, torneos en paz, flashbacks).
//
// SAGA 1 COMPLETA: 42 capítulos y 1.609 viñetas: 30 capítulos de combate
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

/** La Saga 1 completa tiene 42 capítulos y 1.609 viñetas. */
export const SAGA1_TOTAL = 42;
export const SAGA1_PANELS = 1609;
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
const v = (label: string, text: string, o: Opts = {}): StoryPanel => ({
  kind: "dialogo", text, speakerLabel: label,
  art: o.art ?? [], mood: o.mood ?? "calma", sfx: o.sfx, scene: o.scene, flashback: o.fb,
});


const CHAPTERS_1_10: Chapter[] = [
  {
    id: 1, title: "Las realidades se rompen",
    synopsis: "Un joven tranquilo, dos leyendas en persona y el primer súbdito de Daikon.",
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
      n("{hero} creció escuchando historias de Goku y Vegeta como quien escucha historias de familia. Era nieto de Trunks y Pan, llevaba la sangre de los dos linajes… y en su época ya no hacía falta nadie como ellos. Solo conocía el Super Saiyan, y nunca había peleado en serio.", { art: ["hero-base"] }),
      p("hero-base", "Abuelo Trunks… abuela Pan… ¿De verdad peleabais así? Yo no he peleado en serio ni una sola vez."),
      n("Aquella mañana era una mañana cualquiera: desayuno con prisa, la ciudad despertando, planes pequeños para un día pequeño.", { art: ["hero-base"] }),
      p("hero-base", "Hoy no va a pasar nada especial. Como ayer. Como mañana."),
      n("Hasta que el cielo se rompió. No fue una invasión ni una guerra: fue como si varias realidades, que debían vivir separadas, empezaran a coexistir en el mismo sitio, a la misma hora.", { art: ["hero-base"], mood: "tension", sfx: "¡KRAK!" }),
      g("hero-base", "¿Qué… qué está pasando? ¡Ese Ki no es de este mundo!", { mood: "impacto", sfx: "¡BOOM!" }),
      n("La gente corría sin saber hacia dónde. {hero} se quedó quieto en mitad de la calle, sintiendo Ki enormes acercarse… y dos de ellos le resultaban imposiblemente familiares.", { art: ["hero-base"], mood: "tension" }),
      d("goku", "¡{hero}! Esa cara es de Pan y esa mirada de Trunks. Soy Goku. ¿Estás herido?", { art: ["goku", "hero-base"] }),
      d("hero-base", "¿G-Goku? ¿De verdad eres tú? Esto no puede estar pasando…", { art: ["hero-base", "goku"] }),
      d("vegeta", "Sangre de mi linaje… y de Kakarotto. Yo a tu edad ya conquistaba planetas para Freezer, {hero}. Tú no has peleado nunca, ¿verdad?", { art: ["vegeta", "hero-base"], mood: "tension" }),
      d("goku", "Vegeta, ahora no. Mira la ciudad.", { art: ["goku"], mood: "calma" }),
      d("vegeta", "Lo que viene no va a esperar, {hero}. Prepárate.", { art: ["vegeta"], mood: "calma" }),
      p("hero-base", "Están discutiendo delante de mí. Como en las historias. Como familia."),
      n("Daikon fue quien lo rompió todo, aunque nadie lo supiera aún. Movía a sus súbditos como piezas, mientras sus hijos observaban desde lejos, sin intervenir.", { art: ["zuke", "korn", "nasu"], mood: "tension" }),
      p("daikon", "Juntaré todas las realidades en una sola. Borraré a los dioses que miran sin actuar. Y héroes y villanos vivirán, por fin, bajo un solo orden: el mío.", { mood: "tension" }),
      n("En otra calle, una grieta se abrió sobre un mercado y dejó caer escombros de un edificio que no era de esta ciudad. Nadie entendía qué estaba pasando. Solo que, de pronto, había dos mundos ocupando el mismo sitio, y la gente de los dos podía morir igual.", { art: ["hero-base"], mood: "calma" }),
      n("Cellion fue el primero en presentarse: un bioandroide creado por la magia de Daikon para cazar Saiyans y aprender de cada derrota.", { art: ["cellion", "hero-base"], mood: "tension" }),
      d("cellion", "Objetivo localizado. Linaje doble confirmado. Procedo a medir cuánto vales… y a quedarme con lo que aprenda.", { art: ["cellion", "hero-base"], mood: "tension" }),
      d("vegeta", "Otro bioandroide cazando Saiyans. Cell ya tuvo esa idea. Acabó hecho pedazos.", { art: ["vegeta", "cellion"], mood: "tension" }),
      d("goku", "Escucha. Si tocas a {hero} o a su ciudad, peleas conmigo.", { art: ["goku", "cellion"], mood: "tension" }),
      d("cellion", "Datos interesantes. Tres Saiyans. Mediré a los tres.", { art: ["cellion", "goku", "vegeta"], mood: "tension" }),
      g("hero-base", "¡No sé quién eres, pero no voy a dejar que destruyas mi ciudad!", { art: ["hero-base", "cellion"], mood: "accion" }),
      n("{hero} se lanzó con todo lo que tenía, cargando el ataque más grande que sabía hacer. No porque fuera lo correcto. Porque Goku estaba mirando, y por una vez en su vida no quiso parecer el nieto tranquilo de nadie.", { art: ["hero-base"], mood: "calma" }),
      n("Cellion no esquivó hacia un lado: esquivó hacia arriba, dejando la fachada de un edificio justo detrás de él. El ataque de {hero} la atravesó entera.", { art: ["hero-base"], mood: "calma", sfx: "¡KRAK!" }),
      g("hero-base", "¡No! ¡Había gente ahí dentro!", { art: ["hero-base"], mood: "accion" }),
      d("cellion", "Patrón registrado. Cuando quieres impresionar, atacas grande y dejas de mirar lo que hay detrás. Peleas como un libro de historia, Saiyan.", { art: ["cellion", "hero-base"], mood: "tension" }),
      d("goku", "¡{hero}! ¡No pegues donde está! ¡Mira qué hay detrás de él!", { art: ["goku", "hero-base"], mood: "accion" }),
      d("vegeta", "Haz caso a Kakarotto, {hero}. Y deja de pelear para que te miren.", { art: ["vegeta", "goku", "hero-base"], mood: "tension" }),
      d("cell", "No me comparéis con esa copia. Yo soy la perfección. Daikon me ha prometido realidades nuevas, y pienso probarlas.", { art: ["cell", "cellion", "hero-base"], mood: "tension" }),
      n("Cellion cargó un ataque contra la ciudad, no contra ellos. Quería ver qué hacían cuando no podían esquivar.", { art: ["cellion"], mood: "tension", sfx: "¡KRAK!" }),
      g("goku", "¡Ahora, {hero}! ¡Todos a la vez! ¡No dejes que toque la ciudad!", { art: ["goku", "hero-base", "vegeta"], mood: "epico" }),
      d("vegeta", "Sin lucirte esta vez. Preciso. Como si nadie te estuviera mirando.", { mood: "impacto", sfx: "¡BOOM!" }),
    ],
    after: [
      n("Ganaron. Por los pelos, con la ciudad en ruinas y {hero} temblando de cansancio, pero ganaron. Cellion se retiró sin prisa y Cell lo siguió, paciente: ambos habían apuntado todo lo que necesitaban.", { art: ["hero-base", "goku", "vegeta", "cellion", "cell"], mood: "tension" }),
      d("cellion", "Datos guardados. Sé cómo peleas… y sé por qué peleas así. La próxima vez usaré las dos cosas.", { art: ["cellion"], mood: "tension" }),
      d("goku", "Peleaste bien, {hero}. Pero lo de la fachada no puede repetirse. ¿Entendido?", { art: ["goku"], mood: "calma" }),
      d("vegeta", "Sobrevivió, Kakarotto. Nada más.", { art: ["vegeta", "goku"] }),
      d("goku", "Hay gente bajo los escombros. Vamos.", { art: ["aka", "hero-base"], mood: "accion" }),
      d("vegeta", "Hmph. Detrás de ti, Kakarotto.", { art: ["vegeta", "goku"] }),
      n("{hero} no se rio. Miraba el edificio que él mismo había atravesado. De una ventana rota salía humo, y abajo alguien gritaba un nombre una y otra vez, sin que nadie contestara.", { art: ["hero-base"], mood: "calma" }),
      n("Entre los escombros, dos desconocidos ayudaban a la gente a salir. No llevaban la sangre de nadie. Y aun así estaban ahí, de pie, donde hacía falta.", { art: ["aka", "kaito", "hero-base"] }),
      d("aka", "¡Apartad! ¡Hay gente bajo estos escombros! ¡Tú, Saiyan, ayuda en vez de mirar!", { art: ["aka", "hero-base"], mood: "accion" }),
      d("kaito", "Eh, {hero}. Soy Kaito. Sí, estuve muerto una vez: Kaio del Norte me devolvió la vida en el Otro Mundo y llevo su nombre en su honor.", { art: ["kaito", "hero-base", "aka"] }),
      d("hero-base", "¿Estuviste… muerto? ¿Y lo cuentas así, tan tranquilo?", { art: ["hero-base", "kaito"] }),
      d("kaito", "Tranquilo no. Acostumbrado, que es distinto. Cuando vuelves, aprendes a no gastar el tiempo en fingir que no pasó.", { art: ["kaito"], mood: "calma" }),
      d("aka", "Yo perdí a mi familia cuando mi realidad se mezcló con otra. No pienso ver cómo le pasa a nadie más. Me llamo Aka. ¿Peleas con nosotros la próxima vez, o te quedas mirando?", { art: ["aka", "hero-base"], mood: "tension" }),
      d("hero-base", "Peleo. Pero primero ayudo aquí. Ese edificio… ese lo rompí yo.", { art: ["hero-base"], mood: "calma" }),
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
      n("Años atrás, mucho antes de que el cielo se rompiera, {hero} era un niño que se dormía escuchando historias imposibles en casa de su abuela Pan. Para él, Goku y Vegeta no eran leyendas: eran familia de la que se hablaba en casa.", { art: ["hero-base", "pan"] }),
      d("pan", "Y entonces tu abuelo Trunks se quedó atrás y yo salí la primera, como siempre. ¡Que conste que fui la valiente!", { art: ["pan", "hero-base"] }),
      d("trunks-gt", "Pan, por favor… Eso no fue exactamente así, y lo sabes.", { art: ["trunks-gt", "pan"] }),
      d("pan", "¿Perdona? ¿Quién viajó por el espacio con mi abuelo Goku, eh? ¿Quién?", { art: ["pan", "trunks-gt"] }),
      p("hero-base", "Discutían siempre así. Riéndose. Creo que era su manera de quererse."),
      d("pan", "Mi abuelo Goku se reía peleando. Decía que si ya sabes cómo acaba, no tiene gracia.", { art: ["pan", "hero-base"] }),
      d("trunks-gt", "Mi padre, en cambio, peleaba como un príncipe: perder no era una opción. Dos Saiyans, dos cabezas muy distintas, {hero}.", { art: ["trunks-gt", "hero-base"] }),
      d("hero-base", "¿Y yo de quién soy, abuelo? ¿De Goku o de Vegeta?", { art: ["hero-base", "trunks-gt", "pan"] }),
      d("pan", "¡De los dos, cariño! Y cabezota como tu abuela, que eso también cuenta. Lo demás lo decides tú.", { art: ["pan", "hero-base"] }),
      n("Los fines de semana había entrenamiento en el jardín, pero era un juego: volar bajito, sentir el Ki, caer en la hierba y volver a intentarlo entre risas.", { art: ["hero-base", "pan", "trunks-gt"] }),
      d("pan", "¡Más alto, más alto! ¡Yo a tu edad ya volaba detrás de mi abuelo! ¡Que se te note lo Saiyan!", { art: ["pan", "hero-base"], mood: "accion" }),
      g("hero-base", "¡Puedo! ¡Puedo! ¡Ay!", { art: ["hero-base", "pan"], mood: "accion", sfx: "¡POF!" }),
      d("trunks-gt", "Despacio, {hero}. Respira. Escucha tu Ki antes de soltarlo.", { art: ["trunks-gt", "hero-base"] }),
      n("Una tarde, jugando a atrapar a su abuela entre los árboles, {hero} cargó una ráfaga pequeña para impresionarla. Pan se apartó riendo… y la ráfaga pasó rozándole la cara y partió una rama gruesa justo donde ella había estado un segundo antes.", { art: ["hero-base"], mood: "calma" }),
      n("Nadie se rio. Pan se tocó la mejilla, donde el aire caliente le había dejado una marca roja. {hero} se quedó mirándose las manos como si no fueran suyas.", { art: ["hero-base"], mood: "calma" }),
      d("hero-base", "Abuela, yo… no quería. Solo quería que vieras que ya puedo."),
      d("pan", "Lo sé, cariño. Por eso no estoy enfadada. Pero escúchame: querer que te miren no es lo mismo que mirar tú. Eso no se te olvide nunca.", { art: ["pan"], mood: "calma" }),
      d("trunks-gt", "Desde aquel día, {hero} empezó a contenerse jugando. No por miedo a perder. Por miedo a hacer daño a quien quería.", { art: ["trunks-gt"], mood: "calma" }),
      n("Algunos días venían Gohan y Goten. Para {hero} eran familia lejana de las historias; para Pan, simplemente su padre y su tío.", { art: ["gohan-gt", "goten-gt", "pan"] }),
      d("gohan-gt", "Perdón, perdón. Estaba con un libro de insectos y se me fue la hora.", { art: ["gohan-gt", "pan"] }),
      d("goten-gt", "¿Un libro un día de familia, Gohan? Sigues igual que de niño.", { art: ["goten-gt", "gohan-gt"] }),
      d("pan", "¡Basta de charla! ¡Entrenamiento en familia, por equipos! ¡{hero} con Trunks y conmigo, y sin llorar si perdéis!", { art: ["pan", "hero-base", "trunks-gt"], mood: "accion" }),
      d("hero-base", "¿Contra Gohan y Goten? ¡Pero si son fortísimos!", { art: ["hero-base", "gohan-gt", "goten-gt"], mood: "tension" }),
      d("trunks-gt", "Con nosotros, {hero}. Mi padre me enseñó a no rendirme; Pan me enseñó a no pelear solo. Hoy toca lo segundo.", { art: ["trunks-gt", "hero-base"] }),
      p("hero-base", "No quería ganar. Quería que aquella tarde no se acabara nunca."),
      n("El sol bajaba sobre el jardín y nadie en aquella casa imaginaba que un día las realidades se romperían. Solo había un juego, una familia y un niño que ya había aprendido a guardarse la fuerza.", { art: ["hero-base", "pan", "trunks-gt", "gohan-gt"] }),
      d("pan", "¡Sin contenerse! Bueno… con {hero} un poco sí. ¡A luchar!", { art: ["pan", "hero-base"], mood: "accion" }),
    ],
    after: [
      n("Perdieron, claro. Pero {hero} aguantó de pie hasta el final, protegiendo a su abuela de un golpe de juego que ni siquiera iba a darle.", { art: ["hero-base", "pan", "gohan-gt"] }),
      d("goten-gt", "¡Casi me tocas, {hero}! ¡Casi! Cuando crezcas te enseño la fusión.", { art: ["goten-gt", "hero-base"] }),
      d("gohan-gt", "Cuando proteges a alguien, tu Ki se dispara, {hero}. A mí me pasaba igual. Piccolo se dio cuenta antes que yo.", { art: ["gohan-gt", "hero-base"] }),
      d("pan", "¡Lo ha heredado de mí! ¡Y de mi abuelo! ¡Obviamente!", { art: ["pan", "gohan-gt"] }),
      d("trunks-gt", "Y la cabezonería también es tuya, Pan. De eso no tengo ninguna duda.", { art: ["trunks-gt", "pan"] }),
      n("Aquella noche, {hero} se durmió en el sofá mientras los mayores seguían contando historias en voz baja, para no despertarlo.", { art: ["hero-base", "pan", "trunks-gt"] }),
      d("pan", "Trunks… ¿y si un día tiene que pelear de verdad, como nosotros?", { art: ["pan", "trunks-gt"], mood: "triste" }),
      d("trunks-gt", "Espero que no, Pan. Pero si llega ese día, esta familia no lo dejará solo. Te lo prometo.", { art: ["trunks-gt", "pan"] }),
      n("Años después, {hero} conocería a otra Pan, joven, llegada de otra realidad: la misma cabezonería, otra vida. No era su abuela, aunque a veces, al oírla reír, se le olvidara.", { art: ["hero-base"], mood: "calma" }),
      n("La primera vez que {hero} despertó el Super Saiyan no fue entrenando: fue defendiendo a un amigo, acordándose de aquella casa y de aquella tarde.", { art: ["hero-ssj"], mood: "epico" }),
      p("hero-ssj", "No fue solo rabia. Fue acordarme de casa. De por quién peleaba.", { mood: "epico" }),
      n("El flashback se cerró. En el presente, la ciudad seguía rota, Aka y Kaito esperaban en la puerta… y {hero} ya no era solo el niño de las historias.", { art: ["hero-base", "aka", "kaito"], mood: "epico" }),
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
      d("gohan-base", "Piccolo, por favor. Es su primera semana. No lo dejes como me dejaste a mí de niño.", { art: ["gohan-base", "piccolo"] }),
      d("piccolo", "Gohan. Tú también. Sin libros. Como a los cuatro años.", { art: ["piccolo", "gohan-base"] }),
      d("krilin", "¡Buenos días! Semillas del ermitaño y Taiyoken listo, por si la cosa se pone fea. Que con Piccolo siempre se pone fea.", { art: ["krilin", "tenshinhan"] }),
      d("tenshinhan", "Krilin. Primero se entrena.", { art: ["tenshinhan", "krilin"] }),
      d("aka", "¿Estos son los famosos Guerreros Z? Parecen una familia que se reúne a pegarse.", { art: ["aka", "kaito", "hero-ssj"] }),
      d("kaito", "Familia que se pega por cariño, ¿eh? Me apunto. Yo cubro flancos y hago guardias; vosotros, el espectáculo.", { art: ["kaito", "aka"] }),
      g("hero-ssj", "¡Allá voy!", { art: ["hero-ssj", "piccolo"], mood: "accion", sfx: "¡ZAS!" }),
      n("Piccolo lo desmontó sin enfadarse, sin casi moverse. Cada golpe lanzado con rabia acababa en el suelo, y cada caída enseñaba algo.", { art: ["hero-ssj"], mood: "accion", sfx: "¡WHAM!" }),
      d("piccolo", "Mismo error que en la ciudad, {hero}. Atacas grande cuando te miran. No mires mi Ki. Mira mis pies.", { art: ["piccolo"], mood: "calma" }),
      d("hero-ssj", "¿Y si no soy como vosotros? ¿Y si mi sangre no basta?", { art: ["hero-ssj", "gohan-base"], mood: "triste" }),
      d("gohan-base", "Yo me contuve durante años, {hero}. No protegió a nadie. Pero soltarlo todo tampoco. Eso tendrás que aprenderlo peleando.", { art: ["gohan-base"], mood: "calma" }),
      d("krilin", "Escucha, {hero}: yo no tengo sangre Saiyan y sigo aquí. Me tiemblan las piernas, sí. Pero no salgo corriendo.", { art: ["krilin", "hero-ssj"] }),
      d("tenshinhan", "La disciplina también es poder, {hero}. Sin atajos.", { art: ["piccolo", "gohan-base"], mood: "epico" }),
      d("piccolo", "Basta de charla. Ejercicio en equipo: Aka delante, Kaito cubre flancos, {hero} en el centro. Nadie se sale de su sitio. Nadie.", { art: ["kaito", "aka", "hero-ssj"] }),
      n("Piccolo lanzó una ráfaga lenta, de las que se esquivan quedándose quieto detrás de Aka. {hero} la vio venir… y vio también a Gohan mirando. Quiso interceptarla él solo, como en las historias.", { art: ["hero-ssj"], mood: "calma" }),
      n("Se salió de su sitio. La ráfaga le pasó por encima, y la segunda, la que Piccolo había escondido detrás, golpeó a Kaito de lleno y lo tiró al suelo. Aka cayó al intentar cubrir el hueco que {hero} había dejado.", { art: ["hero-ssj"], mood: "calma" }),
      d("kaito", "Estoy bien. Estoy… bien. Solo ha sido el orgullo, y un poco las costillas.", { art: ["kaito"], mood: "calma" }),
      d("aka", "¿En qué estabas pensando, Saiyan? ¡Tu sitio era el centro!", { art: ["aka"], mood: "calma" }),
      d("hero-ssj", "Quería pararla yo. Quería que vierais que puedo.", { art: ["hero-ssj"], mood: "calma" }),
      d("piccolo", "Y por eso han caído ellos. En un combate de verdad, Kaito no se levanta. Recuérdalo cada vez que quieras lucirte.", { art: ["piccolo"], mood: "calma" }),
      n("Nadie lo consoló. Gohan abrió la boca, miró a Piccolo y la cerró. {hero} ayudó a Kaito a sentarse sin decir nada, con las manos temblándole.", { art: ["hero-ssj"], mood: "calma" }),
      d("piccolo", "Ahora. Todos contra Gohan y contra mí. En equipo. Y esta vez, cada uno en su sitio.", { art: ["piccolo", "gohan-base"], mood: "epico" }),
    ],
    after: [
      n("No ganaron. Nadie gana contra Piccolo y Gohan la primera semana. Pero aguantaron de pie hasta el final, y {hero} no se salió de su sitio ni una vez. Piccolo tuvo que moverse. Varias veces.", { art: ["hero-ssj", "aka", "kaito", "piccolo"], mood: "accion" }),
      d("piccolo", "Hmph. Ya no peleas como el nieto de nadie.", { art: ["piccolo", "hero-ssj"] }),
      p("hero-ssj", "¿Eso… eso ha sido un cumplido?"),
      d("krilin", "Buen equipo, {hero}. Cubrir a alguien vale más que el golpe bonito. Créeme, lo he comprobado recibiendo los dos.", { art: ["krilin"], mood: "calma" }),
      d("tenshinhan", "Mañana, meditación al amanecer. Sin excusas. Chaoz no las aceptaba y yo tampoco.", { art: ["tenshinhan", "aka", "kaito"] }),
      d("aka", "¿Meditar? Yo prefiero pegar.", { art: ["aka", "tenshinhan"] }),
      d("tenshinhan", "Precisamente por eso meditas, Aka.", { art: ["tenshinhan", "aka"] }),
      d("gohan-base", "Piccolo, sé honesto conmigo. ¿Qué has visto en él?", { art: ["gohan-base", "piccolo"] }),
      d("piccolo", "Tiene lo de Goku y lo de Vegeta. Y pelea para que lo miren. Si no lo doma, le costará a sus amigos.", { art: ["piccolo", "gohan-base"], mood: "epico" }),
      n("{hero} lo oyó desde lejos, recogiendo las semillas del ermitaño del suelo. No dijo nada. Por una vez, no quiso que nadie lo mirara.", { art: ["hero-ssj"], mood: "calma" }),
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
      d("piccolo", "Darko y Narak. Daikon los hizo con la rabia de un Namek destruido. Por eso son peligrosos.", { art: ["piccolo", "nailo"], mood: "tension" }),
      d("hero-ssj", "Vamos contigo, Nailo. Ahora mismo.", { art: ["hero-ssj", "nailo"] }),
      d("aka", "¿Ni lo preguntas? …Bien. Así me gusta. Yo también voy.", { art: ["aka", "hero-ssj", "kaito"] }),
      d("kaito", "Un planeta nuevo, dos namekianos oscuros y plan a medias. Yo reviso las salidas y monto guardia.", { art: ["kaito", "nailo"] }),
      n("Namek los recibió en silencio. Un silencio raro, de pueblo que contiene la respiración.", { art: ["nailo", "hero-ssj", "piccolo"], mood: "tension" }),
      d("nailo", "Este silencio no es de mi pueblo. Mi pueblo canta cuando trabaja, ríe cuando come… Esto es miedo.", { art: ["nailo", "piccolo"], mood: "triste" }),
      n("Un aldeano anciano se plantó ante Nailo con los brazos cruzados. No miró a {hero}. Miró a Nailo, y eso dolió más.", { art: ["hero-ssj"], mood: "calma" }),
      v("Aldeano", "¿Saiyans, Nailo? ¿Has traído Saiyans a Namek? ¿Es que no te acuerdas de lo que le pasó a nuestro mundo la última vez que vinieron de fuera?", { art: [], mood: "calma" }),
      d("nailo", "Me acuerdo cada día. Por eso he ido a buscar ayuda antes de que Darko y Narak nos quiten hasta el nombre. Si me equivoco, la culpa es mía. Pero quedarnos callados también era una elección, y nos estaba matando.", { art: ["nailo"], mood: "calma" }),
      n("El anciano no contestó. Se apartó, pero no les dio la bienvenida. Nailo bajó la cabeza un instante y luego siguió andando, más despacio.", { art: ["hero-ssj"], mood: "calma" }),
      d("piccolo", "Conozco este silencio, Nailo. No dejes que te quiten tu hogar.", { art: ["piccolo", "nailo"] }),
      n("En la aldea, la gente bajaba la mirada al pasar. Y al fondo, esperándolos, estaban Darko y Narak.", { art: ["darko", "narak", "nailo"], mood: "tension" }),
      d("darko", "¿Traes Saiyans a nuestro mundo, Nailo? ¿Así proteges a tu pueblo? ¿Pidiendo limosna a los que siempre nos han usado?", { art: ["darko", "nailo"], mood: "tension" }),
      d("narak", "Escúchame, Nailo. Los namekianos siempre seremos víctimas si no nos volvemos temibles. Darko y yo solo queremos que nadie vuelva a pisarnos.", { art: ["narak", "nailo"], mood: "tension" }),
      d("nailo", "¡Pero estáis asustando a los nuestros! ¡Eso no es protegernos, eso es convertiros en lo que tememos!", { art: ["nailo", "darko", "narak"], mood: "accion" }),
      d("piccolo", "Darko. Yo fui oscuridad. Sé cómo acaba.", { art: ["piccolo", "darko"], mood: "tension" }),
      d("darko", "¿Tú me lo dices, Piccolo? Tú también fuiste oscuridad una vez. Todos lo saben.", { art: ["darko", "piccolo"], mood: "tension" }),
      d("piccolo", "Por eso te lo digo. Yo salí. Tú aún puedes.", { art: ["piccolo", "darko"] }),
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
      n("Darko y Narak se retiraron, pero no derrotados. Y no se fueron solos.", { art: ["darko", "narak"], mood: "tension" }),
      n("Tres jóvenes de la aldea se levantaron de entre las casas y los siguieron sin mirar atrás. Uno de ellos era el nieto del anciano que había reprochado a Nailo. Darko no les prometió nada: solo les dejó caminar detrás de él.", { art: ["hero-ssj"], mood: "calma" }),
      d("darko", "¿Lo ves, Nailo? Tu pueblo ya está eligiendo. Nosotros no obligamos a nadie. Vosotros traéis Saiyans.", { art: ["darko"], mood: "calma" }),
      d("nailo", "¡Volved! ¡No sabéis lo que estáis haciendo!", { art: ["nailo"], mood: "calma" }),
      d("narak", "Volveremos, Nailo. Y cuando volvamos… seremos uno solo. Aunque pierda mi nombre.", { art: ["narak", "nailo"], mood: "triste" }),
      n("El anciano miró la calle por donde se había ido su nieto y no dijo nada. Nailo tampoco. La aldea respiraba otra vez, pero respiraba con tres sillas vacías.", { art: ["hero-ssj"], mood: "calma" }),
      d("nailo", "Gracias. A los tres. Mi pueblo respira otra vez… pero yo no puedo quedarme aquí sabiendo lo que viene.", { art: ["nailo", "hero-ssj", "piccolo"] }),
      d("piccolo", "Quédate un tiempo, Nailo. Entrena. Hazte fuerte.", { art: ["piccolo", "nailo"] }),
      d("nailo", "¿Y si vuelven mientras no estoy, Piccolo?", { art: ["nailo", "piccolo"], mood: "triste" }),
      d("piccolo", "Si vuelven, volverás. Como hacemos todos.", { art: ["piccolo", "nailo"] }),
      d("hero-ssj", "Ven con nosotros, Nailo. Hasta que tu mundo esté a salvo. Y después, lo que tú decidas.", { art: ["hero-ssj", "nailo"] }),
      d("aka", "Bienvenido al grupo, namekiano. Aquí se pelea fuerte y se hacen guardias. Lo demás se aprende.", { art: ["aka", "nailo", "hero-ssj"] }),
      d("kaito", "El grupo crece: un Saiyan tranquilo, una humana enfadada, un cocinero de guardia y un namekiano. Normalísimo todo.", { art: ["kaito", "aka", "nailo"] }),
      p("nailo", "Un cielo que no es el mío. Una gente que no es mi pueblo. Y tres de los míos caminando detrás de Darko. Creo que mi sitio, de momento, está con ellos. Aprendiendo a volver."),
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
      d("piccolo", "Sobrevivió a algo que no debía sobrevivirse. Eso cuentan todos.", { art: ["piccolo", "hero-ssj"] }),
      d("gohan-base", "Lo usaron como arma, misión tras misión. Como a mi padre y a Vegeta bajo Freezer. Pero a él nadie lo sacó de ahí.", { art: ["gohan-base", "hero-ssj"], mood: "triste" }),
      d("vegeta", "Un Saiyan usado como arma por Freezer… Conozco esa historia. La viví.", { art: ["vegeta", "goku"], mood: "triste" }),
      n("Goku miró a Vegeta, abrió la boca, y la cerró. Se sentó a su lado sin decir nada, que en Goku era una forma de decir mucho.", { art: ["vegeta", "goku"], mood: "triste" }),
      n("En otra realidad, hace años, el pueblo de Daikon era vendido guerra a guerra. Peleaban para otros, morían para otros, y volvían a casa solo si los dejaban. Daikon era un Saiyan joven que contaba a los suyos al volver de cada misión, y cada vez faltaba alguien.", { art: ["daikon"], mood: "tension", fb: true }),
      d("daikon", "¿Otra vez? ¿Por quién peleamos hoy? ¿Por qué planeta que ni conocemos?", { art: ["daikon"], mood: "tension", fb: true }),
      n("Las órdenes siempre venían de arriba, con amenazas envueltas en negocios: si los Saiyans obedecían, su planeta seguía existiendo un día más.", { art: ["daikon", "freezer"], mood: "tension", fb: true }),
      d("freezer", "A trabajar, por favor. Vuestro planeta seguirá existiendo mientras obedezcáis. Qué acuerdo tan cómodo… para mí.", { art: ["freezer", "daikon"], mood: "tension", fb: true }),
      d("cooler", "Siempre tan teatral con tus monos, hermano. Yo los habría exterminado sin discursos.", { art: ["cooler", "freezer"], fb: true }),
      d("freezer", "No estropees mi negocio, Cooler. Los Saiyans son herramientas caras.", { art: ["freezer", "cooler"], mood: "tension", fb: true }),
      p("daikon", "Nos usan como armas y nos llaman salvajes por obedecer. Nos venden y nos llaman monstruos por sobrevivir.", { mood: "tension", fb: true }),
      n("En una misión que ni siquiera era suya, la orden fue clara: abandonar a los heridos y tomar la colina antes del anochecer. El compañero de Daikon, un Saiyan mayor que le había enseñado a volar, yacía con una pierna rota a diez pasos de la línea enemiga.", { art: ["daikon"], mood: "impacto", sfx: "¡BOOM!", fb: true }),
      d("daikon", "¡No! ¡No lo dejo aquí! ¡No morimos por ellos, y no morimos dejándonos atrás como ellos quieren!", { art: ["daikon"], mood: "accion", fb: true }),
      n("Daikon desobedeció. Volvió a por su compañero bajo el fuego, lo cargó a la espalda y llegó a la colina tarde, herido y con la misión cumplida a medias. Su compañero vivió. La colina se tomó al día siguiente.", { art: ["hero-ssj"], mood: "calma" }),
      n("El castigo no fue para Daikon. Fue para su planeta: una semana sin suministros, «por retraso operativo». Cuando Daikon volvió a casa, había casas sin luz y niños que no habían comido, y todos sabían por qué.", { art: ["hero-ssj"], mood: "calma", fb: true }),
      d("freezer", "Desobedecer sale caro, Daikon. Sería una lástima perder una herramienta tan útil.", { art: ["freezer", "daikon"], mood: "tension", fb: true }),
      d("daikon", "Un día nadie nos dará órdenes. Ni a nosotros ni a nadie. Acuérdate tú de eso, Freezer.", { art: ["daikon", "freezer"], mood: "epico", fb: true }),
      n("Pasaron años. Daikon buscó lo que nadie le daba: poder para que nunca más pudieran usarlo. Y encontró la magia prohibida que otros ni se atrevían a nombrar.", { art: ["daikon"], mood: "tension", fb: true }),
      n("La primera vez que la usó, no fue para atacar a nadie. Fue para cerrar una grieta por la que se escapaba el aire de una nave Saiyan averiada. La magia le quemó las manos y le dejó los ojos de otro color durante un día entero. Aun así, volvió a usarla.", { art: ["hero-ssj"], mood: "calma" }),
      n("Absorbió esa magia buscando reescribir las realidades, y la magia lo mutó. Después se creó a sí mismo con el ADN de los villanos que habían aterrorizado esas realidades.", { art: ["daikon"], mood: "tension", fb: true }),
      p("daikon", "Si las realidades solo repiten las mismas guerras con distintos nombres, las juntaré en una sola. Y las reescribiré yo.", { mood: "tension", fb: true }),
      d("daikon", "Solo alguien hecho de todos los monstruos puede acabar con todos los monstruos. Eso seré yo.", { art: ["daikon"], mood: "epico", fb: true }),
      n("En el presente, junto al fuego, Vegeta llevaba un rato en silencio.", { art: ["vegeta", "goku"], mood: "triste" }),
      d("vegeta", "Freezer intentó hacerme lo mismo. Conmigo no salió igual. Eso es todo.", { art: ["vegeta"], mood: "calma", fb: true }),
      d("goku", "Eso no le da derecho a romperlo todo. Si quiere pelear, que venga. Decidir por todos, no.", { art: ["goku", "vegeta"] }),
      d("hero-ssj", "¿Y si yo hubiera nacido ahí? ¿Y si me hubieran usado así? ¿Y si un día, por proteger a los míos, empiezo a decidir por todos como él?", { art: ["hero-ssj", "goku", "vegeta"], mood: "triste" }),
      n("Nadie contestó enseguida. Aka dejó de afilar lo que estaba afilando. Kaito echó otro tronco al fuego sin hacer ningún chiste.", { art: ["hero-ssj"], mood: "calma", fb: true }),
      d("aka", "No naciste ahí, Saiyan. Naciste con una abuela que te contaba historias y amigos que te cubren. Úsalo bien. Y si un día te pareces a él, te lo diré a la cara. Para eso estoy.", { art: ["aka", "hero-ssj", "kaito"] }),
      n("El flashback volvió una última vez: el día en que Daikon, aún sin magia ni ADN ajeno, se plantó solo delante de Freezer y Cooler.", { art: ["daikon", "freezer", "cooler"], mood: "epico" }),
    ],
    after: [
      n("Daikon sobrevivió a aquel día. No ganó: sobrevivió, que en su realidad ya era una forma de victoria que nadie le reconocía.", { art: ["daikon"], mood: "triste", fb: true }),
      d("freezer", "Interesante. Te vigilaré, Daikon. Y cuando dejes de ser útil… ya sabes lo que pasa.", { art: ["freezer", "daikon"], mood: "tension", fb: true }),
      d("cooler", "Volverá, hermano. Tu error fue dejarlo vivo. Yo no cometo errores así.", { art: ["cooler", "freezer"], fb: true }),
      p("daikon", "Volveré con un orden nuevo. Uno donde nadie tenga que elegir mal nunca más.", { mood: "tension", fb: true }),
      n("Con los años vinieron los súbditos, los hijos, el plan. Daikon dejó de ser un Saiyan usado y se convirtió en el que usaba a todos.", { art: ["daikon", "zuke", "korn", "nasu"], mood: "tension", fb: true }),
      n("En el presente, el fuego del campamento se apagaba y nadie tenía prisa por dormir.", { art: ["hero-ssj", "aka", "kaito", "nailo"], mood: "calma" }),
      d("piccolo", "Peleamos contra alguien convencido de tener razón. Eso es peor que un monstruo.", { art: ["piccolo", "hero-ssj"], mood: "tension" }),
      d("gohan-base", "Cree en lo que hace, Piccolo. No se detendrá con un solo golpe.", { art: ["gohan-base", "piccolo"] }),
      d("aka", "Pues se le quita la razón a golpes. Y con palabras, si hace falta.", { art: ["aka", "hero-ssj"] }),
      d("kaito", "Primero palabras, por favor. Y guardias. Esta noche la primera es mía; vosotros intentad dormir sin soñar con Freezer.", { art: ["kaito"], mood: "calma" }),
      p("hero-ssj", "Daikon empezó desobedeciendo para salvar a un compañero. Yo empecé desobedeciendo para lucirme. No sé qué me da más miedo: parecerme a él… o no estar a su altura cuando toque elegir.", { art: ["hero-ssj"], mood: "triste", fb: true }),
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
      n("Darkarak no venía solo, pero Daikon había aprendido a no gastar piezas: dos frentes. Darkarak por un lado; por el otro, el caos de Gomahra y Bujin, con Kid Buu y Super Buu siguiéndolos como niños tras un caramelo.", { art: ["hero-ssj2"], mood: "calma" }),
      d("gomahra", "Un reino sin reyes, sin dioses, sin nadie por encima de mí. ¿Y vosotros queréis que renuncie a eso por… bondad? Qué tierno.", { art: ["gomahra", "hero-ssj"], mood: "tension" }),
      d("bujin", "¡Caos, caos, caos! ¡Si hay caos, Bujin come! ¡Y si Bujin come, nadie lo encierra!", { art: ["bujin", "aka"], mood: "accion" }),
      d("aka", "Este frente es mío. Bujin, ven aquí, que te enseño lo que es el caos de verdad.", { art: ["aka", "bujin"], mood: "accion" }),
      d("kaito", "Y yo cubro a {hero}. Flanco izquierdo, como en cada guardia. Aka, tú no te separes.", { art: ["kaito", "hero-ssj"] }),
      d("super-buu", "Bujin promete caos y dulces. Super Buu no obedece a nadie… pero hoy juega.", { art: ["super-buu", "kid-buu", "bujin"], mood: "tension" }),
      g("kid-buu", "¡Buu juega! ¡Buu rompe! ¡Buu hace pum, pum, pum!", { art: ["kid-buu", "super-buu", "bujin", "hero-ssj"], mood: "impacto", sfx: "¡BOOM!" }),
      d("gohan", "¡{hero}, conmigo! ¡No te separes! ¡Piccolo, cubre a Nailo!", { art: ["gohan", "hero-ssj"], mood: "accion" }),
      d("piccolo", "Gohan, Gomahra es tuyo. Darkarak, mío. {hero}, aguanta y protege a Kaito. En tu sitio.", { art: ["piccolo", "gohan"], mood: "tension" }),
      d("gohan", "Entendido, Piccolo. Como cuando me entrenabas de niño: sin dudar.", { art: ["gohan", "piccolo"] }),
      n("Y entonces Kaito cayó delante de {hero}, cubriéndolo de un golpe que no era para él.", { art: ["kaito", "hero-ssj"], mood: "impacto", sfx: "¡WHAM!" }),
      d("kaito", "Je… tranquilo, {hero}. Solo ha sido un golpe. Tú sigue… yo te cubro desde aquí, ¿vale?", { art: ["kaito", "hero-ssj"], mood: "triste" }),
      p("hero-ssj", "Otra vez no. Otra vez no voy a quedarme mirando mientras alguien cae por mí.", { mood: "impacto" }),
      d("aka", "¡{hero}! ¡Respira! ¡No te pierdas ahora!", { art: ["aka", "hero-ssj"], mood: "accion" }),
      n("{hero} entendió por primera vez la rabia que Goku sintió en Namek y la que Vegeta llevó toda su vida. No despertó una nueva transformación por entrenar más fuerte: la despertó porque ya no pudo seguir guardándosela.", { art: ["hero-ssj2"], mood: "epico", sfx: "¡KRAK!" }),
      g("hero-ssj2", "¡ALEJAOS DE MIS AMIGOS!", { art: ["hero-ssj2", "darkarak"], mood: "impacto", sfx: "¡BOOM!" }),
      n("La onda salió más grande de lo que {hero} pretendía. Barrió a Kid Buu… y siguió, atravesó el granero de la aldea y derrumbó dos casas vacías y el depósito de agua. Nailo lo vio todo desde detrás de Piccolo, sin decir nada.", { art: ["hero-ssj2"], mood: "calma" }),
      d("gohan", "Super Saiyan 2… {hero}, escúchame. Contra Cell casi lo pierdo todo por rabia. No dejes que te use.", { art: ["gohan", "hero-ssj2"], mood: "epico" }),
      d("piccolo", "¡Apunta bien, {hero}! ¡La aldea está detrás de él!", { art: ["piccolo", "hero-ssj2"], mood: "tension" }),
      d("darkarak", "Interesante, Saiyan. Muy interesante. Ven a enseñármelo de cerca. Y no te preocupes por las casas: nosotros reconstruiremos Namek sin Saiyans que lo rompan salvándolo.", { art: ["darkarak", "hero-ssj2"], mood: "tension" }),
      n("{hero} se puso entre sus amigos y el enemigo, con Gohan y Piccolo a los lados. Ya no era el {hero} que se contenía. Tampoco era todavía el que sabía soltar sin romper.", { art: ["hero-ssj2", "gohan", "piccolo-potencial"], mood: "epico" }),
    ],
    after: [
      n("Namek aguantó. Gomahra y Bujin se retiraron entre risas y promesas, Kid Buu y Super Buu se fueron tras Bujin buscando más caos. Darkarak se marchó despacio, mirando el granero derrumbado.", { art: ["darkarak", "kid-buu", "super-buu", "bujin"], mood: "triste" }),
      d("darkarak", "Ya sé cómo despertarte, Saiyan: basta con tocar a tu cocinero. Y sé lo que rompes cuando despiertas. La próxima vez, elegirás entre tus amigos y esta aldea. Yo solo tendré que mirar.", { art: ["darkarak"], mood: "calma" }),
      d("gomahra", "Volveré a por mi reino, Saiyan. Sin reyes. Sin ti.", { art: ["gomahra"], mood: "tension" }),
      d("bujin", "¡Caos otro día! ¡Bujin volverá a comer!", { art: ["bujin"], mood: "accion" }),
      n("Kaito despertó vendado, rodeado de caras preocupadas, y lo primero que hizo fue reírse. Era su manera de decir que seguía vivo.", { art: ["kaito", "hero-ssj2", "aka"] }),
      d("kaito", "¿Ves? Sigo de una pieza, más o menos. Gracias por enfadarte por mí, {hero}.", { art: ["kaito", "hero-ssj2"] }),
      d("aka", "La próxima vez avisa antes de explotar, ¿vale? Casi me da algo.", { art: ["aka", "hero-ssj2"] }),
      d("gohan", "Yo desperté así contra Cell, {hero}. Sé lo que quema por dentro.", { art: ["gohan", "hero-ssj2"] }),
      d("piccolo", "Ahora domínalo, {hero}.", { art: ["piccolo"], mood: "calma" }),
      n("Nailo ayudaba a los aldeanos a sacar cubos del depósito roto. {hero} se acercó a ayudar y un niño namekiano se escondió detrás de su madre al verlo. Solo un segundo. Suficiente.", { art: ["hero-ssj2"], mood: "calma" }),
      d("nailo", "No te odian, {hero}. Han visto lo que puedes hacer cuando te enfadas. Yo también lo he visto. Ayúdame con estos cubos y luego hablamos de cómo no repetirlo.", { art: ["nailo"], mood: "calma" }),
      d("vegeta", "Eso llevas dentro, {hero}. Domínalo. Sin excusas.", { art: ["vegeta", "hero-ssj2"], mood: "tension" }),
      p("hero-ssj2", "Salvé a Kaito y rompí la aldea de Nailo en el mismo golpe. Darkarak lo sabe. Y lo va a usar.", { art: ["hero-ssj2"], mood: "triste" }),
      n("Aquella noche nadie cenó tranquilo en Namek. Kaito, vendado, hizo guardia sentado contra una pared, porque decía que dormir era para los que no tenían amigos que explotaban.", { art: ["hero-ssj2"], mood: "calma" }),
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
      d("kaito", "La mía tiene muerte, resurrección y un dios con chistes malísimos. Empieza tú, Aka, que la tuya duele más.", { art: ["kaito", "aka"] }),
      n("Aka se quedó mirando la calle reconstruida un buen rato antes de hablar. Cuando lo hizo, no miró a {hero}: miró un portal concreto, como si todavía esperara ver salir a alguien.", { art: ["hero-ssj2"], mood: "calma" }),
      d("aka-kaioken", "Mi calle tenía una panadería en la esquina y mi madre me dejaba el pan en la ventana cuando llegaba tarde. El día que las realidades se mezclaron, volví a casa y la panadería era una tienda de bicicletas. Llamé a la puerta. Abrió una mujer que no me conocía y me preguntó si buscaba a alguien.", { art: ["aka-kaioken"], mood: "calma", fb: true }),
      d("aka", "¿Mamá? ¿Dónde está…? Esta no es mi calle. Esta no es mi casa.", { art: ["aka"], mood: "triste", fb: true }),
      d("aka-kaioken", "Estuve tres días durmiendo frente a ese portal. Al cuarto, una niña de esta realidad se cayó de un muro y la cogí al vuelo sin pensar. Ahí entendí que podía seguir protegiendo, aunque ya no fuera a los míos. No es nobleza, {hero}. Es lo que quedaba.", { art: ["aka-kaioken"], mood: "calma" }),
      n("Kaito, por una vez, no hizo ningún chiste. Se tocó el pecho, donde en otra vida le había entrado el golpe que lo mató.", { art: ["hero-ssj2"], mood: "calma", fb: true }),
      d("kaito", "Yo morí protegiendo a gente que ni conocía, en una realidad que ya no existe. Recuerdo el suelo, el ruido… y luego silencio, y una cola larguísima de almas, y un dios bajito con gafas de sol diciéndome que aún quedaba trabajo.", { art: ["kaito"], mood: "triste", fb: true }),
      d("kaito", "Kaio me enseñó a no desperdiciar ni un día, {hero}. Ni una guardia, ni a la gente que quieres. El Kaio-ken lo aprendí muerto, entrenando con él, antes de volver. Llevo su nombre en su honor.", { art: ["kaito", "hero-ssj2"] }),
      n("En el presente, Kaito llevaba días intentando enseñarle el Kaio-ken a Aka. Ella, que no pedía ayuda nunca, por fin había aceptado.", { art: ["kaito", "aka", "hero-ssj2"] }),
      d("kaito", "Kaio me lo enseñó entre chistes malos y carreras detrás de Bubbles. Tú lo tienes fácil, Aka: respira y deja que el Ki suba poco a poco.", { art: ["kaito", "aka"] }),
      d("aka", "Si me rompo, Kaito, duermes en el suelo una semana.", { art: ["aka", "kaito"], mood: "tension" }),
      d("kaito", "Amenaza registrada, jefa. Respira. El Kaio-ken quema un poco al principio. Solo un poco.", { art: ["kaito", "aka"] }),
      n("Aka lo tocó por primera vez aquella tarde: un instante de Kaio-ken, torpe y brillante, antes de caer sentada riéndose de puro cansancio.", { art: ["aka-kaioken", "kaito"], mood: "epico", sfx: "¡KRAK!" }),
      g("aka-kaioken", "¡Lo tengo! ¡Kaito, lo tengo!", { art: ["aka-kaioken", "kaito"], mood: "accion" }),
      d("hero-ssj2", "Increíble. Los dos sois increíbles.", { art: ["hero-ssj2", "aka-kaioken", "kaito"] }),
      n("Y entonces el aire cambió. Cellion había vuelto solo, perfeccionado con todo lo aprendido, sin ayudante de otra realidad esta vez.", { art: ["cellion-perfecto"], mood: "tension" }),
      d("cellion-perfecto", "Datos actualizados, Saiyan. Y humanos. Hoy no necesito a Cell: vengo a registrar el Kaio-ken humano yo solo.", { art: ["cellion-perfecto", "hero-ssj2"], mood: "tension" }),
      d("aka-kaioken", "Cellion es nuestro, {hero}. Hoy la historia es de Aka y Kaito.", { art: ["aka-kaioken", "kaito-kaioken", "hero-ssj2"], mood: "epico" }),
      d("kaito-kaioken", "Kaio, mira esto desde donde estés. Y Aka… flanco izquierdo, como hemos practicado.", { art: ["kaito-kaioken", "aka-kaioken"], mood: "epico" }),
      n("Los dos humanos se pusieron delante del Saiyan, y {hero} entendió que a veces proteger también es dejar que te protejan.", { art: ["aka-kaioken", "kaito-kaioken", "hero-ssj2"], mood: "epico" }),
      n("Aka atacó con el Kaio-ken en ráfagas cortas, como Kaito le había enseñado: subir, golpear, bajar. La tercera vez, Cellion ya estaba esperando en el sitio exacto donde ella iba a bajar.", { art: ["hero-ssj2"], mood: "calma" }),
      d("cellion-perfecto", "Patrón registrado en tiempo real. Subes, golpeas, bajas a respirar. Gracias por la clase, humana.", { art: ["cellion-perfecto"], mood: "calma" }),
      n("Cellion se movió con la misma cadencia, imitando el ritmo del Kaio-ken sin tenerlo, y golpeó a Aka en el instante en que su aura se apagaba. Aka salió despedida contra un muro y se levantó escupiendo polvo, furiosa.", { art: ["hero-ssj2"], mood: "calma" }),
      d("aka-kaioken", "¡Está usando mi propio ritmo contra mí! ¡Kaito, no bajes cuando yo baje!", { art: ["aka-kaioken"], mood: "calma" }),
      d("kaito-kaioken", "¡Entendido! ¡Tú marcas, yo rompo el ritmo! ¡Kaio, perdona la improvisación!", { art: ["kaito-kaioken"], mood: "calma" }),
      n("Kaito subió el Kaio-ken cuando Aka lo bajaba, y lo bajó cuando ella subía: dos corazones latiendo a contratiempo. Cellion, que había registrado un patrón, se encontró con dos que se anulaban, y por primera vez en el combate dudó un instante. Fue suficiente.", { art: ["hero-ssj2"], mood: "calma" }),
    ],
    after: [
      n("Cellion se retiró otra vez a aprender, solo. Pero esta vez se llevó algo más que datos: se llevó el ritmo del Kaio-ken humano y la certeza de que Aka y Kaito juntos eran un patrón distinto.", { art: ["hero-ssj2"], mood: "calma" }),
      d("cellion-perfecto", "Registraré el Kaio-ken humano. Y vuestro contratiempo. La próxima vez no habrá sorpresa.", { art: ["cellion-perfecto"], mood: "tension" }),
      d("aka-kaioken", "Que registre esto también: no estamos solos. Ninguno de los tres.", { art: ["aka-kaioken", "kaito-kaioken", "hero-ssj2"], mood: "epico" }),
      d("kaito-kaioken", "Aka, Kaio estaría orgulloso. Yo también.", { art: ["kaito-kaioken", "aka-kaioken"] }),
      d("aka-kaioken", "No te pongas sentimental, Kaito. Primero curarnos. Sentimientos después.", { art: ["aka-kaioken", "kaito-kaioken"] }),
      d("hero-ssj2", "Gracias por contarme vuestra historia. De verdad.", { art: ["hero-ssj2", "aka-kaioken", "kaito-kaioken"] }),
      d("aka-kaioken", "No te la he contado para que me des las gracias, Saiyan. Te la he contado para que sepas por qué no me voy a ir. Ni de esta ciudad, ni de vosotros.", { art: ["aka-kaioken"], mood: "calma" }),
      n("Aquella noche, Aka pasó frente al portal de la tienda de bicicletas camino de la guardia. No se detuvo. Pero {hero} la vio tocar la pared al pasar, un segundo, como quien saluda a alguien que ya no está.", { art: ["hero-ssj2"], mood: "calma" }),
      n("La ciudad dormía tranquila por primera vez en semanas. Tres amigos de guardia y ninguna prisa: así también se gana una guerra.", { art: ["hero-ssj2", "aka-kaioken", "kaito-kaioken"], mood: "calma" }),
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
      d("kaito-kaioken", "¡Un torneo de verdad, con público! Kaito va a dar espectáculo… y luego hace la primera guardia, gane o pierda.", { art: ["kaito-kaioken", "aka-kaioken"] }),
      d("aka-kaioken", "Como hagas el ridículo, Kaito, esta noche friegas tú solo. Y sin ayuda.", { art: ["aka-kaioken", "kaito-kaioken"] }),
      d("krilin", "Eh, {hero}, no pienso ponértelo fácil solo porque seas familia de Goku. Y si me ganas, que sea rápido: C18 está mirando.", { art: ["krilin", "hero-ssj2"] }),
      d("tenshinhan", "Llevas diciendo eso desde el primer torneo, Krilin. Y sigues aquí.", { art: ["tenshinhan", "krilin"] }),
      d("c18", "Con estilo, supongo. Como siempre.", { art: ["c18", "krilin"] }),
      d("krilin", "C18, eres mi mujer. ¿No deberías animarme un poco?", { art: ["krilin", "c18"] }),
      d("c18", "En casa te animo. Aquí, si el premio es bueno, te gano yo.", { art: ["c18", "krilin"] }),
      d("pan", "¡Yo también peleo contigo, {hero}! ¡Dicen que eres fuerte! ¡Pues yo soy la nieta de Goku, así que prepárate!", { art: ["pan", "hero-ssj2"], mood: "accion" }),
      d("hero-ssj2", "Pan, ¿contra mí? ¿En serio?", { art: ["hero-ssj2", "pan"] }),
      d("pan", "¡Y te gano! ¡Sin contenerse, como me enseñó mi abuelo! ¡Y sin tratarme como a una niña!", { art: ["pan", "hero-ssj2"], mood: "accion" }),
      n("{hero} la miró un instante de más. Era Pan, joven, de otra realidad. No su abuela. Pero tenía la misma forma de señalar con la barbilla antes de pelear, y por un segundo le costó no contenerse como con la niña del jardín.", { art: ["hero-ssj2"], mood: "calma" }),
      d("gohan", "Un torneo en paz, Piccolo. Sin invasiones ni fin del mundo. Videl no se lo va a creer cuando se lo cuente.", { art: ["gohan", "piccolo"] }),
      d("piccolo", "Disfrútalo, Gohan. Hoy no hay que salvar a nadie. Que dure.", { art: ["piccolo", "gohan"] }),
      n("En la grada, Vegeta fingía no haber venido a ver nada. Llevaba allí desde el amanecer.", { art: ["goku", "vegeta"] }),
      d("vegeta", "No he venido a ver un torneo, Kakarotto. He venido a comprobar que {hero} no nos deja en ridículo.", { art: ["vegeta", "goku"] }),
      d("goku", "Vegeta, llevas aquí desde el amanecer. Admítelo: te lo estás pasando bien.", { art: ["goku", "vegeta"] }),
      d("vegeta", "Cállate, Kakarotto.", { art: ["vegeta", "goku"] }),
      n("Las rondas previas fueron risas y respeto: nadie peleaba por salvar el mundo, solo por el gusto de medirse. {hero} no recordaba la última vez que peleó así.", { art: ["hero-ssj2", "aka-kaioken", "kaito-kaioken"] }),
      d("nailo", "Es mi primer torneo. En Namek no hacemos esto de pegarnos por gusto.", { art: ["nailo", "hero-ssj2"] }),
      d("aka-kaioken", "Pues hoy peleas por gusto, Nailo. Sin salvar el mundo. Concepto revolucionario.", { art: ["aka-kaioken", "nailo"] }),
      d("kaito-kaioken", "Y si pierdes, Nailo, pierdes riendo. Yo me encargo de la primera guardia; tú, de disfrutar tu primer torneo.", { art: ["kaito-kaioken", "nailo"] }),
      n("La exhibición final sería por equipos: {hero}, Pan, Nailo, Aka y Kaito contra Krilin, Tenshinhan y C18. El público ya coreaba nombres.", { art: ["hero-ssj2", "pan", "nailo", "krilin"], mood: "epico" }),
      d("tenshinhan", "Exhibición seria. Sin contenerse. Sin faltar al respeto.", { art: ["tenshinhan", "krilin", "c18"], mood: "tension" }),
      d("krilin", "C18, por favor, no me dejes mal delante de todo el mundo. Piensa en Marron.", { art: ["krilin", "c18"] }),
      d("c18", "Eso depende de ti, Krilin. Como siempre. Y no uses a nuestra hija de escudo.", { art: ["c18", "krilin"] }),
      d("pan", "¡Equipo familia y amigos! ¡A ganar!", { art: ["pan", "hero-ssj2", "nailo"], mood: "accion" }),
      p("hero-ssj2", "Pelear riéndome. Sin miedo, sin tener que salvar a nadie. Ojalá todos los días pudieran ser así."),
      d("hero-ssj2", "Sin miedo. Por gusto. Como me contó la abuela Pan que peleaba Goku.", { art: ["hero-ssj2", "pan"], mood: "epico" }),
      n("Krilin, Tenshinhan y C18 saludaron desde su lado del tatami, entre bromas. Esto no era una guerra: era una fiesta con golpes.", { art: ["krilin", "tenshinhan", "c18"] }),
      g("pan", "¡A luchar!", { art: ["pan", "hero-ssj2"], mood: "accion", sfx: "¡ZAS!" }),
    ],
    after: [
      n("{hero} perdió un asalto contra C18 por contenerse de más: vio el hueco, dudó un instante por miedo a pasarse, y C18 lo castigó con una patada limpia que lo sentó en el tatami. El público aplaudió. {hero} se levantó riéndose, sin que nadie tuviera que darle la lección.", { art: ["hero-ssj2"], mood: "calma" }),
      d("c18", "Dudaste, {hero}. En un torneo eso se paga con un asalto. Contenerse no es regalar.", { art: ["c18"], mood: "calma" }),
      d("hero-ssj2", "Recibido. La próxima no te regalo nada, C18.", { art: ["hero-ssj2"], mood: "calma" }),
      n("Nailo, en cambio, despertó en mitad de su asalto: Tenshinhan lo derribó, y al caer vio a Pan tropezar fuera del tatami hacia las vallas del público. Nailo se lanzó a cubrirla sin pensar, y su Ki estalló en un destello que no supo apagar.", { art: ["hero-ssj2"], mood: "calma" }),
      n("El destello empujó las vallas y asustó a las primeras filas. Tenshinhan se plantó delante, absorbió la onda con las palmas y le habló bajito, como en la meditación del amanecer, hasta que el Ki de Nailo se asentó.", { art: ["hero-ssj2"], mood: "calma" }),
      d("tenshinhan", "Nailo, tu Ki ha cambiado en pleno combate. Respira. No lo fuerces; deja que se asiente. Y mañana aprendes a apagarlo, que despertar es solo la mitad.", { art: ["tenshinhan", "nailo"] }),
      d("nailo-potencial", "Me siento… distinto. Como si mi pueblo respirara conmigo. Pero casi hago daño al público. Gracias por pararme, Tenshinhan.", { art: ["nailo-potencial", "tenshinhan"] }),
      d("krilin", "Buen combate, {hero}. Y buen asalto perdido, que de esos también se aprende.", { art: ["krilin"], mood: "calma" }),
      d("c18", "Pan, la próxima vez contra mí. Sin equipo que te salve.", { art: ["c18", "pan"] }),
      d("pan", "¡Vale! ¡Y gano yo! ¡Ya verás, C18! ¡No me subestimes!", { art: ["pan", "c18"], mood: "accion" }),
      d("gohan", "Míralo, Piccolo. Pelea riéndose, como mi padre.", { art: ["gohan", "piccolo", "hero-ssj2"] }),
      d("piccolo", "Y Vegeta se ha quedado todo el torneo. No lo admitirá.", { art: ["piccolo", "vegeta"] }),
      d("vegeta", "Me iba ya, Kakarotto. Esto no significa nada. Y {hero}… no ha estado mal.", { art: ["vegeta", "goku"] }),
      n("Y la gente empezó a hablar de un joven Saiyan con un potencial envidiable. Ese rumor viajó lejos. Muy lejos. Hasta tres hermanos que empezaron a hacer preguntas.", { art: ["zuke", "korn", "nasu"], mood: "tension" }),
      p("hero-ssj2", "Hoy he peleado riéndome, he perdido un asalto y no ha pasado nada. Que el rumor viaje lo que quiera: hoy, al menos, ha merecido la pena."),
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
      d("nasu", "Padre dice que no lo subestimemos. Y padre no se equivoca con estas cosas.", { art: ["nasu", "zuke", "korn"], mood: "tension" }),
      d("daikon", "Hijos: observadlo. Medidlo. De momento, solo eso.", { art: ["daikon", "zuke", "korn", "nasu"], mood: "tension" }),
      d("zuke", "¿Solo medir, padre? ¿No apartarlo de tu camino?", { art: ["zuke", "daikon"], mood: "tension" }),
      d("daikon", "Solo medir. Y nada de traer piezas de otras realidades sin mi orden. ¿Entendido?", { art: ["daikon"], mood: "calma" }),
      n("Korn no dijo nada. Detrás de él, tapado con una lona, un contenedor sellado latía con un Ki que no era de ninguno de los tres. Nasu lo miró. Korn sonrió un poco más, como si sonreír bastara para que nadie preguntara.", { art: ["hero-ssj2"], mood: "calma" }),
      p("zuke", "Yo nací para demostrar que somos superiores. Si un mestizo tranquilo me supera, ¿qué soy yo?", { mood: "tension" }),
      n("Llegaron a la ciudad sin anunciarse y vieron a {hero} con sus amigos, riendo en mitad de la calle como si no hubiera guerra.", { art: ["zuke", "hero-ssj2", "aka-kaioken"], mood: "tension" }),
      d("zuke", "¿Ese es el famoso mestizo? Ríe como un niño. No parece una leyenda.", { art: ["zuke", "nasu"], mood: "tension" }),
      d("nasu", "Tiene amigos que lo seguirían a cualquier parte, Zuke. Míralos. Eso también es poder.", { art: ["nasu", "zuke"], mood: "triste" }),
      d("korn", "Nosotros también nos seguiríamos, ¿no? …¿No?", { art: ["korn", "zuke", "nasu"], mood: "triste" }),
      n("Nadie contestó. Nasu bajó la mirada. Zuke siguió mirando a {hero} como si la pregunta no fuera con él. El silencio duró un segundo de más, y Korn lo tapó con su sonrisa de siempre, un poco tarde.", { art: ["hero-ssj2"], mood: "calma" }),
      d("korn", "Además, he traído ayuda. Un Saiyan de otra realidad, fortísimo. Lo uso yo, tranquilo.", { art: ["korn", "broly-super-base"], mood: "tension" }),
      d("zuke", "¿Usar a otro Saiyan como herramienta, Korn? Eso es lo que hacían con padre. Y padre dijo solo medir. ¿Qué has hecho?", { art: ["zuke", "korn", "broly-super-base"], mood: "tension" }),
      d("nasu", "Zuke tiene razón, Korn. Pero ya está aquí… y padre querría resultados.", { art: ["nasu", "korn"], mood: "triste" }),
      n("Korn abrió el contenedor antes de que Zuke pudiera pararlo. Broly salió despacio, enorme, mirando a cada uno como si cada cara fuera una orden que no entendía. Korn le puso una mano en el brazo, orgulloso, como quien enseña un arma nueva.", { art: ["hero-ssj2"], mood: "calma" }),
      d("aka-kaioken", "Estamos contigo, {hero}. Si los hijos de Daikon vienen a medirte, que nos midan a Aka y a Kaito también: peleamos en equipo.", { art: ["aka-kaioken", "kaito-kaioken", "hero-ssj2", "zuke", "korn", "nasu"], mood: "tension" }),
      d("hero-ssj2", "¿Quiénes sois? Y no me digáis que venís del torneo.", { art: ["hero-ssj2", "zuke"], mood: "tension" }),
      d("zuke", "Soy Zuke, hijo de Daikon. Ellos son Korn y Nasu. Venimos a medirte, mestizo.", { art: ["zuke", "korn", "nasu"], mood: "epico" }),
      d("zuke", "Muéstrame ese Super Saiyan 2. Quiero ver si el rumor exagera… o se queda corto.", { art: ["zuke", "hero-ssj2"], mood: "epico" }),
      n("{hero} miró a Aka y a Kaito. Tres hijos de Daikon, un Saiyan desconocido y sus amigos esperando. Quiso acabar rápido. Quiso que vieran que el rumor no exageraba. Cargó el ataque más grande que tenía y se lanzó de frente.", { art: ["hero-ssj2"], mood: "calma" }),
      n("Zuke no retrocedió. Se apartó en el último instante, y detrás de donde había estado quedó Kaito, justo en la línea del ataque. {hero} desvió la energía hacia el cielo con un grito, dejando el flanco entero abierto.", { art: ["hero-ssj2"], mood: "calma" }),
      n("Zuke le golpeó ahí, sin prisa y sin rabia, como quien comprueba una cerradura. {hero} cayó de rodillas en el descampado, con el brazo dormido y la respiración cortada.", { art: ["hero-ssj2"], mood: "calma" }),
      d("zuke", "Ahí está. Cuando quieres demostrar algo, atacas grande y dejas de mirar lo que hay detrás. No hacía falta que nadie me lo registrara, mestizo. Se te ve en la cara antes de moverte.", { art: ["zuke"], mood: "calma" }),
      n("Entonces Broly oyó el estallido y se volvió contra la mano que lo sujetaba. El golpe cogió a Korn de lleno y lo estrelló contra el contenedor vacío. Se oyó algo romperse que no era metal. La risa de Korn se cortó en seco.", { art: ["hero-ssj2"], mood: "calma" }),
      d("korn", "Eh, eh… Broly, soy yo. Yo te traje. A mí no… a mí no me pegas.", { art: ["korn"], mood: "calma" }),
      d("zuke", "¡Korn! Nasu, sácalo de ahí. Esto ya no es medir: es tu capricho cobrándote, y no pienso dejar que te mate por idiota.", { art: ["zuke"], mood: "calma" }),
      n("Korn, agarrándose el costado, dejó de gritar órdenes. Broly se detuvo a dos pasos de él, respirando como un animal acorralado. Nadie supo si obedecía o si simplemente ya no quería seguir. Korn tampoco, y eso se le notó en la cara.", { art: ["hero-ssj2"], mood: "calma" }),
    ],
    after: [
      n("Los hermanos se retiraron con Korn apoyado en Nasu, pálido y sin reírse. Broly se fue con ellos, sin que nadie supiera muy bien quién usaba a quién. Zuke fue el último en irse, mirando a {hero} todavía de rodillas.", { art: ["zuke", "korn", "nasu", "broly-super-base"], mood: "tension" }),
      d("zuke", "Rumor confirmado. No eres solo un apellido, mestizo.", { art: ["zuke", "hero-ssj2"], mood: "tension" }),
      d("korn", "Je… el mestizo muerde. Y mi ayuda también. Otra vez no, gracias. Hoy no.", { art: ["korn", "hero-ssj2"] }),
      d("nasu", "Nos vamos. Los tres.", { art: ["nasu"], mood: "calma" }),
      p("zuke", "No es envidia. Es que ya sé cómo pelea cuando quiere lucirse, y él sabe que lo sé. La próxima vez no vendré a medir. Vendré a usarlo.", { mood: "tension" }),
      d("daikon", "Bien. Pronto dejará de ser un rumor y pasará a ser un problema. Y los problemas se apartan.", { art: ["daikon", "zuke"], mood: "tension" }),
      d("zuke", "Padre, quiero ser yo quien lo aparte. Demostrar que nuestro linaje está por encima.", { art: ["zuke", "daikon"], mood: "epico" }),
      d("nasu", "Zuke… ten cuidado con lo que deseas demostrar.", { art: ["nasu", "zuke"], mood: "triste" }),
      n("Daikon miró el costado vendado de Korn y luego el contenedor vacío que habían traído de vuelta. No preguntó nada. Korn dejó de sonreír, y por una vez nadie tapó el silencio.", { art: ["hero-ssj2"], mood: "calma" }),
      p("hero-ssj2", "Zuke vio lo de la fachada sin haber estado allí. ¿Cuántos más lo han visto ya?", { art: ["hero-ssj2"], mood: "triste" }),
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
      d("vegeta", "El hijo de Freezer. Apártate de Trunks, Glacier. Y di a qué has venido.", { art: ["vegeta", "glacier"], mood: "tension" }),
      d("glacier", "Y tú eres el padre de Trunks, Vegeta. Ninguno de los dos eligió a su familia. La diferencia es qué hacemos con eso.", { art: ["glacier", "vegeta", "trunks"], mood: "tension" }),
      d("trunks", "Glacier tiene razón, padre. En mi futuro también fui «el hijo de Vegeta» antes que Trunks. Sé lo que pesa ese nombre.", { art: ["trunks", "vegeta"] }),
      d("vegeta", "Hmph. No te compares con él, Trunks. Tú ya has demostrado quién eres.", { art: ["vegeta"], mood: "calma" }),
      d("hatchi", "Cell, conmigo. Máquinas y venganza, como debe ser. Los tsufur volvemos.", { art: ["hatchi", "cell"], mood: "accion" }),
      d("glacier", "Hatchi, escúchame. Daikon te usa igual que mi padre me usaría a mí. Lo sé porque lo he visto toda mi vida.", { art: ["glacier", "hatchi"], mood: "tension" }),
      d("hatchi", "¡Cállate! ¡Tú no sabes nada! ¡Tú tienes un padre, aunque sea un tirano!", { art: ["hatchi", "glacier"], mood: "accion" }),
      n("Glacier no contestó. Hatchi había acertado en algo que no quería oír: una parte de él, pequeña y vergonzosa, llevaba días esperando que su padre viniera a buscarlo. Aunque fuera para castigarlo. Aunque fuera Freezer.", { art: ["hero-ssj2"], mood: "calma" }),
      n("Y entonces el laboratorio se quedó en silencio, porque dos Ki conocidos acababan de entrar. Freezer había encontrado a su hijo. Y Cooler venía a mirar.", { art: ["freezer", "cooler", "glacier"], mood: "impacto" }),
      d("freezer", "Glacier, hijo mío. Qué decepción encontrarte entre Saiyans. Ven conmigo, por favor… o aprende lo que les pasa a los que desobedecen a su padre. Ho, ho, ho.", { art: ["freezer", "glacier"], mood: "tension" }),
      d("vegeta", "Freezer. Destruiste mi planeta y usaste a mi pueblo. Tú y yo tenemos cuentas pendientes, y hoy empiezo a cobrártelas.", { art: ["vegeta", "freezer"], mood: "tension" }),
      n("Glacier dio un paso hacia Freezer. Solo uno, pero lo dio. Vegeta no lo agarró. Trunks tampoco. {hero} se quedó quieto, con las manos bajas, porque agarrarlo habría sido decidir por él.", { art: ["hero-ssj2"], mood: "calma" }),
      d("freezer", "Eso es. Vuelve a tu sitio y olvidaré esta vergüenza. Nadie más te querrá como eres, hijo. Estos Saiyans te usarán y te tirarán, como hacen con todo.", { art: ["freezer"], mood: "calma" }),
      d("glacier", "¿Como soy… o como me hiciste tú?", { art: ["glacier"], mood: "calma" }),
      n("Freezer extendió la mano, no para ayudarle: para que Glacier se la besara, como siempre. Glacier la miró un largo segundo. Luego miró las máquinas de Hatchi, y a Trunks, que no le estaba pidiendo nada.", { art: ["hero-ssj2"], mood: "calma" }),
      d("hatchi", "¿Ves? Todos vuelven a su dueño cuando les ofrecen una promesa. Daikon cumplirá la mía. Tiene que cumplirla. No tengo otra cosa a la que agarrarme.", { art: ["hatchi"], mood: "calma" }),
      d("glacier", "No, padre. No voy contigo. Ya decidí: estoy con ellos.", { art: ["glacier", "freezer"], mood: "epico" }),
      n("El laboratorio tembló, las máquinas despertaron y Hatchi, Cellion, Cell, Freezer y Cooler quedaron frente a {hero}, Glacier, Vegeta y Trunks, al otro lado de una línea que ya no se podía desdibujar.", { art: ["hatchi", "cellion-perfecto", "cell", "freezer", "cooler", "hero-ssj2"], mood: "tension", sfx: "¡KRAK!" }),
      g("glacier", "¡Hatchi, suelta las máquinas! ¡Y tú, padre, mírame bien: esto es lo que elijo ser!", { art: ["glacier", "hero-ssj2", "vegeta", "trunks"], mood: "epico" }),
      n("En mitad del combate, una de las máquinas se abrió detrás de Hatchi y dejó ver lo que llevaba semanas montando en secreto: un torso incompleto, con un núcleo tsufur latiendo dentro como un corazón. No era el planeta prometido. Era el principio de un cuerpo. Hatchi dejó de atacar y lo arrancó de su soporte, protegiéndolo con todo lo que era.", { art: ["hero-ssj2"], mood: "calma" }),
      d("hatchi", "¡No lo toquéis! ¡Es mío! ¡Daikon me lo prometió y por fin… por fin tengo algo entre las manos!", { art: ["hatchi"], mood: "calma" }),
      n("Freezer aprovechó el caos. Apareció junto a Glacier, le arrancó de la armadura la insignia de heredero que llevaba desde niño y se la guardó, despacio, para que lo viera bien.", { art: ["hero-ssj2"], mood: "calma" }),
      d("freezer", "Quédate con tus monos, hijo. Esto me lo quedo yo. Si un día quieres volver a ser alguien, ven a pedírmelo de rodillas.", { art: ["freezer"], mood: "calma" }),
    ],
    after: [
      d("cellion-perfecto", "Datos guardados. Hatchi y Cell se retiran conmigo y Cooler seguirá a Freezer: Daikon aún nos necesita. La próxima vez, {hero}, sabré cómo peleas.", { art: ["cellion-perfecto", "hatchi", "cell", "cooler"], mood: "tension" }),
      d("hatchi", "Volveré. Y volveré con cuerpo. Los tsufur no olvidamos. Ni perdonamos.", { art: ["hatchi"], mood: "tension" }),
      n("Freezer se retiró furioso, con la insignia de su hijo en la mano, prometiendo volver a por él. Glacier lo vio marcharse sin bajar la mirada, con una mano puesta sobre el hueco que le había quedado en la armadura. Era la primera vez que no le tenía miedo. También era la primera vez que no tenía a dónde volver.", { art: ["glacier", "freezer"], mood: "epico" }),
      d("glacier", "Mi padre vendrá a por mí. Cuando venga, no quiero estar solo. Y no quiero ser su arma.", { art: ["glacier", "hero-ssj2"], mood: "triste" }),
      d("hero-ssj2", "Quédate esta noche, Glacier. Mañana decides otra vez, si hace falta. Aquí nadie te va a poner una insignia.", { art: ["hero-ssj2"], mood: "calma" }),
      n("Aka, Kaito y Nailo llegaron al final, con vendas y sin hacer ruido, y se pusieron a revisar el laboratorio máquina a máquina, por si Hatchi había dejado alguna despierta.", { art: ["aka-kaioken", "kaito-kaioken", "nailo-potencial", "glacier"] }),
      d("kaito-kaioken", "El grupo crece: Saiyan tranquilo, humana enfadada, namekiano y ahora Glacier. Solo Glacier. Suena bien, ¿no?", { art: ["kaito-kaioken", "glacier"] }),
      n("Glacier no se rio. Se quedó mirando el hueco de su armadura hasta que Nailo le puso una venda en la mano y le señaló el brazo, que sangraba sin que se hubiera dado cuenta.", { art: ["hero-ssj2"], mood: "calma" }),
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
