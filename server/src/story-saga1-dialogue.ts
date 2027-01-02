export interface StoryLine { speaker: string; text: string; note?: string; art?: string; arts?: string[] }
export interface StoryScene { title: string; flashback?: boolean; lines: StoryLine[] }
export const SAGA1_DIALOGUE: Record<number, StoryScene[]> = {
  "1": [
    {
      "title": "El exterminio",
      "flashback": true,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Antes de arder, el planeta de los saiyans ya vivía de la guerra: los saiyans conquistaban mundos para quien pagara y volvían con botín, heridas y más orgullo del que les cabía en el pecho."
        },
        {
          "speaker": "Narración",
          "text": "Ese orgullo les hizo útiles para el imperio de Glacier. También les hizo peligrosos: un conquistador alquilado puede cambiar de precio, de bandera o de enemigo."
        },
        {
          "speaker": "Glacier",
          "text": "Los saiyans conquistaban planetas para quien pagara. Hoy les toca estar debajo.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "Glacier, demonio del frío, no trajo un ejército de una sola raza. Su imperio se sostiene con soldados de muchos mundos, y aquel día todos miraban el mismo cielo."
        },
        {
          "speaker": "Soldado imperial",
          "text": "Plataformas tomadas, señor. Los que intentan despegar quedan expuestos.",
          "art": "soldado-imperial-1"
        },
        {
          "speaker": "Glacier",
          "text": "Que nadie salga de este planeta. Ni a pedir ayuda, ni a contar lo que ha pasado aquí.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "No era una batalla por territorio. Nadie quería quedarse con aquellas ciudades: querían borrar a los saiyans antes de que su fuerza dejara de obedecer."
        },
        {
          "speaker": "Narración",
          "text": "Entre ruinas y humo, Daikon corre con Shion bebé en brazos. Ha conquistado mundos con esas manos; ahora solo le sirven para que su hijo no se caiga."
        },
        {
          "speaker": "Daikon",
          "text": "Aguanta, Shion. Aguanta un poco más.",
          "art": "daikon"
        },
        {
          "speaker": "Soldado imperial",
          "text": "El adulto está a punto de despegar, señor.",
          "art": "soldado-imperial-1"
        },
        {
          "speaker": "Glacier",
          "text": "Dejad que despegue. Quiero ver adónde corre el saiyan cuando ya no tiene planeta.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "En otra plataforma, lejos de Daikon, una cápsula pequeña despega sola. Dentro va Shara bebé, de la misma edad que Shion. Nadie la despide."
        },
        {
          "speaker": "Narración",
          "text": "Dos salidas, dos direcciones y ninguna promesa: un padre huyendo con su hijo, y una niña enviada sola a un destino que nadie le explica."
        },
        {
          "speaker": "Soldado imperial",
          "text": "Señor, han escapado dos cápsulas.",
          "art": "soldado-imperial-1"
        },
        {
          "speaker": "Glacier",
          "text": "¿Dos?",
          "art": "glacier"
        },
        {
          "speaker": "Soldado imperial",
          "text": "Una con un adulto y un bebé. La otra, solo una cría. Sin rumbo claro.",
          "art": "soldado-imperial-1"
        },
        {
          "speaker": "Glacier",
          "text": "La del adulto. Seguid esa. La otra caerá en alguna parte… o no caerá nunca.",
          "art": "glacier"
        },
        {
          "speaker": "Soldado imperial",
          "text": "¿Y si la cría sobrevive, señor?",
          "art": "soldado-imperial-1"
        },
        {
          "speaker": "Glacier",
          "text": "Una cría sin nadie no es un ejército. Es una deuda que el vacío cobrará por mí.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "Glacier no perdona a Shara: la desprecia. Años después, ese desprecio será la grieta por la que se le escape el exterminio."
        },
        {
          "speaker": "Narración",
          "text": "Daikon mira por la ventana cómo su planeta se apaga en unas zonas y se congela en otras. Shion llora bajo la manta, con la cola pegada al cuerpo."
        },
        {
          "speaker": "Daikon",
          "text": "Llora ahora. Cuando crezcas, no podrás.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Daikon no promete venganza ni regreso. Prometer eso sería mentirle a un bebé, y ya le han quitado bastante."
        },
        {
          "speaker": "Daikon",
          "text": "No te enseñaré a conquistar mundos, Shion. Te enseñaré a salir vivo de ellos.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Abajo quedan los saiyans que vendieron su fuerza creyendo que el imperio siempre necesitaría conquistadores. Arriba, Glacier comprueba que ya no."
        },
        {
          "speaker": "Glacier",
          "text": "Cuando acabe, que no quede ni una bandera suya en pie.",
          "art": "glacier"
        },
        {
          "speaker": "Soldado imperial",
          "text": "¿Y si el adulto vuelve a buscar venganza?",
          "art": "soldado-imperial-1"
        },
        {
          "speaker": "Glacier",
          "text": "Volverá a mirar atrás. Los orgullosos siempre miran atrás. Seguid su rastro.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "Esa orden decide dos infancias: Shion crecerá perseguido, sabiendo quién le caza; Shara crecerá escondida sin saber siquiera que la buscaron una vez."
        },
        {
          "speaker": "Narración",
          "text": "La cápsula de Shara se pierde entre las estrellas sin una voz que la llame por su nombre."
        },
        {
          "speaker": "Narración",
          "text": "La nave de Daikon toma otra dirección, con el imperio detrás y un bebé que todavía no sabe que ha perdido su mundo."
        },
        {
          "speaker": "Daikon",
          "text": "Duerme, Shion. Yo vigilo.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Es la primera noche de Shion como huérfano de planeta. No será la última en la que su padre se quede despierto por él."
        }
      ]
    }
  ],
  "2": [
    {
      "title": "De planeta en planeta",
      "flashback": true,
      "lines": [
        {
          "speaker": "Narración",
          "text": "La nave de Daikon se aleja del planeta saiyan con Glacier detrás. Para perder el rastro no basta un salto: Daikon encadena mundos pequeños, apaga la señal de ki y convierte la huida en años de esconderse."
        },
        {
          "speaker": "Narración",
          "text": "Años después, la huida ya tiene rutina: planetas remotos, refugios temporales, comida racionada y una nave siempre lista para despegar antes de que amanezca."
        },
        {
          "speaker": "Narración",
          "text": "Daikon elige sitios sin importancia, donde nadie pregunta demasiado y una señal de ki pequeña puede perderse entre el ki de todo un mundo."
        },
        {
          "speaker": "Narración",
          "text": "Shion, ya chaval joven, ha crecido midiendo el agua, durmiendo por turnos y entrenando hasta que las piernas le tiemblan."
        },
        {
          "speaker": "Daikon",
          "text": "Otra vez.",
          "art": "daikon"
        },
        {
          "speaker": "Shion",
          "text": "Llevo toda la mañana.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Y seguirás. Si Glacier nos encuentra cansados, no habrá segunda oportunidad.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "El entrenamiento no busca lucirse: esconder el ki, moverse sin dejar señal que los rastreadores puedan seguir, pelear herido y seguir corriendo cuando el cuerpo pide parar."
        },
        {
          "speaker": "Shion",
          "text": "¿Para qué ser fuerte si nunca peleamos de verdad?",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Para que el día que no puedas correr, todavía tengas una opción.",
          "art": "daikon"
        },
        {
          "speaker": "Shion",
          "text": "Podríamos quedarnos en este planeta. No hay nadie capaz de echarnos.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Eso pensaban los nuestros. Conquistar, plantar bandera y esperar a que viniera alguien más fuerte.",
          "art": "daikon"
        },
        {
          "speaker": "Shion",
          "text": "Somos saiyans.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Somos dos. Y a ti todavía se te escapa el ki al moverte. Otra vez.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Shion obedece, enfadado. No ha conocido otra vida: huir, entrenar, esconder su ki y no encariñarse con ningún sitio."
        },
        {
          "speaker": "Narración",
          "text": "Para él, hogar no es una casa. Hogar es una puerta que se cierra rápido y un motor que arranca a la primera."
        },
        {
          "speaker": "Shion",
          "text": "Este sitio tiene agua. Y comida. Los de aquí no podrían impedírnoslo.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "No hemos venido a quitárselo.",
          "art": "daikon"
        },
        {
          "speaker": "Shion",
          "text": "¿Por miedo a Glacier?",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Por no anunciar dónde estamos. Robar un planeta deja una señal de ki que el Imperio puede seguir.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Daikon no le está enseñando bondad, todavía no. Le enseña a no dejar rastro. Pero el límite queda dentro de Shion, aunque él aún no sepa nombrarlo."
        },
        {
          "speaker": "Shion",
          "text": "Tú conquistabas planetas.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Sí.",
          "art": "daikon"
        },
        {
          "speaker": "Shion",
          "text": "¿Y ahora te da vergüenza?",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Ahora sé cómo acaba.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Daikon nunca cuenta sus conquistas como glorias. Cuando nombra mundos antiguos, suenan a advertencias, no a trofeos."
        },
        {
          "speaker": "Shion",
          "text": "¿Volveremos alguna vez?",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "No hay adónde volver, Shion.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Daikon no deja que la pausa se alargue: la corta de la única forma que conoce."
        },
        {
          "speaker": "Daikon",
          "text": "Otra vez. Ki escondido.",
          "art": "daikon"
        },
        {
          "speaker": "Shion",
          "text": "Lo intento.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Dudar hace que tu ki se escape. Hazlo.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Al caer la noche, Daikon repara la nave y deja la ración mayor para Shion, jurando que él ya ha comido. Shion finge creerle, como siempre."
        },
        {
          "speaker": "Shion",
          "text": "Mañana nos vamos, ¿verdad?",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Antes de que amanezca.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Shion mira aquel cielo una última vez. Le han enseñado a no encariñarse, pero cada planeta le deja algo: un olor, una lluvia, una pregunta sin respuesta."
        }
      ]
    }
  ],
  "3": [
    {
      "title": "La niña de la Tierra",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Mientras Daikon y Shion huyen de planeta en planeta, en la Tierra otra cápsula ya había caído años atrás. Ren recogió a Shara bebé y la crió en su dojo sin contarle de dónde venía."
        },
        {
          "speaker": "Narración",
          "text": "En la Tierra, la mañana empieza distinto: barrer el dojo, cargar agua, tender la ropa y llegar al entrenamiento con el estómago todavía vacío."
        },
        {
          "speaker": "Narración",
          "text": "Shara entrena con Ryo y Akira, chavales jóvenes como ella. Lleva la cola oculta bajo la ropa, como siempre que hay alguien más que Ren."
        },
        {
          "speaker": "Narración",
          "text": "Ryo y Akira llevan años a su lado y nunca se la han visto. Para ellos, Shara es solo la compañera que siempre les gana por poco."
        },
        {
          "speaker": "Ren",
          "text": "Shara, la guardia.",
          "art": "ren"
        },
        {
          "speaker": "Shara",
          "text": "La tengo.",
          "art": "shara"
        },
        {
          "speaker": "Ryo",
          "text": "La bajas al atacar. Por eso no me tocas.",
          "art": "ryo"
        },
        {
          "speaker": "Shara",
          "text": "Ayer te toqué dos veces.",
          "art": "shara"
        },
        {
          "speaker": "Ryo",
          "text": "Ayer estaba cansado.",
          "art": "ryo"
        },
        {
          "speaker": "Akira",
          "text": "Estabas igual que hoy. Solo que hoy te da más rabia.",
          "art": "akira"
        },
        {
          "speaker": "Ren",
          "text": "Menos hablar. Otra serie.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Se conocen demasiado: saben quién finta mirando al suelo, quién se enfada cuando pierde y quién dice que no tiene hambre justo antes de comer el doble."
        },
        {
          "speaker": "Akira",
          "text": "Si pierdo otra vez, limpio yo el dojo.",
          "art": "akira"
        },
        {
          "speaker": "Ryo",
          "text": "Te toca limpiarlo aunque ganes. Ayer te escapaste.",
          "art": "ryo"
        },
        {
          "speaker": "Shara",
          "text": "Vosotros dos habláis para descansar.",
          "art": "shara"
        },
        {
          "speaker": "Ren",
          "text": "Y tú miras a Ryo antes de fintar. Te delata la mirada.",
          "art": "ren"
        },
        {
          "speaker": "Shara",
          "text": "No es verdad.",
          "art": "shara"
        },
        {
          "speaker": "Ren",
          "text": "Entonces demuéstralo sin bajar la guardia.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Shara ajusta la fuerza sin pensarlo. Lo ha hecho siempre: medir el golpe, no destacar demasiado, no dar pie a preguntas que no sabe responder."
        },
        {
          "speaker": "Ryo",
          "text": "¿Te estás conteniendo?",
          "art": "ryo"
        },
        {
          "speaker": "Shara",
          "text": "Si no me contengo, Ren me hace repetir la serie.",
          "art": "shara"
        },
        {
          "speaker": "Akira",
          "text": "Eso no responde a la pregunta.",
          "art": "akira"
        },
        {
          "speaker": "Narración",
          "text": "Shara se ríe y cambia de tema, como hace cada vez que alguien se acerca a lo que oculta bajo la ropa."
        },
        {
          "speaker": "Ren",
          "text": "Descanso. Agua. Y después, tareas.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Comen sencillo, sentados donde siempre. Ryo sirve, Akira discute la última técnica y Shara les roba el último bocado sin pedir permiso."
        },
        {
          "speaker": "Akira",
          "text": "Mañana te gano.",
          "art": "akira"
        },
        {
          "speaker": "Shara",
          "text": "Mañana también bajarás la guardia.",
          "art": "shara"
        },
        {
          "speaker": "Ryo",
          "text": "Los dos la bajáis. Por eso sigo aquí.",
          "art": "ryo"
        },
        {
          "speaker": "Narración",
          "text": "Cuando Ryo y Akira se van, Shara se sienta junto a Ren sin molestarse en ocultar la cola."
        },
        {
          "speaker": "Shara",
          "text": "De pequeña te preguntaba por mis padres.",
          "art": "shara"
        },
        {
          "speaker": "Ren",
          "text": "Y yo te decía que te encontré.",
          "art": "ren"
        },
        {
          "speaker": "Shara",
          "text": "Nunca me dijiste dónde.",
          "art": "shara"
        },
        {
          "speaker": "Ren",
          "text": "Porque no cambia lo que eres aquí.",
          "art": "ren"
        },
        {
          "speaker": "Shara",
          "text": "¿Y si cambia lo que soy fuera?",
          "art": "shara"
        },
        {
          "speaker": "Ren",
          "text": "Fuera no te conoce nadie como te conozco yo.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Ren sirve el té y cambia de tema, como ha hecho siempre. Sabe que Shara no llegó como una niña normal; calla para protegerla, pero ese callar también le pesa a ella."
        },
        {
          "speaker": "Ren",
          "text": "Mañana madrugamos.",
          "art": "ren"
        },
        {
          "speaker": "Shara",
          "text": "Siempre madrugamos.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shara acepta el té. Ren es la única persona que nunca la ha mirado como si fuera rara, y por eso su pregunta puede dormir una noche más, aunque nunca muera del todo."
        }
      ]
    }
  ],
  "4": [
    {
      "title": "La emboscada",
      "flashback": true,
      "lines": [
        {
          "speaker": "Narración",
          "text": "De vuelta con Daikon y Shion: tras dejar el último refugio antes del amanecer, paran en un planeta remoto solo a cargar provisiones. Es una parada breve, como todas, y por eso duele más lo que viene."
        },
        {
          "speaker": "Narración",
          "text": "En un planeta remoto, Daikon y Shion cargan provisiones con la prisa de siempre: agua, comida y nada que pese más que la necesidad de salir corriendo."
        },
        {
          "speaker": "Shion",
          "text": "¿Cuánto nos quedamos esta vez?",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Lo justo para cargar y salir.",
          "art": "daikon"
        },
        {
          "speaker": "Shion",
          "text": "Siempre lo justo.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Lo justo nos mantiene vivos.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Shion ya no es el bebé de la cápsula. Es un chaval joven cansado de heredar una huida que empezó antes de que pudiera hablar."
        },
        {
          "speaker": "Narración",
          "text": "Entonces el cielo se llena de naves imperiales. Glacier por fin ha dado con el rastro de la cápsula que decidió seguir años atrás."
        },
        {
          "speaker": "Daikon",
          "text": "A la nave.",
          "art": "daikon"
        },
        {
          "speaker": "Shion",
          "text": "Podemos pelear.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "No contra un ejército.",
          "art": "daikon"
        },
        {
          "speaker": "Shion",
          "text": "¡Siempre corremos!",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Y por eso sigues vivo.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Glacier desciende entre hielo y polvo. No tiene prisa: lleva años esperando este momento y quiere saborearlo."
        },
        {
          "speaker": "Glacier",
          "text": "Daikon. Años escondiéndote para acabar en un planeta que ni nombre tiene.",
          "art": "glacier"
        },
        {
          "speaker": "Daikon",
          "text": "Shion. Cuando te diga que corras, corres. Sin mirar atrás.",
          "art": "daikon"
        },
        {
          "speaker": "Shion",
          "text": "No.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "No te estoy preguntando.",
          "art": "daikon"
        },
        {
          "speaker": "Glacier",
          "text": "El pequeño ha crecido.",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "No soy pequeño.",
          "art": "shion"
        },
        {
          "speaker": "Glacier",
          "text": "Los saiyans siempre os creísteis grandes. Por eso caísteis tan deprisa.",
          "art": "glacier"
        },
        {
          "speaker": "Daikon",
          "text": "No lo mires a él, Shion. Mira la nave.",
          "art": "daikon"
        },
        {
          "speaker": "Shion",
          "text": "Padre…",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Escúchame por una vez sin discutir.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Daikon no calcula cómo ganar. Calcula distancias: los soldados que bloquean la nave, la puerta, los segundos que su hijo necesita."
        },
        {
          "speaker": "Glacier",
          "text": "¿Vas a correr otra vez, Daikon?",
          "art": "glacier"
        },
        {
          "speaker": "Daikon",
          "text": "Voy a hacer lo que tenga que hacer.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Daikon ataca a los soldados que bloquean la nave y abre un hueco a golpes, sin guardar fuerzas para después."
        },
        {
          "speaker": "Shion",
          "text": "¡Padre, detrás de ti!",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "¡Dentro, Shion!",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Shion entra porque su padre lo empuja dentro. La puerta se cierra antes de que pueda salir, y el humo se traga la última imagen de Daikon."
        },
        {
          "speaker": "Shion",
          "text": "¡Padre!",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "La nave despega. Shion golpea la puerta hasta hacerse daño en las manos, llamando a alguien que ya no puede contestarle."
        },
        {
          "speaker": "Shion",
          "text": "Abre… Abre, abre.",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "Entre el humo no se ha visto si Daikon cae, si lo capturan o si consigue escapar por otro lado. Su destino queda desconocido, y esa duda viajará con Shion."
        },
        {
          "speaker": "Glacier",
          "text": "Seguid la nave. Esta vez, que el hijo nos enseñe dónde se esconde.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "Por primera vez, Shion está solo. Su entrenamiento le dice que esconda el ki y sobreviva; su rabia le dice que vuelva. La nave se aleja, y obedece sin querer."
        }
      ]
    }
  ],
  "5": [
    {
      "title": "Caída en la Tierra",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Shion escapa solo en la nave que su padre le obligó a tomar. Sin Daikon a los mandos y con el imperio siguiéndole la señal, la nave pierde altura y cae en el único planeta que tiene cerca: la Tierra, junto al dojo de Ren."
        },
        {
          "speaker": "Narración",
          "text": "Cerca del dojo de Ren, la tarde es tranquila hasta que algo cruza el cielo dejando una estela de humo y cae entre los árboles."
        },
        {
          "speaker": "Shara",
          "text": "¿Qué ha sido eso?",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shara corre antes de pensar. Es lo que Ren le ha enseñado: si alguien puede estar herido, primero se llega y después se pregunta."
        },
        {
          "speaker": "Narración",
          "text": "Entre los restos de una nave encuentra a Shion, un chaval joven de su misma edad, herido y con la guardia alta. No se conocen; ninguno de los dos se fía."
        },
        {
          "speaker": "Shara",
          "text": "Eh. ¿Me oyes?",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Aléjate.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Estás sangrando.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Aléjate igual.",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "Shion la mira buscando un arma, un uniforme, una trampa. Shara lo mira buscando dónde está herido. En esa diferencia cabe toda la vida que han tenido."
        },
        {
          "speaker": "Shara",
          "text": "Si quisiera hacerte daño, no te estaría hablando.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Eso se dice antes de atacar.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Pues quédate ahí sangrando. Muy listo.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shion se levanta apoyándose en la nave. Su cola queda a la vista, y Shara se queda mirándola un segundo de más."
        },
        {
          "speaker": "Shion",
          "text": "¿Qué?",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Nada.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shara se ajusta la ropa por reflejo para asegurarse de que su propia cola sigue oculta. Shion lo ve y entiende demasiado rápido, pero duda: si dice algo y se equivoca, puede ponerla en peligro."
        },
        {
          "speaker": "Shion",
          "text": "¿Dónde estoy?",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "En la Tierra. Cerca del dojo de mi maestro.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "¿La Tierra…?",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "¿De dónde vienes tú?",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shion calla. No salen ni el planeta muerto ni el nombre de quien le caza: Daikon le enseñó que una verdad dicha a tiempo también puede matar."
        },
        {
          "speaker": "Shion",
          "text": "De lejos.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Eso ya lo había notado.",
          "art": "shara"
        },
        {
          "speaker": "Shara",
          "text": "¿Cómo te llamas?",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Shion.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Yo Shara. Mi maestro vive cerca. Si te caes por el camino, no pienso cargarte.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "No te lo he pedido.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Perfecto. Entonces camina.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shara no le ofrece la mano otra vez y Shion no la pide. Se reconocen en el orgullo antes que en cualquier otra cosa."
        },
        {
          "speaker": "Shion",
          "text": "¿Hay soldados aquí?",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "¿Soldados? No. Solo Ren, Ryo y Akira.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shion memoriza los nombres como posibles amenazas. Shara los ha dicho como quien nombra a su familia, sin darse cuenta de la diferencia."
        },
        {
          "speaker": "Shara",
          "text": "¿Te buscan?",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Sí.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "¿Y van a venir aquí?",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shion mira el humo de su nave, una señal que ya no puede apagar. No responde, y Shara entiende el peligro sin saber todavía de dónde viene."
        },
        {
          "speaker": "Shara",
          "text": "Entonces date prisa. Ren sabrá qué hacer.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Caminan hacia el dojo: él con la cola a la vista y la herida abierta, ella con la suya oculta y la pregunta cerrada. La misma diferencia, vivida de dos maneras opuestas."
        }
      ]
    }
  ],
  "6": [
    {
      "title": "Soldado Explorador 1 y 2",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Shion y Shara aún no han llegado al dojo cuando la señal de la nave caída termina de viajar. El imperio la recibe, la compara con la antigua cápsula de Shara y manda a comprobarla a dos exploradores."
        },
        {
          "speaker": "Narración",
          "text": "La señal de la nave de Shion ha llegado al imperio. Hasta entonces, Shara nunca había dado una señal que Glacier pudiera seguir: su cápsula llegó sola, Ren la recogió sin dejar rastro y ella aprendió a pasar desapercibida."
        },
        {
          "speaker": "Narración",
          "text": "Dos soldados exploradores bajan a comprobar la señal antes de que Shion y Shara lleguen al dojo. El peligro que él traía ya tiene forma."
        },
        {
          "speaker": "Soldado Explorador 1",
          "text": "La señal venía de aquí.",
          "art": "explorador1"
        },
        {
          "speaker": "Soldado Explorador 2",
          "text": "Hay dos lecturas fuertes.",
          "art": "explorador2"
        },
        {
          "speaker": "Soldado Explorador 1",
          "text": "¿Dos? Esperábamos una.",
          "art": "explorador1"
        },
        {
          "speaker": "Soldado Explorador 2",
          "text": "Una está herida. La otra también es fuerte.",
          "art": "explorador2"
        },
        {
          "speaker": "Soldado Explorador 1",
          "text": "Pues nos llevamos las dos.",
          "art": "explorador1"
        },
        {
          "speaker": "Shara",
          "text": "¿Quiénes sois?",
          "art": "shara"
        },
        {
          "speaker": "Soldado Explorador 2",
          "text": "No te muevas, chica.",
          "art": "explorador2"
        },
        {
          "speaker": "Shion",
          "text": "Shara, detrás de mí.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Ni hablar.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shion reconoce el equipo imperial y siente la culpa antes que el miedo: han venido por él, y ahora también la están mirando a ella."
        },
        {
          "speaker": "Shion",
          "text": "Es a mí a quien buscáis.",
          "art": "shion"
        },
        {
          "speaker": "Soldado Explorador 1",
          "text": "Ahora buscamos a los dos.",
          "art": "explorador1"
        },
        {
          "speaker": "Narración",
          "text": "Shion pelea como le enseñó Daikon: directo, sin medir el daño. Shara pelea como le enseñó Ren: distancia, guardia y golpes precisos. Al principio se estorban."
        },
        {
          "speaker": "Shara",
          "text": "¡No cruces por delante de mí!",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "¡Entonces deja de quedarte atrás!",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "¡Estoy cubriéndote!",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "¡Pues cubre mejor!",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "Discuten peleando, pero aprenden deprisa: Shara marca el espacio, Shion golpea en el hueco que ella abre. Dos entrenamientos opuestos empiezan a encajar."
        },
        {
          "speaker": "Soldado Explorador 2",
          "text": "La chica pelea demasiado bien para ser una alumna cualquiera.",
          "art": "explorador2"
        },
        {
          "speaker": "Shion",
          "text": "¡Shara, ahora!",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "Shara finta, Shion derriba a un explorador y el otro cae ante la guardia precisa de ella. Ganan porque los exploradores no esperaban a Shara."
        },
        {
          "speaker": "Narración",
          "text": "La calma después de la pelea llega tarde. La señal de ki ya había salido, y el imperio ya sabe que en la Tierra hay algo que merece una segunda visita."
        },
        {
          "speaker": "Shara",
          "text": "¿Están…?",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "No se van a levantar.",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "Shara se mira las manos. Ha entrenado años para pelear, pero nunca así, contra alguien que venía a llevársela. Shion, en cambio, conoce demasiado bien esa sensación."
        },
        {
          "speaker": "Shara",
          "text": "Han venido por ti.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Sí.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Y ahora también por mí.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shion no lo niega. No sabe pedir perdón, pero se queda a su lado en vez de correr, y para alguien criado huyendo eso ya es una forma de deuda."
        },
        {
          "speaker": "Narración",
          "text": "Ren llega al final con Ryo y Akira. Ve la cola de Shion, mira a Shara y ella aparta la vista, con la suya todavía oculta ante sus compañeros."
        },
        {
          "speaker": "Ryo",
          "text": "Maestro, ¿quién es?",
          "art": "ryo"
        },
        {
          "speaker": "Akira",
          "text": "¿Y quiénes son esos dos?",
          "art": "akira"
        },
        {
          "speaker": "Ren",
          "text": "Primero lo curamos. Después preguntamos.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Ren no dice lo que está pensando. Lleva años sabiendo que Shara llegó de una forma imposible; ver a otro chaval con la misma cola le confirma que no fue un caso único, pero sigue sin saber qué son ni quién los busca."
        },
        {
          "speaker": "Ren",
          "text": "A casa. Los dos.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Shara obedece sin mirar atrás. Su vida oculta acaba de romperse por la llegada de Shion, y ninguno de los dos sabe todavía cuánto les va a costar."
        }
      ]
    }
  ],
  "7": [
    {
      "title": "El dojo",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Con los exploradores muertos entre los árboles, Ren decide no dejar a Shion fuera: lo lleva al dojo a curarlo y a vigilarlo. Shara, Ryo y Akira lo siguen con más preguntas que confianza."
        },
        {
          "speaker": "Narración",
          "text": "Los dos exploradores yacen entre los árboles y la quietud que dejan es peor que la pelea. La nave de Shion ya ha gritado su posición al cielo; matar a quienes vinieron a escucharla no deshace la señal."
        },
        {
          "speaker": "Narración",
          "text": "Ren lleva a Shion al dojo porque está herido y porque fuera lo están buscando, no porque confíe en él. Ryo y Akira tampoco confían: llevan años ganándose un sitio junto a su maestro y, de pronto, un desconocido más fuerte duerme bajo su techo."
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Siéntate. Si te desmayas de pie, te curaré en el suelo y tardaré el doble."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "No necesito que me cures."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Estás dejando sangre en la entrada. Eso sí lo necesitas arreglar."
        },
        {
          "speaker": "Narración",
          "text": "Shion obedece porque la herida le tira al respirar. Su cola queda a la vista, sin vergüenza y sin explicación. Shara, en cambio, se ajusta la ropa cada vez que Ryo o Akira pasan cerca: la suya sigue oculta, como siempre ante el mundo."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Peleas sin guardia."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Y gano."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Ganaste con ayuda de Shara."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "¿Quieres comprobar si necesito ayuda contigo?"
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Nadie se pelea en mi dojo sin que yo lo diga."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "No es mi dojo."
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "No. Y mientras comas y duermas aquí, seguirás mis normas. Si no te gustan, la puerta está ahí."
        },
        {
          "speaker": "Narración",
          "text": "Shion mira la puerta. Podría irse antes de deberle nada a nadie, como le enseñaron. También sabe que quienes enviaron a los exploradores encontrarán su rastro antes o después, y que caminar herido solo acorta la persecución."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "¿Qué normas?"
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Comes cuando comemos. Entrenas cuando digo. Y si algo viene a por ti, no decides solo quién se pone en medio."
        },
        {
          "speaker": "Narración",
          "text": "La última norma es la que más le cuesta tragar. En su vida, ponerse en medio era lo que hacía su padre; apartarse, lo que le ordenaban a él. Se sienta a comer sin decir nada."
        },
        {
          "speaker": "Narración",
          "text": "En la mesa descubre otra clase de territorio. Nadie conquista el cuenco más grande: Ren reparte, Akira protesta si Ryo recibe más y Shara le pasa a Shion un trozo sin convertirlo en una deuda."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "¿Siempre comes como si te lo fueran a quitar?"
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "A veces me lo quitaban."
        },
        {
          "speaker": "Narración",
          "text": "No lo dice buscando compasión y, por eso, la mesa se queda callada. Ryo baja la vista. Akira, que iba a burlarse, le acerca el agua."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Aquí nadie te lo quita. Pero si repites, friegas."
        },
        {
          "speaker": "Narración",
          "text": "Con los días, la convivencia es tensa y, aun así, empieza a tener costumbres. Ryo y Akira compiten con Shion en todo: en cargar leña, en aguantar la postura, en llegar antes al pozo. Competir es su manera de preguntar si aquel chaval les está quitando a Ren y a Shara."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Llevamos años entrenando para que el maestro nos mire como te mira a ti."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "No me mira como a un alumno. Me mira como a un problema."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Eso, en este dojo, casi es lo mismo."
        },
        {
          "speaker": "Narración",
          "text": "Ren les prohíbe pelear en serio dentro del dojo. No conoce el nombre de quienes los buscan ni la palabra que Shion se guarda, pero ha visto cómo los exploradores llegaron tras una señal y entiende que un ki alto atrae a los rastreadores de quienes los buscan."
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Quien te busca, ¿vendrá a hablar?"
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "No. Vendrá a comprobar si sigo vivo. Después dejará de importarle."
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "¿Y a Shara?"
        },
        {
          "speaker": "Narración",
          "text": "Shion tarda demasiado en responder. Ha visto la cola que Shara oculta y ha entendido lo que eso podría significar, pero decirlo en voz alta lo convertiría en una sentencia sobre ella."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Ahora la han visto pelear conmigo. Eso basta para que pregunten."
        },
        {
          "speaker": "Narración",
          "text": "Ren no insiste. Lleva años sabiendo que Shara no llegó como una niña humana normal y años callando lo poco que sabe; reconoce en Shion la misma reserva, aunque venga de otro miedo."
        },
        {
          "speaker": "Narración",
          "text": "Shara es la única que no le pregunta de dónde viene, porque odia que se lo pregunten a ella. Una noche, cuando Ryo y Akira duermen y Ren ya no vigila el pasillo, deja de esconder su cola delante de Shion."
        },
        {
          "speaker": "Narración",
          "text": "No lo hablan. Él tampoco dice nada ni aparta la vista como si hubiera visto algo raro. Para los dos, acostumbrados a ocultar lo que son de maneras opuestas, eso ya es decir mucho."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Mañana Ren te hará fregar si repites en la cena."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Entonces friego."
        },
        {
          "speaker": "Narración",
          "text": "Es una frase pequeña y, sin embargo, es la primera vez que Shion imagina un mañana en el mismo sitio. Lejos de allí, el informe de dos exploradores muertos ya viaja hacia quien nunca dejó de buscarlo."
        }
      ]
    }
  ],
  "8": [
    {
      "title": "El escuadrón de Glacier",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "La muerte de los exploradores no queda en el bosque: su informe llega a Glacier. Al saber que hay dos chavales con cola en la Tierra, Glacier deja de mandar soldados rasos y llama a su escuadrón."
        },
        {
          "speaker": "Narración",
          "text": "Glacier recibe el informe de los exploradores muertos. Dos lecturas fuertes, dos chavales con cola y una fuerza que no encaja con los humanos de la Tierra. La cápsula que despreció años atrás, la que cayó sola y sin rumbo, acaba de volver a su mesa."
        },
        {
          "art": "glacier",
          "speaker": "Glacier",
          "text": "Mandad a mi escuadrón."
        },
        {
          "speaker": "Narración",
          "text": "Cuatro siempre, de razas distintas del imperio, bajo el mismo traje de escuadrón que ningún soldado raso tiene derecho a llevar. No son un ejército: son la pregunta que Glacier hace antes de ordenar una matanza."
        },
        {
          "speaker": "Narración",
          "text": "Zargon manda, elegante y cruel, porque prefiere entender a su presa antes de romperla. Bruk es el bruto gigante que convierte las puertas en recuerdos. Vex se mueve rápido y se burla porque el miedo ajeno le parece una forma de música. Mira escucha lo que los demás no ven."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "¿Los quiere vivos, señor?"
        },
        {
          "art": "glacier",
          "speaker": "Glacier",
          "text": "Quiero saber si son los dos que escaparon. Después, muertos."
        },
        {
          "art": "bruk",
          "speaker": "Bruk",
          "text": "Si hay que saberlo, se les pregunta apretando."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Apretando, un prisionero dice cualquier cosa para que pare el dolor. Yo quiero la verdad entera: quién los crió, quién los esconde y si los saiyans dejaron algo más en ese planeta."
        },
        {
          "art": "glacier",
          "speaker": "Glacier",
          "text": "Por eso vas tú y no una flota. Una flota asusta a un mundo. Vosotros podéis asustar solo a quien importa."
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "Cuando pelean se les nota. Cuando no, se pierden entre los humanos."
        },
        {
          "art": "vex",
          "speaker": "Vex",
          "text": "¿Ni una cosquilla si están durmiendo?"
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "Si están tranquilos y ocultos, no hay pico que seguir. El ki solo me habla cuando lo levantan para pelear."
        },
        {
          "art": "bruk",
          "speaker": "Bruk",
          "text": "Pues les damos un motivo para pelear."
        },
        {
          "art": "vex",
          "speaker": "Vex",
          "text": "Yo me pido al de la cola. Seguro que muerde."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Te pedirás lo que yo te deje. Primero miramos. Si el de la cola es el hijo que huyó, peleará como un acorralado. Si la chica es la de la otra cápsula, peleará como alguien a quien enseñaron a esconderse."
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "Los exploradores cayeron cerca de un dojo. La señal de la nave y sus últimas lecturas apuntan al mismo valle."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Entonces no buscamos un planeta. Buscamos una casa que decidió protegerlos."
        },
        {
          "art": "glacier",
          "speaker": "Glacier",
          "text": "No me traigáis cadáveres con preguntas. Traedme respuestas. Luego, si aún respiran, dejad de permitirlo."
        },
        {
          "speaker": "Narración",
          "text": "La orden ata las manos de Bruk y afila la paciencia de Zargon. Matar sería sencillo; saber es lo que Glacier lleva años esperando, desde que dos cápsulas se le escaparon entre los dedos."
        },
        {
          "speaker": "Narración",
          "text": "El escuadrón viaja sin anunciarse, porque una llegada imperial pondría a todo el valle a mirar al cielo. Prefieren que los chavales sigan comiendo, durmiendo y creyendo que el dojo todavía es un refugio."
        },
        {
          "art": "vex",
          "speaker": "Vex",
          "text": "¿Y si el humano que los guarda sabe pelear?"
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Entonces aprenderemos cuánto vale para ellos. Un protector revela más que un prisionero: se mueve antes de pensar."
        },
        {
          "art": "bruk",
          "speaker": "Bruk",
          "text": "Yo puedo con una casa entera."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Precisamente por eso no entrarás primero. Una casa rota no cuenta quién dormía dentro."
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "Sigo sin sentirlos. Si entrenan, lo hacen sin levantar el ki."
        },
        {
          "art": "vex",
          "speaker": "Vex",
          "text": "Qué educados. Da pena interrumpir."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Interrumpiremos al amanecer, cuando el cuerpo aún negocia con el sueño. Vex, los tejados. Bruk, la entrada, pero sin aplastar a nadie hasta que yo lo diga. Mira, escucha cada pico y dime quién se contiene."
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "¿Y si no pelean?"
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Pelearán. No para ganar: para proteger. Ahí es donde la gente dice la verdad."
        },
        {
          "speaker": "Narración",
          "text": "Al caer la noche, el dojo se apaga ventana a ventana. Dentro, cuatro chavales jóvenes duermen sin saber que su tregua ya tiene hora. Fuera, cuatro razas distintas esperan bajo el mismo traje, quietas como una sola sombra."
        },
        {
          "art": "bruk",
          "speaker": "Bruk",
          "text": "Odio esperar."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Por eso Glacier te puso a mi lado. Para que tu fuerza aprenda a llegar tarde a propósito."
        },
        {
          "speaker": "Narración",
          "text": "Zargon no ataca todavía. Quiere información, y la información, como la presa, se estropea si se la agarra con demasiada prisa."
        }
      ]
    }
  ],
  "9": [
    {
      "title": "Escapan gracias a Ren",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "El escuadrón llega a la Tierra y observa el dojo durante la noche, midiendo ki y rutinas. Al amanecer, cuando todos están dentro y la guardia baja, Zargon da la orden de entrar."
        },
        {
          "speaker": "Narración",
          "text": "Durante la noche el escuadrón rodea el dojo sin entrar: Mira mide el ki de dentro, Vex marca salidas y Zargon espera a que Ren baje la guardia. Solo entonces atacan."
        },
        {
          "speaker": "Narración",
          "text": "El escuadrón ataca el dojo al amanecer, cuando la luz aún no ha decidido quedarse. No vienen a arrasar un pueblo ni a pelear con un ejército: vienen a comprobar quiénes son dos chavales y quién se atreve a protegerlos."
        },
        {
          "art": "vex",
          "speaker": "Vex",
          "text": "Buenos días. Venimos por los de la cola."
        },
        {
          "speaker": "Narración",
          "text": "Shara se ajusta la ropa por reflejo. Ante Ryo y Akira, incluso con el peligro en la puerta, su cola sigue oculta; lleva demasiados años así para cambiarlo por miedo."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "A mí ya me habéis encontrado."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "A ti te encontramos hace años. Lo interesante es ella."
        },
        {
          "speaker": "Narración",
          "text": "Los cuatro chavales aguantan poco. Ryo y Akira tienen técnica humana y valor de sobra, pero Bruk ocupa el pasillo como una pared que respira. Shara se contiene delante de sus compañeros. Shion pelea herido y sin pensar, y cada golpe suyo levanta un pico que Mira anuncia antes de que caiga."
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "Shion, a tu izquierda. Ahora la chica: se está guardando fuerza."
        },
        {
          "art": "vex",
          "speaker": "Vex",
          "text": "¿Guardando? Qué desperdicio."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "¡Shara, detrás de mí!"
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "¡No te pongas donde no puedas salir!"
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "¡Ryo, el suelo! ¡No le des el pecho!"
        },
        {
          "speaker": "Narración",
          "text": "Se estorban incluso ahí, cada uno entrando por su lado, y el escuadrón lo castiga sin esfuerzo. Zargon no ordena el golpe final: observa cómo se miran, quién obedece a quién, qué nombre gritan cuando tienen miedo."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "No los rompáis todavía. Están contando cosas."
        },
        {
          "art": "bruk",
          "speaker": "Bruk",
          "text": "Cuentan que son débiles."
        },
        {
          "speaker": "Narración",
          "text": "Entonces Ren entra en la pelea, y no entra a vencer. Sabe que no puede. Entra a comprar minutos con lo único que el escuadrón no conoce: su casa."
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "¡Shara, con Ryo! ¡Akira, no te separes!"
        },
        {
          "speaker": "Narración",
          "text": "Usa pasillos estrechos donde Bruk no puede girar, puertas que cortan la carrera de Vex y el humo de la cocina para separar miradas. Cuando Mira sigue el ki de quien pelea, Ren pelea él, en voz alta, para que los picos la lleven hacia el hombre y no hacia los chavales."
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "El humano está levantando el ki a propósito. Me está tapando a los demás."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Interesante. Sabe que escuchas."
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Sé que vuestros rastreadores siguen el ki. Y los maestros viejos aún tenemos el nuestro."
        },
        {
          "speaker": "Narración",
          "text": "Cada minuto que gana lo paga con el cuerpo. Vex le abre el hombro al pasar. Bruk lo estrella contra una viga que Ren conoce desde antes de que Shara supiera andar. Aun así, se levanta en el sitio exacto que bloquea la salida trasera para el escuadrón y la deja libre para los suyos."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "¡Yo me quedo!"
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Tú te vas con ellos. Si te capturan, todo esto no ha servido de nada."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "¡No voy a huir otra vez!"
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Pues aprende a distinguir huir de obedecer una orden."
        },
        {
          "speaker": "Narración",
          "text": "La frase lo atraviesa porque otro hombre ya se quedó atrás por él y Shion nunca supo si vivió. Shara lo agarra de la manga, no para arrastrarlo, sino para recordarle que esta vez no se va solo."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Si te quedas, nos quedamos. Y Ren se muere por nada. Elige mejor."
        },
        {
          "speaker": "Narración",
          "text": "Escapan por la parte trasera, entre el huerto y el arroyo, sin levantar el ki. Ren se queda en el humo el tiempo justo para que Mira pierda los picos de ki de los chavales bajo el ki desatado de su propia pelea, y luego desaparece por el terreno que conoce palmo a palmo. Sobrevive, aunque queda malherido."
        },
        {
          "art": "bruk",
          "speaker": "Bruk",
          "text": "El humano nos ha hecho perder el tiempo."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Nos ha enseñado algo: los protege. Y sabe más de lo que parece."
        },
        {
          "art": "vex",
          "speaker": "Vex",
          "text": "Puedo seguir el rastro a pie. Sangran, sudan, dejan huellas."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Y llegarías a un bosque vacío con cuatro chavales asustados que ya no pelean. Glacier quiere respuestas antes que cadáveres."
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "Ya no siento a los chavales."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Esperaremos a que vuelvan a pelear. El hambre, el miedo o la rabia les levantarán el ki otra vez. Cuando eso pase, Mira nos dirá dónde y yo decidiré cuánto más necesitamos saber."
        },
        {
          "speaker": "Narración",
          "text": "El dojo queda en pie y, sin embargo, ya no es un refugio. Ren ha ganado minutos, no la guerra, y el precio se le nota en cada respiración cuando por fin alcanza a los chavales lejos del valle."
        }
      ]
    }
  ],
  "10": [
    {
      "title": "Maestro Genbu",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Ren gana tiempo para que los cuatro escapen del dojo y se reúnan con él lejos de las ventanas, junto al arroyo. Allí, herido, les dice que el dojo ya no basta y les habla de Genbu."
        },
        {
          "speaker": "Narración",
          "text": "Se reúnen donde el arroyo se esconde entre piedras, lejos del dojo y de las ventanas que ya no pueden protegerlos. Ren llega apoyándose en un palo, con el hombro vendado a tiras de su propia ropa. Nadie celebra haber escapado: escapar, esta vez, ha costado una casa."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Te han herido por nosotros."
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Me han herido por llegar tarde a esquivar. No te cargues con lo que no es tuyo."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Vinieron por mí."
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Vinieron a hacer preguntas con los puños. Y volverán cuando volváis a pelear, porque la de la voz tranquila os escucha solo entonces. Lo vi en cómo os buscaba: sin pelea, no tenía dónde mirar."
        },
        {
          "speaker": "Narración",
          "text": "Ren no conoce la palabra que Shion se guarda ni el nombre de quien manda al escuadrón. No le hace falta: ha leído el ataque como se lee a un alumno, por lo que repite y por lo que evita."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Entonces no podemos volver al dojo."
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "No. Ya conocen el sitio, y yo necesito recuperarme. Si os quedáis, me usarán de cebo. Si me muevo con vosotros, os seguirán por mí."
        },
        {
          "speaker": "Narración",
          "text": "Les habla de Maestro Genbu, de la Escuela Tortuga, no como de una leyenda, sino como de un hombre al que una vez vio aguantar lo que otros rompían. Ren les enseñó a pelear; ahora necesitan otra cosa."
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Yo os enseñé a pelear. Genbu puede enseñaros a aguantar lo que viene."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "¿Aguantar qué? ¿Más golpes?"
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "A aguantaros entre vosotros. A no levantar el ki por orgullo. A seguir en pie cuando ganar ya no sea posible y aun así no entregar a los tuyos."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "¿No vienes con nosotros?"
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Me quedo, me curo y dejo que detecten mi ki en otra dirección. Que crean que seguís cerca de mí mientras vosotros os alejáis sin pelear."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "¿Y si Genbu no nos acepta?"
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Entonces tendréis que convencerlo. No acepta alumnos por carta."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "¿Dónde vive?"
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Lejos. Hacia la costa, preguntando por la Escuela Tortuga sin dar vuestros nombres. Y el camino forma parte del entrenamiento."
        },
        {
          "speaker": "Narración",
          "text": "No les da un mapa exacto porque no lo tiene: Genbu se mueve entre la costa y su isla, y quien lo busca presumiendo suele volver con las manos vacías. Tendrán que preguntar, trabajar por comida, cruzar pueblos y aprender a pasar desapercibidos como chavales corrientes."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "¿Y si nos encuentran en el camino?"
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Si hay que pelear, que sea para salir, y luego calma. Nada de alargar el pico de ki. Cada pico vuestro es una campana para esa mujer."
        },
        {
          "speaker": "Narración",
          "text": "A Shara le cuesta irse dejando a Ren herido: es el único que nunca la miró como si fuera rara, y ahora le pide que lo deje atrás. A Shion le cuesta aceptar que alguien se quede atrás por él otra vez. Ninguno de los dos lo dice."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Yo no dejo a Shara sola con este."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Ni yo dejo que Ryo se crea el héroe del viaje."
        },
        {
          "speaker": "Narración",
          "text": "Lo dicen a su manera, con pullas, pero la decisión es seria: van los cuatro, o el escuadrón los irá recogiendo de uno en uno."
        },
        {
          "speaker": "Narración",
          "text": "Preparan lo poco que pueden cargar sin llamar la atención. Shara se asegura de que su cola quede oculta bajo la ropa antes de salir a caminos con gente. Shion, que nunca pidió permiso para nada, se detiene junto a Ren con la cantimplora llena."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Si te mueres dejando que te detecten el ki, no habrá servido de nada."
        },
        {
          "art": "ren",
          "speaker": "Ren",
          "text": "Entonces tendré que vivir. Aprende tú también: sobrevivir no siempre es correr. A veces es llegar."
        },
        {
          "speaker": "Narración",
          "text": "Lejos de allí, el escuadrón aguarda sin moverse. Mira escucha un mundo entero de ki tranquilo y no encuentra ningún pico que seguir."
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "Nada. Están quietos, o han aprendido a estarlo."
        },
        {
          "art": "bruk",
          "speaker": "Bruk",
          "text": "Quemamos el valle y salen."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Y Glacier recibe cenizas en vez de respuestas. No. Esperamos. El viaje les dará hambre, y el hambre les dará motivos para pelear."
        },
        {
          "art": "vex",
          "speaker": "Vex",
          "text": "Qué aburrido es cazar con paciencia."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Es cazar de verdad. Lo demás solo avisa a la presa."
        },
        {
          "speaker": "Narración",
          "text": "Al amanecer, los cuatro echan a andar hacia la costa sin mirar atrás demasiado rato. Ren se queda con el dojo herido y la señal de ki que ha prometido dejar en otra dirección. La búsqueda de Genbu empieza como empiezan las cosas que cambian a la gente: con hambre, con miedo y sin saber si el maestro existe tal como lo recuerdan."
        }
      ]
    }
  ],
  "11": [
    {
      "title": "Aventura: el pueblo y el monstruo",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Con la dirección de Ren en la cabeza, los cuatro echan a andar hacia la costa buscando la Escuela Tortuga. No tienen mapa: preguntan en cada pueblo y duermen donde les deja el camino."
        },
        {
          "speaker": "Narración",
          "text": "Salen del arroyo con lo puesto, sin volver al dojo por miedo a guiar al escuadrón hasta Ren. El primer tramo lo hacen de noche, siguiendo el río hacia la costa que Ren les señaló."
        },
        {
          "speaker": "Narración",
          "text": "El viaje hacia Genbu no es una línea en un mapa, sino una cadena de preguntas. En cada pueblo preguntan por la costa y por la Escuela Tortuga sin dar sus nombres; en cada camino aprenden que cuatro chavales jóvenes con hambre llaman menos la atención si no pelean y si Shara mantiene la cola oculta ante todo el mundo."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Si Genbu vive tan lejos, ¿cómo sabe Ren que sigue vivo?"
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "No lo sabe. Sabe que es nuestra mejor dirección."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Una dirección no se come."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Por eso el próximo pueblo nos tiene que dar comida. Y si no, trabajo. Y si no, Ryo hace su cara seria."
        },
        {
          "speaker": "Narración",
          "text": "Llegan a un pueblo de puertas cerradas a plena luz. No hay mercado ni niños en la calle: hay huellas enormes en el barro, cercas rotas y vecinos que han aprendido a escuchar antes de abrir. Todas las miradas, sin necesidad de palabras, señalan hacia el bosque."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "No nos tienen miedo a nosotros. Ya lo traían puesto."
        },
        {
          "speaker": "Narración",
          "text": "El animal gigante aparece entre los árboles cojeando, con los ojos encendidos de dolor. No caza: embiste lo que se mueve porque moverse le duele y porque lleva una trampa metálica cerrada en la pata."
        },
        {
          "art": "monstruo-herido",
          "speaker": "Monstruo Herido",
          "text": "¡Grrraaa!"
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Si lo matamos, el pueblo nos da comida y nos vamos."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Está atrapado. No está atacando por gusto."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Esa trampa no es de aquí."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Tiene el mismo símbolo que el equipo de los exploradores."
        },
        {
          "speaker": "Narración",
          "text": "El símbolo les cambia el hambre por otra cosa. El imperio ya ha pasado por la zona buscando señales, dejando metal en los bosques como quien deja preguntas con dientes. Si pelean en serio, Mira sentirá el pico; si se quedan, el rastro imperial les respira en la nuca."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Si lo dejo vivo, puede seguirnos. Si lo mato, seguimos camino."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Si lo matas por una trampa que no puso él, hacemos el trabajo de los que nos cazan."
        },
        {
          "speaker": "Narración",
          "text": "Shion podría acabar con el animal de un golpe y lo sabe. También sabe, y le molesta saberlo, que matar a un herido ya no le parece una victoria. No es bondad todavía: es una grieta en la educación de conquistador con la que creció."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Sin ki. Si levantamos el ki, nos oyen desde donde estén."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Cuerdas, palancas y no ponernos delante de los colmillos. Como en el dojo, pero con más dientes."
        },
        {
          "speaker": "Narración",
          "text": "Lo hacen como Ren les enseñó a pensar y como Genbu, sin conocerlos aún, ya les está enseñando el camino: Shara se acerca despacio, hablando bajo, sin esconder el miedo pero sin convertirlo en amenaza. Ryo y Akira preparan una palanca entre dos piedras. Shion se coloca donde la trampa puede morderle a él en vez de seguir mordiendo al animal."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Quieto. No venimos a quedarnos con tu bosque."
        },
        {
          "art": "monstruo-herido",
          "speaker": "Monstruo Herido",
          "text": "Grrr…"
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Cuando abra, no tires. Si tiras, te rompes la pata y me enfado."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "¿Le estás dando órdenes a un monstruo?"
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "A mí me funcionaba."
        },
        {
          "speaker": "Narración",
          "text": "La trampa cede con un chasquido de metal imperial. El animal se revuelve y una zarpa le abre la manga a Shion; él podría responder y no responde. Aguanta, con los dientes apretados, hasta que Ryo y Akira retiran el hierro y Shara limpia la herida con agua y tela. Quitar la trampa y curar al animal no convierte a Shion en un héroe: lo hace porque Shara se niega a irse y porque, por primera vez, prefiere cargar con el dolor un momento antes que repartirlo. Le molesta darse cuenta, y esa molestia es la señal de que algo en él se está moviendo."
        },
        {
          "art": "monstruo-herido",
          "speaker": "Monstruo Herido",
          "text": "Mrrr…"
        },
        {
          "speaker": "Narración",
          "text": "El animal no se vuelve manso ni les sigue como una mascota. Se aleja cojeando hacia lo profundo del bosque, libre y desconfiado, que es la forma más honesta de dar las gracias que conoce."
        },
        {
          "speaker": "Narración",
          "text": "El pueblo abre entonces las puertas. Sin discursos, les dan comida para el camino y les señalan la ruta que baja hacia la costa, donde otros viajeros han preguntado antes por un maestro de la Escuela Tortuga. No es Genbu todavía, pero es la primera pista que no viene de Ren: el camino empieza a responder."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Si el imperio dejó trampas aquí, también pudo dejar ojos."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Entonces comemos andando. Y nada de pelear por orgullo."
        },
        {
          "speaker": "Narración",
          "text": "Lejos de allí, Mira levanta la cabeza y la vuelve a bajar. No ha habido pico de ki, porque nadie ha peleado: solo han aguantado, tirado de una palanca y curado una pata."
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "Nada. Si han hecho algo, lo han hecho sin dejar rastro."
        },
        {
          "art": "bruk",
          "speaker": "Bruk",
          "text": "Están aprendiendo."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Mejor. Cuando por fin peleen, nos enseñarán cuánto. Esperamos."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Podría habernos matado."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Y no lo ha hecho. Igual que tú."
        },
        {
          "speaker": "Narración",
          "text": "Shion mira la manga rota y no encuentra una respuesta de conquistador que le sirva. Sigue andando hacia la costa, con la comida del pueblo a la espalda y una pregunta nueva que no sabe formular."
        }
      ]
    }
  ],
  "12": [
    {
      "title": "Aventura: torneo local",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "El camino a la costa les deja sin dinero y sin comida. Al llegar a un pueblo con torneo local, entienden que pelear puede darles de comer… si no levantan demasiado ki delante de todos."
        },
        {
          "speaker": "Narración",
          "text": "El hambre llegó antes que el pueblo: primero en las piernas, después en el humor, al final en esa forma de mirar el camino como si debiera pedir perdón. Sin dinero y con el estómago vacío, el cartel de un torneo local les pareció una puerta."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Pelear por comida. Al menos eso lo entiendo."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Pelear sin llamar la atención. Eso es lo que tienes que entender."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Si pierdo contra uno de estos, no vuelvo."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Volverás. Y te lo recordaré."
        },
        {
          "speaker": "Narración",
          "text": "La plaza olía a polvo caliente y a comida que no era suya. Shara se ajustó la ropa una vez más, asegurándose de que su cola siguiera oculta, como llevaba haciendo toda la vida delante del mundo y también delante de Ryo y Akira."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Nada de romper el tatami. Nada de saltos imposibles. Ganamos como alumnos normales o no ganamos."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "¿Y si el otro no pelea como alguien normal?"
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Entonces lo vences con técnica. Para eso entrenamos."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Hablando de técnica… el de la faja ancha no ha dejado de tocarse la cintura desde que llegamos."
        },
        {
          "speaker": "Narración",
          "text": "Ryo ganó su combate con la seriedad de quien defiende el nombre de Ren. Akira avanzó midiendo cada paso. Shara venció conteniéndose, con esa elegancia triste de quien siempre guarda una parte de sí misma bajo la ropa y bajo la guardia."
        },
        {
          "art": "luchador-tramposo",
          "speaker": "Luchador Tramposo",
          "text": "Te toca, chaval. Espero que el hambre no te haya quitado las fuerzas."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Preocúpate por las tuyas."
        },
        {
          "speaker": "Narración",
          "text": "Shion entró midiendo cada golpe, como si llevara una tormenta en una taza. Aun así, el suelo crujió bajo sus pies y algunas miradas empezaron a quedarse demasiado tiempo en él."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Respira. No le des más de lo que necesita."
        },
        {
          "art": "luchador-tramposo",
          "speaker": "Luchador Tramposo",
          "text": "¿Eso es todo? Pensaba que venías a comer, no a bailar."
        },
        {
          "speaker": "Narración",
          "text": "Cuando Shion acortó la distancia, el luchador metió los dedos en la faja. No sacó un puño: sacó una nube. El polvo cegador le llenó los ojos con un ardor metálico, demasiado fino para ser arena y demasiado cruel para ser un truco de feria."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "¡Mis ojos!"
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "¡La faja! ¡Lo llevaba escondido en la faja!"
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Eso no es polvo del camino. Brillaba."
        },
        {
          "speaker": "Narración",
          "text": "Ciego y furioso, Shion dejó escapar un pico de ki que hizo temblar las lonas de la plaza. Fue un instante, un relámpago bajo la piel, pero bastó para que alguien muy lejos levantara la cabeza."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Shion, no golpees a ciegas. Escúchame. Estoy aquí. Respira y escucha sus pies."
        },
        {
          "speaker": "Narración",
          "text": "Él, que había sobrevivido huyendo y peleando solo, hizo algo nuevo: obedeció una voz amiga en mitad del miedo. El segundo puñado de polvo pasó junto a su mejilla y se perdió en el aire."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Te he oído."
        },
        {
          "speaker": "Narración",
          "text": "Shion atrapó la muñeca del tramposo antes de que volviera a la faja. Podría haberla roto. En cambio, lo empujó fuera del tatami con la fuerza justa, y el polvo restante cayó entre los dos como ceniza de una guerra que no era de aquel pueblo."
        },
        {
          "art": "luchador-tramposo",
          "speaker": "Luchador Tramposo",
          "text": "¡Vale, vale! Me lo vendieron unos contrabandistas. Dijeron que era resto del imperio, que cegaba a cualquiera."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "¿Trabajas para Glacier?"
        },
        {
          "art": "luchador-tramposo",
          "speaker": "Luchador Tramposo",
          "text": "¿Para quién? Yo solo compro lo que cae del cielo y otros revenden. No sé de dónde viene, solo que paga bien."
        },
        {
          "speaker": "Narración",
          "text": "No era un soldado. Era algo más pequeño y más triste: un hombre usando las migajas de un imperio para ganar un torneo de plaza. Aun así, la marca en el envoltorio del polvo les recordó la trampa que había herido al animal gigante."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "El mismo símbolo, limado a medias."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Primero la trampa. Ahora esto. El imperio deja basura y la gente la convierte en armas."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Ven. Hay que lavarte los ojos antes de que presumas de haber ganado."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "He ganado."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Y has escuchado. Eso ha sido lo difícil."
        },
        {
          "speaker": "Narración",
          "text": "Aquella noche comieron con el premio y Shion, sin pensarlo demasiado, partió su ración cuando vio que Shara había dejado la suya para después de curarle los ojos. Nadie lo celebró. Por eso importó."
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "Han peleado. No sé exactamente dónde, pero siguen juntos."
        },
        {
          "art": "vex",
          "speaker": "Vex",
          "text": "¿Juntos y peleando? Qué tierno. ¿Vamos a saludar?"
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "El pico ya se apagó. Si se calman, se pierden entre los humanos otra vez."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Bien. Que sigan moviéndose. Cada vez que pelean, nos enseñan un poco más."
        },
        {
          "speaker": "Narración",
          "text": "Mientras el escuadrón esperaba, los cuatro dormían con el estómago lleno tras días de hambre. Shion miró el cielo antes de cerrar los ojos, buscando naves. Solo encontró estrellas, y por una noche le bastaron."
        }
      ]
    }
  ],
  "13": [
    {
      "title": "Aventura: desierto, bandidos y carta",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Con el premio del torneo gastado en comida y camino, la ruta de Genbu les mete en el desierto. Allí el peligro ya no es solo el sol: hay bandidos, una caravana detenida y una carta por entregar."
        },
        {
          "speaker": "Narración",
          "text": "El premio del torneo duró lo que dura la alegría cuando hay cuatro bocas y un camino largo. Después vino el desierto: una página en blanco donde el sol escribía siempre la misma palabra, sed."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Si Genbu vive tras esto, o es muy sabio o odia las visitas."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Ren dijo que el camino formaba parte del entrenamiento."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Ren no estaba cargando el agua."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "La cargas porque eres el que menos se queja cuando la lleva. Bueno, eras."
        },
        {
          "speaker": "Narración",
          "text": "A lo lejos, una caravana se había detenido donde no debía. No por cansancio: por miedo. Unos bandidos la rodeaban con armas demasiado limpias para el desierto y demasiado avanzadas para unos simples ladrones de caminos."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Esas armas no son de aquí."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Ni el símbolo que intentaron borrar."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Están robando comida y piezas de metal. No joyas. No dinero."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Contrabando. Como el polvo."
        },
        {
          "speaker": "Narración",
          "text": "Esta vez no pelearon como cuatro chavales sueltos. Shara marcó el ritmo, Ryo y Akira cerraron los flancos y Shion esperó el hueco en vez de abrirlo a golpes. El desierto, que no perdona a nadie, les dejó pasar porque por fin se movían juntos."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "¡Akira, a tu izquierda!"
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "¡Lo tengo! ¡Ryo, ahora!"
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "¡Shara, no dejes que recargue!"
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Ya no puede. Shion, termina sin romperle nada."
        },
        {
          "speaker": "Narración",
          "text": "Los bandidos cayeron desarmados entre la arena y las armas imperiales quedaron enterradas hasta la mitad, como huesos de una bestia que seguía alimentando a otros. Los chavales no los mataron. Atarlos y dejarlos a la sombra ya era más misericordia de la que el imperio solía repartir."
        },
        {
          "speaker": "Narración",
          "text": "Entre la gente de la caravana, una anciana se sacudió el polvo de la falda con una calma que desarmaba más que cualquier arma. Conocía una ruta hacia la isla de Genbu, de esas que no se dibujan en mapas porque se heredan en voz baja."
        },
        {
          "art": "anciana-carta",
          "speaker": "Anciana",
          "text": "Genbu no recibe a quien llega presumiendo. Recibe a quien llega cansado de verdad."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Eso no ayuda."
        },
        {
          "art": "anciana-carta",
          "speaker": "Anciana",
          "text": "Ayudará cuando estéis delante de él."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "¿Nos dirá el camino?"
        },
        {
          "art": "anciana-carta",
          "speaker": "Anciana",
          "text": "Os lo diré si antes lleváis una carta a mi hijo, en la ciudad. Las rutas se pagan con favores, no con prisa."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Estamos huyendo. Desviarnos es un riesgo."
        },
        {
          "art": "anciana-carta",
          "speaker": "Anciana",
          "text": "Todo el que vive está huyendo de algo, muchacho. La diferencia es si por el camino dejas algo bueno en manos de otro."
        },
        {
          "speaker": "Narración",
          "text": "Shion miró la carta como si pesara más que el agua. No era una orden de Daikon ni una norma de Ren. Era una promesa pequeña, y las promesas pequeñas le resultaban más extrañas que cualquier batalla."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "La llevaremos."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "¿Has oído eso, Ryo? Shion aceptando un desvío sin pelear."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "El desierto le ha dado un golpe de sol."
        },
        {
          "speaker": "Narración",
          "text": "La ciudad los recibió con mercados, campanas, olor a pan y familias que discutían por cosas pequeñas porque podían permitírselo. Entregaron la carta sin ceremonia; al otro lado de una puerta, alguien respiró como si le hubieran devuelto un año de vida."
        },
        {
          "speaker": "Narración",
          "text": "Shion vio a unos niños perseguirse entre los puestos, sin guardia, sin mirar el cielo. Vio a una madre regañar, a un viejo dormir al sol, a gente que no estaba huyendo ni preparándose para una guerra. No lo entendió del todo, pero algo en su pecho dejó de apretar."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "¿Te gusta?"
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Demasiado bullicio."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Eso no es un no."
        },
        {
          "speaker": "Narración",
          "text": "En un puesto apartado, entre herramientas viejas, Shion reconoció un fragmento de metal imperial vendido como chatarra. La ciudad también tenía una herida por donde entraba el imperio, solo que allí la llamaban negocio."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Otra vez el mismo metal."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Glacier no necesita estar aquí para dejar su olor."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Pues que la ciudad siga oliendo a pan por encima de eso."
        },
        {
          "speaker": "Narración",
          "text": "Salieron con la ruta de la anciana memorizada y la carta ya entregada. El camino hacia Genbu seguía siendo largo, pero Shion ya no caminaba solo para alejarse de algo: también caminaba para llegar a alguna parte."
        }
      ]
    }
  ],
  "14": [
    {
      "title": "Isla Tortuga",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Tras cruzar el desierto y entregar la carta, siguen la ruta de la anciana hasta la costa y cruzan en barca a la Isla Tortuga. Genbu les espera como si llevara años sabiendo que vendrían."
        },
        {
          "speaker": "Narración",
          "text": "Llegaron a la Isla Tortuga agotados, con sal en la ropa y el desierto todavía en los zapatos. El mar rodeaba la casa de Genbu como una respiración lenta, y tras mucho tiempo nadie les pidió que corrieran."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Queréis ser más fuertes. Primero aprended a no estorbaros entre vosotros."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Esto no es entrenar."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Es entrenar lo que te falta. Pegar ya sabes."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Akira y yo llevamos años entrenando."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Años compitiendo. No es lo mismo."
        },
        {
          "speaker": "Narración",
          "text": "No hubo técnicas nuevas al principio. Hubo tareas, caparazones a la espalda, equilibrio sobre piedras mojadas, hambre medida, sueño corto y una paciencia que a Shion le parecía una forma educada de perder el tiempo."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Si el caparazón se cae otra vez, lo adopto y le pongo nombre."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Ponle el tuyo. Así recordarás que la carga no es tu enemiga."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "¿Y si la carga es ocultar siempre una parte de ti?"
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Entonces aprende a caminar sin que te tuerza la espalda. Ya llegará el día de soltarla."
        },
        {
          "speaker": "Narración",
          "text": "Genbu notó que Shion y Shara eran distintos en la fuerza, en el hambre, en la forma de sobresaltarse ante un estruendo del cielo. No preguntó. Shara agradeció que no preguntara como se agradece una puerta que no se fuerza. Shion desconfió de él, porque en su vida el silencio solía esconder una emboscada."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "¿Por qué no preguntas de dónde venimos?"
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Porque un río no se conoce interrogando a la primera piedra. Se conoce caminando su orilla. No es la respuesta que querías. Es una orilla. Camina."
        },
        {
          "speaker": "Narración",
          "text": "Las semanas se volvieron meses de sal, arroz escaso y amaneceres iguales que nunca eran iguales. Ryo aprendió a esperar el golpe en vez de buscarlo. Akira descubrió que su ironía también podía ser una guardia, y que a veces había que bajarla para comer con los demás."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Tu guardia sigue bajando cuando atacas, Shion."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "¿Me lo dices para ayudarme o para ganarme mañana?"
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Antes habría sido para ganarte. Ahora… practica otra vez."
        },
        {
          "speaker": "Narración",
          "text": "Shara entrenaba con la cola tapada incluso allí, incluso con el mar por único testigo cuando Ryo y Akira estaban cerca. Solo de noche, a solas con Shion frente a la orilla, dejaba de esconderse, y él aprendió a no mirar aquello como un secreto que robar, sino como una confianza que cuidar."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Ren debe de estar curándose. O dejando que detecten su ki en otra dirección, como dijo."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Se quedó atrás para que pudiéramos seguir."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Lo sé. Por eso duele."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "A mí también me dejaron seguir una vez."
        },
        {
          "speaker": "Narración",
          "text": "No dijo el nombre de su padre. No hizo falta. Shara se sentó un poco más cerca, y el mar siguió respirando por los dos."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Hoy entrenaréis a bajar vuestro ki hasta que parezcais parte de la isla."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "¿Para que Mira no nos sienta?"
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Para que vosotros os sintáis. Quien no se escucha por dentro grita por fuera."
        },
        {
          "speaker": "Narración",
          "text": "Shion tardó más que nadie. Su fuerza era un animal acostumbrado a morder primero; enseñarle a echarse sin dormirse le costó tardes enteras, discusiones y una piedra partida que Genbu le hizo reponer cargando otra desde la orilla."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Si me calmo, parezco débil."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "La tortuga no es débil por guardar la cabeza. Es sabia por saber cuándo sacarla."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "¿Y cuándo se sabe?"
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Cuando proteger vale más que demostrar."
        },
        {
          "speaker": "Narración",
          "text": "Al final de aquella temporada, ya no eran un intruso y tres alumnos de Ren obligados a compartir camino. Eran cuatro chavales que se repartían el agua sin contar los sorbos y se corregían la guardia sin convertirlo en una guerra."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Hay un torneo grande. Iréis como alumnos de la Escuela Tortuga."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "¿Delante de gente? Nos están buscando."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Precisamente. Necesitáis pelear delante de gente sin perder el control. Ocultaros siempre también os delata."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "¿Y si nos reconocen?"
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Entonces que os reconozcan por vuestra técnica, no por vuestro miedo."
        },
        {
          "speaker": "Narración",
          "text": "Shion miró sus manos, ya capaces de partir piedra y, poco a poco, también de sostener una taza sin apretarla. La isla no lo había vuelto humano de golpe. Le había enseñado algo más lento y más difícil: quedarse."
        }
      ]
    }
  ],
  "15": [
    {
      "title": "Torneo grande",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Genbu les entrena en la isla y, cuando ya controlan mejor el ki, les apunta al torneo grande de la ciudad. Viajan hasta allí como alumnos de la Escuela Tortuga, con nombres prestados y la cola de Shara oculta."
        },
        {
          "speaker": "Narración",
          "text": "El viaje desde la isla dura dos días: barca hasta la costa, camino hasta la ciudad y una noche en una posada pagada por Genbu. Llegan al torneo con nombres de alumnos y sin haber levantado el ki ni una vez."
        },
        {
          "speaker": "Narración",
          "text": "El torneo grande era una ciudad dentro de la ciudad: banderas, tambores, luchadores humanos desconocidos y un público que aplaudía sin saber que entre ellos caminaban cuatro chavales buscados por un imperio."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Usaréis nombres de alumnos de la Escuela Tortuga. Y recordad lo de la isla: primero los de al lado, después el lucimiento."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Cola oculta, ki bajo, guardia alta."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "¿Eso era para ti o para mí?"
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Para los dos. Tú también aprendiste a pasar desapercibido, aunque te cueste."
        },
        {
          "speaker": "Narración",
          "text": "Genbu sabía que exponerse tenía riesgo, pero también que una fuerza que solo se usa huyendo acaba pareciéndose a una jaula. Los cuatro avanzaron combate a combate, sin alardes, dejando que la técnica hablara bajito."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "No pensé que pelear sin lucirme pudiera sentirse… limpio."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "No te acostumbres. Sigo queriendo ganarte."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Yo también. Pero ya no necesito que pierdas para saber quién soy."
        },
        {
          "speaker": "Narración",
          "text": "Ryo cayó ante Shara en un intercambio tan preciso que pareció una lección de Ren. Akira resistió a Shion hasta que la fuerza contenida del otro le cerró todos los caminos, y aun así salió del tatami sonriendo, como quien pierde contra un amigo y no contra un intruso."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "La próxima vez te hago bajar la guardia."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "La próxima vez trae una escalera."
        },
        {
          "speaker": "Narración",
          "text": "La final fue Shion contra Shara. El público vio a dos alumnos de la Escuela Tortuga. Ellos vieron meses de isla, años de ocultarse y una pregunta que ninguno se atrevía a hacer en voz alta."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "No te contengas por mí."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "No pensaba hacerlo."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Pero contrólate por ti. No es lo mismo."
        },
        {
          "speaker": "Narración",
          "text": "Shion atacó con la fuerza bruta de quien aprendió a sobrevivir antes que a jugar. Shara no retrocedió en línea recta: midió distancias, dejó pasar el golpe grande y castigó el pequeño error que venía detrás."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Está leyéndolo."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Shion pega como una tormenta. Shara pelea como el clima entero."
        },
        {
          "speaker": "Narración",
          "text": "Dos veces estuvo Shion a punto de perder el control: cuando Shara le tocó la guardia baja y cuando el público gritó su nombre de alumno como si fuera un nombre verdadero. Dos veces respiró, bajó el ki y volvió a ser un chaval en un tatami, no una señal en el cielo."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "No vas a ganar solo esquivando."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "No estoy esquivando. Estoy esperando a que te canses de pelear contra ti mismo."
        },
        {
          "speaker": "Narración",
          "text": "El último intercambio fue breve y hermoso: Shion entró con todo su peso, Shara giró sobre el borde de su error y lo dejó sin respuesta, en pie ella y vencido él por técnica, no por fuerza. La final era suya."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Shion pegaba más fuerte."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Y Shara sabía dónde pegar."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Exacto."
        },
        {
          "speaker": "Narración",
          "text": "Shion tardó en reaccionar. Estaba enfadado por perder, pero no con Shara. Era una rabia nueva, limpia, sin ganas de destruir nada: solo de volver a intentarlo mejor."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "…Otra vez, cuando quieras."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Cuando aprendas a no bajar la guardia."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Entonces enséñame. Pero sin polvo en la faja."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Trato hecho."
        },
        {
          "speaker": "Narración",
          "text": "Entre el público, sin aplaudir, el escuadrón de Glacier los observaba. No atacó: había demasiada gente, Genbu estaba presente y Zargon todavía quería confirmar quiénes eran antes de informar a Glacier."
        },
        {
          "art": "bruk",
          "speaker": "Bruk",
          "text": "Podría aplastar el tatami con los cuatro encima."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Y perderíamos las respuestas entre los escombros. No."
        },
        {
          "art": "vex",
          "speaker": "Vex",
          "text": "Shion ha aprendido a no morder. Qué aburrido."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "La chica pelea como si llevara años conteniendo fuerza."
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "Y Shion casi pierde el control dos veces."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Informamos. Y seguimos esperando."
        },
        {
          "speaker": "Narración",
          "text": "Los cuatro salieron entre aplausos que no podían quedarse a escuchar. Shara llevaba la victoria guardada bajo la misma ropa que tapaba su cola; Shion cargaba las bolsas de todos sin que nadie se lo pidiera, y eso, para Genbu, valía casi como otro trofeo."
        }
      ]
    }
  ],
  "16": [
    {
      "title": "Aventuras que llevan a Glacier",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Después del torneo vuelven con Genbu, pero ya no solo entrenan: en la costa y en los pueblos empiezan a aparecer restos de tecnología imperial. Siguiendo esas marcas, salen a buscar de dónde viene el rastro de Glacier."
        },
        {
          "speaker": "Narración",
          "text": "Vuelven a la isla en barca tras el torneo y descansan unos días. Solo cuando Genbu les manda a revisar la costa empiezan a aparecer los restos imperiales que convierten el entrenamiento en búsqueda."
        },
        {
          "speaker": "Narración",
          "text": "Después del torneo, el viaje de vuelta no fue un regreso: fue una cuerda que se iba tensando. Cada salida con Genbu, cada resto de tecnología en la costa, cada contrabandista que huía antes de responder, tiraba de ellos hacia el imperio sin que lo hubieran elegido."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Mirad el suelo antes que el horizonte. Las pistas grandes suelen empezar como marcas pequeñas."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Todo lo que encontramos tiene algo del imperio."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "O nos están cazando o estamos siguiendo su rastro sin darnos cuenta."
        },
        {
          "speaker": "Narración",
          "text": "Primero fue un fragmento de metal en la orilla, con el símbolo limado igual que en la trampa del animal gigante. Después, el envoltorio del polvo cegador. Después, las armas de los bandidos del desierto y la chatarra de la ciudad. Piezas sueltas que, juntas, empezaban a dibujar una mano."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "No son casualidades. Es una red."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Glacier deja marca donde pasa. Quiere que se sepa quién manda."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Hablas como si lo conocieras."
        },
        {
          "speaker": "Narración",
          "text": "Shion se calló. Shara lo notó. Llevaban suficiente tiempo juntos para que ese silencio pesara más que antes, porque ya no era la reserva de un desconocido: era la de alguien a quien ella le había enseñado su cola y su confianza."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Algún día tendrás que contármelo."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Algún día."
        },
        {
          "speaker": "Narración",
          "text": "En una salida al interior encontraron una baliza enterrada, fría e inerte bajo raíces y tierra vieja. No la tocaron. Genbu les hizo marcar el lugar en la memoria y alejarse sin tocarla, porque hay objetos que no necesitan estar encendidos para estar esperando."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Si lleva años ahí, el imperio pasó por aquí mucho antes que nosotros."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "O alguien la enterró para que pareciera abandonada."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Las dos cosas pueden ser verdad. Por eso no se pisa una trampa para comprobar si muerde."
        },
        {
          "speaker": "Narración",
          "text": "Días después, unos soldados imperiales de paso reconocieron en un resto de chatarra el símbolo de la nave de Shion. No hubo combate: hubo una mirada demasiado larga, una mano que se detuvo y cuatro chavales que aprendieron a desaparecer entre la gente manteniendo el ki tan bajo como Genbu les había enseñado."
        },
        {
          "art": "mira",
          "speaker": "Mira",
          "text": "No siento picos. Se han vuelto cuidadosos."
        },
        {
          "art": "vex",
          "speaker": "Vex",
          "text": "Cuidadosos y aburridos. El torneo los ha domesticado."
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "No. El torneo nos los ha enseñado. La chica contiene fuerza desde hace años; Shion conoce nuestros símbolos demasiado bien."
        },
        {
          "art": "bruk",
          "speaker": "Bruk",
          "text": "¿Y esperamos otra vez?"
        },
        {
          "art": "zargon",
          "speaker": "Zargon",
          "text": "Esperamos a que el rastro que siguen los acerque a nosotros. Glacier quiere respuestas antes que cadáveres."
        },
        {
          "speaker": "Narración",
          "text": "El escuadrón no podía seguirlos cuando se mantenían ocultos y tranquilos, pero el contrabando sí dejaba migas: rutas de caravanas asaltadas, metal vendido como chatarra, polvo que cegaba, armas que no debían estar en manos de bandidos. Cada aventura dejaba una pista y cada pista apuntaba en la misma dirección."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "He dibujado los lugares. Trampa, torneo local, desierto, ciudad, baliza."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Si unes los puntos, no sale un círculo. Sale una flecha."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "¿Hacia dónde?"
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Al norte. Hacia donde nadie quiere mirar demasiado tiempo."
        },
        {
          "speaker": "Narración",
          "text": "Shion miró el mapa improvisado y sintió el viejo impulso de huir en dirección contraria, el que Daikon le había grabado en los huesos. Pero ya no era solo el chaval que escapaba de planeta en planeta: había comido en una ciudad, entregado una carta, perdido una final y aprendido a quedarse."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Si seguimos huyendo, el imperio seguirá vendiendo sus restos en cada pueblo."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "¿Eso es lo que quieres? ¿Ir hacia la flecha?"
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Quiero que dejen de cazaros por mi culpa."
        },
        {
          "art": "ryo",
          "speaker": "Ryo",
          "text": "Nos cazan a los cuatro. No te quedes con toda la culpa, que también es una forma de competir."
        },
        {
          "art": "akira",
          "speaker": "Akira",
          "text": "Y si vamos, vamos juntos. Nada de héroes solitarios con la guardia baja."
        },
        {
          "speaker": "Narración",
          "text": "Aquella noche, a solas con Shara frente al mar, Shion estuvo a punto de contarle lo que sospechaba de ella y lo que sabía de sí mismo. Las palabras le llegaron hasta la garganta y se quedaron allí, temerosas de que nombrar el peligro lo llamara."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "No te voy a obligar. Pero no me protejas dejándome fuera."
        },
        {
          "art": "shion",
          "speaker": "Shion",
          "text": "Si te lo cuento mal, puedo ponerte en peligro."
        },
        {
          "art": "shara",
          "speaker": "Shara",
          "text": "Ya estoy en peligro, Shion. Solo quiero saber por qué."
        },
        {
          "speaker": "Narración",
          "text": "No hubo respuesta todavía. Hubo algo casi tan importante: Shion no se marchó, Shara no se enfadó hasta romper lo construido y los dos se quedaron mirando la misma oscuridad, como si compartirla ya fuera una forma de empezar a vencerla."
        },
        {
          "art": "genbu",
          "speaker": "Genbu",
          "text": "Mañana decidiremos el camino. Hoy dormid. Incluso la tortuga llega lejos porque no gasta la noche en temer al amanecer."
        },
        {
          "speaker": "Narración",
          "text": "Al amanecer deciden: seguirán la flecha hacia el norte, a pie y con el ki bajo, de pueblo en pueblo. Genbu se queda en la isla guardando la señal y esperando noticias; Ren, en el dojo, no sabrá el destino exacto para que nadie pueda sacárselo."
        },
        {
          "speaker": "Genbu",
          "text": "Tres días de camino si no os desviáis. Dormid donde os dejen, preguntad por metal imperial y no toquéis ninguna baliza: si el rastro es una trampa, que se cierre lejos de casa.",
          "art": "genbu"
        },
        {
          "speaker": "Narración",
          "text": "El viaje dura días: costa, interior, pueblos donde el metal imperial se vende como chatarra y caminos cada vez más fríos. Cada marca confirma la flecha de Ryo y cada noche duermen más lejos de la isla."
        },
        {
          "speaker": "Narración",
          "text": "Lejos de la isla, el escuadrón esperaba sin prisa, y más lejos aún Glacier recibía informes que empezaban a parecerse a una confirmación. Los chavales creían seguir el rastro del imperio. El imperio, paciente, dejaba que el rastro los siguiera a ellos."
        }
      ]
    }
  ],
  "17": [
    {
      "title": "La señal",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Al tercer día, siguiendo las marcas de metal y el frío que baja del norte, llegan a una explanada de polvo donde el suelo suena a hueco. Bajo la tierra hay una base imperial dormida: puertas abiertas, sin guardias a la vista y el símbolo de Glacier en cada pared. No han llegado en nave ni por casualidad: les ha traído la flecha, paso a paso."
        },
        {
          "speaker": "Narración",
          "text": "La base imperial duerme bajo el polvo, como una bestia que fingiera estar muerta. Puertas abiertas, pasillos vacíos, el símbolo de Glacier mirándolos desde cada pared."
        },
        {
          "speaker": "Akira",
          "text": "No hay nadie. Ni guardias, ni naves, ni una sola luz encendida.",
          "art": "akira"
        },
        {
          "speaker": "Ryo",
          "text": "Eso no es abandono. Es una invitación.",
          "art": "ryo"
        },
        {
          "speaker": "Shara",
          "text": "O una tumba que todavía no han cerrado.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shion avanza el primero, como avanzó siempre: antes de saber si hay suelo. Su mano roza un panel cubierto de ceniza y, bajo la ceniza, algo despierta."
        },
        {
          "speaker": "Narración",
          "text": "Una luz roja. Un pulso. Otro. La baliza no grita: llama. Y lo hace con la paciencia de quien llevaba años esperando una mano concreta."
        },
        {
          "speaker": "Shion",
          "text": "No he tocado nada.",
          "art": "shion"
        },
        {
          "speaker": "Akira",
          "text": "Has tocado exactamente lo que no había que tocar.",
          "art": "akira"
        },
        {
          "speaker": "Mira",
          "text": "Señor, han tocado la baliza de la base norte.",
          "art": "mira"
        },
        {
          "speaker": "Glacier",
          "text": "¿Los cuatro?",
          "art": "glacier"
        },
        {
          "speaker": "Mira",
          "text": "Los cuatro. Juntos, como siempre que creen que nadie los mira.",
          "art": "mira"
        },
        {
          "speaker": "Glacier",
          "text": "Entonces dejad que sigan el rastro. Quiero ver hasta dónde llegan creyendo que me han encontrado ellos.",
          "art": "glacier"
        },
        {
          "speaker": "Zargon",
          "text": "¿Abrimos el camino, señor?",
          "art": "zargon"
        },
        {
          "speaker": "Glacier",
          "text": "Abridlo lo justo. Una presa que se cree cazadora corre más deprisa hacia la jaula.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "En la base, las luces vuelven una a una, no para alumbrar: para señalar. Cada pasillo encendido es una frase; cada pasillo oscuro, una puerta que se les cierra sin un sonido."
        },
        {
          "speaker": "Shara",
          "text": "Nos están guiando.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Pues que nos guíen hasta ellos.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Eso es lo que quiere Glacier, Shion. Que llegues tú solo, aunque vengamos cuatro.",
          "art": "shara"
        },
        {
          "speaker": "Ryo",
          "text": "Ren y Genbu no saben dónde estamos.",
          "art": "ryo"
        },
        {
          "speaker": "Akira",
          "text": "Y no hay forma rápida de avisarlos. La señal sale, pero no entra nada nuestro.",
          "art": "akira"
        },
        {
          "speaker": "Narración",
          "text": "Comprenden la trampa cuando ya están dentro de ella. No es cobardía quedarse: es que cada salida que prueban devuelve el mismo eco, y el eco lleva el nombre de Glacier."
        },
        {
          "speaker": "Vex",
          "text": "Vaya. Shion, el que muerde ha traído a sus amigos a cenar.",
          "art": "vex"
        },
        {
          "speaker": "Shion",
          "text": "Sal y repítelo.",
          "art": "shion"
        },
        {
          "speaker": "Vex",
          "text": "¿Para qué? Ya estás donde queríamos. Solo falta ver cuánto has crecido.",
          "art": "vex"
        },
        {
          "speaker": "Narración",
          "text": "El suelo se parte en compuertas y el equipo se rompe en pedazos, como se rompe una cuerda tirando de los dos extremos. No buscan matarlos todavía: buscan medirlos."
        },
        {
          "speaker": "Bruk",
          "text": "Vosotros dos. Los humanos. A ver si el maestro os enseñó algo más que a caer con estilo.",
          "art": "bruk"
        },
        {
          "speaker": "Ryo",
          "text": "Akira, a mi izquierda. Como en la isla.",
          "art": "ryo"
        },
        {
          "speaker": "Akira",
          "text": "Como en la isla, pero sin caparazones y con un gigante delante. Perfecto.",
          "art": "akira"
        },
        {
          "speaker": "Zargon",
          "text": "Shara. La que pelea conteniendo fuerza. Hoy no hay público al que engañar.",
          "art": "zargon"
        },
        {
          "speaker": "Shara",
          "text": "Nunca contuve fuerza por el público.",
          "art": "shara"
        },
        {
          "speaker": "Zargon",
          "text": "No. La contenías por ti misma. Qué desperdicio tan elegante.",
          "art": "zargon"
        },
        {
          "speaker": "Mira",
          "text": "Su ki sube cuando protege a los otros. Cuando pelea solo para ella, se apaga. Interesante.",
          "art": "mira"
        },
        {
          "speaker": "Shara",
          "text": "Deja de mirarme como si fuera un informe.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shion pelea contra la velocidad de Vex y contra su propia prisa; Shara, contra la calma cruel de Zargon; Ryo y Akira, contra una montaña que se mueve. Cada uno oye a los demás a través de las paredes, y eso, más que los golpes, les impide rendirse."
        },
        {
          "speaker": "Vex",
          "text": "Antes pegabas primero y pensabas después.",
          "art": "vex"
        },
        {
          "speaker": "Shion",
          "text": "Antes no tenía a nadie detrás.",
          "art": "shion"
        },
        {
          "speaker": "Vex",
          "text": "Uy. Eso ha sonado casi humano.",
          "art": "vex"
        },
        {
          "speaker": "Narración",
          "text": "Pasan. No vencen: pasan, que es otra cosa. Sangrando, con el ki temblando como una vela, se reencuentran en el pasillo central apoyándose unos en otros sin pedir permiso."
        },
        {
          "speaker": "Ryo",
          "text": "Estamos cansados. Que era el plan, supongo.",
          "art": "ryo"
        },
        {
          "speaker": "Zargon",
          "text": "Señor, han superado la prueba. Heridos, agotados… y juntos.",
          "art": "zargon"
        },
        {
          "speaker": "Glacier",
          "text": "Retiraos. Lo que queda de ellos quiero verlo yo.",
          "art": "glacier"
        },
        {
          "speaker": "Bruk",
          "text": "¿Los dejamos pasar?",
          "art": "bruk"
        },
        {
          "speaker": "Narración",
          "text": "El escuadrón se retira por orden de Glacier, en orden, sin prisa y sin derrota: ya ha hecho el trabajo de dejarlos heridos y cansados. Al fondo, una puerta empieza a abrirse sola."
        },
        {
          "speaker": "Shara",
          "text": "Shion… pase lo que pase ahí dentro, no corras solo.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Ya no sé correr solo.",
          "art": "shion"
        }
      ]
    }
  ],
  "18": [
    {
      "title": "Daikon prisionero",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Dentro de la base, tras pelear con el escuadrón, una puerta se abre sola al fondo. Shion la cruza esperando a Glacier y encuentra algo peor y mejor a la vez: una celda."
        },
        {
          "speaker": "Narración",
          "text": "Tras la puerta no espera un trono. Espera una celda, y dentro de la celda, un hombre que la oscuridad ha ido deshaciendo a tiras: ropa de vagabundo, barba sucia, manos que tiemblan al apoyarse en la pared."
        },
        {
          "speaker": "Shion",
          "text": "Padre…",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "Shion se queda quieto. Lleva años imaginando este momento en planetas sin nombre, y ahora que lo tiene delante no sabe si acercarse, si pedir perdón por haber huido o si huir otra vez de lo que siente."
        },
        {
          "speaker": "Daikon",
          "text": "Has crecido.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Shion",
          "text": "Pensé que habías muerto.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Glacier no me dejó ese lujo.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Shion",
          "text": "Te empujé… no, me empujaste a la nave. La puerta se cerró y yo golpeé hasta…",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Golpeaste. Lo sé. Aquí dentro se aprende a oír lo que ya pasó.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Akira",
          "text": "¿Él es…?",
          "art": "akira"
        },
        {
          "speaker": "Ryo",
          "text": "Su padre. El que se quedó atrás.",
          "art": "ryo"
        },
        {
          "speaker": "Narración",
          "text": "Daikon se levanta como se levanta un árbol viejo: crujiendo, pero de pie. Glacier lo ha mantenido vivo durante años como cebo y como castigo; cada vez que Shion escapaba, Daikon pagaba por ello."
        },
        {
          "speaker": "Daikon",
          "text": "Me dejaba vivo para que un día volvieras a buscarme. Y para que, si no volvías, yo supiera que habías aprendido a no volver.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Shion",
          "text": "Volví sin saber que estabas.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Volviste. Eso basta para fastidiarle el plan.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Narración",
          "text": "Entonces Daikon mira a Shara. No sabe su nombre; solo ve su cola, que allí dentro ella ya no intenta ocultar. Ryo y Akira la ven también por primera vez, y ninguno de los dos dice nada: hay verdades que primero se miran sin palabras."
        },
        {
          "speaker": "Daikon",
          "text": "Tú eres la de la otra cápsula.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Shara",
          "text": "Me llamo Shara. ¿Qué otra cápsula?",
          "art": "shara"
        },
        {
          "speaker": "Daikon",
          "text": "La que salió sola el día que Glacier exterminó a los saiyans.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Ryo",
          "text": "¿Saiyan?",
          "art": "ryo"
        },
        {
          "speaker": "Daikon",
          "text": "Shion y Shara son saiyans. Los últimos que quedan, que yo sepa.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Akira",
          "text": "¿Los últimos de qué? ¿De un pueblo? ¿De un país?",
          "art": "akira"
        },
        {
          "speaker": "Daikon",
          "text": "De un planeta. Éramos conquistadores: tomábamos mundos para imperios como el de Glacier, y cobrábamos por dejarlos de rodillas.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Shara",
          "text": "Yo no he conquistado nada.",
          "art": "shara"
        },
        {
          "speaker": "Daikon",
          "text": "No. A ti te enviaron sola a la Tierra ese mismo día, sin padres, sin nombre que defender y sin nadie que te despidiera. Lo que hayas sido aquí, lo has sido tú.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Daikon",
          "text": "Glacier decidió que los saiyans ya no le servíamos. Un conquistador que cobra hoy puede conquistar mañana al que le paga. Así que nos exterminó.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Shion",
          "text": "Yo saqué… él me sacó a mí. Huimos de planeta en planeta. Entrenar, bajar el ki, no quedarse. Esa fue mi infancia.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "¿Lo sabías? Lo mío.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shara mira a Shion y lo no dicho entre los dos pesa más que la celda. No es rabia todavía: es el hueco donde debería haber estado una conversación."
        },
        {
          "speaker": "Shion",
          "text": "Sospechaba. Desde que te vi ajustarte la ropa para taparte la cola. No estaba seguro.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Podías haberme preguntado.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Tenía miedo de que, si lo decía en voz alta, Glacier te encontrara a ti también. Como me encontró a mí.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Me encontró igual. Y me entero por un prisionero, delante de todos, el día que quizá muramos.",
          "art": "shara"
        },
        {
          "speaker": "Akira",
          "text": "¿Y Ren? ¿Ren lo sabía?",
          "art": "akira"
        },
        {
          "speaker": "Shara",
          "text": "Ren sabía que no llegué como los demás. Me encontró, me crió, me enseñó a pelear… y nunca me contó de dónde venía.",
          "art": "shara"
        },
        {
          "speaker": "Ryo",
          "text": "Te protegió callando.",
          "art": "ryo"
        },
        {
          "speaker": "Shara",
          "text": "O me dejó sola con la pregunta. Las dos cosas pueden ser verdad, Ryo.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Nadie defiende a Ren del todo y nadie lo condena del todo. Su callar fue un techo y también una puerta cerrada; Shara lo entiende y le duele entenderlo, que es la forma adulta de doler."
        },
        {
          "speaker": "Daikon",
          "text": "No lo juzgues hoy. Glacier cuenta con que peleéis entre vosotros antes de pelear con él.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Shara",
          "text": "No voy a perdonar a nadie hoy. Ni a Ren, ni a ti, Shion. Pero voy a pelear a vuestro lado. Eso también es verdad.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Me vale. Después, si hay después, me lo echas en cara todo.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Cuenta con ello.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "La verdad llega tarde y duele, pero llega antes de enfrentarse a Glacier. Y en esa base que huele a hielo y a encierro, dos saiyans se miran por fin sin ocultarse la cola ni el pasado."
        }
      ]
    }
  ],
  "19": [
    {
      "title": "Glacier se ríe",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Con Daikon libre de la celda pero sin fuerzas, el grupo intenta salir de la base. No llegan lejos: Glacier, que les dejó entrar y pelear, por fin baja a verlos en persona."
        },
        {
          "speaker": "Narración",
          "text": "La risa llega antes que Glacier, baja y limpia, como el crujido de un lago helado bajo un pie que sabe exactamente dónde pisa."
        },
        {
          "speaker": "Glacier",
          "text": "Qué escena. El hijo que huyó, la cría que creció oculta, dos humanos que creen que entrenar basta… y el padre, de pie por fin. Casi me emociono.",
          "art": "glacier"
        },
        {
          "speaker": "Shara",
          "text": "No me oculté. Me criaron aquí.",
          "art": "shara"
        },
        {
          "speaker": "Glacier",
          "text": "Te criaron ignorando lo que eras. Qué tierno. La Tierra te puso un nombre, un maestro y una cola que tapar.",
          "art": "glacier"
        },
        {
          "speaker": "Ryo",
          "text": "Shara no necesita que le digas quién es.",
          "art": "ryo"
        },
        {
          "speaker": "Glacier",
          "text": "¿No? Lleva toda la vida preguntándolo sin atreverse a decirlo.",
          "art": "glacier"
        },
        {
          "speaker": "Akira",
          "text": "Y tú llevas toda la vida respondiendo con exterminios. Cada uno tiene su talento.",
          "art": "akira"
        },
        {
          "speaker": "Narración",
          "text": "Glacier sonríe, y su sonrisa es peor que un grito: es la de quien ya ha hecho esto antes y ha venido a repetirlo despacio."
        },
        {
          "speaker": "Glacier",
          "text": "Entonces verás cómo extermino la Tierra igual que exterminé a los saiyans. Despacio. Para que entiendas de dónde vienes.",
          "art": "glacier"
        },
        {
          "speaker": "Shara",
          "text": "Vengo de un dojo. De un maestro que me enseñó la guardia. De estos dos idiotas que llevan años perdiendo contra mí.",
          "art": "shara"
        },
        {
          "speaker": "Ryo",
          "text": "Eh.",
          "art": "ryo"
        },
        {
          "speaker": "Akira",
          "text": "Déjala. Hoy tiene derecho.",
          "art": "akira"
        },
        {
          "speaker": "Glacier",
          "text": "Palabras de humana.",
          "art": "glacier"
        },
        {
          "speaker": "Shara",
          "text": "Palabras mías. Elige mejor tus insultos.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "No vas a tocar este planeta.",
          "art": "shion"
        },
        {
          "speaker": "Glacier",
          "text": "¿El conquistador protegiendo un mundo? La Tierra te ha ablandado, Shion.",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "Me ha enseñado cosas que tú no entiendes. Comer sin huir. Perder un torneo y pedir la revancha. Quedarme.",
          "art": "shion"
        },
        {
          "speaker": "Glacier",
          "text": "Quedarte es lo que hacen los que van a morir en un sitio concreto.",
          "art": "glacier"
        },
        {
          "speaker": "Daikon",
          "text": "Glacier. Me tuviste años en una celda para este momento. Mírame a mí si quieres regodearte.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Glacier",
          "text": "Ya te miré años, Daikon. Ahora quiero ver qué hiciste con el tiempo que te robé: un saiyan que protege, una saiyan que no sabía serlo…",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "Se detiene, saboreando la frase, porque Glacier nunca mata sin antes convertir la muerte en lección para los que quedan."
        },
        {
          "speaker": "Glacier",
          "text": "Los saiyans conquistaban planetas para quien pagara. Yo les enseñé a estar debajo. Y vosotros dos sois la última página de esa lección.",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "Somos saiyans, sí. Pero no somos tuyos.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Y la Tierra no es un planeta más de tu lista.",
          "art": "shara"
        },
        {
          "speaker": "Glacier",
          "text": "Todo planeta es una lista hasta que se apaga.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "El frío baja por la sala y les muerde las heridas del escuadrón. Están cansados, están dolidos, están enteros de una verdad que no han tenido tiempo de digerir. Glacier lo sabe. Por eso se ríe."
        },
        {
          "speaker": "Ryo",
          "text": "Shara marca el ritmo. Como siempre.",
          "art": "ryo"
        },
        {
          "speaker": "Akira",
          "text": "Yo cubro tu izquierda. Tú marcas el ritmo y yo entro cuando digas.",
          "art": "akira"
        },
        {
          "speaker": "Shara",
          "text": "Shion, cuando cree el hueco, entra. Sin bajar la guardia.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Cuando aprenda, me lo recuerdas. Hoy no me dejes solo ahí dentro.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Nunca estuviste solo. Solo tardaste en enterarte.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Cuatro chavales se colocan frente al exterminador de un planeta, y Daikon, que no puede pelear, se queda de pie tras ellos: prisionero todavía, padre por fin."
        },
        {
          "speaker": "Glacier",
          "text": "Miradlos. Heridos por mi escuadrón, enteros de una verdad que les quema, y aun así en formación. Casi da pena apagarlos.",
          "art": "glacier"
        },
        {
          "speaker": "Daikon",
          "text": "No te dio pena un planeta, Glacier. No finjas pena por cuatro chavales.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Glacier",
          "text": "Tienes razón. La pena es un lujo de los que pierden.",
          "art": "glacier"
        },
        {
          "speaker": "Shara",
          "text": "Entonces pierde tú el lujo hoy.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Shara… si caigo, saca a mi padre.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Si caes, te levanto. Deja de repartir despedidas, que no eres Ren.",
          "art": "shara"
        },
        {
          "speaker": "Glacier",
          "text": "Venid, entonces. Que la Tierra vea cómo se apaga lo último que queda de vuestro planeta.",
          "art": "glacier"
        }
      ]
    }
  ],
  "20": [
    {
      "title": "Batalla final",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Glacier les cierra la salida y la conversación se acaba. Daikon, demasiado débil para pelear, se queda tras los cuatro mientras Shion, Shara, Ryo y Akira se colocan frente a él."
        },
        {
          "speaker": "Narración",
          "text": "Glacier contra Shion, Shara, Ryo y Akira. Daikon no puede pelear: no tiene fuerzas. Solo puede mirar, como lleva años haciendo desde una celda, y esta vez mirar es también una forma de quedarse."
        },
        {
          "speaker": "Narración",
          "text": "Los cuatro pelean mejor que al principio porque ya se conocen: Shara marca el ritmo, Shion ataca cuando ella crea huecos, Ryo y Akira cubren los flancos y dejan de competir entre ellos."
        },
        {
          "speaker": "Shara",
          "text": "¡Ahora, Shion! ¡Por su derecha!",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "¡Te oigo!",
          "art": "shion"
        },
        {
          "speaker": "Ryo",
          "text": "¡Akira, ciérrale la salida!",
          "art": "ryo"
        },
        {
          "speaker": "Akira",
          "text": "¡Cerrada! ¡Pega tú, que hoy no quiero lucirme!",
          "art": "akira"
        },
        {
          "speaker": "Narración",
          "text": "Y funciona, un instante. El puño de Shion encuentra el hueco que Shara abrió, la patada de Shara castiga el error que Ryo forzó, y Glacier retrocede medio paso. Medio paso que para ellos vale un planeta."
        },
        {
          "speaker": "Glacier",
          "text": "Ah. Equipo. Qué bonito. Qué breve.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "Entonces el frío se vuelve serio. Glacier deja de jugar a la lección y pelea como exterminó a los saiyans: sin odio, sin prisa, sin dejar a nadie un sitio donde refugiarse."
        },
        {
          "speaker": "Shara",
          "text": "¡No os separéis! ¡Si nos separa, nos caza de uno en uno!",
          "art": "shara"
        },
        {
          "speaker": "Glacier",
          "text": "Exactamente así cazaba a los tuyos, niña.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "Un ataque dirigido a Shara, rápido como una sentencia. Ella lo ve tarde porque está cubriendo a Shion. Ryo lo ve a tiempo porque lleva años mirándola pelear."
        },
        {
          "speaker": "Ryo",
          "text": "¡Shara!",
          "art": "ryo"
        },
        {
          "speaker": "Narración",
          "text": "Ryo se interpone porque Shara es su compañera desde antes de saber qué era una saiyan, y hay cosas que el cuerpo decide antes que la cabeza."
        },
        {
          "speaker": "Shara",
          "text": "¡Ryo! ¡No, no, no…!",
          "art": "shara"
        },
        {
          "speaker": "Ryo",
          "text": "Shara… sigue.",
          "art": "ryo"
        },
        {
          "speaker": "Shara",
          "text": "Te dije que no bajaras la guardia, idiota. Te lo dije mil veces.",
          "art": "shara"
        },
        {
          "speaker": "Ryo",
          "text": "La bajé por ti. Cuenta… como guardia, ¿no?",
          "art": "ryo"
        },
        {
          "speaker": "Narración",
          "text": "Ryo muere con la mano todavía alzada, como si aún estuviera cubriendo a alguien. El hueco que deja no es vacío: es un hueco en la formación que nadie sabe rellenar."
        },
        {
          "speaker": "Akira",
          "text": "¡Ryo! ¡Maldita sea, Ryo!",
          "art": "akira"
        },
        {
          "speaker": "Glacier",
          "text": "Un humano menos. ¿Seguimos con la aritmética?",
          "art": "glacier"
        },
        {
          "speaker": "Akira",
          "text": "No era un número. Era el que me ganaba entrenando y me esperaba a la salida.",
          "art": "akira"
        },
        {
          "speaker": "Narración",
          "text": "Akira, herido, hace lo que Genbu les enseñó sin decirlo: aguantar. Se lanza contra la defensa de Glacier sabiendo que no va a atravesarla, para que su cuerpo sea la brecha por la que otros golpeen."
        },
        {
          "speaker": "Akira",
          "text": "¡Shion! ¡Shara! ¡Ahora! ¡No miréis atrás, mirad el hueco!",
          "art": "akira"
        },
        {
          "speaker": "Narración",
          "text": "Consigue abrir una brecha en la defensa de Glacier para que Shion y Shara puedan golpear. El golpe entra. Glacier sangra, sorprendido de sangrar, y por un segundo la Tierra respira."
        },
        {
          "speaker": "Akira",
          "text": "No dejéis que…",
          "art": "akira"
        },
        {
          "speaker": "Narración",
          "text": "Akira cae antes de ver si ha servido de algo. Muere cubriendo a los suyos, porque ya son un equipo, y un equipo es eso, caer abriendo camino."
        },
        {
          "speaker": "Shion",
          "text": "¡Akira!",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "¡Sigue, Shion! ¡Si paramos, han caído para nada!",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Pero Glacier ya se ha rehecho, y su contraataque encuentra a Shara donde Ryo ya no puede interponerse. Ella aguanta el primer golpe por Shion, el segundo por orgullo, y el tercero la deja en el suelo, muy mal herida."
        },
        {
          "speaker": "Shara",
          "text": "Shion… la guardia…",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "¡Shara! ¡Quédate conmigo! ¡Mírame!",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "Shion ve a Ryo y Akira muertos, a Shara en el suelo respirando a tirones y a Daikon prisionero tras él, de pie a duras penas. Todo lo que la Tierra le dio, roto en una sola sala."
        },
        {
          "speaker": "Glacier",
          "text": "Ahí está. Eso sí es un saiyan: rabia y destrucción.",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "No sabes nada de lo que soy ahora.",
          "art": "shion"
        },
        {
          "speaker": "Glacier",
          "text": "Sé lo que fuisteis. Conquistadores. Y sé lo que serás cuando dejes de fingir que este planeta te ha cambiado.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "Shion se levanta despacio entre sus muertos, y el ki que le sube por la espalda no suena a conquista. Suena a duelo."
        }
      ]
    }
  ],
  "21": [
    {
      "title": "Soy un Saiyan",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Ryo y Akira han caído protegiendo a Shara y ella yace malherida. Shion se levanta entre sus muertos y algo que nadie había visto nunca empieza a salirle por el pelo."
        },
        {
          "speaker": "Narración",
          "text": "Primero tiembla el suelo. Después, el aire. El ki de Shion deja de ser una llama y se vuelve presión, como si la sala entera contuviera la respiración a la fuerza."
        },
        {
          "speaker": "Daikon",
          "text": "Shion… hijo, escúchame. No dejes que te lo quite también.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Shion",
          "text": "Me lo ha quitado todo. Ryo. Akira. Shara está…",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "No termina la frase. El duelo no cabe en una frase, así que le sale por el pelo: mechón a mechón, el pelo de Shion se vuelve verde. Su cola también, verde como una señal en mitad del hielo."
        },
        {
          "speaker": "Narración",
          "text": "Sus ojos se quedan blancos, sin pupila que mirar, y sin embargo mira a Glacier como nunca lo ha mirado nadie. Su cuerpo no crece ni se deforma: sigue siendo el chaval de siempre, con el físico normal de un saiyan joven. Lo que cambia no es el tamaño. Es la rabia, que por fin tiene forma."
        },
        {
          "speaker": "Glacier",
          "text": "¿Qué… qué es esto?",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "Soy un Saiyan.",
          "art": "legendario"
        },
        {
          "speaker": "Narración",
          "text": "Nadie ha visto nunca algo así. Ni Daikon, que conquistó mundos; ni Glacier, que exterminó un planeta. No hay cuento, ni nombre, ni leyenda previa que lo explique: está pasando delante de ellos por primera vez."
        },
        {
          "speaker": "Daikon",
          "text": "Shion… eso no lo he visto jamás. Ni en nuestro planeta. Ni en ningún planeta.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Narración",
          "text": "Glacier retrocede, algo que no hacía desde hacía años, y en su cara no hay miedo a morir: hay ofensa. Exterminó a los saiyans y aun así uno le está mirando así, con un color que no existía."
        },
        {
          "speaker": "Glacier",
          "text": "¡Ese pelo! ¡Esa cola! ¡Ese color no existía! ¡Yo exterminé a los saiyans!",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "Lo borraste de un planeta. No de nosotros.",
          "art": "legendario"
        },
        {
          "speaker": "Narración",
          "text": "El ki verde le sube en oleadas y cada oleada le pide lo mismo que le pedía su infancia: conquistar, arrasar, no dejar nada en pie. Shion aprieta los dientes y mira a Shara en el suelo para acordarse de otra cosa."
        },
        {
          "speaker": "Shara",
          "text": "Shion… no te pierdas…",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Estoy aquí. No me voy a ninguna parte. Ni siquiera dentro de mí.",
          "art": "legendario"
        },
        {
          "speaker": "Daikon",
          "text": "Eso, hijo. La rabia es tuya. No eres de la rabia.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Glacier",
          "text": "¡Yo exterminé a los saiyans! ¡Decidí que no quedara ninguno, y mucho menos uno así!",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "Y dejaste a dos vivos.",
          "art": "legendario"
        },
        {
          "speaker": "Narración",
          "text": "Glacier ataca con todo lo que exterminó un planeta, y Shion lo recibe de pie, con los ojos blancos y el pelo verde como una señal en mitad del hielo. El hielo de la sala se raja como un espejo que ya no quiere reflejar a su dueño."
        },
        {
          "speaker": "Glacier",
          "text": "¡Eres un conquistador! ¡Esto es lo que eres! ¡Destruye, como destruían los tuyos!",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "Los míos también murieron protegiendo. Ryo. Akira. Ellos me enseñaron la otra mitad.",
          "art": "legendario"
        },
        {
          "speaker": "Glacier",
          "text": "¡Humanos! ¡Muertos por una saiyan que ni sabía serlo!",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "Muertos por su amiga. Aprende la diferencia antes de morir.",
          "art": "legendario"
        },
        {
          "speaker": "Narración",
          "text": "Glacier concentra su frío en un último ataque, el que apagó plataformas y cápsulas, y lo lanza no contra Shion, sino contra los caídos: sabe dónde duele un saiyan que ha aprendido a quedarse."
        },
        {
          "speaker": "Glacier",
          "text": "¡Defiende cadáveres, saiyan! ¡A ver cuánto aguantas de rodillas!",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "¡No los tocas!",
          "art": "legendario"
        },
        {
          "speaker": "Narración",
          "text": "Shion se interpone con el cuerpo normal de siempre, sin crecer, sin convertirse en monstruo: un chaval de pelo y cola verdes y ojos blancos aguantando el invierno entero para que no caiga sobre sus amigos."
        },
        {
          "speaker": "Narración",
          "text": "El ataque se rompe contra él y el retroceso abre, por fin, el pecho de Glacier. No hay truco ni técnica nueva: hay todo lo que Shion ha perdido empujando en la misma dirección."
        },
        {
          "speaker": "Daikon",
          "text": "Ahora, Shion. Por los saiyans que cayeron… y por los humanos que cayeron hoy.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Shion",
          "text": "Por todos. Y para que no haya un próximo planeta.",
          "art": "legendario"
        },
        {
          "speaker": "Narración",
          "text": "El golpe final no es conquista ni venganza limpia: es un hijo, un amigo y un saiyan poniendo el cuerpo donde Glacier ponía exterminios. La presión verde atraviesa el frío y lo apaga."
        },
        {
          "speaker": "Glacier",
          "text": "No… la Tierra… era solo… un planeta más…",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "Era mi casa.",
          "art": "legendario"
        },
        {
          "speaker": "Narración",
          "text": "Glacier cae. Shion lo ha matado así, transformado en algo sin nombre, y no se queda con su imperio ni planta bandera sobre la base: se desploma junto a Shara, con el pelo volviendo a oscurecerse mechón a mechón."
        },
        {
          "speaker": "Daikon",
          "text": "Shion… lo has hecho. Y sigues siendo tú. Gracias por seguir siendo tú.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Narración",
          "text": "En el suelo, entre el hielo roto, Shion busca la mano de Shara a ciegas y la encuentra tibia. Todavía tibia. Y eso, después de todo, es lo único que le permite cerrar los ojos."
        }
      ]
    }
  ],
  "22": [
    {
      "title": "Epílogo Saga 1",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Glacier ha caído y Shion se desploma junto a Shara. Lejos de allí, Ren y Genbu siguen el rastro de la baliza de la base hasta encontrar, por fin, a los suyos."
        },
        {
          "speaker": "Narración",
          "text": "Ren y Genbu llegan tarde, siguiendo el rastro de la baliza. La señal que fue una trampa se convierte, al final, en el hilo que los trae hasta los suyos."
        },
        {
          "speaker": "Ren",
          "text": "Shara…",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Encuentran la base destruida, a Daikon vivo pero débil, a Shara muy mal herida, a Shion inconsciente… y a Ryo y Akira muertos. Hay llegadas que son una forma de duelo."
        },
        {
          "speaker": "Genbu",
          "text": "No digas nada todavía, Ren. Primero, los vivos. Después, los nombres.",
          "art": "genbu"
        },
        {
          "speaker": "Narración",
          "text": "Genbu se encarga de Ryo y Akira sin discursos, con un cuidado que pesa más que las palabras. Les cierra los ojos, les ordena las manos, los trata como alumnos hasta el final, porque un maestro no deja de serlo cuando el alumno ya no puede oírlo."
        },
        {
          "speaker": "Genbu",
          "text": "Ryo. Akira. Aguantasteis. Eso os pedí en la isla, y eso hicisteis.",
          "art": "genbu"
        },
        {
          "speaker": "Ren",
          "text": "Llegué tarde. Otra vez llegué tarde y callando.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Ren se queda junto a Shara sin saber todavía cómo explicarle todo lo que calló. Le sostiene la mano como cuando era pequeña y no le escondía la cola, y ese gesto dice lo que su silencio nunca supo decir."
        },
        {
          "speaker": "Shara",
          "text": "Ren… ya sé lo de la cápsula.",
          "art": "shara"
        },
        {
          "speaker": "Ren",
          "text": "Shara, yo… te encontré y tuve miedo de que, si te lo contaba, te fueras a buscar un cielo que te había dejado sola.",
          "art": "ren"
        },
        {
          "speaker": "Shara",
          "text": "Me quedé igual. Pero me quedé sin saber.",
          "art": "shara"
        },
        {
          "speaker": "Ren",
          "text": "Lo sé. Y lo siento. No hoy para que me perdones: hoy para que lo oigas por fin de mí.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Shara no perdona todavía. Está demasiado herida para perdonar y demasiado viva para odiar. Aprieta la mano de Ren, que es su manera de decir: después. Si hay después, hablamos."
        },
        {
          "speaker": "Narración",
          "text": "Daikon mira al hombre que ha llegado con Genbu. No le conoce de nada: años de celda no le han dejado conocer a nadie de esta Tierra."
        },
        {
          "speaker": "Daikon",
          "text": "¿Quién eres tú?",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Shara",
          "text": "Ren. Me crió él, Daikon. Es mi maestro.",
          "art": "shara"
        },
        {
          "speaker": "Ren",
          "text": "Ren, del dojo. ¿Y tú?",
          "art": "ren"
        },
        {
          "speaker": "Daikon",
          "text": "Daikon. Padre de Shion. Estuve prisionero de Glacier desde que le empujé a esa nave.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Ren",
          "text": "Entonces eres el que se quedó atrás por él. Shion nunca me habló de ti; ahora entiendo por qué.",
          "art": "ren"
        },
        {
          "speaker": "Daikon",
          "text": "Los dos callamos lo que protegíamos. Mira dónde nos ha traído callar.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Ren",
          "text": "Nos ha traído a ellos vivos. Y a dos que no.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Daikon sobrevive, aunque tardará en recuperar fuerzas. Se sienta junto a Shion como no pudo sentarse en años de huida: sin entrenarlo, sin decirle «otra vez», solo mirándolo dormir."
        },
        {
          "speaker": "Shion",
          "text": "¿Shara…?",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Aquí. Muy herida, pero aquí. No te libras de la revancha.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Tu pelo… no. El mío. ¿Era verde?",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Shion… tu pelo era verde. Y tu cola. Y tus ojos, blancos. Dabas miedo y eras tú.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Ya no.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Ya no. Pero lo fuiste cuando hizo falta.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Nadie habla de victoria. La palabra victoria, con Ryo y Akira tendidos a pocos pasos, sonaría a insulto, y hasta Genbu, que siempre encuentra la frase, elige callar."
        },
        {
          "speaker": "Ren",
          "text": "Ryo quería ganarle a Shara una sola vez. Akira quería que Ryo dejara de tomárselo tan en serio. Se fueron siendo exactamente quienes eran.",
          "art": "ren"
        },
        {
          "speaker": "Genbu",
          "text": "Se fueron cubriendo a los suyos. En mi isla eso se llama aprobar.",
          "art": "genbu"
        },
        {
          "speaker": "Shara",
          "text": "No quiero que aprueben muertos, maestro.",
          "art": "shara"
        },
        {
          "speaker": "Genbu",
          "text": "Ni yo, Shara. Por eso lo digo bajito.",
          "art": "genbu"
        },
        {
          "speaker": "Daikon",
          "text": "Yo perdí un planeta y no supe llorarlo. Llorad vosotros a los vuestros como se merecen: con nombre, uno a uno.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Shion",
          "text": "Ryo. Akira. Gracias por quedaros. Yo tardé años en aprender eso.",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "Fuera, la Tierra sigue girando como si nada, con sus mercados llenos de voces y sus pueblos que no saben que estuvieron a punto de apagarse. Dentro, cuatro nombres pesan sobre dos supervivientes y un prisionero libre."
        },
        {
          "speaker": "Genbu",
          "text": "Lo que hizo Shion no tenía nombre cuando pasó. Si la gente necesita llamarlo de alguna manera, que lo llamen Super Saiyan Legendario: la leyenda no existía antes de él, la ha creado él al transformarse.",
          "art": "genbu"
        },
        {
          "speaker": "Daikon",
          "text": "Glacier ha muerto, pero su imperio tenía muchas razas sirviéndole. Alguien querrá venganza. Y alguien querrá usar lo que Shion hizo aquí, tenga el nombre que tenga.",
          "art": "daikon-vagabundo"
        },
        {
          "speaker": "Genbu",
          "text": "Entonces que nos encuentren entrenando. Y de luto, que también es una forma de entrenar.",
          "art": "genbu"
        },
        {
          "speaker": "Ren",
          "text": "Ryo y Akira vuelven a casa. A mi dojo. Como alumnos, como hijos de esta casa.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Shion mira la Tierra que casi pierde. Ya no es solo el chaval que huía ni el conquistador que Daikon intentó mantener vivo. Tampoco es un héroe hecho."
        },
        {
          "speaker": "Narración",
          "text": "Es un saiyan que ha empezado a humanizarse, que ha perdido a dos amigos por defender su nuevo hogar, y que aprende, tarde y a golpes, que quedarse también duele. Pero se queda."
        }
      ]
    }
  ]
};
