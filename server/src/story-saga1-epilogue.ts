// Epílogos sin combate de la Saga 1, estilo DB Legends: consecuencias del
// clímax, cierre de arcos y puerta a la Saga 2. Se intercalan tras el
// capítulo de combate 30 y story.ts renumera la saga completa.
import type { SceneId, StoryPanel } from "./story";
import type { DialogueInsert } from "./story-saga1-dialogue";

interface Opts { art?: string[]; mood?: StoryPanel["mood"]; sfx?: string; scene?: SceneId; label?: string; fb?: boolean }
const n = (text: string, o: Opts = {}): StoryPanel => ({
  kind: "narracion", text, art: o.art ?? ["hero-ssj4"], mood: o.mood ?? "calma", sfx: o.sfx, scene: o.scene, flashback: o.fb,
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

export const EPILOGUE_INSERTS: DialogueInsert[] = [
  {
    after: 30,
    title: "La mesa sigue puesta",
    synopsis: "Daikon ha sido repelido, no destruido. Entre platos, bromas y sillas nuevas, el equipo celebra seguir juntos y deja un sitio para quien elija volver.",
    scene: "ciudad",
    sceneName: "La mesa larga, al anochecer",
    narrative: [
      n("Daikon había sido repelido más allá de las realidades que quiso dominar. No estaba destruido, y todos lo sabían, pero aquella noche la casa olía a comida y no a guerra.", { art: ["hero-ssj4", "pan", "aka-kaioken", "kaito-kaioken", "nailo-potencial", "glacier-final"], mood: "calma" }),
      d("pan", "¡A sentarse antes de que se enfríe! He puesto platos de sobra, y el que llegue tarde se sienta donde yo diga.", { art: ["pan", "hero-ssj4"] }),
      d("krilin", "Salir entero sabe mejor con arroz. Y {hero} come casi como Goku: eso sí que es una técnica legendaria, lo digo por experiencia.", { art: ["krilin", "c18", "hero-ssj4"] }),
      d("c18", "Come, Krilin. Y la próxima vez que te hagas el valiente, piensa en Marron y en mí antes de lanzarte de cabeza.", { art: ["c18", "krilin"] }),
      d("goku", "¡Je, je! Estoy orgulloso, {hero}. Peleaste de maravilla y volviste con todos. Ahora come, que mañana entrenamos y quiero verte fuerte.", { art: ["goku", "hero-ssj4"] }),
      d("vegeta", "Daikon volverá, crío. Mañana entrenamos al amanecer. Esta noche come y duerme: un Saiyan agotado es un regalo para su enemigo.", { art: ["vegeta", "hero-ssj4", "goku"] }),
      d("aka-kaioken", "Nueva regla de la casa: nada de planes de guerra hasta el postre. Y si alguien los menciona, lava los platos.", { art: ["aka-kaioken", "kaito-kaioken", "hero-ssj4"] }),
      d("kaito-kaioken", "Brindo por estar todos a la mesa. Mañana yo hago el desayuno y la primera guardia; esta noche, a comer sin prisa.", { art: ["kaito-kaioken", "aka-kaioken", "pan"] }),
      d("nailo-potencial", "Mañana revisaré a los heridos, llevaré agua a las plantas que aguantaron y dejaré la casa en orden.", { art: ["nailo-potencial", "pan", "biru"] }),
      d("glacier-final", "Antes me sentaba donde me ordenaban. Hoy elijo este sitio, junto a vosotros, sin ser el hijo de nadie.", { art: ["glacier-final", "hero-ssj4", "biru"] }),
      d("biru", "El miedo sigue ahí, pero ya no decide por mí. Además, Buu me enseñó que vigilar el postre es una misión honorable.", { art: ["biru", "nailo-potencial", "glacier-final"] }),
      n("Entonces llamaron a la puerta. Zuke, Korn y Nasu esperaban fuera, sin armas en las manos y sin saber si serían bienvenidos.", { art: ["zuke", "korn", "nasu", "hero-ssj4", "pan"], mood: "tension" }),
      d("zuke", "No venimos a rendirnos. Nuestro padre sigue ahí fuera y aún no sé qué pensar de vosotros. Pero gracias por no tratarnos como él.", { art: ["zuke", "korn", "nasu", "hero-ssj4"] }),
      d("korn", "Si esto es una trampa, es la primera con comida caliente. Me quedo cerca de mis hermanos, pero me quedo.", { art: ["korn", "zuke", "nasu", "pan"] }),
      d("nasu", "Yo ya elegí una vez sentarme con vosotros. Esta vez he traído a mis hermanos para que puedan elegir también.", { art: ["nasu", "zuke", "korn", "hero-ssj4"] }),
      d("hero-ssj4", "Hay sitio. No tenéis que prometer nada esta noche. Comed, descansad y decid mañana quién queréis ser.", { art: ["hero-ssj4", "zuke", "korn", "nasu", "pan"] }),
      n("Los tres hermanos se sentaron al otro extremo de la mesa. Todavía había distancia, pero los platos empezaron a pasar de mano en mano.", { art: ["zuke", "korn", "nasu", "pan", "hero-ssj4", "aka-kaioken"] }),
      p("hero-ssj4", "Daikon sigue ahí fuera. La próxima saga puede empezar en cualquier momento. Pero ya no nos encontrará separados."),
      n("Al reírse, un destello del Limit Breaker cruzó un instante sobre la mesa y se apagó. Nadie lo convirtió en promesa, en arma ni en destino.", { art: ["hero-ssj4", "goku", "vegeta", "pan"], mood: "epico" }),
      d("vegeta", "Lo que venga nos encontrará preparados. Kakarotto, deja de robarle el plato a tu descendiente, que pareces un crío.", { art: ["vegeta", "goku", "hero-ssj4"] }),
      d("goku", "¡Solo era un bocado! Mañana entrenamos, luego comemos el doble y Daikon que espere. ¿A que sí, Vegeta?", { art: ["goku", "vegeta", "krilin", "c18"] }),
      d("pan", "La mesa sigue puesta. Y el que vuelva, que traiga hambre, porque pienso llenarle el plato aunque proteste.", { art: ["pan", "hero-ssj4", "zuke", "korn", "nasu"] }),
      n("Lejos de aquella luz, Daikon reunía su silencio entre realidades heridas. Había perdido una batalla, no su convicción.", { art: ["daikon"], mood: "tension", scene: "vacio" }),
      n("Quedó un plato vacío al final de la mesa. No era una invitación al enemigo: era la prueba de que el futuro aún podía sentarse con ellos.", { art: ["hero-ssj4", "pan", "goku", "vegeta", "krilin", "c18"], mood: "calma" }),
    ],
  },
  {
    after: 30,
    title: "Lo que queda en pie",
    synopsis: "Sin las órdenes de Daikon, sus antiguos súbditos deciden qué hacer con la libertad que no pidieron; dos nombres quedan en el aire para la Saga 2.",
    scene: "vacio",
    sceneName: "Realidad rota, en calma",
    narrative: [
      n("La grieta entre realidades ya no rugía. Quedaba un silencio raro, como el de una casa después de que alguien se marcha dando un portazo.", { art: ["morgana", "cellion-perfecto", "gomahra", "bujin"], mood: "triste" }),
      d("morgana", "Daikon nos prometió un mundo sin pérdidas. Y miradnos: hemos perdido hasta el miedo que nos mantenía juntos.", { art: ["morgana", "cellion-perfecto"] }),
      d("cellion-perfecto", "Yo nací para ser un arma de Cell y luego de Daikon. Nadie me preguntó nunca qué quería ser yo.", { art: ["cellion-perfecto", "morgana"] }),
      p("cellion-perfecto", "Si dejo de obedecer, ¿quedo vacío… o empiezo por fin?"),
      d("gomahra", "En el Reino Demoníaco me temían. Aquí fuera solo soy un viejo que soltó a Janemba y casi se lleva por delante a los suyos.", { art: ["gomahra", "bujin"] }),
      d("bujin", "Yo solo quería que Biru volviera conmigo. Daikon lo convirtió en una cadena y yo tiré de ella. Eso no se arregla con un perdón rápido.", { art: ["bujin", "gomahra"] }),
      n("Hatchi llegó sin escolta y sin órdenes, con las manos vacías bien a la vista. Glacier le había enseñado, sin saberlo, que eso también era una forma de hablar.", { art: ["hatchi", "morgana", "bujin"] }),
      d("hatchi", "Mi hermano me dijo una vez que decir no a un padre no te deja sin familia. Tardé demasiado en entenderlo.", { art: ["hatchi", "morgana"] }),
      d("darkarak", "Darko y Narak eligieron quedarse con los suyos. Yo sigo siendo la sombra que dejaron atrás. Quizá también yo pueda elegir algo distinto.", { art: ["darkarak", "gomahra"] }),
      d("morgana", "Zamasu y Goku Black me susurraban que los mortales no merecen elegir. Y sin embargo, un chico eligió no destruirnos.", { art: ["morgana", "cellion-perfecto", "hatchi"] }),
      p("morgana", "¿Y si la piedad de {hero} no era debilidad, sino la única orden que nadie nos había dado nunca: quedaos?"),
      n("Nadie desenvainó nada. Nadie juró lealtad a nadie. Por primera vez, aquel grupo de villanos ayudantes no tenía un plan, y eso les dio más miedo que cualquier batalla.", { art: ["morgana", "cellion-perfecto", "gomahra", "bujin", "hatchi", "darkarak"], mood: "tension" }),
      d("cellion-perfecto", "Me quedaré cerca de la grieta. Si Daikon vuelve, quiero ser yo quien decida si le abro la puerta o se la cierro en la cara.", { art: ["cellion-perfecto", "morgana"] }),
      d("gomahra", "Yo volveré al Reino a reparar lo que rompí. Sin Janemba. Sin atajos. Aunque tarde siglos.", { art: ["gomahra", "darkarak"] }),
      d("bujin", "Y yo… buscaré a Biru. No para llevármelo. Para pedirle perdón y aceptar lo que responda.", { art: ["bujin", "hatchi"] }),
      d("hatchi", "Glacier está con ellos. Si un día me siento a esa mesa, quiero que sea porque me invitan, no porque me escondo.", { art: ["hatchi", "bujin"] }),
      n("Entonces, desde muy lejos, llegaron dos nombres que nadie pronunció en voz alta al principio: Moro. Gas. Aliados que Daikon guardaba para cuando ya no le bastaran los hijos ni los súbditos.", { art: ["morgana", "darkarak"], mood: "tension", scene: "vacio" }),
      d("darkarak", "Si Daikon los despierta, la próxima saga no será una guerra de realidades. Será una guerra por la energía de todo lo que vive.", { art: ["darkarak", "morgana"] }),
      d("morgana", "Pues que {hero} lo sepa cuando llegue el momento. No por lealtad: porque esta vez quiero que la elección sea mía.", { art: ["morgana", "cellion-perfecto"] }),
      p("cellion-perfecto", "Elegir… Suena pequeño. Y sin embargo es lo único que Daikon nunca pudo copiar de nosotros."),
      n("Se separaron sin despedirse como un ejército. Cada uno tomó un camino que nadie le había marcado, y la grieta, por fin, empezó a cerrarse detrás de ellos.", { art: ["morgana", "cellion-perfecto", "gomahra", "bujin", "hatchi", "darkarak"], mood: "calma" }),
      d("hatchi", "Nos vemos cuando seamos personas, no armas. Si es que aprendemos.", { art: ["hatchi", "bujin", "morgana"] }),
      g("bujin", "¡Aprenderemos! ¡Y que Daikon se entere de que ya no manda en nosotros!"),
      n("Lo que quedaba en pie no era el imperio de Daikon. Eran seis voluntades rotas aprendiendo, a trompicones, a no obedecer.", { art: ["morgana", "cellion-perfecto", "gomahra", "bujin", "hatchi", "darkarak"], mood: "epico" }),
    ],
  },
  {
    after: 30,
    title: "Respirar dentro del fuego",
    synopsis: "{hero} aprende a habitar el Super Saiyan 4 sin quemarse por dentro: raíz, calma y familia, sin camino divino.",
    scene: "paramo",
    sceneName: "Páramo al amanecer",
    narrative: [
      n("Al amanecer, {hero} seguía en Super Saiyan 4 y no sabía cómo salir de él sin sentir que perdía algo. El fuego era suyo, pero todavía le mandaba.", { art: ["hero-ssj4", "whis", "goku", "vegeta"], mood: "tension" }),
      d("whis", "Oh, interesante. Nada de camino divino: tu cuerpo ha tirado de una raíz muy antigua. Respírala, {hero}. Y si sobra desayuno, el señor Bills se enfadará por no haber venido.", { art: ["whis", "hero-ssj4"] }),
      d("hero-ssj4", "Si me calmo, ¿se apaga? Contra Daikon solo funcionó cuando dejé de contenerme… y casi me pierdo en el intento.", { art: ["hero-ssj4", "goku", "vegeta"] }),
      d("goku", "¡A mí me pasaba con el Super Saiyan! Si apretaba, me cansaba. Prueba a estar tranquilo, como cuando esperas la comida. Tu cuerpo ya sabe.", { art: ["goku", "hero-ssj4"] }),
      d("vegeta", "Escucha, crío. El orgullo de un príncipe Saiyan no es rugir más fuerte que Kakarotto: es mandar sobre tu Ki. Respira y ordénalo.", { art: ["vegeta", "hero-ssj4", "goku"] }),
      p("hero-ssj4", "Pan me hace comer despacio. Aka no me deja cargar solo. Kaito bromea incluso de guardia. Igual este fuego también se calma en familia."),
      n("Pan llegó con una cesta, como si aquello fuera un picnic y no el entrenamiento de una leyenda. Aka y Kaito traían agua y, por una vez, ningún plan de guerra.", { art: ["pan", "aka-kaioken", "kaito-kaioken", "hero-ssj4"], mood: "calma" }),
      d("pan", "¡Primero desayuna, {hero}! En esta familia ningún Super Saiyan entrena con el estómago vacío. Y no me discutas, que te conozco.", { art: ["pan", "hero-ssj4"] }),
      d("aka-kaioken", "Tu Kaio-ken de primos postizos está de guardia, pero hoy mandas tú. Si el fuego aprieta, nos lo dices y bajamos el ritmo.", { art: ["aka-kaioken", "kaito-kaioken", "hero-ssj4"] }),
      d("kaito-kaioken", "Consejo del cocinero de guardia: no aguantes el incendio a lo bruto. Siéntate, come un bocadillo y deja que baje. Yo vigilo mientras tanto.", { art: ["kaito-kaioken", "aka-kaioken", "pan"] }),
      n("{hero} comió en Super Saiyan 4, despacio, riéndose con la boca llena. El aura dejó de rugir y empezó a latir, como un corazón que por fin marca su propio ritmo.", { art: ["hero-ssj4", "pan", "aka-kaioken", "kaito-kaioken", "goku"], mood: "calma" }),
      d("whis", "Ahí está. Ni Blue ni atajos de dios: sangre antigua y calma. Guárdalo bien, {hero}. El señor Bills querrá verlo... después de comer, claro.", { art: ["whis", "hero-ssj4"] }),
      d("vegeta", "Bien. Ahora sal de esa forma porque tú lo decides, no porque te desplomes. Un guerrero Saiyan elige cuándo arde.", { art: ["vegeta", "hero-ssj4"] }),
      p("hero-ssj4", "Puedo soltarlo. No me abandona si descanso. Soy yo quien lo llama… y quien lo despide."),
      n("El fuego se recogió sin romperse, como una marea que vuelve al mar. {hero} quedó de pie, cansado y sonriendo, con la familia alrededor y el cielo en calma.", { art: ["hero-ssj4", "goku", "vegeta", "pan"], mood: "epico" }),
      g("goku", "¡Je, je, eso es! ¡La próxima vez entrenamos juntos y luego comemos el doble!"),
      d("vegeta", "Mañana entrenamos en serio, Kakarotto. Y tú, crío: Daikon volverá con aliados peores. No pienso verte improvisar.", { art: ["vegeta", "goku", "hero-ssj4"] }),
      d("pan", "¡Pues que la Saga 2 nos pille juntos y con la mesa puesta! Y si alguien se escapa a pelear solo, lo traigo de la oreja.", { art: ["pan", "hero-ssj4", "aka-kaioken", "kaito-kaioken"] }),
      n("Un destello breve del Limit Breaker cruzó su mirada al reír, y se apagó sin promesas. Era una semilla, no un destino: crecería cuando tocara, ni antes ni por obligación.", { art: ["hero-ssj4", "whis", "pan"], mood: "epico" }),
      d("whis", "Cuando ese destello quiera quedarse, hablaremos con calma. Hasta entonces, vive tus días normales. Son más raros de lo que crees, ¿sabes?", { art: ["whis", "hero-ssj4", "pan"] }),
      d("aka-kaioken", "Día normal aprobado: comida, siesta y nada de realidades rotas hasta mañana.", { art: ["aka-kaioken", "kaito-kaioken", "hero-ssj4"] }),
      d("kaito-kaioken", "Y si mañana se rompe algo: se dice en voz alta, se come algo y yo monto la guardia. En ese orden, que ya es tradición.", { art: ["kaito-kaioken", "aka-kaioken", "pan"] }),
      p("hero-ssj4", "Daikon sigue ahí fuera. Moro y Gas, en algún lugar. Pero hoy respiro dentro del fuego… y el fuego respira conmigo."),
      n("Así terminó la Saga 1: no con un trono ni con una corona, sino con una familia desayunando al amanecer, lista para lo que viniera.", { art: ["hero-ssj4", "pan", "goku", "vegeta", "aka-kaioken", "kaito-kaioken"], mood: "calma" }),
    ],
  },
];
