// Fuente única de los 5 Bloqueos de Autoestima y Autoconcepto.
// Basado en el libro Endonáutica (Franco Jeria) — Pilares de Autoconcepto, Autocuidado,
// Locus de Control, El Observador y Autosabotaje (líneas 693 a 775).

export interface BloqueoAutoestima {
  id: string;
  bloqueo: string;        // Nombre del arquetipo bloqueador
  bloqueoCorta: string;   // Versión corta para slugs y badges
  subtitulo: string;      // Eje psicológico del bloqueo
  frase: string;          // El impacto del espejo en el resultado del test
  vida: string;           // Cómo se manifiesta en la cotidianidad
  cuerpo: string;         // Dónde se aloja la coraza muscular
  origen: string;         // De dónde se aprendió en la infancia
  adultez: string[];      // Señales concretas en la vida adulta
  practica: string;       // El antídoto endonáutico para desarmarlo
}

export const BLOQUEOS_AUTOESTIMA: BloqueoAutoestima[] = [
  {
    id: 'complaciente',
    bloqueo: 'El Complaciente Desdibujado',
    bloqueoCorta: 'Complacencia y Límites',
    subtitulo: 'Fuga de límites y autoabandono por aprobación',
    frase: 'Crees que para recibir afecto tienes que ser útil. Tu mayor miedo no es decir «no», sino la culpa de pensar que van a dejar de quererte.',
    vida: 'Dices que sí cuando tu cuerpo grita que no. Tu agenda se llena con prioridades de otros. Te postergas tanto que cuando por fin tienes tiempo para ti, no sabes qué deseas o te invade un vacío incómodo.',
    cuerpo: 'Tensión crónica en la garganta y hombros cargados, como si llevaras la responsabilidad de sostener a todo el mundo sin poder pedir nada para ti.',
    origen: 'En la infancia aprendiste que el afecto era condicional al buen comportamiento, a no dar problemas o a cuidar a adultos desbordados. Tu sistema concluyó: «Si me hago indispensable y complazco, me aseguro un lugar».',
    adultez: [
      'Te cuesta decir que no sin dar una justificación de tres párrafos o inventar una excusa médica.',
      'Sientes culpa inmediata si descansas mientras alguien a tu alrededor está trabajando o molesto.',
      'Atraes a vínculos demandantes que se acostumbran a que tú resuelvas todo sin quejarte.',
      'Llamas "generosidad" a lo que en el fondo es terror visceral al rechazo.',
      'Cuando alguien te pregunta qué quieres comer o hacer, tu respuesta refleja es «lo que tú prefieras».'
    ],
    practica: 'El cultivo de la autoestima aquí no es "amarte más", es entrenar el músculo del límite. Cada «no» que sostienes hacia afuera con firmeza es un «sí» sagrado que rescata tu autoconcepto.'
  },
  {
    id: 'critico',
    bloqueo: 'El Crítico Implacable',
    bloqueoCorta: 'Autocrítica y Perfeccionismo',
    subtitulo: 'Ausencia del observador neutro y perfeccionismo defensivo',
    frase: 'Crees que si dejas de exigirte te vas a desmoronar. Pero la autoexigencia no es excelencia: es el pánico a que descubran que eres defectuoso.',
    vida: 'Si algo sale un 90% impecable, tu mente hace un zoom obsesivo en el 10% que faltó. Desestimas tus logros en segundos y te hablas por dentro con una dureza con la que jamás le hablarías a nadie.',
    cuerpo: 'Mandíbula apretada, respiración alta y contenida, estómago tenso en estado de alerta permanente por el juicio que tú mismo vas a emitir.',
    origen: 'Creciste en un ambiente donde solo se premiaba el rendimiento impecable o donde el error era castigado con burla, silencio o decepción. Tu niño interior inventó un fiscal adentro para castigarse antes de que lo hicieran afuera.',
    adultez: [
      'Incapacidad crónica de disfrutar tus victorias: apenas alcanzas una meta ya estás estresado por la que sigue.',
      'Procrastinación defensiva: si sientes que el resultado no va a ser perfecto, postergas el inicio.',
      'Hipersensibilidad a la crítica ajena, porque confirma exactamente lo que tu juez interno ya te venía gritando.',
      'Confundes la autocompasión con debilidad, flojera o mediocridad.',
      'Tu mente es un tribunal permanente donde siempre estás en el banquillo de los acusados.'
    ],
    practica: 'Encender el Punto de Vista del Observador (Endonáutica). El observador no juzga, solo registra. Cuando la voz crítica aparezca, no pelees con ella: obsérvala con distancia neutral como quien mira llover.'
  },
  {
    id: 'prisionero',
    bloqueo: 'El Prisionero de su Identidad',
    bloqueoCorta: 'Autoconcepto Rígido',
    subtitulo: 'Lealtad a una historia vieja y autoconcepto cristalizado',
    frase: 'Te apegaste a una narrativa donde tú eres «el tímido», «el torpe» o «el roto». Cambiar te aterra porque no sabes quién eres si sueltas tu dolor.',
    vida: 'Usas el «yo soy así» como si fuera una condena biológica. Ves la seguridad y el brillo en otros como un territorio vedado para ti. Te saboteas sutilmente cuando la vida te pone en un lugar de protagonismo.',
    cuerpo: 'Hombros encogidos hacia adelante, pecho hundido, mirada baja; un cuerpo configurado físicamente para ocupar el menor espacio posible.',
    origen: 'En tu infancia recibiste etiquetas tempranas («es el problemático», «la calladita», «el que no entiende») o sufriste una herida de rechazo. Adoptaste esa etiqueta como armadura y hoy sigues siendo fiel a un personaje que ya no te sirve.',
    adultez: [
      'Uso repetido de absolutos limitantes: «yo nunca he servido para eso», «a mí siempre me toca perder».',
      'Rechazo involuntario ante halagos sinceros: sientes que quien te elogia se equivocó o te tiene lástima.',
      'Miedo a prosperar porque sientes que si te transformas, traicionas el clan o la historia de tu familia.',
      'Sensación de que todos recibieron un manual para vivir que a ti se les olvidó entregarte.',
      'Te proteges tras la timidez o la soledad para no exponerte a ser juzgado de verdad.'
    ],
    practica: 'Reconocer que el autoconcepto es plástico y modificable (Endonáutica L701). No eres esa etiqueta vieja que te pusieron a los 7 años; eres la conciencia que hoy tiene el poder de decidir quién quiere ser.'
  },
  {
    id: 'espectador',
    bloqueo: 'El Espectador Resignado',
    bloqueoCorta: 'Locus Externo',
    subtitulo: 'Locus de control externo y parálisis por validación',
    frase: 'Pusiste el termostato de tu valor en el bolsillo de los demás. Si te aprueban existes; si te ignoran sientes que te desvaneces.',
    vida: 'Dudas semanas antes de dar un paso hasta que alguien de afuera te da permiso o confirmación. Sientes que la vida te pasa por encima en lugar de ser tú quien decide el rumbo.',
    cuerpo: 'Sensación de pesadez en brazos y piernas, falta de tonicidad, respiración superficial; postura de quien espera pasivamente que otros actúen.',
    origen: 'En la infancia tus opiniones e iniciativas fueron invalidadas, minimizadas o sancionadas como rebeldía. Aprendiste que decidir por ti mismo era peligroso y que era más seguro esperar órdenes.',
    adultez: [
      'Pides tres opiniones diferentes antes de tomar una decisión cotidiana o profesional.',
      'Un solo comentario tibio o desaprobatorio en tu entorno arruina tu estado de ánimo por días.',
      'Sensación recurrente de estar en la "sala de espera" de tu propia vida, esperando que algo mágico ocurra.',
      'Resentimiento soterrado hacia las personas decididas, justificando tu inacción en la mala suerte.',
      'Fuga de responsabilidad personal: es más cómodo culpar a las circunstancias que asumir las consecuencias.'
    ],
    practica: 'Migrar del Locus de Control Externo al Interno (Endonáutica L733). Tu valor no se somete a plebiscito ajeno. Empieza por tomar una pequeña decisión al día sin consultar a nadie y asumiendo su resultado.'
  },
  {
    id: 'saboteador',
    bloqueo: 'El Saboteador del Merecimiento',
    bloqueoCorta: 'Autosabotaje y Merecimiento',
    subtitulo: 'Intolerancia al bienestar y miedo a la expansión',
    frase: 'Soportas el malestar porque ya te lo conoces, pero cuando las cosas empiezan a ir bien tu sistema nervioso entra en pánico y busca cómo arruinarlo.',
    vida: 'Procrastinas justo antes de cerrar un proyecto decisivo. Cuando aparece una relación sana, buscas defectos microscópicos o provocas discusiones para romper la calma. No toleras que la vida sea fácil.',
    cuerpo: 'Espasmos en el plexo solar, taquicardia o inquietud motora justo después de recibir una buena noticia o experimentar paz.',
    origen: 'Creciste en un entorno caótico donde después de una risa o celebración venía inevitablemente una crisis, un grito o una decepción. Tu sistema grabó: «Estar bien es peligroso, la caída duele el doble».',
    adultez: [
      'Sensación permanente de que "algo malo está a punto de pasar" en cuanto la vida se vuelve tranquila.',
      'Decisiones económicas o laborales erráticas justo en los momentos en que estabas consolidando estabilidad.',
      'Dificultad profunda para recibir regalos, favores o ayuda sin sentir una deuda angustiante.',
      'Te aburres en ambientes sanos y pacíficos porque tu sistema aprendió a confundir adrenalina y drama con vitalidad.',
      'Te bajas de oportunidades grandes a último minuto con excusas aparentemente lógicas.'
    ],
    practica: 'Entrenar la autorregulación somática y la tolerancia al bienestar (Endonáutica L711). Cuando sientas el impulso de sabotear la paz, quédate quieto, respira en el cuerpo y permite que el merecimiento se asiente.'
  }
];
