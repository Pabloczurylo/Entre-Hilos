export type PhraseCategory = 'ternura' | 'motivacion' | 'tejido';

export interface MotivationalPhrase {
  id: string;
  text: string;
  category: PhraseCategory;
}

export const CATEGORY_META: Record<
  PhraseCategory,
  { label: string; badgeClass: string }
> = {
  ternura: {
    label: 'Con cariño',
    badgeClass: 'bg-peony/80 text-evergreen',
  },
  motivacion: {
    label: 'Ánimo emprendedor',
    badgeClass: 'bg-secondary-container/80 text-evergreen',
  },
  tejido: {
    label: 'Magia entre hilos',
    badgeClass: 'bg-primary-fixed/80 text-on-primary-container',
  },
};

/**
 * 🧶 Colección de frases tiernas y motivacionales para Guada.
 *
 * Para agregar una frase nueva, simplemente sumá un objeto al final del array:
 * { id: 'custom-1', text: 'Tu mensaje acá...', category: 'ternura' }
 *
 * Categorías disponibles: 'ternura' | 'motivacion' | 'tejido'
 */
export const MOTIVATIONAL_PHRASES: MotivationalPhrase[] = [
  // ── Ternura y cariño ───────────────────────────────────────────────────
  {
    id: 't-01',
    text: 'Acordate siempre de lo increíble que sos. Me llena de orgullo verte construir este sueño con tus propias manos.',
    category: 'ternura',
  },
  {
    id: 't-02',
    text: 'Ojalá hoy tengas un día tan lindo y cálido como las cosas que hacés. Estoy siempre hinchando por vos.',
    category: 'ternura',
  },
  {
    id: 't-03',
    text: 'Si hoy el día viene pesado, frená un ratito, tomá algo rico y acordate que no tenés que poder con todo a la vez. Lo estás haciendo hermoso.',
    category: 'ternura',
  },
  {
    id: 't-04',
    text: 'Qué suerte tienen las personas que reciben algo hecho por vos, porque cada detalle lleva un pedacito de tu dulzura.',
    category: 'ternura',
  },
  {
    id: 't-05',
    text: 'No te olvides de mirar todo lo que ya lograste. Yo te veo brillar todos los días, incluso en los días en que vos dudás.',
    category: 'ternura',
  },
  {
    id: 't-06',
    text: 'Tu dedicación, tu paciencia y tu corazón gigante hacen que todo lo que tocás sea especial. Te admiro muchísimo.',
    category: 'ternura',
  },
  {
    id: 't-07',
    text: 'Solo pasaba a recordarte que sos suficiente, que tu trabajo vale oro y que me encanta acompañarte en cada paso.',
    category: 'ternura',
  },
  {
    id: 't-08',
    text: 'Detrás de cada amigurumi lindo hay una mujer todavía más linda poniéndole amor y ganas. Nunca dejes de creer en vos.',
    category: 'ternura',
  },
  {
    id: 't-09',
    text: 'Cuando te canses, descansá sin culpa. Tus manos hacen magia, pero vos primero merecés cuidarte y mimarte.',
    category: 'ternura',
  },
  {
    id: 't-10',
    text: 'Me encanta verte crecer con Entre Hilos. Cada pedido nuevo es la prueba de lo talentosa que sos.',
    category: 'ternura',
  },
  {
    id: 't-11',
    text: 'Sos de esas personas que dejan el mundo un poquito más tierno con lo que crean. Gracias por ser así.',
    category: 'ternura',
  },
  {
    id: 't-12',
    text: 'Respirá hondo, sonreí un poquito y confiá: tenés todo para que hoy sea un gran día. Te quiero un montón.',
    category: 'ternura',
  },
  {
    id: 't-13',
    text: 'Incluso en los días lentos estás avanzando. Estoy súper orgulloso de tu constancia y de tus ganas.',
    category: 'ternura',
  },

  // ── Motivación emprendedora ────────────────────────────────────────────
  {
    id: 'm-01',
    text: 'Todo emprendimiento grande empezó exactamente así: con pasión, paciencia y alguien animándose a dar un paso cada día.',
    category: 'motivacion',
  },
  {
    id: 'm-02',
    text: 'Valorá tu tiempo, tus horas y tu creatividad. Lo hecho a mano no compite con lo industrial: tiene alma.',
    category: 'motivacion',
  },
  {
    id: 'm-03',
    text: 'Cada cliente que elige tu trabajo está eligiendo tu estilo único. Confiá en tu criterio y en lo que ofrecés.',
    category: 'motivacion',
  },
  {
    id: 'm-04',
    text: 'No hace falta hacer todo hoy; alcanza con dar el siguiente paso con cariño y foco. Vas por un camino hermoso.',
    category: 'motivacion',
  },
  {
    id: 'm-05',
    text: 'Los pequeños avances de todos los días terminan construyendo logros enormes. Seguí apostando por vos.',
    category: 'motivacion',
  },
  {
    id: 'm-06',
    text: 'Tu emprendimiento refleja quién sos: detallista, cálida y perseverante. Eso no se copia, se siente.',
    category: 'motivacion',
  },
  {
    id: 'm-07',
    text: 'Celebrá cada venta, cada mensaje lindo y cada pedido terminado. Todo esfuerzo merece su festejo.',
    category: 'motivacion',
  },
  {
    id: 'm-08',
    text: 'Si alguna vez te preguntás si vale la pena tanto esfuerzo, mirá lo lejos que llegaste desde tu primer tejido.',
    category: 'motivacion',
  },
  {
    id: 'm-09',
    text: 'Ordenar tus números y tus pedidos también es cuidar tu sueño. ¡Qué orgullo verte crecer como emprendedora!',
    category: 'motivacion',
  },
  {
    id: 'm-10',
    text: 'No te compares con nadie: tu ritmo es perfecto y tu marca tiene una identidad preciosa que enamora.',
    category: 'motivacion',
  },
  {
    id: 'm-11',
    text: 'Cada feria, cada encargo y cada charla te acerca un poco más a todo lo que soñás para Entre Hilos.',
    category: 'motivacion',
  },
  {
    id: 'm-12',
    text: 'Tenés talento de sobra y unas ganas que contagian. Hoy puede ser el comienzo de una semana espectacular.',
    category: 'motivacion',
  },

  // ── Magia entre hilos (tejido y amigurumis) ────────────────────────────
  {
    id: 'h-01',
    text: 'Un punto a la vez, una vuelta a la vez: así se tejen los amigurumis y así también se cumplen los sueños.',
    category: 'tejido',
  },
  {
    id: 'h-02',
    text: 'Convertir un simple ovillo en un personaje que saca sonrisas es literalmente un superpoder. Y vos lo tenés.',
    category: 'tejido',
  },
  {
    id: 'h-03',
    text: 'A veces toca destejer una vuelta para que quede todavía mejor, y está perfecto: así también se aprende y se crece.',
    category: 'tejido',
  },
  {
    id: 'h-04',
    text: 'Entre hilos, agujas y cafecito vas creando recuerdos que alguien va a guardar con mucho cariño.',
    category: 'tejido',
  },
  {
    id: 'h-05',
    text: 'Cada puntada lleva tiempo, paciencia y corazón. Por eso tus tejidos se sienten tan distintos a cualquier otro.',
    category: 'tejido',
  },
  {
    id: 'h-06',
    text: 'Que hoy los ovillos no se enreden, las vueltas cierren justitas y la inspiración te acompañe en cada punto.',
    category: 'tejido',
  },
  {
    id: 'h-07',
    text: 'No solo tejés muñecos: tejés abrazos, regalos inolvidables y un poquito de alegría para quien los recibe.',
    category: 'tejido',
  },
  {
    id: 'h-08',
    text: 'Recordá estirar un poquito las manos, tomar agua y disfrutar el proceso. El amor con el que tejés se nota en cada terminación.',
    category: 'tejido',
  },
  {
    id: 'h-09',
    text: 'De tus manos salen cosas chiquitas que alegran días enteros. Nunca subestimes la magia de lo artesanal.',
    category: 'tejido',
  },
  {
    id: 'h-10',
    text: 'Cuando todo parece mucho, volvé a lo simple: elegir los colores, agarrar la aguja y disfrutar vuelta a vuelta.',
    category: 'tejido',
  },
  {
    id: 'h-11',
    text: 'Cada amigurumi terminado es una prueba chiquita de tu constancia, tu paciencia y tu enorme creatividad.',
    category: 'tejido',
  },
];

export function getTimeGreeting(name = 'Guada', date = new Date()): string {
  const safeName = name.trim() || 'Guada';
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return `¡Buen día, ${safeName}!`;
  if (hour >= 12 && hour < 20) return `¡Buenas tardes, ${safeName}!`;
  return `¡Buenas noches, ${safeName}!`;
}
