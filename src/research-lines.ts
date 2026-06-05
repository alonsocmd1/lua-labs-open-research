/**
 * Lua Labs — Metadata de las 10 líneas de investigación.
 * Public research-line taxonomy for Lua Labs.
 *
 * `published` controla si la línea aparece en el sitio público.
 * Solo se publican líneas que tienen al menos un sub-tema completado con reporte.
 */

export type ResearchLineStatus = 'completada' | 'en-curso' | 'parcial' | 'no-iniciada';

export interface ResearchSubtopic {
  id: string;
  title: string;
  completed: boolean;
  reportSlug?: string; // Si tiene reporte publicado
  completedDate?: string;
}

export interface ResearchLine {
  id: string; // L1, L2, ...
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  priority: 'alta' | 'media-alta' | 'media';
  status: ResearchLineStatus;
  dependsOn: string[];
  feeds: string[];
  subtopics: ResearchSubtopic[];
  published: boolean; // Visible en el sitio
}

export const researchLines: ResearchLine[] = [
  {
    id: 'L1',
    number: 1,
    title: 'Eje intestino-hormonal (estroboloma)',
    shortTitle: 'Estroboloma',
    description:
      'Conecta comida con hormonas directamente: bacterias intestinales que metabolizan estrógenos y progestágenos, disbiosis como acelerador de menopausia, y el rol único de la dieta mesoamericana.',
    priority: 'alta',
    status: 'completada',
    dependsOn: [],
    feeds: ['L2', 'L4', 'L7'],
    published: true,
    subtopics: [
      {
        id: '1.1',
        title: 'Estroboloma: bacterias que metabolizan estrógenos (beta-glucuronidasa)',
        completed: true,
        completedDate: '2026-05-15',
        reportSlug: '2026-05-15-estroboloma-beta-glucuronidasa',
      },
      {
        id: '1.2',
        title: 'Parabacteroides y progesterona: modulación directa más allá del estrógeno',
        completed: true,
        completedDate: '2026-05-16',
        reportSlug: '2026-05-16-parabacteroides-progesterona',
      },
      {
        id: '1.3',
        title: 'Disbiosis como acelerador de menopausia temprana',
        completed: true,
        completedDate: '2026-05-17',
        reportSlug: '2026-05-17-disbiosis-menopausia-temprana',
      },
      {
        id: '1.4',
        title: 'Alimentos fermentados LATAM y diversidad microbiana hormonal',
        completed: true,
        completedDate: '2026-05-18',
        reportSlug: '2026-05-18-fermentados-latam-microbioma-hormonal',
      },
      {
        id: '1.5',
        title: 'Prebióticos específicos que favorecen el estroboloma',
        completed: true,
        completedDate: '2026-05-19',
        reportSlug: '2026-05-19-prebioticos-estroboloma',
      },
      {
        id: '1.6',
        title: 'Eje intestino-cerebro-ovario: circuito completo vía nervio vago',
        completed: true,
        completedDate: '2026-05-20',
        reportSlug: '2026-05-20-eje-intestino-cerebro-ovario',
      },
    ],
  },
  {
    id: 'L2',
    number: 2,
    title: 'Eje HPA-HPO: cómo el estrés secuestra las hormonas reproductivas',
    shortTitle: 'Eje HPA-HPO',
    description:
      'El mayor disruptor hormonal en mujeres LATAM. Cortisol, CRH, competencia con progesterona, y biomarcadores digitales del estrés crónico.',
    priority: 'alta',
    status: 'completada',
    dependsOn: ['L1'],
    feeds: ['L4', 'L7'],
    published: true,
    subtopics: [
      {
        id: '2.1',
        title: 'GnRH y cortisol: supresión de la pulsatilidad reproductiva',
        completed: true,
        completedDate: '2026-05-21',
        reportSlug: '2026-05-21-L2-1-gnrh-cortisol',
      },
      {
        id: '2.2',
        title: 'CRH ovárico: el ovario produce su propia hormona de estrés',
        completed: true,
        completedDate: '2026-05-22',
        reportSlug: '2026-05-22-L2-2-crh-ovarico',
      },
      {
        id: '2.3',
        title: 'Progesterona vs cortisol: competencia por el receptor GR',
        completed: true,
        completedDate: '2026-05-23',
        reportSlug: '2026-05-23-L2-3-p4-vs-cortisol-gr',
      },
      {
        id: '2.4',
        title: 'Alostasis adrenal en perimenopausia',
        completed: true,
        completedDate: '2026-05-24',
        reportSlug: '2026-05-24-alostasis-adrenal-perimenopausia',
      },
      {
        id: '2.5',
        title: 'Biomarcadores digitales del eje HPA',
        completed: true,
        completedDate: '2026-05-25',
        reportSlug: '2026-05-25-L2-5-biomarcadores-digitales-eje-HPA',
      },
      {
        id: '2.6',
        title: 'Adaptógenos y eje HPA-HPO',
        completed: true,
        completedDate: '2026-05-26',
        reportSlug: '2026-05-26-adaptogenos-HPA-HPO',
      },
    ],
  },
  {
    id: 'L3',
    number: 3,
    title: 'Eje tiroideo y función reproductiva',
    shortTitle: 'Eje tiroideo',
    description:
      'Prevalencia alta en LATAM. TSH como modulador global del ciclo, hipotiroidismo subclínico y fase lútea, autoinmunidad tiroidea.',
    priority: 'alta',
    status: 'en-curso',
    dependsOn: [],
    feeds: ['L5', 'L6'],
    published: true,
    subtopics: [
      {
        id: '3.1',
        title: 'TSH como modulador global del ciclo',
        completed: true,
        completedDate: '2026-05-27',
        reportSlug: '2026-05-27-L3-1-TSH-modulador-ciclo',
      },
      {
        id: '3.2',
        title: 'Hipotiroidismo subclínico y fase luteal',
        completed: true,
        completedDate: '2026-05-29',
        reportSlug: '2026-05-29-L3-2-hipotiroidismo-subclinico-fase-lutea',
      },
      {
        id: '3.3',
        title: 'Autoinmunidad tiroidea y falla ovárica prematura',
        completed: true,
        completedDate: '2026-06-01',
        reportSlug: '2026-06-01-L3-3-autoinmunidad-tiroidea-POI',
      },
      {
        id: '3.4',
        title: 'Hipotiroidismo e insulinoresistencia: triángulo tiroideo-insulina-ovario',
        completed: true,
        completedDate: '2026-06-03',
        reportSlug: '2026-06-03-L3-4-SCH-insulinoresistencia-SOP',
      },
      { id: '3.5', title: 'Deficiencia de yodo en LATAM', completed: false },
      { id: '3.6', title: 'Tiroiditis de Hashimoto como modelo de autoinmunidad hormonal', completed: false },
    ],
  },
  {
    id: 'L4',
    number: 4,
    title: 'Cronobiología hormonal',
    shortTitle: 'Cronobiología',
    description:
      'Timing de comida y sueño afecta hormonas. Genes CLOCK/BMAL1, melatonina-progesterona, crono-nutrición y luz azul.',
    priority: 'alta',
    status: 'no-iniciada',
    dependsOn: ['L1', 'L2'],
    feeds: ['L5', 'L9'],
    published: false,
    subtopics: [
      { id: '4.1', title: 'Genes CLOCK/BMAL1 y ritmo de estradiol/progesterona', completed: false },
      { id: '4.2', title: 'Melatonina-progesterona: conexión sueño-fertilidad', completed: false },
      { id: '4.3', title: 'Crono-nutrición y picos hormonales', completed: false },
      { id: '4.4', title: 'Luz azul y supresión de melatonina', completed: false },
      { id: '4.5', title: 'Trabajo nocturno y disrupción hormonal en mujeres LATAM', completed: false },
      { id: '4.6', title: 'Amplitud circadiana como biomarcador de transición perimenopáusica', completed: false },
    ],
  },
  {
    id: 'L5',
    number: 5,
    title: 'Epigenética y ventana perimenopáusica',
    shortTitle: 'Epigenética',
    description:
      'Por qué la misma hormona afecta diferente a cada mujer. Reloj epigenético de Horvath, metilación de ESR1/ESR2, miRNAs circulantes.',
    priority: 'media-alta',
    status: 'no-iniciada',
    dependsOn: ['L2', 'L4'],
    feeds: ['L6'],
    published: false,
    subtopics: [
      { id: '5.1', title: 'Reloj epigenético de Horvath y edad ovárica', completed: false },
      { id: '5.2', title: 'Metilación de ESR1/ESR2 y resistencia hormonal', completed: false },
      { id: '5.3', title: 'Histonas y expresión de aromatasa en tejido adiposo', completed: false },
      { id: '5.4', title: 'Exposiciones tempranas y reprogramación epigenética multigeneracional', completed: false },
      { id: '5.5', title: 'miRNAs circulantes como biomarcadores epigenéticos', completed: false },
      { id: '5.6', title: 'Reversibilidad: ¿puede la dieta revertir marcas epigenéticas?', completed: false },
    ],
  },
  {
    id: 'L6',
    number: 6,
    title: 'Nutrigenómica hormonal',
    shortTitle: 'Nutrigenómica',
    description:
      'Personalización por genética: el futuro de Lua. COMT y estrógenos, MTHFR, CYP1A1/CYP1B1, VDR y función ovárica.',
    priority: 'media',
    status: 'no-iniciada',
    dependsOn: ['L5'],
    feeds: ['L3', 'L9'],
    published: false,
    subtopics: [
      { id: '6.1', title: 'COMT y metabolismo de estrógenos', completed: false },
      { id: '6.2', title: 'MTHFR y folato en menopausia', completed: false },
      { id: '6.3', title: 'CYP1A1/CYP1B1 y detoxificación de estrógenos', completed: false },
      { id: '6.4', title: 'Polimorfismos INSR/IRS1 y resistencia a insulina en SOP', completed: false },
      { id: '6.5', title: 'VDR y función ovárica', completed: false },
      { id: '6.6', title: 'GSTP1 y detoxificación de xenoestrógenos', completed: false },
    ],
  },
  {
    id: 'L7',
    number: 7,
    title: 'Metabolómica de progesterona y neuroesteroides',
    shortTitle: 'Progesterona',
    description:
      'La hormona menos comprendida y más relevante en perimenopausia. Biosíntesis, 5-alfa reductasa, allopregnanolona y función cognitiva.',
    priority: 'media-alta',
    status: 'no-iniciada',
    dependsOn: ['L2', 'L5'],
    feeds: ['L10'],
    published: false,
    subtopics: [
      { id: '7.1', title: 'Biosíntesis de progesterona: el pathway completo', completed: false },
      { id: '7.2', title: '5-alfa reductasa y conversión a allopregnanolona', completed: false },
      { id: '7.3', title: 'Allopregnanolona como neuroesteroide', completed: false },
      { id: '7.4', title: 'Déficit de progesterona en perimenopausia', completed: false },
      { id: '7.5', title: 'Metabolitos urinarios de progesterona como biomarcadores', completed: false },
      { id: '7.6', title: 'Progesterona y función cognitiva: neuroprotección vs neurodestrucción', completed: false },
    ],
  },
  {
    id: 'L8',
    number: 8,
    title: 'Andrógenos adrenales y DHEA: la adrenopausia',
    shortTitle: 'Andrógenos',
    description:
      'Hormona olvidada, dominante en postmenopausia. DHEA y DHEA-S, aromatasa periférica, adrenopausia vs menopausia.',
    priority: 'media-alta',
    status: 'no-iniciada',
    dependsOn: ['L2', 'L3'],
    feeds: ['L9', 'L10'],
    published: false,
    subtopics: [
      { id: '8.1', title: 'DHEA y DHEA-S: biosíntesis adrenal y decline', completed: false },
      { id: '8.2', title: 'Aromatasa periférica en postmenopausia', completed: false },
      { id: '8.3', title: 'Adrenopausia vs menopausia: dos declines paralelos', completed: false },
      { id: '8.4', title: 'DHEA: cognición, masa muscular, libido — evidencia real', completed: false },
      { id: '8.5', title: 'Andrógenos ováricos: testosterona y androstenediona', completed: false },
      { id: '8.6', title: 'Hiperandrogenismo en SOP', completed: false },
    ],
  },
  {
    id: 'L9',
    number: 9,
    title: 'NAD+ y función ovárica',
    shortTitle: 'NAD+',
    description:
      'Frontera 2025-2026. NAD+ decline, SIRT1/SIRT3/SIRT6, NMN vs NR, calidad mitocondrial ovocitaria.',
    priority: 'alta',
    status: 'no-iniciada',
    dependsOn: ['L4', 'L5'],
    feeds: ['L10'],
    published: false,
    subtopics: [
      { id: '9.1', title: 'NAD+ decline y envejecimiento ovárico', completed: false },
      { id: '9.2', title: 'SIRT6 y reparación de DNA en ovocitos', completed: false },
      { id: '9.3', title: 'NMN vs NR: biodisponibilidad y evidencia clínica', completed: false },
      { id: '9.4', title: 'CD38 como sifón de NAD+', completed: false },
      { id: '9.5', title: 'NAD+ y mitocondria en células de granulosa', completed: false },
      { id: '9.6', title: 'Precursores de NAD+ en alimentos vs suplementos', completed: false },
    ],
  },
  {
    id: 'L10',
    number: 10,
    title: 'Senolíticos y envejecimiento ovárico',
    shortTitle: 'Senolíticos',
    description:
      'Terapias emergentes con alto potencial de IP. Células senescentes en ovario, dasatinib+quercetina, fisetin, sinergia con NAD+.',
    priority: 'media',
    status: 'no-iniciada',
    dependsOn: ['L5', 'L7', 'L9'],
    feeds: [],
    published: false,
    subtopics: [
      { id: '10.1', title: 'Células senescentes en ovario y SASP', completed: false },
      { id: '10.2', title: 'Dasatinib + quercetina: evidencia preclínica', completed: false },
      { id: '10.3', title: 'Fisetin como senolítico natural', completed: false },
      { id: '10.4', title: 'Ventana terapéutica para senolíticos', completed: false },
      { id: '10.5', title: 'Senolíticos + NAD+: sinergia propuesta', completed: false },
      { id: '10.6', title: 'Diseño de protocolo observacional ético', completed: false },
    ],
  },
];

export function getPublishedLines() {
  return researchLines.filter((l) => l.published);
}

export function getLineById(id: string) {
  return researchLines.find((l) => l.id.toLowerCase() === id.toLowerCase());
}

export function getCompletedSubtopicsCount() {
  return researchLines.reduce(
    (acc, line) => acc + line.subtopics.filter((s) => s.completed).length,
    0,
  );
}

export function getTotalSubtopicsCount() {
  return researchLines.reduce((acc, line) => acc + line.subtopics.length, 0);
}

export function getCompletedReports() {
  return researchLines.flatMap((line) =>
    line.subtopics
      .filter((s) => s.completed && s.reportSlug)
      .map((s) => ({
        slug: s.reportSlug!,
        lineId: line.id,
        lineTitle: line.shortTitle,
        subtopicId: s.id,
        subtopicTitle: s.title,
        date: s.completedDate!,
      })),
  );
}
