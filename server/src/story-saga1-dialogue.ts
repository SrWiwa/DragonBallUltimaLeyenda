export interface StoryLine { speaker: string; text: string; note?: string; art?: string; arts?: string[] }
export interface StoryScene { title: string; flashback?: boolean; lines: StoryLine[] }
export const SAGA1_DIALOGUE: Record<number, StoryScene[]> = {
  "1": [
    {
      "title": "Flashback: el exterminio",
      "flashback": true,
      "lines": [
        {
          "speaker": "Narración",
          "text": "Blanco y negro. El planeta saiyan arde en unas zonas y se congela en otras. Las naves de Glacier cubren el cielo; soldados de muchas razas ocupan las plataformas de despegue."
        },
        {
          "speaker": "Glacier",
          "text": "Los saiyan conquistaban planetas para quien pagara. Hoy les toca estar debajo.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "Daikon corre entre ruinas con Shion bebé en brazos. En otra plataforma, una cápsula pequeña despega sola. Dentro va Shara bebé. Nadie la despide."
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
          "speaker": "Narración",
          "text": "Daikon mira por la ventana cómo su planeta se apaga. Shion llora bajo la manta."
        },
        {
          "speaker": "Daikon",
          "text": "Llora ahora. Cuando crezcas, no podrás.",
          "art": "daikon"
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
          "text": "Años después. Planetas remotos, refugios temporales, comida racionada. Daikon entrena a Shion, ya chaval joven, sin quedarse nunca demasiado tiempo en un sitio."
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
          "text": "Somos saiyan.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Somos dos. Y tú todavía haces ruido al moverte. Otra vez.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Shion obedece, enfadado. No ha conocido otra vida: huir, entrenar, esconder su ki y no encariñarse con ningún sitio."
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
          "text": "Tierra. Dojo de Maestro Ren. Shara entrena con Ryo y Akira. Lleva la cola oculta bajo la ropa, como siempre que hay alguien más que Ren. Ryo y Akira llevan años con ella y nunca se la han visto."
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
          "text": "Más tarde, cuando Ryo y Akira ya se han ido, Shara se sienta junto a Ren. Con él no se molesta en esconder la cola."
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
          "speaker": "Narración",
          "text": "Ren cambia de tema. Lo ha hecho siempre. Shara lo nota, pero también sabe que es la única persona que nunca la ha mirado como si fuera rara."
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
          "text": "Planeta remoto. Daikon y Shion cargan provisiones cuando el cielo se llena de naves imperiales. Glacier por fin ha dado con el rastro de la cápsula que decidió seguir."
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
          "text": "Glacier desciende entre hielo y polvo. No tiene prisa."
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
          "speaker": "Narración",
          "text": "Daikon ataca a los soldados que bloquean la nave y abre un hueco. Shion entra porque su padre lo empuja dentro. La puerta se cierra antes de que pueda salir. Entre el humo no se ve si Daikon cae, si lo capturan o si consigue escapar por otro lado."
        },
        {
          "speaker": "Shion",
          "text": "¡Padre!",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "La nave despega. Shion golpea la puerta hasta hacerse daño en las manos. El destino de Daikon queda desconocido."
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
          "text": "La nave cae cerca del dojo de Ren. Shara llega antes que los demás y encuentra a Shion herido entre los restos. No se conocen; ninguno de los dos baja la guardia."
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
          "text": "Shion se levanta apoyándose en la nave. Su cola queda a la vista. Shara se queda mirándola un segundo de más."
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
          "text": "Shara se ajusta la ropa por reflejo para asegurarse de que su propia cola sigue oculta. Shion lo ve. Entiende demasiado rápido y, aun así, duda: si dice algo y se equivoca, puede ponerla en peligro; si Glacier ya la está vigilando, puede condenarla."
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
          "text": "La señal de la nave de Shion ha llegado al imperio. Dos soldados exploradores bajan a comprobarla. Hasta entonces, Shara nunca había dado una señal que Glacier pudiera seguir: su cápsula llegó sola, Ren la recogió sin dejar rastro y ella aprendió a pasar desapercibida."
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
          "text": "Pues nos llevamos las dos.",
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
          "text": "Acaban ganando porque los exploradores no esperaban a Shara. Ren llega al final y ve la cola de Shion. Mira a Shara. Ella aparta la vista."
        },
        {
          "speaker": "Ryo",
          "text": "Maestro, ¿quién es?",
          "art": "ryo"
        },
        {
          "speaker": "Ren",
          "text": "Primero lo curamos. Después preguntamos.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Ren no dice lo que está pensando. Lleva años sabiendo que Shara llegó de una forma imposible; ver a otro chaval con la misma cola le confirma que no fue un caso único, pero sigue sin saber qué son ni quién los busca."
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
          "text": "Shion se queda en el dojo porque está herido y porque fuera lo están buscando, no porque confíe en ellos. Ryo y Akira tampoco confían en él: llevan años entrenando con Ren y de pronto aparece un desconocido más fuerte que ellos."
        },
        {
          "speaker": "Akira",
          "text": "Peleas sin guardia.",
          "art": "akira"
        },
        {
          "speaker": "Shion",
          "text": "Y gano.",
          "art": "shion"
        },
        {
          "speaker": "Ryo",
          "text": "Ganaste con ayuda de Shara.",
          "art": "ryo"
        },
        {
          "speaker": "Shion",
          "text": "¿Quieres comprobar si necesito ayuda contigo?",
          "art": "shion"
        },
        {
          "speaker": "Ren",
          "text": "Nadie se pelea en mi dojo sin que yo lo diga.",
          "art": "ren"
        },
        {
          "speaker": "Shion",
          "text": "No es mi dojo.",
          "art": "shion"
        },
        {
          "speaker": "Ren",
          "text": "No. Y mientras comas y duermas aquí, seguirás mis normas. Si no te gustan, la puerta está ahí.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Shion mira la puerta. Podría irse. También sabe que Glacier encontrará su rastro antes o después. Se sienta a comer sin decir nada."
        },
        {
          "speaker": "Narración",
          "text": "Con los días, la convivencia es tensa. Ryo y Akira compiten con Shion en todo. Shara es la única que no le pregunta de dónde viene, porque odia que se lo pregunten a ella. Una noche, cuando los demás duermen, Shara deja de esconder su cola delante de Shion. No lo hablan. Él tampoco dice nada. Para los dos, eso ya es decir mucho."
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
          "text": "Glacier recibe el informe de los exploradores muertos. Ahora sabe que en la Tierra hay dos chavales con cola y una fuerza que no encaja con los humanos."
        },
        {
          "speaker": "Glacier",
          "text": "Mandad a mi escuadrón.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "Cuatro siempre, de razas distintas del imperio: Zargon, líder elegante y cruel; Bruk, bruto gigante; Vex, rápido y burlón; Mira, capaz de sentir picos de ki a distancia, aunque no puede seguir a alguien que se mantiene oculto y tranquilo."
        },
        {
          "speaker": "Zargon",
          "text": "¿Los quiere vivos, señor?",
          "art": "zargon"
        },
        {
          "speaker": "Glacier",
          "text": "Quiero saber si son los dos que escaparon. Después, muertos.",
          "art": "glacier"
        },
        {
          "speaker": "Mira",
          "text": "Cuando pelean se les nota. Cuando no, se pierden entre los humanos.",
          "art": "mira"
        },
        {
          "speaker": "Bruk",
          "text": "Pues les damos un motivo para pelear.",
          "art": "bruk"
        },
        {
          "speaker": "Vex",
          "text": "Yo me pido al chico. Seguro que muerde.",
          "art": "vex"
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
          "text": "El escuadrón ataca el dojo. Los cuatro chavales aguantan poco: Ryo y Akira tienen técnica humana, Shara todavía se contiene delante de ellos y Shion pelea herido y sin pensar."
        },
        {
          "speaker": "Narración",
          "text": "Ren no vence al escuadrón. Conoce el dojo, usa pasillos estrechos, puertas, humo y el terreno para separarlos y ganar minutos. Sale herido, pero consigue sacar a los chavales por la parte trasera."
        },
        {
          "speaker": "Ren",
          "text": "¡Shara, con Ryo! ¡Akira, no te separes!",
          "art": "ren"
        },
        {
          "speaker": "Shion",
          "text": "¡Yo me quedo!",
          "art": "shion"
        },
        {
          "speaker": "Ren",
          "text": "Tú te vas con ellos. Si te capturan, todo esto no ha servido de nada.",
          "art": "ren"
        },
        {
          "speaker": "Shion",
          "text": "¡No voy a huir otra vez!",
          "art": "shion"
        },
        {
          "speaker": "Ren",
          "text": "Pues aprende a distinguir huir de obedecer una orden.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "Escapan. Ren sobrevive, aunque queda malherido."
        },
        {
          "speaker": "Bruk",
          "text": "El humano nos ha hecho perder el tiempo.",
          "art": "bruk"
        },
        {
          "speaker": "Zargon",
          "text": "Nos ha enseñado algo: los protege. Y sabe más de lo que parece.",
          "art": "zargon"
        },
        {
          "speaker": "Mira",
          "text": "Ya no siento a los chavales.",
          "art": "mira"
        },
        {
          "speaker": "Zargon",
          "text": "Esperaremos a que vuelvan a pelear. Glacier quiere respuestas antes que cadáveres.",
          "art": "zargon"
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
          "text": "Ren no puede protegerlos en el dojo: el escuadrón ya conoce el sitio y él necesita recuperarse. Les habla de Maestro Genbu, de la Escuela Tortuga."
        },
        {
          "speaker": "Ren",
          "text": "Yo os enseñé a pelear. Genbu puede enseñaros a aguantar lo que viene.",
          "art": "ren"
        },
        {
          "speaker": "Shara",
          "text": "¿No vienes con nosotros?",
          "art": "shara"
        },
        {
          "speaker": "Ren",
          "text": "Si me muevo con vosotros, os seguirán por mí. Me quedo, me curo y hago ruido en otra dirección.",
          "art": "ren"
        },
        {
          "speaker": "Akira",
          "text": "¿Y si Genbu no nos acepta?",
          "art": "akira"
        },
        {
          "speaker": "Ren",
          "text": "Entonces tendréis que convencerlo. No acepta alumnos por carta.",
          "art": "ren"
        },
        {
          "speaker": "Ryo",
          "text": "¿Dónde vive?",
          "art": "ryo"
        },
        {
          "speaker": "Ren",
          "text": "Lejos. Y el camino forma parte del entrenamiento.",
          "art": "ren"
        },
        {
          "speaker": "Narración",
          "text": "A Shara le cuesta irse dejando a Ren herido. A Shion le cuesta aceptar que alguien se quede atrás por él otra vez. Ninguno de los dos lo dice."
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
          "text": "Durante el viaje llegan a un pueblo aterrorizado por un animal gigante. Shion quiere matarlo y seguir camino. Shara ve que el animal está herido y que lleva una trampa metálica en la pata."
        },
        {
          "speaker": "Shion",
          "text": "Si lo matamos, el pueblo nos da comida y nos vamos.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Está atrapado. No está atacando por gusto.",
          "art": "shara"
        },
        {
          "speaker": "Ryo",
          "text": "Esa trampa no es de aquí.",
          "art": "ryo"
        },
        {
          "speaker": "Akira",
          "text": "Tiene el mismo símbolo que el equipo de los exploradores.",
          "art": "akira"
        },
        {
          "speaker": "Narración",
          "text": "El imperio ya ha pasado por la zona buscando señales. Quitar la trampa y curar al animal no convierte a Shion en un héroe: lo hace porque Shara se niega a irse y porque matar a un animal herido ya no le parece una victoria. Le molesta darse cuenta."
        },
        {
          "speaker": "Shion",
          "text": "Podría habernos matado.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Y no lo ha hecho. Igual que tú.",
          "art": "shara"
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
          "text": "Sin dinero y con hambre, se apuntan a un torneo local. Ryo y Akira lo toman como una competición seria. Shion y Shara tienen que contenerse para no llamar la atención; Shara, además, sigue ocultando la cola."
        },
        {
          "speaker": "Ryo",
          "text": "Si pierdo contra uno de estos, no vuelvo.",
          "art": "ryo"
        },
        {
          "speaker": "Akira",
          "text": "Volverás. Y te lo recordaré.",
          "art": "akira"
        },
        {
          "speaker": "Narración",
          "text": "Un luchador tramposo esconde polvo cegador en la faja, comprado a contrabandistas que revenden restos del imperio. No trabaja directamente para Glacier. Aun así, la pelea produce un pico de ki que Mira detecta desde lejos."
        },
        {
          "speaker": "Mira",
          "text": "Han peleado. No sé exactamente dónde, pero siguen juntos.",
          "art": "mira"
        },
        {
          "speaker": "Zargon",
          "text": "Bien. Que sigan moviéndose. Cada vez que pelean, nos enseñan un poco más.",
          "art": "zargon"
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
          "text": "Bandidos con armas imperiales de contrabando asaltan caravanas en el desierto. Los chavales los vencen y rescatan a una anciana que conoce una ruta hacia la isla de Genbu. A cambio, les pide llevar una carta a su hijo en la ciudad."
        },
        {
          "speaker": "Anciana",
          "text": "Genbu no recibe a quien llega presumiendo. Recibe a quien llega cansado de verdad.",
          "art": "anciana-carta"
        },
        {
          "speaker": "Shion",
          "text": "Eso no ayuda.",
          "art": "shion"
        },
        {
          "speaker": "Anciana",
          "text": "Ayudará cuando estéis delante de él.",
          "art": "anciana-carta"
        },
        {
          "speaker": "Narración",
          "text": "En la ciudad, Shion ve mercados, familias y gente que no está huyendo ni preparándose para una guerra. No lo entiende del todo. Shara sí: es el mundo que Ren le enseñó a proteger sin explicarle por qué ella era distinta."
        },
        {
          "speaker": "Shara",
          "text": "¿Te gusta?",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Es ruidoso.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Eso no es un no.",
          "art": "shara"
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
          "text": "Llegan a Genbu agotados. El maestro no les enseña técnicas nuevas al principio: tareas, caparazones, equilibrio, hambre, sueño y paciencia."
        },
        {
          "speaker": "Genbu",
          "text": "Queréis ser más fuertes. Primero aprended a no estorbaros entre vosotros.",
          "art": "genbu"
        },
        {
          "speaker": "Shion",
          "text": "Esto no es entrenar.",
          "art": "shion"
        },
        {
          "speaker": "Genbu",
          "text": "Es entrenar lo que te falta. Pegar ya sabes.",
          "art": "genbu"
        },
        {
          "speaker": "Ryo",
          "text": "Akira y yo llevamos años entrenando.",
          "art": "ryo"
        },
        {
          "speaker": "Genbu",
          "text": "Años compitiendo. No es lo mismo.",
          "art": "genbu"
        },
        {
          "speaker": "Narración",
          "text": "Genbu nota que Shion y Shara son distintos, pero no pregunta. Shara agradece que no lo haga. Shion desconfía de que no lo haga. Ryo y Akira empiezan a entender que competir entre ellos no basta contra enemigos de verdad."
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
          "text": "Genbu los lleva a un torneo grande con humanos randoms, sin peso en la historia. Sabe que exponerse tiene riesgo, pero también que los chavales necesitan pelear delante de gente sin perder el control. Usan nombres de alumnos de la Escuela Tortuga y Shara mantiene la cola oculta."
        },
        {
          "speaker": "Narración",
          "text": "Los cuatro avanzan. La final es Shion contra Shara."
        },
        {
          "speaker": "Shara",
          "text": "No te contengas por mí.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "No pensaba hacerlo.",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "Shion tiene más fuerza bruta y pelea como alguien acostumbrado a sobrevivir. Shara lleva años aprendiendo a pelear: mide distancias, castiga errores y no se deja arrastrar. Gana Shara por técnica."
        },
        {
          "speaker": "Akira",
          "text": "Shion pegaba más fuerte.",
          "art": "akira"
        },
        {
          "speaker": "Ryo",
          "text": "Y Shara sabía dónde pegar.",
          "art": "ryo"
        },
        {
          "speaker": "Genbu",
          "text": "Exacto.",
          "art": "genbu"
        },
        {
          "speaker": "Narración",
          "text": "Shion tarda en reaccionar. Está enfadado por perder, pero no con Shara."
        },
        {
          "speaker": "Shion",
          "text": "…Otra vez, cuando quieras.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Cuando aprendas a no bajar la guardia.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Entre el público, el escuadrón los observa. No ataca: hay demasiada gente, Genbu está presente y Zargon todavía quiere confirmar quiénes son antes de informar a Glacier."
        },
        {
          "speaker": "Zargon",
          "text": "La chica pelea como si llevara años escondiendo fuerza.",
          "art": "zargon"
        },
        {
          "speaker": "Mira",
          "text": "Y el chico casi pierde el control dos veces.",
          "art": "mira"
        },
        {
          "speaker": "Zargon",
          "text": "Informamos. Y seguimos esperando.",
          "art": "zargon"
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
          "text": "Después del torneo, el viaje de vuelta y las siguientes salidas con Genbu los acercan sin querer al imperio: restos de tecnología, contrabandistas, una baliza enterrada, soldados que reconocen el símbolo de la nave de Shion. Cada aventura deja una pista y cada pista apunta en la misma dirección."
        },
        {
          "speaker": "Akira",
          "text": "Todo lo que encontramos tiene algo del imperio.",
          "art": "akira"
        },
        {
          "speaker": "Ryo",
          "text": "O nos están cazando o estamos siguiendo su rastro sin darnos cuenta.",
          "art": "ryo"
        },
        {
          "speaker": "Shion",
          "text": "Glacier deja marca donde pasa. Quiere que se sepa quién manda.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Hablas como si lo conocieras.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "Shion se calla. Shara lo nota. Llevan suficiente tiempo juntos para que ese silencio pese más que antes."
        },
        {
          "speaker": "Shara",
          "text": "Algún día tendrás que contármelo.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Algún día.",
          "art": "shion"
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
          "text": "En una base imperial abandonada activan sin querer una baliza. Esta vez Mira no necesita sentir su ki: la señal llega directa al escuadrón y a Glacier."
        },
        {
          "speaker": "Mira",
          "text": "Señor, han tocado la baliza de la base norte.",
          "art": "mira"
        },
        {
          "speaker": "Glacier",
          "text": "Dejad que sigan el rastro. Quiero ver hasta dónde llegan creyendo que me han encontrado ellos.",
          "art": "glacier"
        },
        {
          "speaker": "Narración",
          "text": "Los chavales creen que van tras el escuadrón. En realidad, Glacier les está abriendo el camino hacia su base. Ren y Genbu no están con ellos: la base parecía abandonada y, cuando entienden que es una trampa, ya están dentro y sin forma rápida de avisar."
        },
        {
          "speaker": "Narración",
          "text": "Antes de llegar a Glacier, el escuadrón los separa y los pone a prueba. No es una batalla final contra ellos: Zargon quiere comprobar cuánto han crecido y Glacier quiere verlos llegar agotados. Los chavales consiguen pasar, pero llegan heridos y cansados. El escuadrón se retira por orden de Glacier, que quiere encargarse personalmente."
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
          "text": "En la base encuentran a Daikon. Está prisionero, con aspecto vagabundo, débil y sin fuerzas para pelear. Glacier lo ha mantenido vivo durante años como cebo y como castigo: cada vez que Shion escapaba, Daikon pagaba por ello."
        },
        {
          "speaker": "Shion",
          "text": "Padre…",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "Shion se queda quieto. Lleva años imaginando este momento y ahora no sabe si acercarse o pedir perdón por haber huido."
        },
        {
          "speaker": "Daikon",
          "text": "Has crecido.",
          "art": "daikon"
        },
        {
          "speaker": "Shion",
          "text": "Pensé que habías muerto.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Glacier no me dejó ese lujo.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Daikon mira a Shara. No sabe su nombre; solo ve la cola que ella ya no intenta esconder allí dentro."
        },
        {
          "speaker": "Daikon",
          "text": "Tú eres la de la otra cápsula.",
          "art": "daikon"
        },
        {
          "speaker": "Shara",
          "text": "Me llamo Shara. ¿Qué otra cápsula?",
          "art": "shara"
        },
        {
          "speaker": "Daikon",
          "text": "La que salió sola el día que Glacier exterminó a los saiyan.",
          "art": "daikon"
        },
        {
          "speaker": "Ryo",
          "text": "¿Saiyan?",
          "art": "ryo"
        },
        {
          "speaker": "Daikon",
          "text": "Shion y Shara son saiyan. Los últimos que quedan, que yo sepa. Éramos conquistadores: tomábamos planetas para imperios como el de Glacier. Él decidió que ya no le servíamos y nos exterminó. Yo saqué a Shion y huí de planeta en planeta. A ti, Shara, te enviaron sola a la Tierra ese mismo día.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Shara mira a Shion."
        },
        {
          "speaker": "Shara",
          "text": "¿Lo sabías?",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Sospechaba. No estaba seguro.",
          "art": "shion"
        },
        {
          "speaker": "Shara",
          "text": "Podías haberme preguntado.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Tenía miedo de que, si lo decía en voz alta, Glacier te encontrara a ti también.",
          "art": "shion"
        },
        {
          "speaker": "Akira",
          "text": "¿Y Ren? ¿Ren lo sabía?",
          "art": "akira"
        },
        {
          "speaker": "Shara",
          "text": "Ren sabía que no llegué como los demás. Nunca me contó de dónde venía.",
          "art": "shara"
        },
        {
          "speaker": "Narración",
          "text": "No hay tiempo para resolverlo. Tampoco para perdonar a Ren o a Shion en ese momento. La verdad llega tarde y duele, pero llega antes de la batalla final."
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
          "text": "Glacier aparece. Se ríe de ellos: dos chavales saiyan, dos humanos y un prisionero que apenas puede tenerse en pie."
        },
        {
          "speaker": "Glacier",
          "text": "Qué escena. El hijo que huyó, la cría que se escondió y dos humanos que creen que entrenar basta.",
          "art": "glacier"
        },
        {
          "speaker": "Shara",
          "text": "No me escondí. Me criaron aquí.",
          "art": "shara"
        },
        {
          "speaker": "Glacier",
          "text": "Entonces verás cómo extermino la Tierra igual que exterminé a los saiyan. Despacio. Para que entiendas de dónde vienes.",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "No vas a tocar este planeta.",
          "art": "shion"
        },
        {
          "speaker": "Glacier",
          "text": "¿El conquistador protegiendo un mundo? La Tierra te ha ablandado.",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "Me ha enseñado cosas que tú no entiendes.",
          "art": "shion"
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
          "text": "Glacier contra Shion, Shara, Ryo y Akira. Daikon no puede pelear: no tiene fuerzas. Solo puede mirar, como lleva años haciendo desde una celda."
        },
        {
          "speaker": "Narración",
          "text": "Los cuatro pelean mejor que al principio porque ya se conocen: Shara marca el ritmo, Shion ataca cuando ella crea huecos, Ryo y Akira cubren los flancos y dejan de competir entre ellos. Aun así, Glacier está por encima."
        },
        {
          "speaker": "Narración",
          "text": "Ryo muere interceptando un ataque dirigido a Shara. Akira, herido, consigue abrir una brecha en la defensa de Glacier para que Shion y Shara puedan golpear, pero cae antes de ver si ha servido de algo. No mueren por lucirse ni por competir: mueren porque ya son un equipo y porque conocen a Shara desde hace años."
        },
        {
          "speaker": "Ryo",
          "text": "Shara… sigue.",
          "art": "ryo"
        },
        {
          "speaker": "Akira",
          "text": "No dejéis que…",
          "art": "akira"
        },
        {
          "speaker": "Narración",
          "text": "Shara queda muy mal herida poco después. Shion ve a Ryo y Akira muertos, a Shara en el suelo y a Daikon prisionero. Glacier sigue riéndose."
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
        }
      ]
    }
  ],
  "21": [
    {
      "title": "Super Saiyan Legendario",
      "flashback": false,
      "lines": [
        {
          "speaker": "Narración",
          "text": "El pelo de Shion se vuelve verde. Su cola también. El ki le explota alrededor con una presión que hace retroceder incluso a Glacier."
        },
        {
          "speaker": "Shion",
          "text": "Soy el Super Saiyan Legendario.",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "Es la primera vez que se escucha ese término. Shion no lo ha aprendido de Daikon ni de ningún libro: lo nombra él, en ese momento, como si la rabia le hubiera dado un nombre a lo que es. Es el equivalente al Super Saiyan de la leyenda saiyan, como Broly: pelo y cola verdes, rabia pura."
        },
        {
          "speaker": "Daikon",
          "text": "Shion…",
          "art": "daikon"
        },
        {
          "speaker": "Glacier",
          "text": "¡Yo exterminé a los saiyan!",
          "art": "glacier"
        },
        {
          "speaker": "Shion",
          "text": "Y dejaste a dos vivos.",
          "art": "shion"
        },
        {
          "speaker": "Narración",
          "text": "Shion Super Saiyan Legendario mata a Glacier. No conquista la Tierra ni se queda con su imperio. Cuando Glacier cae, Shion se desploma junto a Shara."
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
          "text": "Ren y Genbu llegan tarde, siguiendo el rastro de la baliza. Encuentran la base destruida, a Daikon vivo pero débil, a Shara muy mal herida, a Shion inconsciente y a Ryo y Akira muertos."
        },
        {
          "speaker": "Narración",
          "text": "Shara sobrevive. Daikon también, aunque tardará en recuperar fuerzas. Ren se queda junto a Shara sin saber todavía cómo explicarle todo lo que calló. Genbu se encarga de Ryo y Akira con un silencio que pesa más que cualquier discurso."
        },
        {
          "speaker": "Shara",
          "text": "Shion… tu pelo era verde.",
          "art": "shara"
        },
        {
          "speaker": "Shion",
          "text": "Ya no.",
          "art": "shion"
        },
        {
          "speaker": "Daikon",
          "text": "Glacier ha muerto, pero su imperio tenía muchas razas sirviéndole. Alguien querrá venganza. Y alguien querrá usar al Legendario.",
          "art": "daikon"
        },
        {
          "speaker": "Narración",
          "text": "Shion mira la Tierra que casi pierde. Ya no es solo el chaval que huía ni el conquistador que Daikon intentó mantener vivo. Tampoco es un héroe hecho. Es un saiyan que ha empezado a humanizarse y que acaba de perder a dos amigos por defender su nuevo hogar."
        },
        {
          "speaker": "Narración",
          "text": "Fin de la Saga 1."
        },
        {
          "speaker": "Narración",
          "text": "---"
        }
      ]
    }
  ]
};
