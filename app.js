const TODAY_KEY = new Date().toISOString().slice(0, 10);
const APP_VERSION = "2.4.0";
const SCHEMA_VERSION = 4;
const STORE_KEY = "bj-evolution-v2";
const LEGACY_STORE_KEY = "bj-evolution-v1";
const NOTIFICATION_STORE_KEY = "bj-evolution-notifications-v1";

const BJ_EVOLUTION_ARCHITECTURE = {
  storage: "localStorage",
  futureAdapters: {
    cloudDatabase: {
      supabase: null,
      firebase: null
    },
    authProvider: null,
    openAiCoach: null,
    wearableSync: null,
    notifications: {
      local: "Notification API + in-app timers",
      firebaseCloudMessaging: null
    }
  }
};

const NOTIFICATION_PRESETS = [
  { id: "morningCheckin", label: "Check-in da manhã", defaultTime: "07:30", frequency: "daily", route: "/hoje?acao=checkin", text: "Bom dia, Bruna. Faça seu check-in da manhã." },
  { id: "workout", label: "Treino", defaultTime: "08:00", frequency: "daily", route: "/treinos/atual", text: "Seu próximo treino está te esperando." },
  { id: "water", label: "Água", defaultTime: "09:00", frequency: "every2h", route: "/hoje?acao=agua", text: "Lembrete rápido: água agora." },
  { id: "sittingBreak", label: "Pausa para levantar", defaultTime: "09:30", frequency: "every30m", route: "/coluna?acao=pausa", text: "Bruna, hora de levantar e caminhar 2 min. Sua coluna agradece." },
  { id: "nightCheckout", label: "Encerrar o dia", defaultTime: "21:30", frequency: "daily", route: "/hoje?acao=checkout", text: "Hora de encerrar o dia e registrar seus dados." },
  { id: "sleepBefore23", label: "Preparação para dormir", defaultTime: "22:20", frequency: "daily", route: "/hoje?acao=sono", text: "Desacelere. A Bruna de 2027 dorme cedo." },
  { id: "coachIa", label: "Coach IA", defaultTime: "12:30", frequency: "daily", route: "/coach", text: "O Coach IA tem uma orientação curta para o seu dia." },
  { id: "weeklyReview", label: "Revisão semanal", defaultTime: "18:00", frequency: "weekly", route: "/insights", text: "Sua revisão semanal está pronta com padrões e próximos passos." },
  { id: "phaseReview", label: "Reavaliação de fase", defaultTime: "10:00", frequency: "weekly", route: "/coach?acao=fase", text: "Você pode revisar sua fase antes de evoluir o plano." }
];

const APP_CONFIG = {
  trainingSections: ["Check-in", "Aquecimento", "Mobilidade/ativação", "Musculação", "Punho", "Core", "Cardio", "Desaquecimento", "Check-out"],
  goals: {
    waterLiters: 2.5,
    proteinGrams: 120,
    fruits: 2,
    vegetables: 2,
    workoutsPerWeek: 5,
    cardioMinutesPerWeek: 120,
    sleepHours: 7.5,
    skincarePerWeek: 6,
    morningSunPerWeek: 4
  },
  glowWeights: {
    sleep: 18,
    hydration: 16,
    protein: 12,
    fruits: 8,
    vegetables: 8,
    workouts: 12,
    cardio: 8,
    skincare: 8,
    morningSun: 5,
    stress: 5
  },
  alertRules: {
    daysWithoutWorkout: 3,
    lowSleepHours: 6.5,
    lowSleepStreak: 3,
    highPain: 7,
    highPainStreak: 5,
    cardioMinimumRatio: 0.6
  },
  coach: {
    maxWords: 120,
    maxHistory: 20,
    restfulPainLevel: 7,
    lowSleepHours: 6.5,
    lowHydrationLiters: 1.5,
    highStressLevel: 4,
    lowEnergyLevel: 2
  },
  insights: {
    minItems: 3,
    maxItems: 5,
    meaningfulDelta: {
      pain: 0.7,
      energy: 0.3,
      sleep: 0.4,
      hydration: 0.3,
      glow: 4,
      cardioMinutes: 20,
      sittingMinutes: 15,
      weight: 0.4,
      waist: 0.5
    },
    goodSleepHours: 7,
    lowPainThreshold: 3,
    weightStableDelta: 0.4,
    walkingKeywords: ["caminhada", "esteira"]
  },
  spineMonitor: {
    minRecordsForPattern: 2,
    increasedPainThreshold: 2,
    stablePainMax: 1,
    symptomPainThreshold: 5,
    maxInsights: 5,
    stabilizationKeywords: ["dead bug", "bird dog", "pallof", "prancha", "pull-through", "step-up", "hip thrust"]
  },
  workoutTimeBands: {
    plannedMinRatio: 0.8,
    plannedMaxRatio: 85 / 75,
    slightlyAboveMaxRatio: 95 / 75
  },
  routineCoach: {
    morningEndHour: 12,
    eveningStartHour: 18,
    coreHabits: ["devotional", "reading", "stretching", "mobility", "planning"],
    maxMissionItems: 5
  },
  phases: [
    { id: "mapping", name: "Semana de Mapeamento", minWorkouts: 2, maxAvgPain: 7 },
    { id: "base", name: "Fase Base", minWorkouts: 3, maxAvgPain: 6 },
    { id: "stability", name: "Estabilidade", minWorkouts: 4, maxAvgPain: 5 },
    { id: "strength", name: "Força", minWorkouts: 4, maxAvgPain: 4 },
    { id: "performance", name: "Performance", minWorkouts: 4, maxAvgPain: 4, minCardio: 100 },
    { id: "evolution", name: "Evolução", minWorkouts: 5, maxAvgPain: 3, minCardio: 120 }
  ]
};

const HABIT_KEYS = {
  devotional: "📖 Devocional",
  reading: "📚 Leitura",
  vitamins: "💊 Vitaminas",
  sunscreen: "☀ Protetor solar",
  skincareMorning: "🧴 Skincare manhã",
  skincareNight: "🌙 Skincare noite",
  stretching: "🧘 Alongamento",
  mobility: "🤸 Mobilidade",
  sleepBefore23: "😴 Dormir antes das 23h",
  noScreenBeforeBed: "📵 Sem tela 30 min antes de dormir",
  organization: "🗂 Organização",
  planning: "📝 Planejamento",
  workout: "🏋 Treino realizado",
  cardio: "🚶 Cardio realizado",
  skincare: "🧴 Skincare",
  morningSun: "☀ Sol da manhã",
  sittingBreaks: "💺 Fiz pausas a cada 30 minutos sentado"
};

const habits = [
  HABIT_KEYS.devotional,
  HABIT_KEYS.reading,
  HABIT_KEYS.workout,
  HABIT_KEYS.skincareMorning,
  HABIT_KEYS.skincareNight,
  HABIT_KEYS.sunscreen,
  HABIT_KEYS.sittingBreaks,
  HABIT_KEYS.mobility,
  HABIT_KEYS.sleepBefore23
];

const HABIT_ALIASES = {
  [HABIT_KEYS.devotional]: ["Devocional"],
  [HABIT_KEYS.reading]: ["Leitura"],
  [HABIT_KEYS.vitamins]: ["Vitaminas"],
  [HABIT_KEYS.sunscreen]: ["Protetor solar"],
  [HABIT_KEYS.skincareMorning]: ["Skincare manhã", "Skincare"],
  [HABIT_KEYS.skincareNight]: ["Skincare noite"],
  [HABIT_KEYS.stretching]: ["Alongamento"],
  [HABIT_KEYS.mobility]: ["Mobilidade"],
  [HABIT_KEYS.noScreenBeforeBed]: ["Sem tela 30 min antes de dormir"],
  [HABIT_KEYS.organization]: ["Organização"],
  [HABIT_KEYS.planning]: ["Planejamento"],
  [HABIT_KEYS.workout]: ["Treino"],
  [HABIT_KEYS.cardio]: ["Cardio"],
  [HABIT_KEYS.skincare]: ["Skincare"],
  [HABIT_KEYS.morningSun]: ["Sol da manhã"],
  [HABIT_KEYS.sittingBreaks]: ["Pausas a cada 30 minutos sentada"],
  [HABIT_KEYS.sleepBefore23]: ["Dormir antes das 23h"]
};

const starterWorkouts = [
  workout("A", "Base de Força", "Quadríceps, estabilidade e core.", 75, [
    ex("Check-in", "Check-in inicial", "Preparar o treino", "Registrar energia, dor e disposição antes de começar.", [], "1", "1 min", "-", "3", "", "green"),
    ex("Aquecimento", "Esteira", "Elevar temperatura corporal", "Caminhe por 5 min a 5 km/h, 0% de inclinação.", ["Quadríceps", "Panturrilhas"], "1", "5 min", "-", "4", "", "green", "https://www.youtube.com/results?search_query=treadmill+walking+warm+up"),
    ex("Mobilidade/ativação", "Ponte de Glúteo", "Ativar glúteos sem sobrecarregar lombar", "Deite, pés apoiados, suba o quadril contraindo glúteos e desça controlando.", ["Glúteos", "Posteriores"], "2", "12", "30s", "5", "Evite arquear a lombar no topo.", "green", "https://www.youtube.com/results?search_query=glute+bridge+proper+form"),
    ex("Mobilidade/ativação", "Bird Dog", "Estabilidade lombopélvica", "Em quatro apoios, estenda braço e perna opostos, pause e retorne com controle.", ["Core", "Glúteos", "Eretores"], "2", "8 por lado", "30s", "4", "Quadril nivelado e abdômen ativo.", "green", "https://www.youtube.com/results?search_query=bird+dog+exercise+form"),
    ex("Musculação", "Hack Machine", "Força de quadríceps", "Ajuste os pés, desça com controle e suba sem travar os joelhos.", ["Quadríceps", "Glúteos"], "3", "8-10", "90s", "7", "Amplitude sem perder a lombar neutra.", "yellow", "https://www.youtube.com/results?search_query=hack+squat+machine+form"),
    ex("Musculação", "Leg Press 45°", "Volume para pernas com suporte", "Pés na plataforma, desça até manter quadril estável e empurre pelo meio do pé.", ["Quadríceps", "Glúteos", "Posteriores"], "3", "10-12", "90s", "7", "Não deixe o quadril enrolar no final.", "yellow", "https://www.youtube.com/results?search_query=45+degree+leg+press+proper+form"),
    ex("Musculação", "Cadeira Extensora", "Isolar quadríceps", "Ajuste o encosto, estenda os joelhos e retorne devagar.", ["Quadríceps"], "3", "12-15", "60s", "7", "Controle a descida e evite balanço.", "green", "https://www.youtube.com/results?search_query=leg+extension+machine+form"),
    ex("Musculação", "Cadeira Abdutora", "Glúteo médio e estabilidade pélvica", "Abra os joelhos com controle, pause e volte sem soltar o peso.", ["Glúteo médio", "Glúteos"], "3", "15-20", "45s", "7", "Tronco estável e respiração fluida.", "green", "https://www.youtube.com/results?search_query=hip+abduction+machine+form"),
    ex("Musculação", "Step-up", "Força unilateral e estabilidade", "Suba em caixa baixa usando a perna da frente; desça controlando.", ["Quadríceps", "Glúteos", "Core"], "2", "10 por perna", "60s", "6", "Caixa baixa, joelho alinhado e sem impulso.", "yellow", "https://www.youtube.com/results?search_query=step+up+exercise+proper+form"),
    ex("Musculação", "Panturrilha Sentada", "Fortalecer panturrilhas", "Eleve os calcanhares, pause no topo e desça até alongar.", ["Sóleo", "Gastrocnêmio"], "3", "15", "45s", "7", "Movimento completo e sem pressa.", "green", "https://www.youtube.com/results?search_query=seated+calf+raise+form"),
    ex("Core", "Pallof Press", "Anti-rotação e proteção lombar", "Afaste-se da polia/elástico, empurre à frente sem deixar o tronco girar.", ["Core", "Oblíquos"], "3", "10 por lado", "45s", "6", "Quadril parado e costelas baixas.", "green", "https://www.youtube.com/results?search_query=pallof+press+form"),
    ex("Core", "Farmer Carry", "Core e postura", "Caminhe segurando cargas ao lado do corpo, coluna alta e passos firmes.", ["Core", "Trapézio", "Antebraços"], "2", "20m", "60s", "6", "Evite inclinar o tronco.", "green", "https://www.youtube.com/results?search_query=farmer+carry+form"),
    ex("Cardio", "Esteira", "Condicionamento leve", "20 min entre 5,3 e 5,8 km/h, 0% de inclinação.", ["Cardiorrespiratório"], "1", "20 min", "-", "5", "Ritmo confortável e postura alta.", "green", "https://www.youtube.com/results?search_query=treadmill+walking+workout"),
    ex("Desaquecimento", "Desaquecimento", "Reduzir tensão", "Respire, caminhe leve e alongue quadris e panturrilhas.", ["Mobilidade"], "1", "5 min", "-", "2", "Sem forçar amplitude.", "green"),
    ex("Check-out", "Check-out do treino", "Registrar resposta do corpo", "Anote dor, carga, RPE e observações principais.", [], "1", "2 min", "-", "2", "Use os campos dos exercícios para histórico.", "green")
  ]),
  workout("B", "Membros Superiores I", "Peito, tríceps e postura.", 65, [
    ex("Check-in", "Check-in inicial", "Preparar ombros e coluna", "Observe energia, dor e postura antes do treino.", [], "1", "1 min", "-", "3"),
    ex("Aquecimento", "Bicicleta", "Aquecer sem impacto", "Pedale 5 min em ritmo leve.", ["Cardiorrespiratório"], "1", "5 min", "-", "4", "Postura confortável.", "green", "https://www.youtube.com/results?search_query=stationary+bike+warm+up"),
    ex("Mobilidade/ativação", "Mobilidade torácica", "Melhorar extensão e rotação torácica", "Gire pelo alto das costas em quatro apoios, sem compensar lombar.", ["Coluna torácica"], "2", "8 por lado", "30s", "3", "Movimento pequeno e controlado.", "green", "https://www.youtube.com/results?search_query=quadruped+thoracic+rotation"),
    ex("Mobilidade/ativação", "Alongamento peitoral", "Abrir peitoral", "Apoie o braço na parede e gire o tronco suavemente.", ["Peitoral"], "2", "30s", "20s", "2", "Sem formigamento.", "green", "https://www.youtube.com/results?search_query=doorway+pec+stretch"),
    ex("Mobilidade/ativação", "Rotação externa com elástico", "Ativar manguito rotador", "Cotovelos próximos ao corpo, rode os antebraços para fora.", ["Manguito rotador", "Ombros"], "2", "12", "30s", "4", "Não elevar ombros.", "green", "https://www.youtube.com/results?search_query=band+external+rotation+form"),
    ex("Musculação", "Supino Máquina", "Força de peito com estabilidade", "Costas apoiadas, empurre e retorne com controle.", ["Peitoral", "Tríceps", "Ombros"], "3", "8-10", "75s", "7", "Não arquear lombar.", "green", "https://www.youtube.com/results?search_query=machine+chest+press+form"),
    ex("Musculação", "Supino Inclinado Máquina", "Peitoral superior", "Ajuste o banco, empurre em linha confortável e controle a volta.", ["Peitoral superior", "Tríceps"], "3", "10-12", "75s", "7", "Ombros para baixo.", "green", "https://www.youtube.com/results?search_query=incline+machine+chest+press+form"),
    ex("Musculação", "Peck Deck", "Isolamento de peitoral", "Feche os braços sem perder postura, retorne devagar.", ["Peitoral"], "3", "12-15", "60s", "7", "Não projetar cabeça à frente.", "green", "https://www.youtube.com/results?search_query=pec+deck+machine+form"),
    ex("Musculação", "Tríceps Corda", "Tríceps", "Cotovelos fixos, estenda a corda e controle a volta.", ["Tríceps"], "3", "10-12", "60s", "7", "Tronco alto.", "green", "https://www.youtube.com/results?search_query=rope+triceps+pushdown+form"),
    ex("Musculação", "Tríceps Unilateral Polia", "Equilibrar força entre braços", "Estenda um braço por vez mantendo cotovelo estável.", ["Tríceps"], "2", "12-15", "45s", "7", "Punho neutro.", "green", "https://www.youtube.com/results?search_query=single+arm+cable+triceps+pushdown"),
    ex("Musculação", "Face Pull", "Postura e ombros posteriores", "Puxe a corda na linha do rosto com cotovelos altos.", ["Deltoide posterior", "Trapézio", "Manguito"], "3", "15", "45s", "6", "Não jogar o tronco.", "green", "https://www.youtube.com/results?search_query=face+pull+form"),
    ex("Cardio", "Elíptico", "Condicionamento de baixo impacto", "20 min em ritmo confortável.", ["Cardiorrespiratório"], "1", "20 min", "-", "5", "Postura alta.", "green", "https://www.youtube.com/results?search_query=elliptical+proper+posture"),
    ex("Desaquecimento", "Desaquecimento", "Relaxar ombros", "Respiração calma e alongamentos leves de peitoral e pescoço.", ["Mobilidade"], "1", "5 min", "-", "2"),
    ex("Check-out", "Check-out do treino", "Registrar resposta", "Salve cargas, RPE e observações.", [], "1", "2 min", "-", "2")
  ]),
  workout("C", "Cadeia Posterior", "Posteriores, glúteos e core.", 75, [
    ex("Check-in", "Check-in inicial", "Ler sintomas", "Observe lombar, irradiação e energia antes de iniciar.", [], "1", "1 min", "-", "3"),
    ex("Mobilidade/ativação", "Ponte de Glúteo", "Ativar glúteos", "Suba o quadril contraindo glúteos, sem hiperextensão.", ["Glúteos"], "2", "15", "30s", "5", "Costelas baixas.", "green", "https://www.youtube.com/results?search_query=glute+bridge+proper+form"),
    ex("Mobilidade/ativação", "Bird Dog", "Estabilidade lombar", "Estenda braço e perna opostos sem girar o quadril.", ["Core", "Glúteos"], "2", "8 por lado", "30s", "4", "Controle total.", "green", "https://www.youtube.com/results?search_query=bird+dog+exercise+form"),
    ex("Mobilidade/ativação", "Caminhada lateral miniband", "Ativar glúteo médio", "Caminhe lateralmente mantendo tensão no elástico.", ["Glúteo médio"], "2", "12 por lado", "30s", "5", "Joelhos alinhados.", "green", "https://www.youtube.com/results?search_query=miniband+lateral+walk+form"),
    ex("Musculação", "Hip Thrust Machine", "Força de glúteos", "Empurre o quadril até alinhar tronco e coxas, retorne controlando.", ["Glúteos", "Posteriores"], "4", "8-10", "90s", "7", "Sem hiperestender lombar.", "yellow", "https://www.youtube.com/results?search_query=hip+thrust+machine+form"),
    ex("Musculação", "Mesa Flexora", "Posteriores", "Flexione joelhos e controle a volta.", ["Isquiotibiais"], "3", "10-12", "60s", "7", "Quadril apoiado.", "green", "https://www.youtube.com/results?search_query=lying+leg+curl+form"),
    ex("Musculação", "Stiff com Halteres", "Posteriores em observação", "Dobre no quadril com coluna neutra e halteres próximos ao corpo.", ["Posteriores", "Glúteos", "Eretores"], "3", "10", "90s", "6", "Em observação: reduza amplitude se houver sintomas.", "yellow", "https://www.youtube.com/results?search_query=dumbbell+romanian+deadlift+form"),
    ex("Musculação", "Cadeira Abdutora", "Glúteo médio", "Abra e retorne com controle.", ["Glúteo médio"], "3", "15-20", "45s", "7", "Tronco estável.", "green", "https://www.youtube.com/results?search_query=hip+abduction+machine+form"),
    ex("Musculação", "Glúteo na Polia", "Glúteos", "Estenda o quadril sem compensar com lombar.", ["Glúteos"], "3", "12 por lado", "60s", "7", "Apoie-se e mantenha pelve estável.", "yellow", "https://www.youtube.com/results?search_query=cable+glute+kickback+form"),
    ex("Musculação", "Flexora Unilateral", "Posterior unilateral em observação", "Flexione uma perna por vez, controle a volta.", ["Isquiotibiais"], "2", "12 por lado", "45s", "6", "Em observação: comparar sintomas entre lados.", "yellow", "https://www.youtube.com/results?search_query=single+leg+curl+machine+form"),
    ex("Musculação", "Panturrilha", "Panturrilhas", "Suba, pause e desça controlando.", ["Panturrilhas"], "3", "12-15", "45s", "7", "Amplitude completa.", "green", "https://www.youtube.com/results?search_query=calf+raise+form"),
    ex("Core", "Farmer Carry unilateral", "Anti-inclinação", "Caminhe com carga em uma mão, tronco alinhado.", ["Core", "Antebraços"], "2", "20m", "60s", "6", "Não tombar para o lado.", "green", "https://www.youtube.com/results?search_query=suitcase+carry+form"),
    ex("Core", "Pallof Press", "Anti-rotação", "Empurre à frente resistindo à rotação.", ["Core"], "3", "10 por lado", "45s", "6", "Respiração calma.", "green", "https://www.youtube.com/results?search_query=pallof+press+form"),
    ex("Cardio", "Esteira", "Condicionamento", "20 min em caminhada confortável.", ["Cardiorrespiratório"], "1", "20 min", "-", "5", "Observe lombar após o treino.", "green"),
    ex("Desaquecimento", "Desaquecimento", "Reduzir tensão posterior", "Alongue glúteos e posteriores com leveza.", ["Mobilidade"], "1", "5 min", "-", "2"),
    ex("Check-out", "Check-out do treino", "Registrar resposta", "Salve cargas e dor 2h depois quando possível.", [], "1", "2 min", "-", "2")
  ]),
  workout("D", "Membros Superiores II", "Costas, bíceps, postura e punho.", 65, [
    ex("Check-in", "Check-in inicial", "Preparar postura", "Observe punho, ombros e lombar antes de começar.", [], "1", "1 min", "-", "3"),
    ex("Musculação", "Puxada Alta", "Costas", "Puxe a barra até a parte alta do peito, controle a subida.", ["Latíssimo", "Bíceps"], "3", "8-10", "75s", "7", "Não inclinar demais para trás.", "green", "https://www.youtube.com/results?search_query=lat+pulldown+form"),
    ex("Musculação", "Remada Máquina com apoio peitoral", "Costas com suporte lombar", "Peito apoiado, puxe cotovelos para trás e volte devagar.", ["Costas", "Romboides"], "3", "10-12", "75s", "7", "Manter apoio no peito.", "green", "https://www.youtube.com/results?search_query=chest+supported+row+machine+form"),
    ex("Musculação", "Pulldown Braços Estendidos", "Latíssimo", "Braços quase estendidos, leve a barra até as coxas.", ["Latíssimo", "Core"], "3", "12-15", "60s", "7", "Costelas baixas.", "green", "https://www.youtube.com/results?search_query=straight+arm+pulldown+form"),
    ex("Musculação", "Rosca Scott Máquina", "Bíceps", "Apoie braços, flexione cotovelos e retorne controlando.", ["Bíceps"], "3", "10-12", "60s", "7", "Punhos neutros.", "green", "https://www.youtube.com/results?search_query=preacher+curl+machine+form"),
    ex("Musculação", "Rosca Martelo", "Bíceps e braquial", "Suba halteres com pegada neutra e cotovelos próximos.", ["Bíceps", "Braquial", "Antebraços"], "2", "12", "45s", "7", "Sem balanço.", "green", "https://www.youtube.com/results?search_query=hammer+curl+form"),
    ex("Musculação", "Face Pull", "Postura", "Puxe na linha do rosto, cotovelos altos.", ["Deltoide posterior", "Trapézio"], "3", "15", "45s", "6", "Pescoço relaxado.", "green", "https://www.youtube.com/results?search_query=face+pull+form"),
    ex("Punho", "Flexão de Punho", "Fortalecer flexores", "Apoie antebraço, flexione punho e controle a volta.", ["Flexores do punho"], "2", "15", "30s", "5", "Carga leve.", "green", "https://www.youtube.com/results?search_query=wrist+curl+form"),
    ex("Punho", "Extensão de Punho", "Fortalecer extensores", "Apoie antebraço, estenda punho e controle.", ["Extensores do punho"], "2", "15", "30s", "5", "Sem dor no punho.", "green", "https://www.youtube.com/results?search_query=reverse+wrist+curl+form"),
    ex("Core", "Farmer Carry", "Postura e core", "Caminhe com cargas nas mãos e tronco alto.", ["Core", "Trapézio", "Antebraços"], "2", "20m", "60s", "6", "Passos firmes.", "green"),
    ex("Cardio", "Esteira", "Condicionamento", "20 min de caminhada confortável.", ["Cardiorrespiratório"], "1", "20 min", "-", "5", "Postura alta.", "green"),
    ex("Desaquecimento", "Desaquecimento", "Relaxar costas e punhos", "Alongue antebraços, peitoral e dorsais.", ["Mobilidade"], "1", "5 min", "-", "2"),
    ex("Check-out", "Check-out do treino", "Registrar resposta", "Salve cargas, punho e sensação lombar.", [], "1", "2 min", "-", "2")
  ]),
  workout("E", "Glúteos & Estabilidade", "Glúteos, estabilidade e mobilidade.", 75, [
    ex("Check-in", "Check-in inicial", "Preparar glúteos e lombar", "Observe dor irradiada e energia antes de iniciar.", [], "1", "1 min", "-", "3"),
    ex("Mobilidade/ativação", "Ponte Unilateral", "Ativar glúteos unilateralmente", "Eleve o quadril com uma perna, mantendo pelve nivelada.", ["Glúteos", "Core"], "2", "10 por lado", "30s", "5", "Sem rodar o quadril.", "green", "https://www.youtube.com/results?search_query=single+leg+glute+bridge+form"),
    ex("Mobilidade/ativação", "Caminhada Lateral Miniband", "Glúteo médio", "Dê passos laterais mantendo tensão no elástico.", ["Glúteo médio"], "2", "15 por lado", "30s", "5", "Joelhos alinhados.", "green"),
    ex("Mobilidade/ativação", "Bird Dog", "Estabilidade", "Estenda braço e perna opostos com controle.", ["Core", "Glúteos"], "2", "8 por lado", "30s", "4", "Quadril estável.", "green"),
    ex("Musculação", "Hip Thrust Machine", "Glúteos", "Suba com glúteos e controle a descida.", ["Glúteos"], "4", "10", "90s", "7", "Não hiperestender lombar.", "yellow"),
    ex("Musculação", "Glúteo na Polia", "Glúteos", "Estenda o quadril mantendo pelve estável.", ["Glúteos"], "3", "12 por lado", "60s", "7", "Sem compensar com lombar.", "yellow"),
    ex("Musculação", "Cadeira Abdutora", "Glúteo médio", "Abra os joelhos com controle.", ["Glúteo médio"], "4", "15", "45s", "7", "Controle total.", "green"),
    ex("Musculação", "Step-up", "Estabilidade unilateral", "Suba com a perna da frente e desça controlando.", ["Glúteos", "Quadríceps"], "3", "10 por lado", "60s", "6", "Caixa baixa.", "yellow"),
    ex("Musculação", "Cabo Pull Through", "Hinge e glúteos", "Dobre no quadril, coluna neutra, estenda com glúteos.", ["Glúteos", "Posteriores"], "3", "12", "75s", "6", "Carga moderada.", "yellow", "https://www.youtube.com/results?search_query=cable+pull+through+form"),
    ex("Musculação", "Monster Walk", "Glúteo médio", "Caminhe com miniband em passos firmes.", ["Glúteo médio"], "3", "12 passos", "45s", "6", "Tronco estável.", "green", "https://www.youtube.com/results?search_query=monster+walk+exercise+form"),
    ex("Core", "Pallof Press", "Anti-rotação", "Empurre à frente resistindo à rotação.", ["Core"], "3", "12 por lado", "45s", "6", "Respiração calma.", "green"),
    ex("Core", "Farmer Carry unilateral", "Anti-inclinação", "Caminhe com carga em uma mão.", ["Core", "Antebraços"], "2", "25m", "60s", "6", "Tronco alto.", "green"),
    ex("Cardio", "Esteira", "Condicionamento", "20 min em caminhada confortável.", ["Cardiorrespiratório"], "1", "20 min", "-", "5", "Sem aumentar sintomas.", "green"),
    ex("Desaquecimento", "Desaquecimento", "Mobilidade", "Alongamentos leves para quadril e glúteos.", ["Mobilidade"], "1", "5 min", "-", "2"),
    ex("Check-out", "Check-out do treino", "Registrar resposta", "Salve cargas, RPE e dor 2h depois.", [], "1", "2 min", "-", "2")
  ]),
  workout("F", "Performance", "Cardio, ombros, core e punhos.", 85, [
    ex("Check-in", "Check-in inicial", "Preparar performance", "Observe energia, sono, punhos e lombar.", [], "1", "1 min", "-", "3"),
    ex("Musculação", "Elevação Lateral", "Ombros", "Eleve halteres até a linha dos ombros e desça controlando.", ["Deltoide lateral"], "3", "12-15", "45s", "7", "Sem trapézio dominante.", "green", "https://www.youtube.com/results?search_query=lateral+raise+form"),
    ex("Musculação", "Desenvolvimento Máquina", "Ombros", "Empurre acima da cabeça com costas apoiadas.", ["Ombros", "Tríceps"], "3", "10", "75s", "7", "Não arquear lombar.", "yellow", "https://www.youtube.com/results?search_query=machine+shoulder+press+form"),
    ex("Musculação", "Crucifixo Invertido Máquina", "Ombro posterior", "Abra os braços com controle, focando escápulas.", ["Deltoide posterior", "Romboides"], "3", "12", "60s", "7", "Pescoço relaxado.", "green", "https://www.youtube.com/results?search_query=reverse+pec+deck+form"),
    ex("Musculação", "Encolhimento Halteres", "Trapézio", "Eleve ombros, pause e desça controlando.", ["Trapézio"], "3", "12", "60s", "7", "Não rodar ombros.", "green", "https://www.youtube.com/results?search_query=dumbbell+shrug+form"),
    ex("Musculação", "Rosca Inversa", "Antebraço e bíceps", "Pegada pronada, flexione cotovelos e controle a volta.", ["Braquiorradial", "Antebraços"], "2", "12", "45s", "6", "Punhos firmes.", "green", "https://www.youtube.com/results?search_query=reverse+curl+form"),
    ex("Punho", "Extensão de Punho", "Extensores", "Apoie antebraço e estenda punho com carga leve.", ["Extensores do punho"], "2", "15", "30s", "5", "Sem dor.", "green"),
    ex("Core", "Prancha", "Core anterior", "Mantenha linha reta e respiração controlada.", ["Core"], "3", "30s", "45s", "6", "Pare se lombar incomodar.", "yellow", "https://www.youtube.com/results?search_query=plank+proper+form"),
    ex("Core", "Prancha Lateral", "Core lateral", "Apoie antebraço e mantenha alinhamento.", ["Oblíquos", "Glúteo médio"], "2", "20s por lado", "45s", "6", "Quadril alto.", "yellow", "https://www.youtube.com/results?search_query=side+plank+form"),
    ex("Core", "Farmer Carry", "Core e pegada", "Caminhe com cargas nas mãos e postura alta.", ["Core", "Antebraços"], "2", "25m", "60s", "6", "Passos firmes.", "green"),
    ex("Cardio", "Elíptico", "Entrada cardio", "10 min em RPE 5.", ["Cardiorrespiratório"], "1", "10 min", "-", "5", "Ritmo confortável.", "green"),
    ex("Cardio", "Esteira intervalada leve", "Performance aeróbica", "5 min a 5,5 km/h + 15 min entre 5,8 e 6,2 km/h com 1% + 5 min a 5,5 km/h.", ["Cardiorrespiratório"], "1", "25 min", "-", "6", "Controle sintomas lombares.", "green"),
    ex("Cardio", "Bicicleta ergométrica", "Volta à calma", "5 min leve.", ["Cardiorrespiratório"], "1", "5 min", "-", "3", "Respiração desacelerando.", "green"),
    ex("Desaquecimento", "Desaquecimento", "Finalizar performance", "Alongue peitoral, ombros, punhos e quadris.", ["Mobilidade"], "1", "5 min", "-", "2"),
    ex("Check-out", "Check-out do treino", "Registrar resposta", "Cardio total: 40 min. Salve RPE, dor e observações.", [], "1", "2 min", "-", "2")
  ])
];

const starterCardio = Object.fromEntries(starterWorkouts.map((plan, index) => [plan.id, {
  type: index === 1 || index === 4 ? "bicicleta" : index === 2 ? "elíptico" : "esteira",
  time: index === 0 ? "15 min" : index === 3 ? "20 min" : "15 a 18 min",
  intensity: "leve a moderada",
  speed: "confortável",
  incline: index === 0 ? "1 a 3%" : "0%",
  lumbarNote: "Priorizar o aparelho que preserve conforto lombar e ritmo constante."
}]));

const defaultState = {
  schemaVersion: SCHEMA_VERSION,
  appVersion: APP_VERSION,
  selectedWorkoutId: "A",
  selectedCardioId: "A",
  nextWorkoutId: "A",
  lastCompletedWorkoutId: null,
  workouts: starterWorkouts,
  cardio: starterCardio,
  daily: {},
  exercisePain: {},
  workoutLogs: seedWorkoutLogs(),
  cardioLogs: seedCardioLogs(),
  coachMessages: [],
  coachConversations: [],
  activeCoachConversationId: null,
  pushDiagnostics: {},
  currentPhaseId: "mapping",
  settings: { lastBackupAt: "", lastMigrationError: "", syncProvider: "local" },
  photoLogs: [],
  spineLogs: seedSpineLogs(),
  bodyLogs: [{ month: "2026-07", weight: 69, waist: 81, hip: 110, thigh: 69, arm: 29, photos: "", notes: "Medidas iniciais do plano." }],
  skinLogs: [{ week: isoWeekKey(new Date()), shine: 3, elasticity: 3, oil: 3, acne: 3, dryness: 3, monthlyPhoto: "", notes: "Registro inicial." }]
};

let state = loadState();
let activeEntryType = null;
let deferredInstallPrompt = null;
let notificationSettings = loadNotificationSettings();
let notificationTimers = [];
let pendingServiceWorker = null;
let updateCheckStarted = false;

function workout(id, title, objective, plannedMinutes, exercises) {
  return { id, title, objective, plannedMinutes, exercises };
}

function ex(section, name, objective, execution, muscles, sets, reps, rest, targetRpe, note = "", safety = "green", media = "", image = "") {
  return {
    id: uid(),
    section,
    name,
    objective,
    execution,
    commonErrors: defaultExerciseErrors(section),
    muscles,
    group: Array.isArray(muscles) ? muscles.join(", ") : muscles || "",
    sets,
    reps,
    rest,
    targetRpe,
    load: "",
    safety,
    note,
    media,
    image
  };
}

function defaultExerciseErrors(section) {
  if (section === "Cardio") return "Prender a respiração, perder postura ou aumentar intensidade quando a lombar pede calma.";
  if (section === "Core") return "Compensar com a lombar, prender o ar ou buscar amplitude antes de controle.";
  if (section === "Musculação" || section === "Punho") return "Usar carga acima do controle, acelerar a volta ou perder alinhamento.";
  return "Forçar amplitude, prender a respiração ou transformar aquecimento em esforço alto.";
}

function uid() {
  return globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function seedWorkoutLogs() {
  return [
    { date: dateOffset(-6), workoutId: "A", title: "Glúteos e posteriores" },
    { date: dateOffset(-4), workoutId: "B", title: "Costas, ombros e braços" },
    { date: dateOffset(-2), workoutId: "C", title: "Quadríceps, glúteos e estabilidade" }
  ];
}

function seedCardioLogs() {
  return [
    { date: dateOffset(-5), minutes: 20, type: "esteira" },
    { date: dateOffset(-3), minutes: 18, type: "bicicleta" },
    { date: dateOffset(-1), minutes: 20, type: "elíptico" }
  ];
}

function seedSpineLogs() {
  return Array.from({ length: 8 }, (_, i) => {
    const date = dateOffset(i - 7);
    return { date, lumbarPain: Math.max(1, 4 - (i % 3)), radiation: i % 4 === 0 ? "glúteo" : "nenhuma", numbness: false, legWeakness: false, sittingTime: "40 min", notes: "Base inicial editável." };
  });
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (saved) {
      createLocalBackupSnapshot(saved, "pre-migration");
      return normalizeState(JSON.parse(saved));
    }
    const legacy = localStorage.getItem(LEGACY_STORE_KEY);
    if (legacy) return normalizeState(migrateLegacy(JSON.parse(legacy)));
  } catch {
    localStorage.removeItem(STORE_KEY);
  }
  return structuredClone(defaultState);
}

function migrateLegacy(legacy) {
  const legacyKeys = ["segunda", "terça", "quarta", "quinta", "sexta"];
  const migratedWorkouts = starterWorkouts.map((plan, index) => ({
    ...plan,
    exercises: legacy.workouts?.[legacyKeys[index]] || plan.exercises
  }));
  return { ...structuredClone(defaultState), daily: legacy.daily || {}, spineLogs: legacy.spineLogs || defaultState.spineLogs, bodyLogs: legacy.bodyLogs || defaultState.bodyLogs, workouts: migratedWorkouts };
}

function normalizeState(input) {
  const stateBase = { ...structuredClone(defaultState), ...input };
  try {
    migrateStateSchema(stateBase);
  } catch (error) {
    stateBase.settings ||= {};
    stateBase.settings.lastMigrationError = error.message || String(error);
  }
  if (!Array.isArray(stateBase.workouts) || stateBase.workouts.length < 6 || !stateBase.workouts.every((plan) => plan.objective)) stateBase.workouts = starterWorkouts;
  stateBase.nextWorkoutId ||= stateBase.workouts[0]?.id || "A";
  stateBase.selectedWorkoutId ||= stateBase.nextWorkoutId;
  stateBase.selectedCardioId ||= stateBase.nextWorkoutId;
  stateBase.workoutLogs ||= [];
  stateBase.cardioLogs ||= [];
  stateBase.coachMessages ||= [];
  stateBase.coachConversations ||= [];
  stateBase.pushDiagnostics ||= {};
  stateBase.skinLogs ||= [];
  stateBase.photoLogs ||= [];
  stateBase.settings ||= {};
  stateBase.schemaVersion = SCHEMA_VERSION;
  stateBase.appVersion = APP_VERSION;
  return stateBase;
}

function createLocalBackupSnapshot(raw, label = "manual") {
  try {
    const key = `bj-evolution-backup-${label}-${new Date().toISOString()}`;
    if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
  } catch {}
}

function migrateStateSchema(stateBase) {
  stateBase.schemaVersion ||= 1;
  stateBase.photoLogs ||= [];
  stateBase.settings ||= {};
  if (stateBase.schemaVersion < 3) {
    stateBase.cardioLogs = (stateBase.cardioLogs || []).map((log) => ({ source: log.source || "legacy", ...log }));
  }
  if (stateBase.schemaVersion < 4) {
    stateBase.skinLogs = (stateBase.skinLogs || []).map((log) => ({
      ...log,
      month: log.month || weekToMonth(log.week) || TODAY_KEY.slice(0, 7),
      hydration: log.hydration || log.dryness || 3,
      sensitivity: log.sensitivity || 1
    }));
  }
}

function weekToMonth(week) {
  const year = String(week || "").slice(0, 4);
  return year ? `${year}-${TODAY_KEY.slice(5, 7)}` : "";
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function loadNotificationSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(NOTIFICATION_STORE_KEY) || "null");
    if (saved) {
      return NOTIFICATION_PRESETS.map((preset) => ({ ...preset, enabled: false, ...saved[preset.id] }));
    }
  } catch {
    localStorage.removeItem(NOTIFICATION_STORE_KEY);
  }
  return NOTIFICATION_PRESETS.map((preset) => ({ ...preset, enabled: false, time: preset.defaultTime }));
}

function saveNotificationSettings() {
  const data = Object.fromEntries(notificationSettings.map((item) => [item.id, item]));
  localStorage.setItem(NOTIFICATION_STORE_KEY, JSON.stringify(data));
  syncNotificationPreferencesToBackend();
}

function todayState() {
  state.daily[TODAY_KEY] ||= {
    painNow: 2,
    energy: 3,
    sleep: 7,
    water: 2,
    protein: 90,
    fruits: 1,
    vegetables: 1,
    cardioMinutes: 0,
    trainingMinutes: 0,
    stress: 3,
    mood: 3,
    habits: {}
  };
  return state.daily[TODAY_KEY];
}

function isHabitDone(daily, habit) {
  const aliases = HABIT_ALIASES[habit] || [];
  return Boolean(daily.habits?.[habit] || aliases.some((alias) => daily.habits?.[alias]));
}

function setHabitDone(daily, habit, done = true) {
  daily.habits ||= {};
  daily.habits[habit] = Boolean(done);
}

function greetingForNow() {
  const hour = new Date().getHours();
  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
}

function formatSleepDuration(hours) {
  const value = Number(hours || 0);
  if (!value) return "a registrar";
  const fullHours = Math.floor(value);
  const minutes = Math.round((value - fullHours) * 60);
  return `${fullHours}h${String(minutes).padStart(2, "0")}`;
}

function renderApp() {
  renderDashboard();
  renderWorkouts();
  renderCardio();
  renderHabits();
  renderHistory();
  renderGlow();
  renderEvolution();
  renderCoach();
  renderRoutineCoach();
  renderSpineMonitor();
  renderNotificationSettings();
  renderSettings();
  checkForPwaUpdate(false);
  drawPainChart();
  drawBodyChart();
  drawSkinChart();
}

function setScreen(screen) {
  document.querySelectorAll(".screen").forEach((el) => el.classList.toggle("active", el.id === screen));
  document.querySelectorAll(".nav-item").forEach((btn) => btn.classList.toggle("active", btn.dataset.screen === screen));
  document.querySelectorAll(".bottom-nav-item[data-screen]").forEach((btn) => btn.classList.toggle("active", btn.dataset.screen === screen));
  document.querySelector("[data-more-toggle]")?.classList.toggle("active", !["dashboard", "evolucao", "treinos", "coach"].includes(screen));
  document.getElementById("screenTitle").textContent = document.querySelector(`[data-screen="${screen}"]`)?.textContent || "BJ Evolution";
  document.getElementById("mobileMoreSheet")?.setAttribute("hidden", "");
  if (screen === "coluna") drawPainChart();
  if (screen === "evolucao") drawBodyChart();
  if (screen === "pele") drawSkinChart();
}

function renderEvolution() {
  renderEvolutionTabs();
  renderEvolutionTraining();
  renderEvolutionCardio();
  renderEvolutionSpine();
  renderEvolutionRecovery();
  renderPhotoTimeline();
}

function renderEvolutionTabs() {
  document.querySelectorAll("[data-evolution-tab]").forEach((button) => {
    button.onclick = () => {
      document.querySelectorAll("[data-evolution-tab]").forEach((item) => item.classList.toggle("active", item === button));
      document.querySelectorAll("[data-evolution-pane]").forEach((pane) => pane.classList.toggle("active", pane.dataset.evolutionPane === button.dataset.evolutionTab));
    };
  });
}

function renderEvolutionTraining() {
  const target = document.getElementById("evolutionTraining");
  if (!target) return;
  const leaders = exerciseProgressionLeaders().slice(0, 5);
  target.innerHTML = leaders.length ? leaders.map((item) => `<div class="insight">${escapeHtml(item.name)} evoluiu ${escapeHtml(item.progression || "")}.</div>`).join("") : `<div class="insight">As cargas aparecerão aqui conforme você salvar exercícios.</div>`;
}

function renderEvolutionCardio() {
  const target = document.getElementById("evolutionCardio");
  if (!target) return;
  const week = weeklyStats(0);
  const monthLogs = state.cardioLogs.filter((log) => String(log.date || "").startsWith(TODAY_KEY.slice(0, 7)));
  const monthMinutes = monthLogs.reduce((sum, log) => sum + Number(log.minutes || 0), 0);
  const modes = [...new Set(monthLogs.map((log) => log.type).filter(Boolean))].join(", ") || "a registrar";
  const avgRpe = average(monthLogs.map((log) => log.rpe));
  target.innerHTML = [
    ["Semana", `${week.cardioMinutes} min`, "extraído dos treinos e extras"],
    ["Mês", `${monthMinutes} min`, "frequência acumulada"],
    ["Modalidades", modes, "realizadas"],
    ["RPE médio", avgRpe ? formatNumber(avgRpe, 1) : "-", "quando registrado"]
  ].map(([label, value, note]) => `<article class="summary-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`).join("");
}

function renderEvolutionSpine() {
  const target = document.getElementById("evolutionSpine");
  if (!target) return;
  const week = weeklyStats(0);
  const places = Object.values(state.exercisePain).filter((record) => Number(record.after2h || record.nextDay || 0) >= 5).slice(-3);
  target.innerHTML = [
    `Dor média semanal: ${formatNumber(week.avgPain, 1)}/10.`,
    `Tendência: ${comparePain(week.avgPain, weeklyStats(-1).avgPain)}`,
    `Dormência registrada em ${week.numbnessDays || 0} dia(s) da semana.`,
    `Dor irradiada registrada em ${week.radiationDays || 0} dia(s).`,
    places.length ? `Exercícios a observar: ${places.map((item) => item.exerciseName).filter(Boolean).join(", ")}.` : "Ainda não há exercício associado a piora relevante.",
    `Tempo sentada médio até dor: ${formatNumber(week.avgSittingMinutes, 0)} min.`
  ].map((text) => `<div class="insight">${escapeHtml(text)}</div>`).join("");
}

function renderEvolutionRecovery() {
  const target = document.getElementById("evolutionRecovery");
  if (!target) return;
  const week = weeklyStats(0);
  const daily = todayState();
  target.innerHTML = [
    ["Sono", `${formatNumber(week.avgSleep, 1)}h`, "média semanal"],
    ["Glow Score", week.glowScore, glowLabel(week.glowScore)],
    ["Recovery Score", recoveryScore(week, daily), recoveryLabel(recoveryScore(week, daily))],
    ["Água", `${formatNumber(week.avgWater, 1)}L`, "média semanal"]
  ].map(([label, value, note]) => `<article class="summary-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`).join("");
}

function renderPhotoTimeline() {
  const target = document.getElementById("photoTimeline");
  if (!target) return;
  const months = photoMonths();
  target.innerHTML = months.map((month) => {
    const entries = state.photoLogs.filter((log) => log.month === month);
    return `<article class="photo-month"><div><strong>${monthLabel(month)}</strong><small>${entries.length} foto(s)</small></div><div class="photo-grid">${["frente", "lado direito", "lado esquerdo", "costas", "rosto/pele"].map((type) => {
      const photo = entries.find((item) => item.photoType === type);
      return `<button type="button" data-photo-month="${month}" data-photo-type="${type}">${photo?.dataUrl ? `<img src="${photo.dataUrl}" alt="${type}">` : `<span>${type}</span>`}</button>`;
    }).join("")}</div></article>`;
  }).join("");
  target.querySelectorAll("[data-photo-month]").forEach((button) => button.onclick = () => openEntryModal("photos"));
}

function photoMonths() {
  const current = TODAY_KEY.slice(0, 7);
  const set = new Set([current, ...state.photoLogs.map((item) => item.month), ...state.bodyLogs.map((item) => item.month)]);
  return [...set].filter(Boolean).sort();
}

function monthLabel(month) {
  return new Date(`${month}-01T00:00:00`).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
}

function savePhotoEntry(form, data) {
  const file = form.elements.photoFile?.files?.[0];
  const entry = { id: uid(), month: data.month || TODAY_KEY.slice(0, 7), photoType: data.photoType || "frente", weight: data.weight || "", waist: data.waist || "", notes: data.notes || "", createdAt: new Date().toISOString(), dataUrl: "" };
  state.photoLogs = state.photoLogs.filter((item) => !(item.month === entry.month && item.photoType === entry.photoType)).concat(entry);
  upsertBodyLog({ weight: data.weight, waist: data.waist });
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      entry.dataUrl = reader.result;
      saveState();
      renderEvolution();
    };
    reader.readAsDataURL(file);
  }
}

function handleDeepLink() {
  const route = decodeURIComponent(location.hash.replace(/^#/, ""));
  if (route) openDeepLink(route);
}

function openDeepLink(route = "") {
  const clean = String(route || "").replace(/^#/, "");
  if (clean.includes("/treinos")) return setScreen("treinos");
  if (clean.includes("/coluna")) {
    setScreen("evolucao");
    activateEvolutionTab("dor");
    return;
  }
  if (clean.includes("/coach")) {
    setScreen("coach");
    const match = clean.match(/conversa\/([^/?#]+)/);
    if (match) state.activeCoachConversationId = match[1];
    renderCoach();
    return;
  }
  if (clean.includes("/insights")) return setScreen("insights");
  if (clean.includes("/hoje")) {
    setScreen("dashboard");
    if (clean.includes("acao=agua")) openEntryModal("water");
    if (clean.includes("acao=checkin")) openEntryModal("morning");
    if (clean.includes("acao=checkout")) openEntryModal("night");
    if (clean.includes("acao=sono")) openEntryModal("sleep");
  }
}

function activateEvolutionTab(tab) {
  document.querySelector(`[data-evolution-tab="${tab}"]`)?.click();
}

function renderDashboard() {
  document.getElementById("todayLabel").textContent = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });
  document.getElementById("weekRange").textContent = weekLabel(0);
  renderTodaySmartSummary();
  renderDashboardMetricCards();
  renderPhaseStatus();
  renderWeeklySummary();
  renderProgressBars();
  renderMetricsRegistry();
  renderSmartAlerts();
  renderInsights();
  drawDashboardCharts();
}

function renderPhaseStatus() {
  const target = document.getElementById("phaseStatus");
  if (!target) return;
  const status = phaseStatus();
  target.innerHTML = `
    <div class="phase-card">
      <div>
        <span class="eyebrow">Atual</span>
        <strong>${escapeHtml(status.current.name)}</strong>
        <small>${status.summary}</small>
      </div>
      <div class="phase-actions">
        ${status.achieved ? `<p>Você conquistou os critérios desta fase. Deseja revisar com o ChatGPT antes de evoluir?</p><button class="secondary-action" type="button" data-screen-jump="coach">Revisar com Coach IA</button>` : `<p>${status.nextStep}</p>`}
      </div>
    </div>
  `;
  target.querySelectorAll("[data-screen-jump]").forEach((button) => button.onclick = () => setScreen(button.dataset.screenJump));
}

function renderTodaySmartSummary() {
  const daily = todayState();
  const next = getWorkout(state.nextWorkoutId);
  const action = NextBestActionService.get(daily);
  const pending = dailyPendingItems(daily);
  const coach = state.coachMessages.at(-1)?.message || coachSuggestionForAction(action, daily);
  const greeting = greetingForNow();
  const dateLabel = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });
  document.getElementById("todaySmartSummary").innerHTML = `
    <p class="eyebrow">${greeting}, Bruna</p>
    <h3>Sua próxima ação</h3>
    <button class="primary-action today-start-btn" type="button" data-next-action="${action.type}">${escapeHtml(action.label)}</button>
    <p class="today-date">${dateLabel}</p>
    <div class="today-workout-card">
      <span>Treino atual</span>
      <strong>Treino ${next.id} — ${escapeHtml(next.title)}</strong>
      <small>${escapeHtml(next.objective || "")}</small>
      <button class="secondary-action" type="button" data-screen-jump="treinos">Iniciar treino</button>
    </div>
    <div class="today-brief-grid">
      <span>😴 Sono: <strong>${formatSleepDuration(daily.sleep)}</strong></span>
      <span>😊 Energia: <strong>${daily.energy || 0}/5</strong></span>
      <span>🩺 Dor: <strong>${daily.painNow || 0}/10</strong></span>
      <span>💧 Água: <strong>${formatNumber(daily.water, 1)}L</strong></span>
    </div>
    <div class="today-pending"><strong>${pending.length ? "Falta registrar hoje" : "Dia atualizado. Agora você pode seguir sua rotina."}</strong>${pendingListHtml(pending)}</div>
    <div class="today-coach"><p>Coach IA: “${escapeHtml(limitText(coach, 170))}”</p><div><button class="secondary-action" type="button" data-screen-jump="coach">Conversar</button><button class="secondary-action" type="button" data-screen-jump="insights">Ver análise</button></div></div>
  `;
  document.querySelector("#todaySmartSummary [data-screen-jump]")?.addEventListener("click", (event) => setScreen(event.currentTarget.dataset.screenJump));
  document.querySelectorAll("#todaySmartSummary [data-screen-jump]").forEach((button) => button.onclick = () => setScreen(button.dataset.screenJump));
  document.querySelector("#todaySmartSummary [data-next-action]").onclick = () => runNextBestAction(action);
}

const NextBestActionService = {
  get(daily) {
    const hour = new Date().getHours();
    if (!daily.sleepStart || !daily.sleepEnd) return { type: "sleep", label: "Registrar sono da última noite" };
    if (!daily.wakeMood) return { type: "morning", label: "Fazer check-in da manhã" };
    if (daily.painNow === undefined || daily.painNow === null) return { type: "pain", label: "Registrar dor atual" };
    if (hour >= 6 && hour < 12 && !state.workoutLogs.some((log) => log.date === TODAY_KEY)) return { type: "treinos", label: `Iniciar Treino ${state.nextWorkoutId}` };
    if (Number(daily.water || 0) < APP_CONFIG.goals.waterLiters * 0.45 && hour >= 10 && hour < 18) return { type: "water", label: "Registrar água agora" };
    if (!isHabitDone(daily, HABIT_KEYS.sittingBreaks) && hour >= 10 && hour < 18) return { type: "habitos", label: "Marcar pausa para levantar" };
    if (hour >= 18 && !isHabitDone(daily, HABIT_KEYS.skincareNight)) return { type: "habitos", label: "Marcar skincare da noite" };
    if (hour >= 19 && !daily.dayCheckoutAt) return { type: "night", label: "Encerrar o dia" };
    return { type: "coach", label: "Conversar com o Coach IA" };
  }
};

function runNextBestAction(action) {
  if (["sleep", "morning", "pain", "water", "night"].includes(action.type)) return openEntryModal(action.type);
  if (["treinos", "coach", "habitos"].includes(action.type)) return setScreen(action.type);
}

function dailyPendingItems(daily) {
  return [
    ["Sono", Boolean(daily.sleepStart && daily.sleepEnd)],
    ["Dor inicial", daily.painNow !== undefined && daily.painNow !== null],
    ["Água", Number(daily.water || 0) > 0],
    ["Treino", state.workoutLogs.some((log) => log.date === TODAY_KEY) || isHabitDone(daily, HABIT_KEYS.workout)],
    ["Skincare", isHabitDone(daily, HABIT_KEYS.skincareMorning) || isHabitDone(daily, HABIT_KEYS.skincareNight)],
    ["Check-out", Boolean(daily.dayCheckoutAt)]
  ].filter((item) => !item[1]).map(([label]) => label);
}

function pendingListHtml(items) {
  if (!items.length) return "";
  return `<div>${items.map((item) => `<span>○ ${escapeHtml(item)}</span>`).join("")}</div>`;
}

function coachSuggestionForAction(action, daily) {
  if (action.type === "sleep") return "Registre seu sono primeiro. Esse dado orienta treino, recuperação e Glow Score.";
  if (action.type === "pain") return "Antes do treino, registre sua dor de hoje para acompanhar a lombar com segurança.";
  return `Sua próxima ação é ${action.label.toLowerCase()}. Um passo simples já deixa o dia mais claro.`;
}

function limitText(text, maxChars) {
  const value = String(text || "");
  return value.length > maxChars ? `${value.slice(0, maxChars - 1)}…` : value;
}

function renderDashboardMetricCards() {
  const daily = todayState();
  const current = weeklyStats(0);
  const latestBody = latestBodyLog();
  const next = getWorkout(state.nextWorkoutId);
  const trainingMinutes = weeklyTrainingMinutes(current);
  const cards = [
    { key: "workout", label: "🏋 Treino atual", value: `Treino ${next.id}`, note: next.title, modal: "currentWorkout" },
    { key: "weight", label: "⚖ Peso", value: latestBody.weight ? `${latestBody.weight} kg` : "a registrar", note: "histórico mensal", modal: "weight" },
    { key: "waist", label: "📏 Cintura", value: latestBody.waist ? `${latestBody.waist} cm` : "a registrar", note: "evolução", modal: "waist" },
    { key: "water", label: "💧 Água", value: `${formatNumber(daily.water, 2)}L`, note: `${percent(daily.water, APP_CONFIG.goals.waterLiters)}% da meta`, modal: "water" },
    { key: "sleep", label: "😴 Sono", value: `${formatNumber(daily.sleep, 1)}h`, note: daily.sleepQuality || "qualidade a registrar", modal: "sleep" },
    { key: "pain", label: "🩺 Dor", value: `${daily.painNow || 0}/10`, note: "registrar dor", modal: "pain" },
    { key: "energy", label: "😊 Energia", value: energyLabel(daily.energy), note: `${daily.energy || 0}/5`, modal: "energy" },
    { key: "glow", label: "✨ Glow Score", value: current.glowScore, note: glowLabel(current.glowScore), modal: "glow" },
    { key: "recovery", label: "🌿 Recovery Score", value: recoveryScore(current, daily), note: recoveryLabel(recoveryScore(current, daily)), modal: "recovery" },
    { key: "cardio", label: "🚶 Cardio semanal", value: `${current.cardioMinutes} min`, note: `meta ${APP_CONFIG.goals.cardioMinutesPerWeek} min`, modal: "cardio" },
    { key: "trainingTime", label: "⏱ Tempo semanal de treino", value: `${trainingMinutes} min`, note: "treinos concluídos", modal: "trainingTime" }
  ];
  document.getElementById("dashboardMetricCards").innerHTML = cards.map((card) => `
    <button class="metric metric-card metric-${card.key}" type="button" data-modal="${card.modal}" data-key="${card.key}">
      <span>${card.label}</span>
      <strong>${card.value}</strong>
      <small>${card.note}</small>
    </button>
  `).join("");
  document.querySelectorAll("#dashboardMetricCards [data-modal]").forEach((button) => {
    button.onclick = () => openEntryModal(button.dataset.modal);
  });
}

function renderWeeklySummary() {
  const current = weeklyStats(0);
  const latestBody = latestBodyLog();
  const cards = [
    ["✨ Glow Score", current.glowScore, glowLabel(current.glowScore), "glow"],
    ["🏋 Treinos", current.workouts, `meta ${APP_CONFIG.goals.workoutsPerWeek}`, "workout"],
    ["Peso", latestBody.weight ? `${latestBody.weight} kg` : "a registrar", "mensal", "weight"],
    ["Dor", formatNumber(current.avgPain, 1), "média", "coluna"],
    ["Sono", `${formatNumber(current.avgSleep, 1)}h`, "média", "sleep"],
    ["Energia", formatNumber(current.avgEnergy, 1), "média", "energy"],
    ["Cintura", latestBody.waist ? `${latestBody.waist} cm` : "a registrar", "mensal", "waist"],
    ["🚶 Cardio", `${current.cardioMinutes} min`, `meta ${APP_CONFIG.goals.cardioMinutesPerWeek}`, "cardio-screen"]
  ];
  document.getElementById("weeklySummary").innerHTML = cards.map(([label, value, note, modal]) => `
    <button class="summary-card" type="button" data-modal="${modal}">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${note}</small>
    </button>
  `).join("");
  document.querySelectorAll("#weeklySummary [data-modal]").forEach((button) => {
    button.onclick = () => {
      if (button.dataset.modal === "workout") setScreen("treinos");
      else if (button.dataset.modal === "coluna") { setScreen("evolucao"); setTimeout(() => activateEvolutionTab("dor"), 0); }
      else if (button.dataset.modal === "cardio-screen") { setScreen("evolucao"); setTimeout(() => activateEvolutionTab("cardio"), 0); }
      else openEntryModal(button.dataset.modal);
    };
  });
}

function renderProgressBars() {
  const daily = todayState();
  const current = weeklyStats(0);
  const bars = [
    ["💧 Água", percent(daily.water, APP_CONFIG.goals.waterLiters), `${daily.water || 0}L de ${APP_CONFIG.goals.waterLiters}L`, "water"],
    ["🥩 Proteína", percent(daily.protein, APP_CONFIG.goals.proteinGrams), `${daily.protein || 0}g de ${APP_CONFIG.goals.proteinGrams}g`, "nutrition"],
    ["🏋 Treinos", percent(current.workouts, APP_CONFIG.goals.workoutsPerWeek), `${current.workouts} de ${APP_CONFIG.goals.workoutsPerWeek}`, "workout"],
    ["🚶 Cardio", percent(current.cardioMinutes, APP_CONFIG.goals.cardioMinutesPerWeek), `${current.cardioMinutes}min de ${APP_CONFIG.goals.cardioMinutesPerWeek}min`, "cardio-screen"],
    ["😴 Sono", percent(daily.sleep, APP_CONFIG.goals.sleepHours), `${daily.sleep || 0}h de ${APP_CONFIG.goals.sleepHours}h`, "sleep"]
  ];
  const avg = Math.round(bars.reduce((sum, item) => sum + item[1], 0) / bars.length);
  document.getElementById("goalProgressLabel").textContent = `${avg}%`;
  document.getElementById("progressBars").innerHTML = bars.map(([label, value, note, modal]) => `
    <button class="progress-item" type="button" data-modal="${modal}">
      <div><strong>${label}</strong><span>${note}</span></div>
      <div class="progress-track"><span style="width:${value}%"></span></div>
    </button>
  `).join("");
  document.querySelectorAll("#progressBars [data-modal]").forEach((button) => {
    button.onclick = () => {
      if (button.dataset.modal === "workout") setScreen("treinos");
      else if (button.dataset.modal === "cardio-screen") { setScreen("evolucao"); setTimeout(() => activateEvolutionTab("cardio"), 0); }
      else openEntryModal(button.dataset.modal);
    };
  });
}

function renderMetricsRegistry() {
  const target = document.getElementById("metricsRegistry");
  if (!target) return;
  const latestBody = latestBodyLog();
  const daily = todayState();
  const items = [
    ["💧 Água", `${formatNumber(daily.water, 2)}L`, "water"],
    ["😴 Sono", formatSleepDuration(daily.sleep), "sleep"],
    ["⚖ Peso", latestBody.weight ? `${latestBody.weight} kg` : "a registrar", "weight"],
    ["📏 Cintura", latestBody.waist ? `${latestBody.waist} cm` : "a registrar", "waist"],
    ["🍑 Quadril", latestBody.hip ? `${latestBody.hip} cm` : "a registrar", "measurements"],
    ["💪 Braço", latestBody.arm ? `${latestBody.arm} cm` : "a registrar", "measurements"],
    ["🦵 Coxa", latestBody.thigh ? `${latestBody.thigh} cm` : "a registrar", "measurements"],
    ["🩺 Dor lombar", `${daily.painNow || 0}/10`, "pain"],
    ["〰 Dor irradiada", daily.radiating ? "sim" : "não", "pain"],
    ["😊 Energia", energyLabel(daily.energy), "energy"],
    ["🙂 Humor", moodLabel(daily.mood), "mood"]
  ];
  target.innerHTML = items.map(([label, value, modal]) => `
    <button class="metric metric-card" type="button" data-modal="${modal}">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>registrar</small>
    </button>
  `).join("");
  target.querySelectorAll("[data-modal]").forEach((button) => {
    button.onclick = () => openEntryModal(button.dataset.modal);
  });
}

function renderNotificationSettings() {
  const target = document.getElementById("notificationSettings");
  const status = document.getElementById("notificationStatus");
  if (!target || !status) return;
  const support = notificationSupportStatus();
  status.innerHTML = `
    <div class="alert ${support.kind}">${support.message}</div>
    ${isIosDevice() && !isStandaloneApp() ? `<div class="alert warn">Para receber notificações no iPhone, adicione o BJ Evolution à Tela de Início e abra-o pelo ícone instalado.</div>` : ""}
  `;
  renderNotificationDiagnostics();
  target.innerHTML = notificationSettings.map((item) => `
    <article class="notification-card" data-notification="${item.id}">
      <div class="notification-card-head">
        <div>
          <strong>${escapeHtml(item.label)}</strong>
          <small>${escapeHtml(frequencyLabel(item.frequency))}</small>
        </div>
        <label class="switch"><input type="checkbox" data-field="enabled" ${item.enabled ? "checked" : ""}><span></span></label>
      </div>
      <div class="form-grid">
        <label>Horário <input type="time" data-field="time" value="${item.time || item.defaultTime}"></label>
        <label>Fuso horário <input data-field="timezone" value="${item.timezone || userTimezone()}"></label>
        <label>Frequência
          <select data-field="frequency">
            ${[
              ["daily", "Diária"],
              ["every30m", "A cada 30 min"],
              ["every45m", "A cada 45 min"],
              ["every60m", "A cada 60 min"],
              ["hourly", "A cada hora"],
              ["every2h", "A cada 2 horas"],
              ["weekdays", "Dias úteis"],
              ["weekly", "Semanal"]
            ].map(([value, label]) => `<option value="${value}" ${item.frequency === value ? "selected" : ""}>${label}</option>`).join("")}
          </select>
        </label>
        <label>Dias da semana <input data-field="days" value="${(item.days || [1,2,3,4,5,6,0]).join(",")}" placeholder="0,1,2,3,4,5,6"></label>
        <label>Silêncio início <input type="time" data-field="quietStart" value="${item.quietStart || "22:30"}"></label>
        <label>Silêncio fim <input type="time" data-field="quietEnd" value="${item.quietEnd || "06:30"}"></label>
      </div>
      ${item.id === "sittingBreak" ? `
        <div class="form-grid">
          <label>Início das pausas <input type="time" data-field="activeStart" value="${item.activeStart || "09:00"}"></label>
          <label>Fim das pausas <input type="time" data-field="activeEnd" value="${item.activeEnd || "18:00"}"></label>
          <label>Intervalo
            <select data-field="breakInterval">
              ${[30,45,60].map((value) => `<option value="${value}" ${Number(item.breakInterval || 30) === value ? "selected" : ""}>${value} minutos</option>`).join("")}
            </select>
          </label>
          <label>Somente dias úteis <select data-field="weekdaysOnly"><option value="false">Não</option><option value="true" ${item.weekdaysOnly ? "selected" : ""}>Sim</option></select></label>
        </div>
      ` : ""}
      <label>Rota ao tocar <input data-field="route" value="${escapeAttr(item.route || "/")}"></label>
      <label>Texto da notificação <textarea rows="2" data-field="text">${escapeHtml(item.text || "")}</textarea></label>
    </article>
  `).join("");
  target.querySelectorAll("[data-notification]").forEach((card) => {
    card.querySelectorAll("[data-field]").forEach((field) => {
      field.onchange = field.oninput = () => updateNotificationSetting(card.dataset.notification, field);
    });
  });
}

function updateNotificationSetting(id, field) {
  const item = notificationSettings.find((entry) => entry.id === id);
  if (!item) return;
  const key = field.dataset.field;
  let value = field.type === "checkbox" ? field.checked : field.value;
  if (key === "days") value = String(value).split(",").map((day) => Number(day.trim())).filter((day) => Number.isFinite(day));
  if (key === "weekdaysOnly") value = value === "true";
  if (key === "breakInterval") value = Number(value);
  item[key] = value;
  saveNotificationSettings();
}

function frequencyLabel(value) {
  return {
    daily: "diária",
    every30m: "a cada 30 minutos",
    every45m: "a cada 45 minutos",
    every60m: "a cada 60 minutos",
    hourly: "a cada hora",
    every2h: "a cada 2 horas",
    weekdays: "dias úteis",
    weekly: "semanal"
  }[value] || "personalizada";
}

function renderNotificationDiagnostics() {
  const target = document.getElementById("notificationDiagnostics");
  if (!target) return;
  const permission = "Notification" in window ? Notification.permission : "indisponível";
  const diag = state.pushDiagnostics || {};
  target.innerHTML = `
    <div class="diagnostic-grid">
      <div><span>PWA instalada</span><strong>${isStandaloneApp() ? "sim" : "não"}</strong></div>
      <div><span>Permissão</span><strong>${permissionLabel(permission)}</strong></div>
      <div><span>Service worker</span><strong id="swDiagnostic">verificando</strong></div>
      <div><span>Token registrado</span><strong>${diag.fcmToken ? "sim" : "não"}</strong></div>
      <div><span>Último push enviado</span><strong>${diag.lastPushSentAt ? formatDateTime(diag.lastPushSentAt) : "-"}</strong></div>
      <div><span>Último push recebido</span><strong>${diag.lastPushReceivedAt ? formatDateTime(diag.lastPushReceivedAt) : "-"}</strong></div>
      <div><span>Firebase</span><strong>${firebaseMessagingConfigured() ? "configurado" : "pendente"}</strong></div>
      <div><span>OpenAI backend</span><strong>${appEnv().features?.openAiCoach ? "configurado" : "modo sem IA"}</strong></div>
    </div>
  `;
  serviceWorkerStatus().then((label) => {
    const el = document.getElementById("swDiagnostic");
    if (el) el.textContent = label;
  });
}

function permissionLabel(value) {
  return { granted: "concedida", denied: "negada", default: "pendente" }[value] || value;
}

function userTimezone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Bahia";
}

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

async function serviceWorkerStatus() {
  if (!("serviceWorker" in navigator)) return "inativo";
  const registration = await navigator.serviceWorker.getRegistration().catch(() => null);
  return registration?.active ? "ativo" : "inativo";
}

function appEnv() {
  return window.BJ_EVOLUTION_ENV || {};
}

function firebaseMessagingConfigured() {
  const firebase = appEnv().firebase || {};
  return Boolean(appEnv().features?.firebaseMessaging && firebase.apiKey && firebase.projectId && firebase.messagingSenderId && firebase.appId && firebase.vapidKey);
}

function renderInsights() {
  const insights = InsightsInteligentesService.generate(buildInsightsContext());
  const html = insights.map((text) => `<div class="insight">${text}</div>`).join("");
  document.getElementById("weeklyInsights").innerHTML = insights.slice(0, 5).map((text) => `<div class="insight">${text}</div>`).join("");
  const moduleTarget = document.getElementById("intelligentInsights");
  if (moduleTarget) moduleTarget.innerHTML = html;
}

function buildInsightsContext() {
  return {
    current: weeklyStats(0),
    previous: weeklyStats(-1),
    body: bodyComparison(),
    goals: APP_CONFIG.goals,
    config: APP_CONFIG.insights
  };
}

const InsightsInteligentesService = {
  generate(context) {
    const trends = trendInsights(context).filter(Boolean);
    const correlations = correlationInsights(context).filter(Boolean);
    const performance = performanceInsights(context).filter(Boolean);
    const candidates = [
      ...trends.slice(0, 2),
      ...performance,
      ...correlations.slice(0, 2),
      ...bodyInsights(context),
      ...consistencyInsights(context),
      ...recoveryInsights(context),
      ...trends.slice(2)
    ].filter(Boolean);
    return selectInsightMessages(candidates, context.config.minItems, Math.max(10, context.config.maxItems));
  }
};

function trendInsights({ current, previous, config }) {
  const delta = config.meaningfulDelta;
  return [
    compareInsight(current.avgPain, previous.avgPain, delta.pain, {
      lower: "A dor lombar diminuiu em relação à semana anterior. Mantenha as pausas ao sentar e registre como a lombar responde após os treinos.",
      higher: "A dor lombar ficou um pouco mais presente nesta semana. Vale reduzir cargas quando necessário e priorizar mobilidade leve.",
      stable: "Sua dor lombar ficou estável. Continue observando quais exercícios deixam o corpo mais confortável."
    }, true),
    compareInsight(current.avgEnergy, previous.avgEnergy, delta.energy, {
      higher: "Sua energia aumentou nesta semana. Reforce as escolhas que ajudaram: sono, água e refeições simples.",
      lower: "Sua energia ficou mais baixa nesta semana. Uma próxima boa ação é proteger o sono e ajustar a intensidade do treino.",
      stable: "Sua energia ficou estável. Pequenos ajustes em sono e hidratação podem abrir espaço para melhorar."
    }),
    compareInsight(current.avgSleep, previous.avgSleep, delta.sleep, {
      higher: "Seu sono melhorou nesta semana. Manter esse horário mais regular pode favorecer recuperação e Glow Score.",
      lower: "Seu sono reduziu um pouco nesta semana. Tente antecipar a rotina da noite em 20 minutos.",
      stable: "Seu sono ficou estável. Se quiser evoluir, escolha um ritual simples para desacelerar antes de dormir."
    }),
    compareInsight(current.avgWater, previous.avgWater, delta.hydration, {
      higher: "Sua hidratação melhorou. Continue deixando água visível durante o dia para manter esse padrão.",
      lower: "Sua hidratação ficou um pouco menor. Um lembrete nos períodos sentada pode ajudar bastante.",
      stable: "Sua hidratação ficou estável. Uma garrafa por perto facilita manter a meta sem esforço."
    }),
    compareInsight(current.glowScore, previous.glowScore, delta.glow, {
      higher: "Seu Glow Score subiu nesta semana. Sono, água e constância estão trabalhando a seu favor.",
      lower: "Seu Glow Score pediu mais cuidado nesta semana. Escolha uma meta pequena: água, sono ou skincare.",
      stable: "Seu Glow Score ficou estável. A próxima melhora pode vir de uma rotina noturna mais consistente."
    })
  ];
}

function bodyInsights({ body, config }) {
  const insights = [];
  if (body.hasWeight) {
    insights.push(body.weightDelta < -config.weightStableDelta ? "Seu peso reduziu em relação ao registro anterior. Observe junto com energia, força e cintura para interpretar com qualidade." : body.weightDelta > config.weightStableDelta ? "Seu peso subiu um pouco. Use isso como informação, junto de treino, sono e medidas." : "Seu peso ficou estável. Estabilidade também ajuda a enxergar melhor a evolução física.");
  }
  if (body.waistDelta <= -config.meaningfulDelta.waist) {
    insights.push("Sua cintura diminuiu. Continue combinando treino, caminhada leve e hidratação com constância.");
  } else if (Math.abs(body.waistDelta) < config.meaningfulDelta.waist && body.hasWaist) {
    insights.push("Sua cintura ficou estável. Isso também é dado útil para ajustar o plano com calma.");
  }
  if (Math.abs(body.weightDelta) <= config.weightStableDelta && body.hasWeight) {
    insights.push("Seu peso estabilizou. Observe junto com cintura, energia e força para entender melhor a evolução.");
  }
  return insights;
}

function performanceInsights({ current }) {
  const leaders = exerciseProgressionLeaders();
  const pain = painfulExerciseLeaders();
  const avgTraining = averageTrainingMinutes(current);
  return [
    `Tempo semanal de cardio: ${current.cardioMinutes} minutos. Use esse número para ajustar condicionamento sem pressa.`,
    `Tempo médio de treino: ${avgTraining || 0} minutos. Isso ajuda a entender carga total da semana.`,
    leaders.length ? `Exercícios que mais evoluíram: ${leaders.slice(0, 2).map((item) => `${item.name} ${item.delta > 0 ? "+" : ""}${formatNumber(item.delta, 1)}kg`).join(", ")}.` : "Ainda estamos formando histórico de cargas. Salve os exercícios para enxergar evolução.",
    pain.length ? `Exercícios que mais pediram observação de dor: ${pain.slice(0, 2).map((item) => `${item.name} (${item.maxPain}/10)`).join(", ")}. Isso não proíbe o exercício; apenas orienta atenção.` : "Nenhum exercício se destacou por dor nos registros recentes."
  ];
}

function consistencyInsights({ current, previous, goals, config }) {
  const insights = [];
  if (current.workouts >= goals.workoutsPerWeek) {
    insights.push("Sua frequência de treinos foi consistente. Mantenha a sequência A-E e conclua o próximo treino quando o corpo estiver pronto.");
  } else if (current.workouts > 0) {
    insights.push(`Você treinou ${current.workouts} ${plural(current.workouts, "vez", "vezes")} nesta semana. Um próximo treino bem feito já mantém a sequência viva.`);
  }
  if (current.cardioMinutes >= goals.cardioMinutesPerWeek) {
    insights.push("Seu cardio foi consistente. Esse volume ajuda condicionamento, circulação e recuperação.");
  } else if (current.cardioMinutes > previous.cardioMinutes + config.meaningfulDelta.cardioMinutes) {
    insights.push("Seu cardio aumentou em relação à semana anterior. Continue escolhendo aparelhos confortáveis para a lombar.");
  }
  return insights;
}

function correlationInsights({ current, previous, config }) {
  const insights = [];
  const sleptWell = current.dailyRows.filter((day) => Number(day.sleep || 0) >= config.goodSleepHours && Number(day.energy || 0) > 0);
  const sleptLess = current.dailyRows.filter((day) => Number(day.sleep || 0) < config.goodSleepHours && Number(day.sleep || 0) > 0 && Number(day.energy || 0) > 0);
  if (sleptWell.length >= 2 && average(sleptWell.map((day) => day.energy)) > average(sleptLess.map((day) => day.energy)) + 0.4) {
    insights.push("Nos dias em que você dormiu mais de 7 horas, sua energia foi maior. Vale proteger esse padrão sempre que possível.");
  }
  if (current.avgSittingMinutes > 0 && current.avgPain > 0 && current.avgSittingMinutes > 45) {
    insights.push("Nas semanas com mais tempo sentada, a lombar merece pausas programadas. Levantar por poucos minutos já ajuda.");
  }
  if (current.avgSittingMinutes > previous.avgSittingMinutes + config.meaningfulDelta.sittingMinutes && current.avgPain > previous.avgPain + config.meaningfulDelta.pain) {
    insights.push("Sua dor apareceu mais nas semanas com mais tempo sentada. Pausas curtas e frequentes podem ser uma boa próxima ação.");
  }
  if (current.walkingDays >= 1 && current.walkingPainAverage > 0 && current.nonWalkingPainAverage > 0 && current.walkingPainAverage + 0.4 < current.nonWalkingPainAverage) {
    insights.push("Nos dias com caminhada ou esteira, sua dor ficou menor. Uma caminhada leve após o treino pode ser uma boa estratégia.");
  }
  return insights;
}

function recoveryInsights({ current }) {
  const insights = [];
  if (current.radiationDays > 0) {
    insights.push("A dor irradiada apareceu em alguns registros. Continue anotando o local e ajuste o treino com movimentos mais confortáveis.");
  }
  if (current.numbnessDays > 0) {
    insights.push("A dormência apareceu nos registros. Acompanhar frequência e contexto ajuda a conversar melhor com a equipe médica.");
  }
  return insights;
}

function selectInsightMessages(candidates, minItems, maxItems) {
  const unique = [...new Set(candidates)];
  const selected = unique.slice(0, maxItems);
  const fallbacks = [
    "Você já tem dados importantes para enxergar padrões. Continue registrando sono, dor, treino e água com simplicidade.",
    "Uma pequena ação para a próxima semana: manter pausas ao sentar e registrar a dor 2h após o treino.",
    "Seu acompanhamento está ficando mais completo. Quanto mais regular o registro, melhores serão os ajustes."
  ];
  while (selected.length < minItems) selected.push(fallbacks[selected.length % fallbacks.length]);
  return selected.slice(0, maxItems);
}

function compareInsight(current, previous, threshold, messages, lowerIsBetter = false) {
  if (!current || !previous) return "";
  const diff = current - previous;
  if (Math.abs(diff) < threshold) return messages.stable;
  if (lowerIsBetter) return diff < 0 ? messages.lower : messages.higher;
  return diff > 0 ? messages.higher : messages.lower;
}

function renderSmartAlerts() {
  const alerts = buildSmartAlerts();
  document.getElementById("alerts").innerHTML = alerts.map((text) => `<div class="alert warn">${text}</div>`).join("") || `<div class="alert">Tudo fluindo bem hoje. Mantenha o ritmo com leveza.</div>`;
}

function buildSmartAlerts() {
  const current = weeklyStats(0);
  const recentDaily = lastNDaily(7);
  const alerts = [];
  const lastWorkoutDate = state.workoutLogs.map((l) => l.date).sort().at(-1);
  if (!lastWorkoutDate || daysBetween(lastWorkoutDate, TODAY_KEY) > APP_CONFIG.alertRules.daysWithoutWorkout) {
    alerts.push("⚠ Seu corpo está pronto para retomar com calma: o próximo treino segue reservado para você.");
  }
  if (streak(recentDaily, (item) => Number(item.sleep || 0) < APP_CONFIG.alertRules.lowSleepHours) >= APP_CONFIG.alertRules.lowSleepStreak) {
    alerts.push("⚠ Seu sono pediu atenção nos últimos dias. Uma noite mais tranquila pode apoiar dor, pele e energia.");
  }
  if (streak(state.spineLogs.slice(-7), (item) => Number(item.lumbarPain || 0) >= APP_CONFIG.alertRules.highPain) >= APP_CONFIG.alertRules.highPainStreak) {
    alerts.push("⚠ Sua lombar vem pedindo cuidado extra. Registre os sintomas e ajuste a intensidade com gentileza.");
  }
  if (!Number(todayState().water || 0)) alerts.push("⚠ A água de hoje ainda está esperando registro. Um copo agora já movimenta a meta.");
  if (current.cardioMinutes < APP_CONFIG.goals.cardioMinutesPerWeek * APP_CONFIG.alertRules.cardioMinimumRatio) {
    alerts.push("⚠ Seu cardio semanal ainda tem espaço para crescer com uma sessão leve e confortável.");
  }
  return alerts;
}

function renderWorkouts() {
  const current = getWorkout(state.selectedWorkoutId);
  const next = getWorkout(state.nextWorkoutId);
  const session = workoutSession(current.id);
  document.getElementById("sequenceTitle").textContent = `Próximo: Treino ${next.id} • ${next.title}`;
  document.getElementById("sequenceSubtitle").textContent = `${current.objective || ""} Tempo previsto: ${current.plannedMinutes || "-"} min. ${state.lastCompletedWorkoutId ? `Último concluído: Treino ${state.lastCompletedWorkoutId}` : "Ao concluir, o aplicativo libera automaticamente o próximo treino."}`;
  renderWorkoutTabs("workoutTabs", state.selectedWorkoutId, (id) => {
    state.selectedWorkoutId = id;
    saveState();
    renderWorkouts();
  });
  const checkoutBtn = document.getElementById("completeWorkoutBtn");
  checkoutBtn.textContent = "Ir para Check-out";
  checkoutBtn.disabled = !hasWorkoutStarted(session);
  checkoutBtn.title = hasWorkoutStarted(session) ? "Abrir check-out do treino" : "Preencha o check-in e inicie o treino primeiro";
  const stack = document.getElementById("workoutSections");
  stack.innerHTML = "";
  stack.appendChild(workoutControlPanel(current));
  APP_CONFIG.trainingSections.forEach((section) => {
    const items = current.exercises.filter((item) => item.section === section);
    if (!items.length) return;
    const block = document.createElement("div");
    block.className = "workout-block";
    block.innerHTML = `<h3>${section}</h3>`;
    items.forEach((item, index) => block.appendChild(workoutStepCard(current, item, items, index)));
    stack.appendChild(block);
  });
  syncWorkoutTimer(current.id);
}

function workoutControlPanel(plan) {
  const session = workoutSession(plan.id);
  const stats = workoutCompletionStats(plan, session);
  const elapsed = workoutElapsedSeconds(session);
  const paused = workoutPausedSeconds(session);
  const realMinutes = session.status === "completed" ? Math.round(elapsed / 60) : null;
  const comparison = session.status === "completed" ? compareWorkoutTime(realMinutes, plan.plannedMinutes) : null;
  const primary = workoutPrimaryAction(session);
  const hasCheckin = Boolean(todayState().workoutCheckin?.[plan.id]);
  const primaryDisabled = primary.disabled || (!hasCheckin && session.status === "not_started");
  const primaryLabel = !hasCheckin && session.status === "not_started" ? "Salve o check-in para iniciar" : primary.label;
  const panel = document.createElement("div");
  panel.className = "panel workout-control";
  panel.innerHTML = `
    <div class="workout-control-head">
      <div>
        <p class="eyebrow">Treino ${plan.id}</p>
        <h3>${escapeHtml(plan.title)}</h3>
        <p>${escapeHtml(plan.objective || "")}</p>
      </div>
      <span class="status-pill ${session.status}">${workoutStatusLabel(session.status)}</span>
    </div>
    <div class="timer-grid">
      <div><span>Cronômetro total</span><strong id="workoutTimer">${formatTimer(elapsed)}</strong></div>
      <div><span>Descanso</span><strong id="restTimer">${formatTimer(0)}</strong></div>
      <div><span>Previsto</span><strong>${plan.plannedMinutes || "-"} min</strong></div>
      <div><span>Real</span><strong>${realMinutes === null ? "após conclusão" : `${realMinutes} min`}</strong></div>
    </div>
    <div class="workout-effort-grid">
      <div><span>Tempo total</span><strong data-workout-total>${formatTimer(elapsed + paused)}</strong></div>
      <div><span>Tempo pausado</span><strong data-workout-paused>${formatTimer(paused)}</strong></div>
      <div><span>Tempo ativo</span><strong data-workout-active>${formatTimer(elapsed)}</strong></div>
      <div><span>Etapas concluídas</span><strong>${stats.percent}%</strong></div>
      <div><span>Exercícios</span><strong>${stats.completedExercises}/${stats.totalExercises}</strong></div>
      <div><span>Cardio</span><strong>${stats.cardioCompleted}/${stats.totalCardio}</strong></div>
    </div>
    ${comparison ? `<p class="coach-step">${escapeHtml(comparison.message)}</p>` : ""}
    <div class="timer-actions primary-flow">
      <button class="primary-action" type="button" data-workout-primary ${primaryDisabled ? "disabled" : ""}>${primaryLabel}</button>
      <button class="secondary-action" type="button" data-checkout ${hasWorkoutStarted(session) ? "" : "disabled"}>Ir para Check-out</button>
      <button class="secondary-action danger-soft" type="button" data-cancel ${session.status === "in_progress" || session.status === "paused" ? "" : "disabled"}>Cancelar treino</button>
    </div>
    <div class="timer-actions rest-actions">
      <span>Descanso auxiliar</span>
      <button class="secondary-action" type="button" data-rest="45">45s</button>
      <button class="secondary-action" type="button" data-rest="60">60s</button>
      <button class="secondary-action" type="button" data-rest="75">75s</button>
      <button class="secondary-action" type="button" data-rest="90">90s</button>
    </div>
  `;
  panel.querySelector("[data-workout-primary]").onclick = () => handleWorkoutPrimaryAction(plan.id);
  panel.querySelector("[data-checkout]").onclick = scrollToWorkoutCheckout;
  panel.querySelector("[data-cancel]").onclick = () => cancelWorkout(plan.id);
  panel.querySelectorAll("[data-rest]").forEach((btn) => btn.onclick = () => startRestTimer(Number(btn.dataset.rest)));
  return panel;
}

function renderWorkoutTabs(targetId, selected, onSelect) {
  const wrap = document.getElementById(targetId);
  wrap.innerHTML = "";
  state.workouts.forEach((plan) => {
    const btn = document.createElement("button");
    btn.textContent = `Treino ${plan.id}`;
    btn.className = plan.id === selected ? "active" : "";
    btn.onclick = () => onSelect(plan.id);
    wrap.appendChild(btn);
  });
}

function workoutStepCard(plan, item, sectionItems = [], index = 0) {
  const section = item.section || "";
  if (section === "Check-in") return checkInCard(plan, item);
  if (section === "Aquecimento") return warmupCard(plan, item);
  if (section === "Mobilidade/ativação") return activationCard(plan, item);
  if (section === "Musculação" || section === "Punho") return strengthExerciseCard(plan, item);
  if (section === "Core") return coreCard(plan, item);
  if (section === "Cardio") return cardioStepCard(plan, item, sectionItems, index);
  if (section === "Desaquecimento") return cooldownCard(plan, item);
  if (section === "Check-out") return checkoutCard(plan, item);
  return strengthExerciseCard(plan, item);
}

function stepHeader(item, label) {
  return `
    <div class="exercise-top">
      <div class="exercise-title">
        <strong>${escapeHtml(item.name)}</strong>
        <span>${escapeHtml(label || item.section || "")}</span>
      </div>
      ${item.safety ? `<span class="safety ${item.safety}" title="Segurança lombar: ${item.safety}"></span>` : ""}
    </div>
  `;
}

function checkInCard(plan, item) {
  const data = todayState().workoutCheckin?.[plan.id] || {};
  const session = workoutSession(plan.id);
  const locked = hasWorkoutStarted(session) && !session.editingCheckin;
  const card = document.createElement("article");
  card.className = "exercise-card guided-card checkin-card";
  if (locked) {
    card.innerHTML = `
      ${stepHeader(item, "Check-in salvo")}
      <p class="coach-step">Energia inicial: ${energyLabel(Number(data.energy || 0))}. Dor inicial: ${Number(data.pain || 0)}/10. ${escapeHtml(data.readiness || "")}</p>
      ${data.notes ? `<p>${escapeHtml(data.notes)}</p>` : ""}
      <div class="dialog-actions">
        <button class="secondary-action" type="button" data-edit-checkin>Editar check-in</button>
      </div>
    `;
    card.querySelector("[data-edit-checkin]").onclick = () => {
      session.editingCheckin = true;
      saveState();
      renderWorkouts();
    };
    return card;
  }
  card.innerHTML = `
    ${stepHeader(item, "Comece pelo estado do corpo hoje")}
    <p class="coach-step">${escapeHtml(item.objective || "Um minuto para ajustar o treino ao seu dia.")}</p>
    <div class="form-grid">
      <label>Energia inicial
        <select data-checkin="energy">
          ${[["5", "😀 Excelente"], ["4", "🙂 Boa"], ["3", "😐 Média"], ["2", "😣 Baixa"], ["1", "😫 Muito baixa"]].map(([value, text]) => `<option value="${value}" ${String(data.energy || "") === value ? "selected" : ""}>${text}</option>`).join("")}
        </select>
      </label>
      <label>Dor inicial
        <input type="number" min="0" max="10" value="${data.pain ?? ""}" data-checkin="pain" placeholder="0 a 10">
      </label>
      <label>Como está o corpo?
        <select data-checkin="readiness">
          ${["Pronta para treinar", "Preciso aquecer com calma", "Quero observar a lombar", "Hoje será mais leve"].map((text) => `<option ${data.readiness === text ? "selected" : ""}>${text}</option>`).join("")}
        </select>
      </label>
    </div>
    <label>Observações rápidas <textarea rows="2" data-checkin="notes">${data.notes || ""}</textarea></label>
    <div class="dialog-actions">
      <button class="primary-action" type="button" data-save-checkin>Salvar check-in</button>
      ${hasWorkoutStarted(session) ? `<button class="secondary-action" type="button" data-cancel-edit-checkin>Cancelar edição</button>` : ""}
    </div>
  `;
  card.querySelector("[data-save-checkin]").onclick = () => saveWorkoutCheckIn(plan, card);
  const cancel = card.querySelector("[data-cancel-edit-checkin]");
  if (cancel) cancel.onclick = () => {
    session.editingCheckin = false;
    saveState();
    renderWorkouts();
  };
  return card;
}

function warmupCard(plan, item) {
  const card = document.createElement("article");
  card.className = "exercise-card guided-card warmup-card";
  card.innerHTML = `
    ${stepHeader(item, "Prepare o corpo")}
    <div class="step-focus">
      <span>Tempo</span><strong>${escapeHtml(item.reps || item.sets || "5 min")}</strong>
      <span>Descanso</span><strong>${escapeHtml(item.rest || "sem pausa")}</strong>
    </div>
    <p>${escapeHtml(item.execution || item.note || "Movimento leve, confortável e progressivo.")}</p>
    ${youtubeEmbed(item.media)}
    <div class="dialog-actions">
      <button class="primary-action" type="button" data-complete-step>Concluir aquecimento</button>
    </div>
  `;
  card.querySelector("[data-complete-step]").onclick = () => completeWorkoutStep(plan.id, item.id, "Aquecimento concluído.");
  return card;
}

function activationCard(plan, item) {
  const card = document.createElement("article");
  card.className = "exercise-card guided-card activation-card";
  card.innerHTML = `
    ${stepHeader(item, "Ativação e controle")}
    <div class="exercise-meta compact-meta">
      <span>Séries: <strong>${escapeHtml(item.sets || "-")}</strong></span>
      <span>Reps/tempo: <strong>${escapeHtml(item.reps || "-")}</strong></span>
      <span>Descanso: <strong>${escapeHtml(item.rest || "-")}</strong></span>
    </div>
    <p>${escapeHtml(item.execution || item.note || "Priorize controle, respiração e amplitude confortável.")}</p>
    <div class="compact-log">
      <label>Dor durante <input type="number" min="0" max="10" value="${recordFor(item).during ?? ""}" data-record="during"></label>
      <label>Observações <input value="${recordFor(item).notes || ""}" data-record="notes"></label>
    </div>
    <div class="dialog-actions"><button class="primary-action" type="button" data-save-simple>Salvar etapa</button></div>
  `;
  card.querySelector("[data-save-simple]").onclick = () => saveExerciseRecord(plan, item, card);
  return card;
}

function strengthExerciseCard(plan, item) {
  const record = state.exercisePain[`${TODAY_KEY}:${item.id}`] || {};
  const history = exerciseHistory(plan.id, item.id);
  const last = history.at(-1);
  const pr = personalRecord(history);
  const card = document.createElement("article");
  card.className = "exercise-card";
  card.innerHTML = `
    <div class="exercise-top">
      <div class="exercise-title">
        <strong>${escapeHtml(item.name)}</strong>
        <span>${escapeHtml(item.group || "Grupo não informado")}</span>
      </div>
      <span class="safety ${item.safety}" title="Segurança lombar: ${item.safety}"></span>
    </div>
    <div class="exercise-objective"><strong>Objetivo:</strong> ${escapeHtml(item.objective || "-")}</div>
    ${youtubeEmbed(item.media)}
    ${item.image ? `<img class="exercise-image" src="${escapeAttr(item.image)}" alt="Demonstração de ${escapeAttr(item.name)}">` : ""}
    <div class="exercise-meta">
      <span>Séries: <strong>${escapeHtml(item.sets || "-")}</strong></span>
      <span>Reps/tempo: <strong>${escapeHtml(item.reps || "-")}</strong></span>
      <span>Descanso: <strong>${escapeHtml(item.rest || "-")}</strong></span>
      <span>RPE alvo: <strong>${escapeHtml(item.targetRpe || "-")}</strong></span>
    </div>
    <div class="exercise-detail-grid">
      <div><strong>Execução</strong><p>${escapeHtml(item.execution || item.note || "")}</p></div>
      <div><strong>Principais erros</strong><p>${escapeHtml(item.commonErrors || "-")}</p></div>
      <div><strong>Músculos</strong><p>${escapeHtml(Array.isArray(item.muscles) ? item.muscles.join(", ") : item.group || "-")}</p></div>
    </div>
    <div class="pain-log exercise-log">
      <label>Carga usada <input value="${record.loadUsed ?? ""}" data-record="loadUsed" placeholder="kg"></label>
      <label>Reps realizadas <input value="${record.repsDone ?? ""}" data-record="repsDone"></label>
      <label>RPE percebido <input type="number" min="1" max="10" value="${record.rpeDone ?? ""}" data-record="rpeDone"></label>
      <label>Dor durante <input type="number" min="0" max="10" value="${record.during ?? ""}" data-record="during"></label>
      <label>Dor 2h depois <input type="number" min="0" max="10" value="${record.after2h ?? ""}" data-record="after2h"></label>
      <label>Dor dia seguinte <input type="number" min="0" max="10" value="${record.nextDay ?? ""}" data-record="nextDay"></label>
    </div>
    <label>Observações <textarea rows="3" data-record="notes">${record.notes || ""}</textarea></label>
    <div class="exercise-history">
      <span>Última carga: <strong>${last?.loadUsed || "-"}</strong></span>
      <span>Último treino: <strong>${last ? formatDate(last.date) : "-"}</strong></span>
      <span>Recorde pessoal: <strong>${pr || "-"}</strong></span>
      <span>Progressão: <strong>${progressionText(history)}</strong></span>
    </div>
    <div class="dialog-actions">
      <button class="secondary-action" type="button" data-edit>Editar</button>
      <button class="primary-action" type="button" data-save-exercise>Salvar exercício</button>
    </div>
  `;
  card.querySelector("[data-edit]").onclick = () => openExerciseDialog(plan, item);
  card.querySelector("[data-save-exercise]").onclick = () => saveExerciseRecord(plan, item, card);
  return card;
}

function coreCard(plan, item) {
  const record = recordFor(item);
  const card = document.createElement("article");
  card.className = "exercise-card guided-card core-card";
  card.innerHTML = `
    ${stepHeader(item, "Estabilidade sem pressa")}
    <div class="exercise-meta compact-meta">
      <span>Séries: <strong>${escapeHtml(item.sets || "-")}</strong></span>
      <span>Reps/tempo: <strong>${escapeHtml(item.reps || "-")}</strong></span>
      <span>Descanso: <strong>${escapeHtml(item.rest || "-")}</strong></span>
      <span>RPE alvo: <strong>${escapeHtml(item.targetRpe || "-")}</strong></span>
    </div>
    <div class="exercise-detail-grid two-detail">
      <div><strong>Execução</strong><p>${escapeHtml(item.execution || item.note || "")}</p></div>
      <div><strong>Atenção</strong><p>${escapeHtml(item.commonErrors || "Mantenha respiração contínua e lombar confortável.")}</p></div>
    </div>
    <div class="compact-log">
      <label>RPE percebido <input type="number" min="1" max="10" value="${record.rpeDone ?? ""}" data-record="rpeDone"></label>
      <label>Dor durante <input type="number" min="0" max="10" value="${record.during ?? ""}" data-record="during"></label>
      <label>Observações <input value="${record.notes || ""}" data-record="notes"></label>
    </div>
    <div class="dialog-actions"><button class="primary-action" type="button" data-save-simple>Salvar core</button></div>
  `;
  card.querySelector("[data-save-simple]").onclick = () => saveExerciseRecord(plan, item, card);
  return card;
}

function cardioStepCard(plan, item, sectionItems, index) {
  const record = recordFor(item);
  const stage = cardioStageInfo(item);
  const status = todayState().cardioStages?.[plan.id] || {};
  const isActive = Number(status.activeIndex || 0) === index;
  const displaySeconds = isActive ? Number(status.remaining || stage.seconds || 0) : Number(stage.seconds || 0);
  const card = document.createElement("article");
  card.className = `exercise-card guided-card cardio-card ${isActive ? "active-stage" : ""}`;
  card.innerHTML = `
    ${stepHeader(item, `Etapa ${index + 1} de ${sectionItems.length}`)}
    <div class="cardio-stage-grid">
      <div><span>Tempo</span><strong>${escapeHtml(stage.time || item.reps || "-")}</strong></div>
      <div><span>Velocidade</span><strong>${escapeHtml(stage.speed || "-")}</strong></div>
      <div><span>Inclinação</span><strong>${escapeHtml(stage.incline || "-")}</strong></div>
      <div><span>RPE</span><strong>${escapeHtml(item.targetRpe || stage.rpe || "-")}</strong></div>
    </div>
    <p>${escapeHtml(item.execution || item.note || "Cardio em ritmo confortável, observando a lombar.")}</p>
    <div class="cardio-timer">
      <span>Cronômetro da etapa</span>
      <strong data-cardio-display>${formatTimer(displaySeconds)}</strong>
    </div>
    <div class="compact-log">
      <label>RPE percebido <input type="number" min="1" max="10" value="${record.rpeDone ?? ""}" data-record="rpeDone"></label>
      <label>Dor durante <input type="number" min="0" max="10" value="${record.during ?? ""}" data-record="during"></label>
      <label>Observações <input value="${record.notes || ""}" data-record="notes"></label>
    </div>
    <div class="dialog-actions">
      <button class="secondary-action" type="button" data-start-cardio>${isActive ? "Reiniciar etapa" : "Iniciar etapa"}</button>
      <button class="secondary-action" type="button" data-next-cardio>${index + 1 >= sectionItems.length ? "Manter etapa" : "Próxima etapa"}</button>
      <button class="primary-action" type="button" data-save-simple>Salvar cardio</button>
    </div>
  `;
  card.querySelector("[data-start-cardio]").onclick = () => startCardioStage(plan.id, index, stage.seconds, card);
  card.querySelector("[data-next-cardio]").onclick = () => moveToNextCardioStage(plan.id, index, sectionItems.length);
  card.querySelector("[data-save-simple]").onclick = () => saveExerciseRecord(plan, item, card);
  return card;
}

function cooldownCard(plan, item) {
  const record = recordFor(item);
  const card = document.createElement("article");
  card.className = "exercise-card guided-card cooldown-card";
  card.innerHTML = `
    ${stepHeader(item, "Volte ao repouso")}
    <div class="step-focus">
      <span>Tempo</span><strong>${escapeHtml(item.reps || "3-5 min")}</strong>
      <span>Ritmo</span><strong>leve</strong>
    </div>
    <p>${escapeHtml(item.execution || item.note || "Respire, reduza o ritmo e observe como a lombar responde.")}</p>
    <div class="compact-log">
      <label>Dor ao finalizar <input type="number" min="0" max="10" value="${record.during ?? ""}" data-record="during"></label>
      <label>Observações <input value="${record.notes || ""}" data-record="notes"></label>
    </div>
    <div class="dialog-actions"><button class="primary-action" type="button" data-save-simple>Salvar desaquecimento</button></div>
  `;
  card.querySelector("[data-save-simple]").onclick = () => saveExerciseRecord(plan, item, card);
  return card;
}

function checkoutCard(plan, item) {
  const data = todayState().workoutCheckout?.[plan.id] || {};
  const session = workoutSession(plan.id);
  const pending = incompleteWorkoutItems(plan, session);
  const started = hasWorkoutStarted(session);
  const card = document.createElement("article");
  card.className = "exercise-card guided-card checkout-card";
  card.innerHTML = `
    ${stepHeader(item, "Fechamento do treino")}
    <p class="coach-step">Finalize com uma leitura simples do corpo. O app registra e mantém o próximo treino na sequência correta.</p>
    <div class="form-grid">
      <label>Energia final
        <select data-checkout="energy">
          ${[["5", "😀 Excelente"], ["4", "🙂 Boa"], ["3", "😐 Média"], ["2", "😣 Baixa"], ["1", "😫 Muito baixa"]].map(([value, text]) => `<option value="${value}" ${String(data.energy || "") === value ? "selected" : ""}>${text}</option>`).join("")}
        </select>
      </label>
      <label>Dor final <input type="number" min="0" max="10" value="${data.pain ?? ""}" data-checkout="pain" placeholder="0 a 10"></label>
      <label>RPE geral <input type="number" min="1" max="10" value="${data.rpe ?? ""}" data-checkout="rpe" placeholder="1 a 10"></label>
    </div>
    <label>Observações <textarea rows="3" data-checkout="notes">${data.notes || ""}</textarea></label>
    <div class="pending-steps">
      <strong>Etapas ainda sem registro</strong>
      ${pending.length ? `<ul>${pending.map((step) => `<li>${escapeHtml(step.section)} · ${escapeHtml(step.name)}</li>`).join("")}</ul>` : `<p>Todas as etapas principais foram registradas.</p>`}
    </div>
    <div class="dialog-actions">
      <button class="primary-action" type="button" data-finish-workout ${started ? "" : "disabled"}>Concluir treino</button>
    </div>
  `;
  card.querySelector("[data-finish-workout]").onclick = () => saveWorkoutCheckout(plan, card);
  return card;
}

function recordFor(item) {
  return state.exercisePain[`${TODAY_KEY}:${item.id}`] || {};
}

function saveWorkoutCheckIn(plan, card) {
  const daily = todayState();
  daily.workoutCheckin ||= {};
  daily.workoutCheckin[plan.id] = {
    date: TODAY_KEY,
    energy: Number(card.querySelector("[data-checkin='energy']")?.value || 0),
    pain: Number(card.querySelector("[data-checkin='pain']")?.value || 0),
    readiness: card.querySelector("[data-checkin='readiness']")?.value || "",
    notes: card.querySelector("[data-checkin='notes']")?.value || ""
  };
  if (daily.workoutCheckin[plan.id].energy) daily.energy = daily.workoutCheckin[plan.id].energy;
  if (Number.isFinite(daily.workoutCheckin[plan.id].pain)) daily.painNow = daily.workoutCheckin[plan.id].pain;
  markWorkoutStepComplete(plan.id, plan.exercises.find((step) => step.section === "Check-in")?.id, "", false);
  workoutSession(plan.id).editingCheckin = false;
  addCoachMessage("habits_saved", { note: "Check-in do treino salvo." });
  saveState();
  renderWorkouts();
  renderDashboard();
  showToast("Check-in salvo. Treine com presença e calma.");
}

function saveWorkoutCheckout(plan, card) {
  const daily = todayState();
  daily.workoutCheckout ||= {};
  daily.workoutCheckout[plan.id] = {
    date: TODAY_KEY,
    energy: Number(card.querySelector("[data-checkout='energy']")?.value || 0),
    pain: Number(card.querySelector("[data-checkout='pain']")?.value || 0),
    rpe: Number(card.querySelector("[data-checkout='rpe']")?.value || 0),
    notes: card.querySelector("[data-checkout='notes']")?.value || ""
  };
  if (daily.workoutCheckout[plan.id].energy) daily.energy = daily.workoutCheckout[plan.id].energy;
  if (Number.isFinite(daily.workoutCheckout[plan.id].pain)) daily.painNow = daily.workoutCheckout[plan.id].pain;
  saveState();
  completeWorkout(plan.id);
}

function cardioStageInfo(item) {
  const text = `${item.name || ""} ${item.reps || ""} ${item.execution || ""} ${item.note || ""}`;
  const minutes = parseCardioMinutes(text);
  const speed = text.match(/(\d+[,.]?\d*)\s*(?:-|a|até)\s*(\d+[,.]?\d*)\s*km\/h/i)
    || text.match(/(\d+[,.]?\d*)\s*km\/h/i);
  const incline = text.match(/(\d+[,.]?\d*)\s*%/i);
  const rpe = text.match(/RPE\s*(\d+)/i);
  return {
    time: minutes ? `${minutes} min` : item.reps || "",
    seconds: minutes ? minutes * 60 : 0,
    speed: speed ? (speed[2] ? `${speed[1]}-${speed[2]} km/h` : `${speed[1]} km/h`) : "",
    incline: incline ? `${incline[1]}%` : "",
    rpe: rpe ? rpe[1] : ""
  };
}

function parseCardioMinutes(text) {
  const matches = [...String(text || "").matchAll(/(\d+)\s*min/gi)].map((match) => Number(match[1]));
  if (!matches.length) return 0;
  return matches[0];
}

let cardioStageTimerHandle = null;

function startCardioStage(workoutId, index, seconds, card) {
  if (!ensureWorkoutReadyForStep(workoutId)) return;
  const daily = todayState();
  daily.cardioStages ||= {};
  daily.cardioStages[workoutId] = { activeIndex: index, remaining: Number(seconds || 0), startedAt: Date.now() };
  saveState();
  clearInterval(cardioStageTimerHandle);
  const display = card.querySelector("[data-cardio-display]");
  const tick = () => {
    const status = todayState().cardioStages?.[workoutId];
    if (!status || Number(status.activeIndex) !== index) {
      clearInterval(cardioStageTimerHandle);
      return;
    }
    status.remaining = Math.max(0, Number(status.remaining || 0) - 1);
    if (display) display.textContent = formatTimer(status.remaining);
    if (status.remaining <= 0) clearInterval(cardioStageTimerHandle);
    saveState();
  };
  if (display) display.textContent = formatTimer(seconds || 0);
  cardioStageTimerHandle = setInterval(tick, 1000);
  showToast("Etapa de cardio iniciada.");
}

function moveToNextCardioStage(workoutId, index, total) {
  if (!ensureWorkoutReadyForStep(workoutId)) return;
  const daily = todayState();
  daily.cardioStages ||= {};
  daily.cardioStages[workoutId] = { activeIndex: Math.min(index + 1, total - 1), remaining: 0, startedAt: null };
  saveState();
  renderWorkouts();
}

function scrollToWorkoutCheckout() {
  const checkout = document.querySelector(".checkout-card");
  if (checkout) checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}

function markWorkoutStepComplete(workoutId, itemId, message = "Etapa salva.", shouldRender = true) {
  if (!itemId) return;
  const session = workoutSession(workoutId);
  session.completedSteps ||= {};
  session.completedSteps[itemId] = true;
  if (shouldRender) {
    saveState();
    renderWorkouts();
    if (message) showToast(message);
  }
}

function completeWorkoutStep(workoutId, itemId, message = "Etapa salva.") {
  if (!ensureWorkoutReadyForStep(workoutId)) return;
  markWorkoutStepComplete(workoutId, itemId, message);
}

function ensureWorkoutReadyForStep(workoutId) {
  const session = workoutSession(workoutId);
  if (!hasWorkoutStarted(session)) {
    showToast("Primeiro salve o check-in e toque em Iniciar treino.");
    document.querySelector(".checkin-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }
  if (session.status === "canceled") {
    showToast("Este treino foi cancelado. Inicie novamente para registrar etapas.");
    return false;
  }
  return true;
}

function workoutTrackableItems(plan) {
  return plan.exercises.filter((item) => item.section !== "Check-out");
}

function incompleteWorkoutItems(plan, session) {
  const completed = session.completedSteps || {};
  return workoutTrackableItems(plan).filter((item) => !completed[item.id]);
}

function workoutCompletionStats(plan, session) {
  const completed = session.completedSteps || {};
  const trackable = workoutTrackableItems(plan);
  const strength = plan.exercises.filter((item) => item.section === "Musculação" || item.section === "Punho");
  const cardio = plan.exercises.filter((item) => item.section === "Cardio");
  const completedSteps = trackable.filter((item) => completed[item.id]).length;
  return {
    totalSteps: trackable.length,
    completedSteps,
    percent: trackable.length ? Math.round(completedSteps / trackable.length * 100) : 0,
    totalExercises: strength.length,
    completedExercises: strength.filter((item) => completed[item.id]).length,
    totalCardio: cardio.length,
    cardioCompleted: cardio.filter((item) => completed[item.id]).length
  };
}

function compareWorkoutTime(realMinutes, plannedMinutes) {
  const planned = Number(plannedMinutes || 0);
  const real = Number(realMinutes || 0);
  if (!planned || !real) return { status: "unknown", message: "Treino concluído. Registro salvo com carinho." };
  const bands = APP_CONFIG.workoutTimeBands;
  const plannedMin = Math.round(planned * bands.plannedMinRatio);
  const plannedMax = Math.round(planned * bands.plannedMaxRatio);
  const slightlyAboveMax = Math.round(planned * bands.slightlyAboveMaxRatio);
  if (real < plannedMin) {
    return { status: "below", message: `Treino concluído em ${real} minutos. Confira se todas as etapas foram realizadas.` };
  }
  if (real <= plannedMax) {
    return { status: "planned", message: `Treino concluído em ${real} minutos. Dentro da faixa planejada.` };
  }
  if (real <= slightlyAboveMax) {
    return { status: "slightly_above", message: `Treino concluído em ${real} minutos. Um pouco acima do previsto, mas ainda aceitável.` };
  }
  return { status: "above", message: `Treino concluído em ${real} minutos. Foi um treino mais longo; observe recuperação, hidratação e sono hoje.` };
}

function completeWorkout(workoutId) {
  const plan = getWorkout(workoutId);
  const session = workoutSession(workoutId);
  if (!hasWorkoutStarted(session)) {
    showToast("Preencha o check-in e inicie o treino antes de concluir.");
    return;
  }
  if (!confirm("Concluir este treino agora? O tempo real será salvo no histórico.")) return;
  const now = Date.now();
  const elapsed = workoutElapsedSeconds(session, now);
  const paused = workoutPausedSeconds(session, now);
  const activeSeconds = elapsed;
  const totalSeconds = elapsed + paused;
  const stats = workoutCompletionStats(plan, session);
  const realMinutes = Math.max(1, Math.round(elapsed / 60));
  const comparison = compareWorkoutTime(realMinutes, plan.plannedMinutes);
  stopWorkoutClock();
  Object.assign(session, {
    status: "completed",
    endedAt: new Date(now).toISOString(),
    elapsedSeconds: elapsed,
    totalSeconds,
    pausedTotalSeconds: paused,
    activeSeconds,
    pausedAt: null,
    timeComparison: comparison.status,
    completionPercent: stats.percent
  });
  state.workoutLogs.push({
    date: TODAY_KEY,
    workoutId,
    title: plan.title,
    plannedMinutes: plan.plannedMinutes,
    realMinutes,
    startedAt: session.startedAt,
    endedAt: session.endedAt,
    totalMinutes: Math.round(totalSeconds / 60),
    pausedMinutes: Math.round(paused / 60),
    activeMinutes: Math.round(activeSeconds / 60),
    completionPercent: stats.percent,
    completedExercises: stats.completedExercises,
    totalExercises: stats.totalExercises,
    cardioCompleted: stats.cardioCompleted,
    totalCardio: stats.totalCardio,
    timeComparison: comparison.status
  });
  const daily = todayState();
  daily.trainingMinutes = realMinutes;
  setHabitDone(daily, HABIT_KEYS.workout);
  if (stats.totalCardio && stats.cardioCompleted >= stats.totalCardio) setHabitDone(daily, HABIT_KEYS.cardio);
  state.lastCompletedWorkoutId = workoutId;
  if (workoutId === state.nextWorkoutId) state.nextWorkoutId = nextWorkoutId(workoutId);
  state.selectedWorkoutId = state.nextWorkoutId;
  addCoachMessage("workout_completed", { workoutId, workoutTitle: plan.title });
  saveState();
  showToast(comparison.message);
  renderApp();
}

function saveExerciseRecord(plan, item, card) {
  if (!ensureWorkoutReadyForStep(plan.id)) return;
  const key = `${TODAY_KEY}:${item.id}`;
  state.exercisePain[key] ||= spinePainRecordBase(plan, item);
  Object.assign(state.exercisePain[key], spinePainRecordBase(plan, item));
  card.querySelectorAll("[data-record]").forEach((field) => {
    const value = field.value;
    state.exercisePain[key][field.dataset.record] = field.type === "number" ? Number(value || 0) : value;
  });
  markWorkoutStepComplete(plan.id, item.id, "", false);
  if (item.section === "Cardio") {
    upsertCardioLogFromWorkout(plan, item, state.exercisePain[key]);
    const stats = workoutCompletionStats(plan, workoutSession(plan.id));
    if (stats.totalCardio && stats.cardioCompleted >= stats.totalCardio) {
      const cardioMinutes = plan.exercises.filter((step) => step.section === "Cardio").reduce((sum, step) => sum + parseCardioMinutes(`${step.reps || ""} ${step.execution || ""}`), 0);
      todayState().cardioMinutes = Math.max(Number(todayState().cardioMinutes || 0), cardioMinutes);
      setHabitDone(todayState(), HABIT_KEYS.cardio);
    }
  }
  saveState();
  renderWorkouts();
  renderInsights();
  renderSpineMonitor();
}

function upsertCardioLogFromWorkout(plan, item, record = {}) {
  const stage = cardioStageInfo(item);
  const minutes = parseCardioMinutes(`${item.reps || ""} ${item.execution || ""}`);
  const log = {
    date: TODAY_KEY,
    workoutId: plan.id,
    exerciseId: item.id,
    source: "workout",
    type: item.name || "cardio",
    minutes,
    speed: stage.speed || "",
    incline: stage.incline || "",
    intensity: item.objective || "",
    rpe: Number(record.rpeDone || item.targetRpe || 0),
    distance: record.distance || "",
    painDuring: Number(record.during || 0),
    notes: record.notes || item.note || ""
  };
  state.cardioLogs = state.cardioLogs.filter((entry) => !(entry.date === TODAY_KEY && entry.workoutId === plan.id && entry.exerciseId === item.id)).concat(log);
}

function exerciseHistory(workoutId, exerciseId) {
  return Object.values(state.exercisePain)
    .filter((record) => record.workoutId === workoutId && record.exerciseId === exerciseId)
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));
}

function workoutExerciseRecords(workoutId) {
  return Object.values(state.exercisePain).filter((record) => record.workoutId === workoutId);
}

function personalRecord(history) {
  const loads = history.map((record) => parseFloat(String(record.loadUsed || "").replace(",", "."))).filter((value) => Number.isFinite(value));
  return loads.length ? `${Math.max(...loads)} kg` : "";
}

function progressionText(history) {
  const loads = history.map((record) => parseFloat(String(record.loadUsed || "").replace(",", "."))).filter((value) => Number.isFinite(value));
  if (loads.length < 2) return "base inicial";
  const diff = loads.at(-1) - loads.at(-2);
  if (diff > 0) return `+${formatNumber(diff, 1)} kg`;
  if (diff < 0) return `${formatNumber(diff, 1)} kg`;
  return "estável";
}

function youtubeEmbed(url) {
  const src = youtubeEmbedUrl(url);
  const link = youtubeWatchUrl(url) || url;
  if (!src) {
    return link ? `
      <div class="video-fallback">
        <span>Vídeo demonstrativo</span>
        <a href="${escapeAttr(link)}" target="_blank" rel="noreferrer">Abrir no YouTube</a>
      </div>
    ` : "";
  }
  return `
    <div class="video-frame"><iframe src="${escapeAttr(src)}" title="Vídeo demonstrativo" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>
    <a class="video-open-link" href="${escapeAttr(link)}" target="_blank" rel="noreferrer">Abrir no YouTube</a>
  `;
}

function youtubeEmbedUrl(url) {
  const text = String(url || "");
  const watch = text.match(/[?&]v=([^&]+)/)?.[1];
  const short = text.match(new RegExp("youtu\\\\.be/([^?]+)"))?.[1];
  const embed = text.match(new RegExp("embed/([^?]+)"))?.[1];
  const id = watch || short || embed;
  if (id) return `https://www.youtube.com/embed/${id}`;
  return null;
}

function youtubeWatchUrl(url) {
  const text = String(url || "");
  const watch = text.match(/[?&]v=([^&]+)/)?.[1];
  const short = text.match(new RegExp("youtu\\\\.be/([^?]+)"))?.[1];
  const embed = text.match(new RegExp("embed/([^?]+)"))?.[1];
  const id = watch || short || embed;
  if (id) return `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  return text;
}

let workoutTimerHandle = null;
let restTimerHandle = null;

function workoutSession(workoutId) {
  const daily = todayState();
  daily.workoutSessions ||= {};
  const existing = daily.workoutSessions[workoutId] || {};
  daily.workoutSessions[workoutId] = {
    workoutId,
    status: "not_started",
    startedAt: null,
    endedAt: null,
    pausedAt: null,
    pausedTotalSeconds: 0,
    elapsedSeconds: 0,
    completedSteps: {},
    ...existing,
    completedSteps: existing.completedSteps || {}
  };
  return daily.workoutSessions[workoutId];
}

function hasWorkoutStarted(session) {
  return Boolean(session?.startedAt) && session.status !== "not_started" && session.status !== "canceled";
}

function workoutStatusLabel(status) {
  return {
    not_started: "Não iniciado",
    in_progress: "Em andamento",
    paused: "Pausado",
    completed: "Concluído",
    canceled: "Cancelado"
  }[status] || "Não iniciado";
}

function workoutPrimaryAction(session) {
  if (session.status === "in_progress") return { label: "Pausar treino", action: "pause" };
  if (session.status === "paused") return { label: "Retomar treino", action: "resume" };
  if (session.status === "completed") return { label: "Treino concluído", action: "done", disabled: true };
  return { label: "Iniciar treino", action: "start" };
}

function handleWorkoutPrimaryAction(workoutId) {
  const session = workoutSession(workoutId);
  const action = workoutPrimaryAction(session).action;
  if (action === "start") return startWorkoutFlow(workoutId);
  if (action === "pause") return pauseWorkout(workoutId);
  if (action === "resume") return resumeWorkout(workoutId);
  return null;
}

function startWorkoutFlow(workoutId) {
  const plan = getWorkout(workoutId);
  const session = workoutSession(workoutId);
  if (!todayState().workoutCheckin?.[workoutId]) {
    showToast("Comece pelo check-in inicial. Depois o botão Iniciar treino será liberado.");
    document.querySelector(".checkin-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  const now = Date.now();
  const freshStart = session.status === "not_started" || session.status === "canceled";
  Object.assign(session, {
    status: "in_progress",
    startedAt: freshStart ? new Date(now).toISOString() : session.startedAt || new Date(now).toISOString(),
    endedAt: null,
    pausedAt: null,
    pausedTotalSeconds: freshStart ? 0 : Number(session.pausedTotalSeconds || 0),
    elapsedSeconds: 0,
    completedSteps: freshStart ? {} : session.completedSteps || {}
  });
  markWorkoutStepComplete(workoutId, plan.exercises.find((step) => step.section === "Check-in")?.id, "", false);
  saveState();
  renderWorkouts();
  showToast("Treino iniciado. O cronômetro total seguirá até o check-out.");
}

function pauseWorkout(workoutId) {
  const session = workoutSession(workoutId);
  if (session.status !== "in_progress") return;
  session.status = "paused";
  session.pausedAt = new Date().toISOString();
  session.elapsedSeconds = workoutElapsedSeconds(session);
  saveState();
  renderWorkouts();
}

function resumeWorkout(workoutId) {
  const session = workoutSession(workoutId);
  if (session.status !== "paused") return;
  const now = Date.now();
  if (session.pausedAt) {
    session.pausedTotalSeconds = Number(session.pausedTotalSeconds || 0) + Math.max(0, Math.floor((now - Date.parse(session.pausedAt)) / 1000));
  }
  session.status = "in_progress";
  session.pausedAt = null;
  saveState();
  renderWorkouts();
}

function cancelWorkout(workoutId) {
  const session = workoutSession(workoutId);
  if (!confirm("Cancelar este treino em andamento? O histórico não será avançado.")) return;
  stopWorkoutClock();
  Object.assign(session, {
    status: "canceled",
    endedAt: new Date().toISOString(),
    pausedAt: null,
    elapsedSeconds: workoutElapsedSeconds(session)
  });
  saveState();
  renderWorkouts();
  showToast("Treino cancelado com tranquilidade. Quando quiser, o próximo treino continua disponível.");
}

function workoutElapsedSeconds(session, now = Date.now()) {
  if (!session?.startedAt) return Number(session?.elapsedSeconds || 0);
  if (session.status === "completed" || session.status === "canceled") return Number(session.elapsedSeconds || 0);
  const started = Date.parse(session.startedAt);
  const pauseAnchor = session.status === "paused" && session.pausedAt ? Date.parse(session.pausedAt) : now;
  const total = Math.max(0, Math.floor((pauseAnchor - started) / 1000));
  return Math.max(0, total - Number(session.pausedTotalSeconds || 0));
}

function workoutPausedSeconds(session, now = Date.now()) {
  if (!session) return 0;
  const activePause = session.status === "paused" && session.pausedAt ? Math.max(0, Math.floor((now - Date.parse(session.pausedAt)) / 1000)) : 0;
  return Number(session.pausedTotalSeconds || 0) + activePause;
}

function syncWorkoutTimer(workoutId) {
  stopWorkoutClock();
  const session = workoutSession(workoutId);
  updateWorkoutTimerDisplay(workoutId);
  if (session.status !== "in_progress" && session.status !== "paused") return;
  workoutTimerHandle = setInterval(() => updateWorkoutTimerDisplay(workoutId), 1000);
}

function updateWorkoutTimerDisplay(workoutId) {
  const session = workoutSession(workoutId);
  const elapsed = workoutElapsedSeconds(session);
  const paused = workoutPausedSeconds(session);
  const out = document.getElementById("workoutTimer");
  if (out) out.textContent = formatTimer(elapsed);
  const totalOut = document.querySelector("[data-workout-total]");
  const pausedOut = document.querySelector("[data-workout-paused]");
  const activeOut = document.querySelector("[data-workout-active]");
  if (totalOut) totalOut.textContent = formatTimer(elapsed + paused);
  if (pausedOut) pausedOut.textContent = formatTimer(paused);
  if (activeOut) activeOut.textContent = formatTimer(elapsed);
}

function stopWorkoutClock() {
  if (workoutTimerHandle) clearInterval(workoutTimerHandle);
  workoutTimerHandle = null;
}

function startRestTimer(seconds) {
  if (restTimerHandle) clearInterval(restTimerHandle);
  let remaining = seconds;
  const out = document.getElementById("restTimer");
  if (out) out.textContent = formatTimer(remaining);
  restTimerHandle = setInterval(() => {
    remaining -= 1;
    if (out) out.textContent = formatTimer(Math.max(remaining, 0));
    if (remaining <= 0) {
      clearInterval(restTimerHandle);
      restTimerHandle = null;
    }
  }, 1000);
}

function formatTimer(seconds) {
  const total = Math.max(0, Number(seconds || 0));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function nextWorkoutId(currentId) {
  const index = state.workouts.findIndex((plan) => plan.id === currentId);
  return state.workouts[(index + 1) % state.workouts.length]?.id || state.workouts[0]?.id || "A";
}

function renderCardio() {
  renderWorkoutTabs("cardioTabs", state.selectedCardioId, (id) => {
    state.selectedCardioId = id;
    saveState();
    renderCardio();
  });
  const data = state.cardio[state.selectedCardioId] || {};
  const form = document.getElementById("cardioForm");
  ["type", "time", "intensity", "speed", "incline", "lumbarNote"].forEach((key) => {
    if (form.elements[key]) form.elements[key].value = data[key] || "";
  });
}

function renderHabits() {
  const daily = todayState();
  const compact = document.getElementById("dashboardHabits");
  const full = document.getElementById("habitsFull");
  compact.innerHTML = "";
  full.innerHTML = "";
  habits.forEach((habit) => {
    compact.appendChild(habitStatusNode(habit, daily));
    full.appendChild(habitNode(habit, daily, "habit-item"));
  });
  const done = habits.filter((habit) => isHabitDone(daily, habit)).length;
  document.getElementById("habitProgress").textContent = `${done}/${habits.length}`;
}

function habitStatusNode(habit, daily) {
  const row = document.createElement("button");
  row.className = "check-item status-item";
  row.type = "button";
  row.onclick = () => setScreen("habitos");
  row.innerHTML = `<span>${isHabitDone(daily, habit) ? "✓" : "○"}</span><span>${escapeHtml(habit)}</span>`;
  return row;
}

function habitNode(habit, daily, className) {
  const row = document.createElement("div");
  row.className = className;
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = isHabitDone(daily, habit);
  input.onchange = () => {
    setHabitDone(daily, habit, input.checked);
    addCoachMessage("habits_updated", { habit, checked: input.checked });
    saveState();
    renderApp();
  };
  label.append(input, document.createTextNode(habit));
  row.append(label);
  return row;
}

function renderHistory() {
  document.getElementById("spineHistory").innerHTML = state.spineLogs.slice().reverse().map((log) => `
    <div class="history-item"><strong>${formatDate(log.date)} • dor ${log.lumbarPain}/10</strong><small>Irradiação: ${escapeHtml(log.radiation)} • sentada: ${escapeHtml(log.sittingTime || "-")}</small><span>${escapeHtml(log.notes || "")}</span></div>
  `).join("");
  document.getElementById("bodyHistory").innerHTML = state.bodyLogs.slice().reverse().map((log) => `
    <div class="history-item"><strong>${escapeHtml(log.month)} • ${log.weight || "-"} kg</strong><small>Cintura ${log.waist || "-"} • Quadril ${log.hip || "-"} • Coxa ${log.thigh || "-"} • Braço ${log.arm || "-"}</small><span>${escapeHtml(log.notes || "")}</span></div>
  `).join("");
  document.getElementById("skinHistory").innerHTML = state.skinLogs.slice().reverse().map((log) => `
    <div class="history-item"><strong>${escapeHtml(log.week)} • pele semanal</strong><small>Brilho ${log.shine || "-"} • Elasticidade ${log.elasticity || "-"} • Acne ${log.acne || "-"}</small><span>${escapeHtml(log.notes || "")}</span></div>
  `).join("");
}

function renderGlow() {
  const stats = weeklyStats(0);
  document.getElementById("glowScoreValue").textContent = stats.glowScore;
  document.getElementById("glowScoreLabel").textContent = glowLabel(stats.glowScore);
  hydrateSkinMonthlyForm();
}

function hydrateSkinMonthlyForm() {
  const form = document.getElementById("skinForm");
  if (!form) return;
  const labels = ["1 ⭐", "2 ⭐⭐", "3 ⭐⭐⭐", "4 ⭐⭐⭐⭐", "5 ⭐⭐⭐⭐⭐"];
  ["shine", "elasticity", "hydration", "oil", "acne", "sensitivity"].forEach((name) => {
    const select = form.elements[name];
    if (!select || select.options.length) return;
    select.innerHTML = labels.map((label, index) => `<option value="${index + 1}">${label}</option>`).join("");
    select.value = "3";
  });
  if (form.elements.month && !form.elements.month.value) form.elements.month.value = TODAY_KEY.slice(0, 7);
}

function renderCoach() {
  const latest = state.coachMessages.at(-1);
  const fallback = "Hoje é uma nova oportunidade para cuidar do treino, da coluna e da energia com leveza.";
  const current = document.getElementById("coachCurrent");
  const latestBox = document.getElementById("coachLatest");
  if (current) current.textContent = latest?.message || fallback;
  if (latestBox) latestBox.textContent = latest?.message || fallback;
  renderCoachConversation();
  const history = document.getElementById("coachHistory");
  if (!history) return;
  history.innerHTML = state.coachMessages.slice().reverse().map((item) => `
    <div class="history-item">
      <strong>${formatDate(item.date)} • ${escapeHtml(item.label)}</strong>
      <span>${escapeHtml(item.message)}</span>
    </div>
  `).join("") || `<div class="history-item"><span>${fallback}</span></div>`;
}

function activeCoachConversation() {
  if (!state.activeCoachConversationId) startNewCoachConversation(false);
  let conversation = state.coachConversations.find((item) => item.id === state.activeCoachConversationId);
  if (!conversation) {
    conversation = createCoachConversation();
    state.coachConversations.push(conversation);
    state.activeCoachConversationId = conversation.id;
  }
  return conversation;
}

function createCoachConversation() {
  return { id: uid(), createdAt: new Date().toISOString(), messages: [], contextSummary: coachContextSummary(), type: "daily" };
}

function startNewCoachConversation(shouldRender = true) {
  const conversation = createCoachConversation();
  state.coachConversations.push(conversation);
  state.activeCoachConversationId = conversation.id;
  saveState();
  if (shouldRender) renderCoach();
}

function renderCoachConversation() {
  const thread = document.getElementById("coachConversation");
  if (!thread) return;
  const conversation = activeCoachConversation();
  const status = document.getElementById("coachModeStatus");
  const idLabel = document.getElementById("coachConversationId");
  const context = document.getElementById("coachDayContext");
  if (status) status.textContent = appEnv().features?.openAiCoach ? "Backend IA conectado." : "Modo sem IA: respostas locais por regras.";
  if (idLabel) idLabel.textContent = conversation.id.slice(0, 8);
  if (context) context.textContent = conversation.contextSummary;
  thread.innerHTML = conversation.messages.map((message) => `
    <article class="chat-bubble ${message.role}">
      <span>${escapeHtml(message.role === "user" ? "Bruna" : "Coach IA")}</span>
      <p>${escapeHtml(message.content)}</p>
      <small>${formatDateTime(message.createdAt)}</small>
    </article>
  `).join("") || `<div class="history-item"><span>Faça uma pergunta ou escolha uma sugestão rápida.</span></div>`;
}

function coachContextSummary() {
  const daily = todayState();
  const next = getWorkout(state.nextWorkoutId);
  return `Hoje: Treino ${next.id} (${next.title}), dor ${daily.painNow || 0}/10, energia ${daily.energy || 0}/5, sono ${formatSleepDuration(daily.sleep)}, água ${formatNumber(daily.water, 1)}L.`;
}

function submitCoachChatMessage(event) {
  event.preventDefault();
  const input = event.currentTarget.elements.message;
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  sendCoachMessage(text);
}

async function sendCoachMessage(text) {
  const conversation = activeCoachConversation();
  const loading = document.getElementById("coachLoading");
  conversation.messages.push({ role: "user", content: text, createdAt: new Date().toISOString() });
  if (loading) loading.hidden = false;
  saveState();
  renderCoachConversation();
  const response = await CoachConversationService.reply(conversation, text);
  conversation.messages.push({ role: "assistant", content: response, createdAt: new Date().toISOString() });
  addCoachMessage("manual", { note: response });
  if (loading) loading.hidden = true;
  saveState();
  renderCoach();
}

function exportCoachSummary() {
  const conversation = activeCoachConversation();
  const text = [
    "BJ Evolution - resumo do Coach IA",
    conversation.contextSummary,
    "",
    ...conversation.messages.map((message) => `${message.role === "user" ? "Bruna" : "Coach"}: ${message.content}`)
  ].join("\n");
  navigator.clipboard?.writeText(text).then(() => showToast("Resumo copiado para a área de transferência.")).catch(() => showToast(text));
}

const CoachConversationService = {
  async reply(conversation, text) {
    const baseUrl = appEnv().backend?.baseUrl;
    if (baseUrl && appEnv().features?.openAiCoach) {
      try {
        const response = await fetch(`${baseUrl.replace(/\/$/, "")}/coachMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: localUserId(), conversationId: conversation.id, message: text, context: buildCoachContext("manual", {}) })
        });
        if (response.ok) {
          const data = await response.json();
          if (data.message) return limitWords(data.message);
        }
      } catch {}
    }
    return localCoachReply(text);
  }
};

function localCoachReply(text) {
  const lower = text.toLowerCase();
  const daily = todayState();
  if (lower.includes("carga")) return "Pode considerar progressão apenas se a execução estiver estável, RPE dentro do alvo e dor sem aumento nas próximas horas. O app não altera o treino sozinho; você decide com calma.";
  if (lower.includes("dor")) return "Observe sono, tempo sentada, exercício realizado e dor 2h depois. Se houver dormência progressiva, fraqueza ou dor diferente do habitual, procure orientação médica.";
  if (lower.includes("semana")) return `Sua semana mostra ${weeklyStats(0).workouts} treinos e ${weeklyStats(0).cardioMinutes} min de cardio. O próximo passo simples é manter registros de dor, sono e hidratação.`;
  if (lower.includes("recuper")) return `Hoje sua energia está ${daily.energy || 0}/5 e sono em ${formatSleepDuration(daily.sleep)}. Priorize água, pausa ao sentar e uma rotina de sono tranquila.`;
  return "Boa pergunta. Minha sugestão é escolher a próxima ação mais simples: registrar como o corpo está, manter técnica no treino e observar a lombar nas próximas horas.";
}

function renderSpineMonitor() {
  const target = document.getElementById("spineSmartInsights");
  if (!target) return;
  const insights = MonitorInteligenteColunaService.generate(buildSpineMonitorContext());
  target.innerHTML = insights.map((text) => `<div class="insight">${text}</div>`).join("");
}

function openEntryModal(type) {
  activeEntryType = type;
  const dialog = document.getElementById("entryDialog");
  const title = document.getElementById("entryTitle");
  const content = document.getElementById("entryContent");
  title.textContent = entryTitle(type);
  content.innerHTML = entryTemplate(type);
  hydrateEntryModal(type);
  dialog.showModal();
}

function entryTitle(type) {
  return {
    currentWorkout: "Treino Atual",
    morning: "🌅 Check-in da Manhã",
    night: "🌙 Encerrar o Dia",
    water: "Registrar Água",
    sleep: "Registrar Sono",
    pain: "Registrar Dor",
    energy: "Registrar Energia",
    weight: "Registrar Peso",
    waist: "Registrar Cintura",
    measurements: "Registrar Medidas",
    glow: "Glow Score",
    recovery: "Recovery Score",
    trainingTime: "Tempo Semanal de Treino",
    cardio: "Registrar Cardio",
    extraActivity: "Registrar atividade extra",
    nutrition: "Registrar Alimentação",
    mood: "Registrar Humor",
    skin: "Registrar Pele",
    photos: "Fotos de Evolução"
  }[type] || "Registro";
}

function entryTemplate(type) {
  const daily = todayState();
  const latestBody = latestBodyLog();
  const glowParts = glowBreakdown();
  const next = getWorkout(state.nextWorkoutId);
  const currentStats = weeklyStats(0);
  const templates = {
    currentWorkout: `
      <div class="modal-summary"><strong>Treino ${next.id}</strong><span>${escapeHtml(next.title)}</span></div>
      <p class="modal-help">Este treino permanece como atual até ser concluído. Para editar exercícios, use a tela Treinos.</p>
      <button class="secondary-action" type="button" data-jump-screen="treinos">Abrir Treinos</button>
    `,
    morning: `
      <p class="modal-help">Um check-in rápido para o aplicativo ajustar o dia com você.</p>
      <label>Como você acordou hoje?</label>
      <div class="choice-grid" data-choice="wakeMood">
        ${[
          ["5", "😀 Excelente"],
          ["4", "🙂 Bem"],
          ["3", "😐 Normal"],
          ["2", "😣 Cansada"],
          ["1", "😫 Muito cansada"]
        ].map(([value, label]) => `<button type="button" data-value="${value}" class="${Number(daily.wakeMood || daily.energy) === Number(value) ? "active" : ""}">${label}</button>`).join("")}
      </div>
      <input type="hidden" name="wakeMood" value="${daily.wakeMood || daily.energy || 3}">
      <label>Dor atual <input name="painNow" type="range" min="0" max="10" value="${daily.painNow || 0}"></label>
      <div class="modal-summary"><strong><span id="painModalOut">${daily.painNow || 0}</span>/10</strong><span>registro da manhã</span></div>
      <div class="form-grid">
        <label>Horário que acordei <input name="wakeTime" type="time" value="${daily.wakeTime || daily.sleepEnd || ""}"></label>
        <label>Peso opcional (kg)<input name="weight" type="number" step="0.1" value=""></label>
      </div>
      <label>Observação importante <textarea name="morningNotes" rows="3">${daily.morningNotes || ""}</textarea></label>
    `,
    night: `
      <p class="modal-help">Fechamento simples: métricas aqui, hábitos como concluído ou não concluído.</p>
      <div class="form-grid">
        <label>Água (L)<input name="water" type="number" min="0" step="0.05" value="${daily.water || 0}"></label>
        <label>Proteína (g)<input name="protein" type="number" min="0" step="5" value="${daily.protein || 0}"></label>
        <label>Frutas <input name="fruits" type="number" min="0" step="1" value="${daily.fruits || 0}"></label>
        <label>Vegetais <input name="vegetables" type="number" min="0" step="1" value="${daily.vegetables || 0}"></label>
        <label>Horário que fui dormir <input name="sleepStart" type="time" value="${daily.sleepStart || ""}"></label>
      </div>
      <div class="checkbox-grid">
        <label><input type="checkbox" name="skincare" ${isHabitDone(daily, HABIT_KEYS.skincareNight) ? "checked" : ""}> Skincare noite</label>
        <label><input type="checkbox" name="morningSun" ${isHabitDone(daily, HABIT_KEYS.sunscreen) ? "checked" : ""}> Protetor solar</label>
        <label><input type="checkbox" name="workoutDone" ${isHabitDone(daily, HABIT_KEYS.workout) ? "checked" : ""}> Treino concluído</label>
        <label><input type="checkbox" name="cardioDone" ${isHabitDone(daily, HABIT_KEYS.cardio) ? "checked" : ""}> Cardio concluído</label>
      </div>
    `,
    water: `
      <div class="modal-summary"><strong>${formatNumber(daily.water, 2)}L</strong><span>${percent(daily.water, APP_CONFIG.goals.waterLiters)}% da meta de ${APP_CONFIG.goals.waterLiters}L</span></div>
      <div class="quick-grid">
        ${[250, 500, 750, 1000].map((ml) => `<button type="button" class="quick-add" data-water-add="${ml}">+${ml} mL</button>`).join("")}
      </div>
      <label>Quantidade total consumida hoje (L)<input name="water" type="number" min="0" step="0.05" value="${daily.water || 0}"></label>
    `,
    sleep: `
      <div class="form-grid">
        <label>Fui dormir <input name="sleepStart" type="time" value="${daily.sleepStart || ""}"></label>
        <label>Acordei <input name="sleepEnd" type="time" value="${daily.sleepEnd || ""}"></label>
        <label>Tempo acordada à noite (min)<input name="awakeMinutes" type="number" min="0" step="5" value="${daily.awakeMinutes || 0}"></label>
        <label>Horas calculadas <input name="sleep" type="number" step="0.1" value="${daily.sleep || 0}" readonly></label>
      </div>
      <div class="choice-grid" data-choice="sleepQuality">
        ${["😀 Excelente", "🙂 Bom", "😐 Regular", "😣 Ruim"].map((item) => `<button type="button" data-value="${item}" class="${daily.sleepQuality === item ? "active" : ""}">${item}</button>`).join("")}
      </div>
      <input type="hidden" name="sleepQuality" value="${daily.sleepQuality || ""}">
    `,
    pain: `
      <label>Intensidade <input name="painNow" type="range" min="0" max="10" value="${daily.painNow || 0}"></label>
      <div class="modal-summary"><strong><span id="painModalOut">${daily.painNow || 0}</span>/10</strong><span>registro de hoje</span></div>
      <div class="checkbox-grid">
        ${["Lombar", "Glúteo", "Coxa", "Joelho", "Panturrilha", "Pé"].map((place) => `<label><input type="checkbox" name="painPlace" value="${place}" ${(daily.painPlaces || []).includes(place) ? "checked" : ""}> ${place}</label>`).join("")}
      </div>
      <div class="form-grid">
        <label>Dormência <select name="numbness"><option value="false">Não</option><option value="true" ${daily.numbness ? "selected" : ""}>Sim</option></select></label>
        <label>Dor irradiada <select name="radiating"><option value="false">Não</option><option value="true" ${daily.radiating ? "selected" : ""}>Sim</option></select></label>
        <label>Perna falhou <select name="legWeakness"><option value="false">Não</option><option value="true" ${daily.legWeakness ? "selected" : ""}>Sim</option></select></label>
      </div>
      <label>Observações <textarea name="painNotes" rows="4">${daily.painNotes || ""}</textarea></label>
    `,
    energy: `
      <div class="choice-grid" data-choice="energy">
        ${[
          ["5", "😀 Excelente"],
          ["4", "🙂 Boa"],
          ["3", "😐 Média"],
          ["2", "😣 Baixa"],
          ["1", "😫 Muito baixa"]
        ].map(([value, label]) => `<button type="button" data-value="${value}" class="${Number(daily.energy) === Number(value) ? "active" : ""}">${label}</button>`).join("")}
      </div>
      <input type="hidden" name="energy" value="${daily.energy || 3}">
    `,
    weight: `
      <label>Peso de hoje (kg)<input name="weight" type="number" step="0.1" value="${latestBody.weight || ""}"></label>
      <canvas id="modalBodyChart" width="760" height="260"></canvas>
    `,
    waist: `
      <label>Cintura (cm)<input name="waist" type="number" step="0.1" value="${latestBody.waist || ""}"></label>
      <canvas id="modalBodyChart" width="760" height="260"></canvas>
    `,
    measurements: `
      <div class="form-grid">
        <label>Peso <input name="weight" type="number" step="0.1" value="${latestBody.weight || ""}"></label>
        <label>Cintura <input name="waist" type="number" step="0.1" value="${latestBody.waist || ""}"></label>
        <label>Quadril <input name="hip" type="number" step="0.1" value="${latestBody.hip || ""}"></label>
        <label>Coxa <input name="thigh" type="number" step="0.1" value="${latestBody.thigh || ""}"></label>
        <label>Braço <input name="arm" type="number" step="0.1" value="${latestBody.arm || ""}"></label>
      </div>
    `,
    glow: `
      <div class="glow-breakdown">
        ${glowParts.map((part) => `<div><span>${part.label}</span><strong>${part.points}</strong></div>`).join("")}
      </div>
      <div class="modal-summary"><strong>${glowParts.reduce((sum, part) => sum + part.points, 0)}</strong><span>Total calculado automaticamente</span></div>
      <div class="insight">${glowImprovementText(glowParts)}</div>
    `,
    recovery: `
      <div class="modal-summary"><strong>${recoveryScore(currentStats, daily)}</strong><span>${recoveryLabel(recoveryScore(currentStats, daily))}</span></div>
      <div class="glow-breakdown">
        ${recoveryBreakdown(currentStats, daily).map((part) => `<div><span>${part.label}</span><strong>${part.points}</strong></div>`).join("")}
      </div>
      <div class="insight">${recoveryImprovementText(currentStats, daily)}</div>
    `,
    trainingTime: `
      <div class="modal-summary"><strong>${weeklyTrainingMinutes(currentStats)} min</strong><span>tempo estimado desta semana</span></div>
      <label>Tempo de treino de hoje (min)<input name="trainingMinutes" type="number" min="0" step="5" value="${daily.trainingMinutes || ""}"></label>
      <p class="modal-help">Se não registrar tempo, o app estima 45 minutos por treino concluído.</p>
    `,
    cardio: `
      <div class="form-grid">
        <label>Tipo <select name="type"><option>esteira</option><option>elíptico</option><option>bicicleta</option><option>escada</option></select></label>
        <label>Minutos <input name="minutes" type="number" min="0" step="5" value="${daily.cardioMinutes || parseMinutes(state.cardio[state.selectedCardioId]?.time) || 20}"></label>
      </div>
      <label>Observação <textarea name="lumbarNote" rows="3">${state.cardio[state.selectedCardioId]?.lumbarNote || ""}</textarea></label>
    `,
    extraActivity: `
      <div class="form-grid">
        <label>Modalidade <select name="type"><option>caminhada</option><option>esteira</option><option>elíptico</option><option>bicicleta</option><option>escada</option><option>outro</option></select></label>
        <label>Duração (min)<input name="minutes" type="number" min="0" step="5" value="20"></label>
        <label>RPE <input name="rpe" type="number" min="1" max="10" value="5"></label>
        <label>Distância (opcional)<input name="distance" placeholder="Ex: 2,5 km"></label>
      </div>
      <label>Observações <textarea name="notes" rows="3"></textarea></label>
    `,
    nutrition: `
      <div class="form-grid">
        <label>Proteína (g)<input name="protein" type="number" min="0" step="5" value="${daily.protein || 0}"></label>
        <label>Frutas <input name="fruits" type="number" min="0" step="1" value="${daily.fruits || 0}"></label>
        <label>Vegetais <input name="vegetables" type="number" min="0" step="1" value="${daily.vegetables || 0}"></label>
      </div>
    `,
    mood: `
      <div class="choice-grid" data-choice="mood">
        ${[
          ["5", "😀 Muito bem"],
          ["4", "🙂 Bem"],
          ["3", "😐 Neutra"],
          ["2", "😣 Sensível"],
          ["1", "😫 Exausta"]
        ].map(([value, label]) => `<button type="button" data-value="${value}" class="${Number(daily.mood || 3) === Number(value) ? "active" : ""}">${label}</button>`).join("")}
      </div>
      <input type="hidden" name="mood" value="${daily.mood || 3}">
    `,
    skin: `
      <div class="form-grid">
        <label>Brilho ⭐ <input name="shine" type="number" min="1" max="5"></label>
        <label>Elasticidade ⭐ <input name="elasticity" type="number" min="1" max="5"></label>
        <label>Oleosidade ⭐ <input name="oil" type="number" min="1" max="5"></label>
        <label>Acne ⭐ <input name="acne" type="number" min="1" max="5"></label>
        <label>Ressecamento ⭐ <input name="dryness" type="number" min="1" max="5"></label>
      </div>
    `,
    photos: `
      <p class="modal-help">Use fotos mensais, com a mesma iluminação, distância, posição e roupa semelhante.</p>
      <div class="form-grid">
        <label>Mês <input name="month" type="month" value="${TODAY_KEY.slice(0, 7)}"></label>
        <label>Tipo <select name="photoType"><option>frente</option><option>lado direito</option><option>lado esquerdo</option><option>costas</option><option>rosto/pele</option></select></label>
        <label>Peso no dia <input name="weight" type="number" step="0.1" value="${latestBody.weight || ""}"></label>
        <label>Cintura <input name="waist" type="number" step="0.1" value="${latestBody.waist || ""}"></label>
      </div>
      <label>Selecionar ou tirar foto <input name="photoFile" type="file" accept="image/*" capture="environment"></label>
      <label>Observação <textarea name="notes" rows="3"></textarea></label>
    `
  };
  return templates[type] || "";
}

function hydrateEntryModal(type) {
  const form = document.getElementById("entryForm");
  form.querySelectorAll("[data-jump-screen]").forEach((button) => {
    button.onclick = () => {
      document.getElementById("entryDialog").close();
      setScreen(button.dataset.jumpScreen);
    };
  });
  if (type === "water") {
    form.querySelectorAll("[data-water-add]").forEach((button) => {
      button.onclick = () => {
        const input = form.elements.water;
        input.value = (Number(input.value || 0) + Number(button.dataset.waterAdd) / 1000).toFixed(2);
      };
    });
  }
  if (type === "sleep") {
    const calculate = () => {
      const awake = Number(form.elements.awakeMinutes?.value || 0) / 60;
      form.elements.sleep.value = Math.max(0, calculateSleepHours(form.elements.sleepStart.value, form.elements.sleepEnd.value) - awake).toFixed(1);
    };
    form.elements.sleepStart.onchange = calculate;
    form.elements.sleepEnd.onchange = calculate;
    if (form.elements.awakeMinutes) form.elements.awakeMinutes.oninput = calculate;
  }
  if (["pain", "morning"].includes(type)) {
    form.elements.painNow.oninput = () => document.getElementById("painModalOut").textContent = form.elements.painNow.value;
  }
  form.querySelectorAll("[data-choice]").forEach((group) => {
    group.querySelectorAll("button").forEach((button) => {
      button.onclick = () => {
        group.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        form.elements[group.dataset.choice].value = button.dataset.value;
      };
    });
  });
  if (["weight", "waist"].includes(type)) drawModalBodyChart();
}

function saveEntryModal(type) {
  const form = document.getElementById("entryForm");
  const data = Object.fromEntries(new FormData(form).entries());
  const daily = todayState();
  let feedbackMessage = "";
  if (type === "morning") {
    daily.wakeMood = Number(data.wakeMood || 3);
    daily.energy = daily.wakeMood;
    daily.painNow = Number(data.painNow || 0);
    daily.wakeTime = data.wakeTime || "";
    daily.sleepEnd = data.wakeTime || daily.sleepEnd || "";
    if (daily.sleepStart && daily.sleepEnd) daily.sleep = calculateSleepHours(daily.sleepStart, daily.sleepEnd);
    daily.morningNotes = data.morningNotes || "";
    upsertSpineLogFromDaily(daily);
    if (data.weight) upsertBodyLog({ weight: data.weight });
    addCoachMessage("morning_checkin", { wakeTime: daily.wakeTime });
    feedbackMessage = morningCheckinFeedback();
  }
  if (type === "night") {
    daily.water = Number(data.water || 0);
    daily.protein = Number(data.protein || 0);
    daily.fruits = Number(data.fruits || 0);
    daily.vegetables = Number(data.vegetables || 0);
    daily.sleepStart = data.sleepStart || "";
    if (daily.sleepStart && daily.sleepEnd) daily.sleep = calculateSleepHours(daily.sleepStart, daily.sleepEnd);
    setHabitDone(daily, HABIT_KEYS.skincareNight, Boolean(data.skincare));
    setHabitDone(daily, HABIT_KEYS.sunscreen, Boolean(data.morningSun));
    setHabitDone(daily, HABIT_KEYS.sleepBefore23, Boolean(data.sleepStart && data.sleepStart <= "23:00"));
    if (data.workoutDone) registerWorkoutFromCheckout();
    else setHabitDone(daily, HABIT_KEYS.workout, false);
    if (data.cardioDone) registerCardioFromCheckout();
    else setHabitDone(daily, HABIT_KEYS.cardio, false);
    daily.dayCheckoutAt = new Date().toISOString();
    const completion = habitCompletionPayload(daily);
    addCoachMessage("night_checkout", completion);
    feedbackMessage = nightCheckoutFeedback(completion);
  }
  if (type === "water") {
    daily.water = Number(data.water || 0);
  }
  if (type === "sleep") {
    daily.sleepStart = data.sleepStart;
    daily.sleepEnd = data.sleepEnd;
    daily.awakeMinutes = Number(data.awakeMinutes || 0);
    daily.sleep = Math.max(0, Number(data.sleep || 0) - daily.awakeMinutes / 60);
    daily.sleepQuality = data.sleepQuality;
    setHabitDone(daily, HABIT_KEYS.sleepBefore23, Boolean(data.sleepStart && data.sleepStart <= "23:00"));
  }
  if (type === "pain") {
    daily.painNow = Number(data.painNow || 0);
    daily.painPlaces = new FormData(form).getAll("painPlace");
    daily.numbness = data.numbness === "true";
    daily.radiating = data.radiating === "true";
    daily.legWeakness = data.legWeakness === "true";
    daily.painNotes = data.painNotes || "";
    state.spineLogs = state.spineLogs.filter((item) => item.date !== TODAY_KEY).concat({
      date: TODAY_KEY,
      lumbarPain: daily.painNow,
      radiation: daily.radiating ? (daily.painPlaces.find((place) => place !== "Lombar") || "glúteo").toLowerCase() : "nenhuma",
      numbness: daily.numbness,
      legWeakness: daily.legWeakness,
      sittingTime: "",
      notes: daily.painNotes
    }).sort((a, b) => a.date.localeCompare(b.date));
  }
  if (type === "energy") daily.energy = Number(data.energy || 3);
  if (type === "mood") daily.mood = Number(data.mood || 3);
  if (type === "trainingTime") daily.trainingMinutes = Number(data.trainingMinutes || 0);
  if (["weight", "waist", "measurements"].includes(type)) upsertBodyLog(data);
  if (type === "cardio" || type === "extraActivity") {
    const minutes = Number(data.minutes || 0);
    daily.cardioMinutes = minutes;
    setHabitDone(daily, HABIT_KEYS.cardio, minutes > 0);
    state.cardioLogs.push({ date: TODAY_KEY, workoutId: type === "cardio" ? state.selectedCardioId : "extra", source: type === "cardio" ? "legacy" : "extra", type: data.type || "cardio", minutes, rpe: Number(data.rpe || 0), distance: data.distance || "", notes: data.notes || "" });
    addCoachMessage("cardio_logged", { minutes, cardioType: data.type || "cardio" });
  }
  if (type === "nutrition") {
    daily.protein = Number(data.protein || 0);
    daily.fruits = Number(data.fruits || 0);
    daily.vegetables = Number(data.vegetables || 0);
  }
  if (type === "skin") {
    const month = TODAY_KEY.slice(0, 7);
    state.skinLogs = state.skinLogs.filter((item) => item.month !== month).concat({ month, week: isoWeekKey(new Date()), ...data }).sort((a, b) => String(a.month).localeCompare(String(b.month)));
  }
  if (type === "photos") {
    savePhotoEntry(form, data);
  }
  if (["water", "sleep", "pain", "energy", "mood", "weight", "waist", "measurements", "nutrition", "skin", "trainingTime"].includes(type)) {
    addCoachMessage("metric_logged", { metric: entryTitle(type) });
  }
  saveState();
  document.getElementById("entryDialog").close();
  renderApp();
  if (feedbackMessage) showToast(feedbackMessage);
}

function morningCheckinFeedback() {
  const next = getWorkout(state.nextWorkoutId);
  return `Bom dia, Bruna.\n\nHoje seu foco é:\n\n🏋 Treino ${next.id}\n🚶 Cardio\n💧 Hidratação\n\nTenha um excelente dia.`;
}

function nightCheckoutFeedback({ done, total }) {
  return `Excelente trabalho.\n\nHoje você concluiu ${done} de ${total} metas.\n\nAmanhã é uma nova oportunidade para continuar evoluindo.`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.hidden = true;
  }, 6500);
}

function upsertSpineLogFromDaily(daily) {
  state.spineLogs = state.spineLogs.filter((item) => item.date !== TODAY_KEY).concat({
    date: TODAY_KEY,
    lumbarPain: Number(daily.painNow || 0),
    radiation: daily.radiating ? (daily.painPlaces?.find((place) => place !== "Lombar") || "glúteo").toLowerCase() : "nenhuma",
    numbness: Boolean(daily.numbness),
    legWeakness: Boolean(daily.legWeakness),
    sittingTime: "",
    notes: daily.morningNotes || daily.painNotes || ""
  }).sort((a, b) => a.date.localeCompare(b.date));
}

function registerWorkoutFromCheckout() {
  const daily = todayState();
  setHabitDone(daily, HABIT_KEYS.workout);
  if (state.workoutLogs.some((log) => log.date === TODAY_KEY)) return;
  const workoutId = state.nextWorkoutId;
  const plan = getWorkout(workoutId);
  state.workoutLogs.push({ date: TODAY_KEY, workoutId, title: plan.title });
  state.lastCompletedWorkoutId = workoutId;
  state.nextWorkoutId = nextWorkoutId(workoutId);
  state.selectedWorkoutId = state.nextWorkoutId;
}

function registerCardioFromCheckout() {
  const daily = todayState();
  const minutes = daily.cardioMinutes || parseMinutes(state.cardio[state.selectedCardioId]?.time) || 20;
  setHabitDone(daily, HABIT_KEYS.cardio);
  daily.cardioMinutes = Math.max(Number(daily.cardioMinutes || 0), minutes);
  if (!state.cardioLogs.some((log) => log.date === TODAY_KEY && Number(log.minutes || 0) === minutes)) {
    state.cardioLogs.push({ date: TODAY_KEY, workoutId: state.selectedCardioId, type: state.cardio[state.selectedCardioId]?.type || "cardio", minutes });
  }
}

function habitCompletionPayload(daily) {
  const done = habits.filter((habit) => isHabitDone(daily, habit)).length;
  return { done, total: habits.length };
}

function renderRoutineCoach(mode = routineModeForNow()) {
  const context = buildRoutineCoachContext();
  const message = mode === "evening" ? CoachRotinaService.generateEvening(context) : CoachRotinaService.generateMorning(context);
  const dashboard = document.getElementById("routineDashboardMessage");
  const main = document.getElementById("routineMainMessage");
  if (dashboard) dashboard.textContent = message;
  if (main) main.textContent = message;
}

function buildRoutineCoachContext() {
  const daily = todayState();
  const nextWorkout = getWorkout(state.nextWorkoutId);
  const cardioPlan = state.cardio[state.selectedCardioId] || {};
  const missionItems = routineMissionItems(daily, nextWorkout, cardioPlan);
  return {
    userName: "Bruna",
    date: TODAY_KEY,
    habits,
    daily,
    nextWorkout,
    cardioPlan,
    missionItems,
    completedItems: missionItems.filter((item) => item.done)
  };
}

const CoachRotinaService = {
  generateMorning(context) {
    const lines = context.missionItems.map((item) => `✔ ${item.label}`);
    return [`Bom dia, ${context.userName}.`, "", "Hoje sua missão é:", "", ...lines].join("\n");
  },
  generateEvening(context) {
    const total = context.missionItems.length;
    const done = context.completedItems.length;
    const quality = done >= Math.ceil(total * 0.8) ? "Excelente." : done > 0 ? "Boa construção." : "Hoje também trouxe informação para ajustar a rotina.";
    return `Hoje você concluiu ${done} de ${total} hábitos essenciais.\n\n${quality}\n\nAmanhã é uma nova oportunidade para continuar evoluindo.`;
  }
};

function routineMissionItems(daily, nextWorkout, cardioPlan) {
  const itemMap = {
    devotional: { label: "Devocional", done: isHabitDone(daily, HABIT_KEYS.devotional) },
    reading: { label: "Leitura", done: isHabitDone(daily, HABIT_KEYS.reading) },
    stretching: { label: "Alongamento", done: isHabitDone(daily, HABIT_KEYS.stretching) },
    mobility: { label: "Mobilidade", done: isHabitDone(daily, HABIT_KEYS.mobility) },
    planning: { label: "Planejamento", done: isHabitDone(daily, HABIT_KEYS.planning) },
    workout: { label: `Treino ${nextWorkout.id}`, done: isHabitDone(daily, HABIT_KEYS.workout) },
    cardio: { label: routineCardioLabel(cardioPlan), done: isHabitDone(daily, HABIT_KEYS.cardio) },
    sleepBefore23: { label: "Dormir antes das 23h", done: isHabitDone(daily, HABIT_KEYS.sleepBefore23) }
  };
  const required = APP_CONFIG.routineCoach.coreHabits.map((habit) => itemMap[habit]).filter(Boolean);
  const priority = required.filter((item) => !item.done).concat(required.filter((item) => item.done));
  return priority.slice(0, APP_CONFIG.routineCoach.maxMissionItems);
}

function routineCardioLabel(cardioPlan) {
  const type = String(cardioPlan.type || "cardio").toLowerCase();
  if (type.includes("esteira") || type.includes("caminhada")) return "Caminhada";
  return capitalizeWords(cardioPlan.type || "Cardio");
}

function routineModeForNow() {
  const hour = new Date().getHours();
  if (hour >= APP_CONFIG.routineCoach.eveningStartHour) return "evening";
  return "morning";
}

function buildSpineMonitorContext() {
  return {
    records: normalizeExercisePainRecords(),
    workouts: state.workouts,
    config: APP_CONFIG.spineMonitor
  };
}

const MonitorInteligenteColunaService = {
  generate(context) {
    const records = context.records.filter((record) => record.hasPainData);
    if (records.length < context.config.minRecordsForPattern) {
      return [
        "Ainda estamos formando base por exercício. Registre dor durante, 2h depois e no dia seguinte para o monitor enxergar padrões com mais clareza.",
        "Nenhum exercício precisa ser interpretado isoladamente. O valor está em observar repetições ao longo das semanas."
      ];
    }
    const insights = [
      ...stableExerciseInsights(records, context.config),
      ...symptomIncreaseInsights(records, context.config),
      ...stabilizationPatternInsights(records, context.config)
    ];
    return [...new Set(insights)].slice(0, context.config.maxInsights);
  }
};

function stableExerciseInsights(records, config) {
  return groupBy(records, (record) => record.exerciseName).flatMap(([exerciseName, items]) => {
    if (items.length < config.minRecordsForPattern) return [];
    const increased = items.filter((record) => record.painIncrease >= config.increasedPainThreshold);
    const maxIncrease = Math.max(...items.map((record) => record.painIncrease));
    if (!increased.length && maxIncrease <= config.stablePainMax) {
      return [`${exerciseName} não mostrou aumento relevante de dor nos registros até agora. Continue observando a execução e mantendo o registro.`];
    }
    return [];
  });
}

function symptomIncreaseInsights(records, config) {
  return groupBy(records, (record) => record.exerciseName).flatMap(([exerciseName, items]) => {
    if (items.length < config.minRecordsForPattern) return [];
    const increases = items.filter((record) => record.painIncrease >= config.increasedPainThreshold || record.maxPain >= config.symptomPainThreshold);
    const symptomCount = increases.filter((record) => record.numbness || record.legWeakness || record.radiation !== "nenhuma").length;
    if (increases.length >= Math.ceil(items.length / 2)) {
      const symptomNote = symptomCount ? " e apareceu junto de sintomas neurológicos em alguns registros" : "";
      return [`${exerciseName} parece aumentar discretamente seus sintomas${symptomNote}. Vale observar a execução deste exercício ou discutir sua adaptação.`];
    }
    return [];
  });
}

function stabilizationPatternInsights(records, config) {
  const stabilizationRecords = records.filter((record) => {
    const text = `${record.exerciseName} ${record.group} ${record.section}`.toLowerCase();
    return config.stabilizationKeywords.some((keyword) => text.includes(keyword));
  });
  const increased = stabilizationRecords.filter((record) => record.painIncrease >= config.increasedPainThreshold || record.maxPain >= config.symptomPainThreshold);
  if (increased.length >= config.minRecordsForPattern) {
    return ["O aumento da dor apareceu principalmente após exercícios que exigem maior estabilização lombar. Vale observar técnica, carga e amplitude antes de mudar o plano."];
  }
  return [];
}

function normalizeExercisePainRecords() {
  return Object.entries(state.exercisePain).map(([key, record]) => {
    const [date] = key.split(":");
    const exercise = findExercise(record.workoutId, record.exerciseId);
    const during = Number(record.during || 0);
    const after2h = Number(record.after2h || 0);
    const nextDay = Number(record.nextDay || 0);
    const maxAfter = Math.max(after2h, nextDay);
    const maxPain = Math.max(during, after2h, nextDay);
    return {
      date: record.date || date,
      workoutId: record.workoutId || "",
      workoutTitle: record.workoutTitle || getWorkout(record.workoutId)?.title || "",
      exerciseId: record.exerciseId || exercise?.id || "",
      exerciseName: record.exerciseName || exercise?.name || "Exercício registrado",
      group: record.group || exercise?.group || "",
      section: record.section || exercise?.section || "",
      during,
      after2h,
      nextDay,
      maxPain,
      painIncrease: Math.max(0, maxAfter - during),
      radiation: record.radiation || "nenhuma",
      numbness: Boolean(record.numbness),
      legWeakness: Boolean(record.legWeakness),
      hasPainData: [during, after2h, nextDay].some((value) => value > 0)
    };
  });
}

function spinePainRecordBase(plan, item) {
  const spineToday = state.spineLogs.find((log) => log.date === TODAY_KEY) || {};
  const latestSpine = state.spineLogs.slice().sort((a, b) => a.date.localeCompare(b.date)).at(-1) || {};
  const symptoms = { ...latestSpine, ...spineToday };
  return {
    date: TODAY_KEY,
    workoutId: plan.id,
    workoutTitle: plan.title,
    exerciseId: item.id,
    exerciseName: item.name,
    group: item.group,
    section: item.section,
    radiation: symptoms.radiation || "nenhuma",
    numbness: Boolean(symptoms.numbness),
    legWeakness: Boolean(symptoms.legWeakness)
  };
}

function addCoachMessage(trigger, payload = {}) {
  const message = CoachIAService.generate(buildCoachContext(trigger, payload));
  const entry = {
    id: uid(),
    date: TODAY_KEY,
    trigger,
    label: coachTriggerLabel(trigger),
    message
  };
  state.coachMessages = state.coachMessages.filter((item) => item.message !== message).concat(entry).slice(-APP_CONFIG.coach.maxHistory);
}

function buildCoachContext(trigger, payload) {
  const daily = todayState();
  const selectedWorkout = getWorkout(payload.workoutId || state.lastCompletedWorkoutId || state.selectedWorkoutId);
  const cardioPlan = state.cardio[payload.workoutId || state.selectedCardioId] || {};
  const spineToday = state.spineLogs.find((log) => log.date === TODAY_KEY) || {};
  const latestSpine = state.spineLogs.slice().sort((a, b) => a.date.localeCompare(b.date)).at(-1) || {};
  return {
    trigger,
    payload,
    workout: selectedWorkout,
    nextWorkout: getWorkout(state.nextWorkoutId),
    cardio: {
      type: payload.cardioType || cardioPlan.type,
      minutes: payload.minutes || daily.cardioMinutes || parseMinutes(cardioPlan.time)
    },
    pain: Number(spineToday.lumbarPain || daily.painNow || latestSpine.lumbarPain || 0),
    radiation: spineToday.radiation || latestSpine.radiation || "nenhuma",
    numbness: Boolean(spineToday.numbness || latestSpine.numbness),
    energy: Number(daily.energy || 0),
    sleep: Number(daily.sleep || 0),
    water: Number(daily.water || 0),
    stress: Number(daily.stress || 0),
    nutrition: {
      protein: Number(daily.protein || 0),
      fruits: Number(daily.fruits || 0),
      vegetables: Number(daily.vegetables || 0)
    },
    habits: daily.habits || {},
    exerciseProgress: exerciseProgressionLeaders(),
    painfulExercises: painfulExerciseLeaders(),
    lowSleepStreak: streak(lastNDaily(5), (item) => Number(item.sleep || 0) > 0 && Number(item.sleep || 0) < APP_CONFIG.alertRules.lowSleepHours),
    goals: APP_CONFIG.goals,
    previousMessages: state.coachMessages.slice(-6).map((item) => item.message)
  };
}

const CoachIAService = {
  generate(context) {
    const candidates = [
      ...coachTriggerMessages(context),
      ...coachRecoveryMessages(context),
      ...coachHabitMessages(context),
      ...coachNutritionMessages(context),
      "Boa construção hoje. Escolha uma próxima ação simples: água, pausa para a lombar ou uma rotina de sono um pouco mais cedo."
    ];
    const clean = candidates.map(limitWords).filter(Boolean);
    return pickVariedMessage(clean, context.previousMessages);
  }
};

function coachTriggerMessages(context) {
  if (context.trigger === "morning_checkin") {
    const sleepText = context.sleep ? `Você dormiu ${formatNumber(context.sleep, 1)}h.` : "Seu registro da manhã já orienta melhor o dia.";
    return [
      `Bom dia, Bruna. ${sleepText} Sua energia está ${energyLabel(context.energy).toLowerCase()}. Hoje seu foco é concluir o Treino ${context.nextWorkout.id} e manter a hidratação.`,
      `Bom dia, Bruna. Obrigada por registrar como seu corpo acordou. Siga com calma, água por perto e atenção gentil à lombar ao longo do dia.`
    ];
  }
  if (context.trigger === "night_checkout") {
    const done = context.payload.done ?? 0;
    const total = context.payload.total ?? habits.length;
    return [
      `Excelente trabalho. Hoje você concluiu ${done} dos ${total} hábitos planejados. Amanhã é uma nova oportunidade para continuar evoluindo.`,
      `Dia encerrado com presença. Você registrou o essencial e concluiu ${done} de ${total} hábitos; esse acompanhamento ajuda o plano a ficar mais inteligente.`
    ];
  }
  if (context.trigger === "workout_completed") {
    return [
      `Excelente Treino ${context.workout.id} hoje. Observe a lombar nas próximas horas e mantenha hidratação para apoiar a recuperação.`,
      `Você concluiu o Treino ${context.workout.id} com constância. Como foi ${context.workout.title}, uma caminhada leve antes de longos períodos sentada pode ajudar.`,
      `Ótimo passo hoje. Registre a dor 2h depois do Treino ${context.workout.id}; esse dado ajuda a ajustar cargas com inteligência.`
    ];
  }
  if (context.trigger === "cardio_logged") {
    return [
      `Cardio registrado com cuidado. ${context.cardio.minutes} minutos de ${context.cardio.type || "cardio"} somam muito para condicionamento e recuperação.`,
      `Boa escolha no cardio. Mantenha ritmo confortável e postura alta para a lombar seguir respondendo bem.`
    ];
  }
  if (context.trigger === "metric_logged") {
    return [
      `${context.payload.metric || "Registro"} salvo. O painel Hoje já foi atualizado para orientar sua próxima melhor decisão.`,
      `Registro feito com calma. Cada dado deixa o acompanhamento mais claro para treino, recuperação e Glow Score.`
    ];
  }
  return [
    "Hábitos atualizados. Pequenas decisões hoje deixam o plano mais claro para amanhã.",
    "Bom registro. Quanto mais simples for acompanhar, mais fácil fica escolher a próxima melhor ação."
  ];
}

function coachRecoveryMessages(context) {
  const messages = [];
  const topProgress = context.exerciseProgress?.[0];
  const topPain = context.painfulExercises?.[0];
  if (context.trigger === "workout_completed" && context.pain <= 3) {
    messages.push("Sua dor ficou estável e você concluiu o treino. Ótimo sinal.");
  }
  if (context.lowSleepStreak >= 3) {
    messages.push("Seu sono ficou baixo por 3 dias. Hoje mantenha a carga e priorize recuperação.");
  }
  if (topProgress && (!topPain || topPain.name !== topProgress.name)) {
    messages.push(`Você evoluiu no ${topProgress.name} sem destaque de dor. Na próxima sessão, pode considerar leve progressão, se a execução estiver boa.`);
  }
  if (context.sleep && context.sleep < APP_CONFIG.coach.lowSleepHours) {
    messages.push("Seu sono ficou abaixo da meta hoje. Isso pode influenciar recuperação muscular, energia e pele; tente antecipar a rotina da noite.");
  }
  if (context.pain >= APP_CONFIG.coach.restfulPainLevel || context.numbness || context.radiation !== "nenhuma") {
    messages.push("Sua lombar pediu atenção hoje. Prefira movimentos leves, pausas ao sentar e registre se houver dormência ou dor irradiada.");
  }
  if (context.energy && context.energy <= APP_CONFIG.coach.lowEnergyLevel) {
    messages.push("Energia mais baixa também faz parte do processo. Hoje, uma ação bem feita vale mais que intensidade alta.");
  }
  if (context.stress >= APP_CONFIG.coach.highStressLevel) {
    messages.push("Seu estresse está mais alto. Respiração calma, água e uma caminhada curta podem ajudar seu corpo a sair do modo alerta.");
  }
  return messages;
}

function coachHabitMessages(context) {
  const messages = [];
  if (context.water < APP_CONFIG.coach.lowHydrationLiters) {
    messages.push("Sua hidratação ainda tem espaço hoje. Um copo agora já apoia energia, pele e recuperação.");
  }
  if (isHabitDone({ habits: context.habits }, HABIT_KEYS.sittingBreaks)) {
    messages.push("Ótima decisão registrar pausas. Para L5-S1, quebrar o tempo sentada é uma estratégia simples e poderosa.");
  }
  if (isHabitDone({ habits: context.habits }, HABIT_KEYS.sleepBefore23)) {
    messages.push("Dormir mais cedo é um investimento direto em treino, dor e Glow Score. Boa escolha para fechar o dia.");
  }
  return messages;
}

function coachNutritionMessages(context) {
  const messages = [];
  if (context.nutrition.protein >= context.goals.proteinGrams) {
    messages.push("Proteína bem encaminhada hoje. Isso favorece massa magra, recuperação e composição corporal.");
  } else if (context.nutrition.protein > 0) {
    messages.push("Você já registrou proteína hoje. Uma próxima refeição com boa fonte proteica pode completar melhor a recuperação.");
  }
  if (context.nutrition.fruits >= context.goals.fruits && context.nutrition.vegetables >= context.goals.vegetables) {
    messages.push("Frutas e vegetais apareceram bem hoje. Esse cuidado ajuda pele, intestino, energia e constância.");
  }
  return messages;
}

function pickVariedMessage(messages, previousMessages) {
  const pool = messages.filter((message) => !previousMessages.includes(message));
  const options = pool.length ? pool : messages;
  const index = Math.abs(hashText(`${TODAY_KEY}-${previousMessages.length}-${messages.join("|")}`)) % options.length;
  return makeMessageUnique(options[index], previousMessages);
}

function makeMessageUnique(message, previousMessages) {
  if (!previousMessages.includes(message)) return message;
  const variations = [
    "Siga com gentileza.",
    "Um passo simples já conta.",
    "A próxima decisão pode ser leve.",
    "Seu corpo agradece constância."
  ];
  const start = Math.abs(hashText(`${message}-${previousMessages.length}`)) % variations.length;
  for (let i = 0; i < variations.length; i += 1) {
    const candidate = limitWords(`${message} ${variations[(start + i) % variations.length]}`);
    if (!previousMessages.includes(candidate)) return candidate;
  }
  return limitWords(`${message} Hoje é uma nova oportunidade.`);
}

function limitWords(text) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  return words.slice(0, APP_CONFIG.coach.maxWords).join(" ");
}

function coachTriggerLabel(trigger) {
  return {
    morning_checkin: "check-in da manhã",
    night_checkout: "encerramento do dia",
    metric_logged: "métrica registrada",
    workout_completed: "treino concluído",
    cardio_logged: "cardio registrado",
    habits_updated: "hábitos atualizados",
    manual: "orientação manual"
  }[trigger] || "orientação";
}

function hashText(text) {
  return Array.from(String(text)).reduce((hash, char) => ((hash << 5) - hash + char.charCodeAt(0)) | 0, 0);
}

function weeklyStats(offset) {
  const range = weekRange(offset);
  const days = datesBetween(range.start, range.end);
  const dailyRows = days.map((date) => ({ date, ...(state.daily[date] || {}) }));
  const workouts = state.workoutLogs.filter((log) => inRange(log.date, range.start, range.end));
  const cardioLogs = state.cardioLogs.filter((log) => inRange(log.date, range.start, range.end));
  const spine = state.spineLogs.filter((log) => inRange(log.date, range.start, range.end));
  const spineByDate = Object.fromEntries(spine.map((log) => [log.date, log]));
  const avgSleep = average(dailyRows.map((d) => d.sleep));
  const avgWater = average(dailyRows.map((d) => d.water));
  const avgProtein = average(dailyRows.map((d) => d.protein));
  const avgFruits = average(dailyRows.map((d) => d.fruits));
  const avgVegetables = average(dailyRows.map((d) => d.vegetables));
  const avgEnergy = average(dailyRows.map((d) => d.energy));
  const avgMood = average(dailyRows.map((d) => d.mood));
  const avgStress = average(dailyRows.map((d) => d.stress));
  const cardioByDate = Object.fromEntries(days.map((date) => [date, Number(state.daily[date]?.cardioMinutes || 0)]));
  cardioLogs.forEach((log) => {
    cardioByDate[log.date] = Math.max(Number(cardioByDate[log.date] || 0), Number(log.minutes || 0));
  });
  const cardioMinutes = Object.values(cardioByDate).reduce((sum, minutes) => sum + minutes, 0);
  const skincareDays = dailyRows.filter((d) => isHabitDone(d, HABIT_KEYS.skincareMorning) || isHabitDone(d, HABIT_KEYS.skincareNight) || isHabitDone(d, HABIT_KEYS.skincare)).length;
  const sunDays = dailyRows.filter((d) => isHabitDone(d, HABIT_KEYS.sunscreen) || isHabitDone(d, HABIT_KEYS.morningSun)).length;
  const lowHydrationDays = dailyRows.filter((d) => Number(d.water || 0) > 0 && Number(d.water) < APP_CONFIG.goals.waterLiters).length;
  const avgPain = average(spine.map((d) => d.lumbarPain).concat(dailyRows.map((d) => d.painNow)));
  const avgSittingMinutes = average(spine.map((d) => parseSittingMinutes(d.sittingTime)));
  const radiationDays = spine.filter((d) => d.radiation && d.radiation !== "nenhuma").length;
  const numbnessDays = spine.filter((d) => d.numbness).length;
  const walkingDates = new Set(cardioLogs.filter((log) => isWalkingCardio(log.type)).map((log) => log.date));
  dailyRows.forEach((day) => {
    if (isHabitDone(day, HABIT_KEYS.cardio) && Number(day.cardioMinutes || 0) > 0) walkingDates.add(day.date);
  });
  const walkingPainAverage = average([...walkingDates].map((date) => spineByDate[date]?.lumbarPain || state.daily[date]?.painNow));
  const nonWalkingPainAverage = average(days.filter((date) => !walkingDates.has(date)).map((date) => spineByDate[date]?.lumbarPain || state.daily[date]?.painNow));
  const habitConsistency = average(dailyRows.map((d) => habits.length ? habits.filter((habit) => isHabitDone(d, habit)).length / habits.length : 0));
  const avgRpe = average(Object.values(state.exercisePain).filter((record) => inRange(record.date, range.start, range.end)).map((record) => record.rpeDone));
  const score = glowScore({ avgSleep, avgWater, workouts: workouts.length, cardioMinutes, skincareDays, sunDays, avgMood, habitConsistency });
  return { ...range, days, dailyRows, workouts: workouts.length, cardioMinutes, avgSleep, avgWater, avgProtein, avgFruits, avgVegetables, avgEnergy, avgMood, avgStress, avgPain, avgRpe, habitConsistency, avgSittingMinutes, radiationDays, numbnessDays, walkingDays: walkingDates.size, walkingPainAverage, nonWalkingPainAverage, lowHydrationDays, glowScore: score };
}

function glowScore(stats) {
  const weighted = [
    [APP_CONFIG.glowWeights.sleep, ratio(stats.avgSleep, APP_CONFIG.goals.sleepHours)],
    [APP_CONFIG.glowWeights.hydration, ratio(stats.avgWater, APP_CONFIG.goals.waterLiters)],
    [APP_CONFIG.glowWeights.workouts, ratio(stats.workouts, APP_CONFIG.goals.workoutsPerWeek)],
    [APP_CONFIG.glowWeights.cardio, ratio(stats.cardioMinutes, APP_CONFIG.goals.cardioMinutesPerWeek)],
    [APP_CONFIG.glowWeights.skincare, ratio(stats.skincareDays, APP_CONFIG.goals.skincarePerWeek)],
    [APP_CONFIG.glowWeights.morningSun, ratio(stats.sunDays, APP_CONFIG.goals.morningSunPerWeek)],
    [APP_CONFIG.glowWeights.stress, ratio(stats.avgMood || 3, 5)],
    [10, ratio(stats.habitConsistency || 0, 1)]
  ];
  const totalWeight = weighted.reduce((sum, item) => sum + item[0], 0);
  return Math.round(weighted.reduce((sum, [weight, value]) => sum + weight * value, 0) / totalWeight * 100);
}

function glowLabel(score) {
  if (score >= 90) return "Excelente";
  if (score >= 75) return "Muito bom";
  if (score >= 60) return "Bom";
  if (score >= 40) return "Atenção";
  return "Precisa melhorar";
}

function setupForms() {
  document.querySelectorAll(".nav-item, .bottom-nav-item[data-screen], [data-screen-jump]").forEach((btn) => btn.addEventListener("click", () => setScreen(btn.dataset.screen || btn.dataset.screenJump)));
  setupMobileMoreSheet();
  setupFabAutoHide();
  document.querySelectorAll("[data-modal]").forEach((btn) => btn.addEventListener("click", () => openEntryModal(btn.dataset.modal)));
  document.getElementById("morningCheckinBtn").onclick = () => openEntryModal("morning");
  document.getElementById("nightCheckoutBtn").onclick = () => openEntryModal("night");
  document.getElementById("entryForm").onsubmit = (event) => {
    event.preventDefault();
    saveEntryModal(activeEntryType);
  };
  document.getElementById("entryCancelBtn").onclick = () => document.getElementById("entryDialog").close();
  document.getElementById("fabButton").onclick = () => {
    const menu = document.getElementById("fabMenu");
    menu.hidden = !menu.hidden;
  };
  document.querySelectorAll("#fabMenu [data-modal]").forEach((btn) => {
    btn.onclick = () => {
      document.getElementById("fabMenu").hidden = true;
      openEntryModal(btn.dataset.modal);
    };
  });
  document.querySelectorAll("#fabMenu [data-action]").forEach((btn) => {
    btn.onclick = () => {
      document.getElementById("fabMenu").hidden = true;
      if (btn.dataset.action === "workout") setScreen("treinos");
      if (btn.dataset.action === "cardio") setScreen("cardio");
      if (btn.dataset.action === "coluna") setScreen("coluna");
    };
  });
  document.getElementById("addExerciseBtn").onclick = () => openExerciseDialog(getWorkout(state.selectedWorkoutId));
  document.getElementById("completeWorkoutBtn").onclick = scrollToWorkoutCheckout;
  document.getElementById("generateCoachBtn").onclick = () => {
    addCoachMessage("manual");
    saveState();
    renderCoach();
  };
  document.getElementById("routineMorningBtn").onclick = () => renderRoutineCoach("morning");
  document.getElementById("routineEveningBtn").onclick = () => renderRoutineCoach("evening");
  document.getElementById("requestNotificationBtn").onclick = requestNotificationPermission;
  document.getElementById("sendTestPushBtn").onclick = sendTestPush;
  document.getElementById("addEvolutionPhotoBtn").onclick = () => openEntryModal("photos");
  document.getElementById("mobileExportBtn").onclick = exportBackupJson;
  document.getElementById("toggleWeeklySummaryBtn").onclick = () => {
    const target = document.getElementById("weeklySummary");
    target.classList.toggle("collapsed");
    document.getElementById("toggleWeeklySummaryBtn").textContent = target.classList.contains("collapsed") ? "Mostrar" : "Ocultar";
  };
  document.getElementById("newCoachConversationBtn").onclick = startNewCoachConversation;
  document.getElementById("exportCoachBtn").onclick = exportCoachSummary;
  document.getElementById("coachChatForm").onsubmit = submitCoachChatMessage;
  document.querySelectorAll("#coachQuickSuggestions button").forEach((button) => button.onclick = () => sendCoachMessage(button.textContent));
  window.addEventListener("hashchange", handleDeepLink);
  navigator.serviceWorker?.addEventListener("message", (event) => {
    if (event.data?.type === "push-received") {
      state.pushDiagnostics ||= {};
      state.pushDiagnostics.lastPushReceivedAt = event.data.receivedAt || new Date().toISOString();
      saveState();
      renderNotificationSettings();
    }
    if (event.data?.type === "open-route") openDeepLink(event.data.route);
  });
  document.getElementById("completeCardioBtn").onclick = () => {
    const minutes = parseMinutes(state.cardio[state.selectedCardioId]?.time) || 20;
    state.cardioLogs.push({ date: TODAY_KEY, workoutId: state.selectedCardioId, type: state.cardio[state.selectedCardioId]?.type || "cardio", minutes });
    setHabitDone(todayState(), HABIT_KEYS.cardio);
    todayState().cardioMinutes = Math.max(Number(todayState().cardioMinutes || 0), minutes);
    addCoachMessage("cardio_logged", { minutes, cardioType: state.cardio[state.selectedCardioId]?.type || "cardio" });
    saveState();
    renderApp();
  };
  setupExerciseForm();
  document.getElementById("cardioForm").onsubmit = (event) => {
    event.preventDefault();
    state.cardio[state.selectedCardioId] = Object.fromEntries(new FormData(event.currentTarget).entries());
    saveState();
    renderDashboard();
  };
  document.getElementById("spineForm").onsubmit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const log = { date: TODAY_KEY, ...data, lumbarPain: Number(data.lumbarPain), numbness: Boolean(data.numbness), legWeakness: Boolean(data.legWeakness) };
    state.spineLogs = state.spineLogs.filter((item) => item.date !== TODAY_KEY).concat(log).sort((a, b) => a.date.localeCompare(b.date));
    saveState();
    renderApp();
  };
  document.getElementById("bodyForm").onsubmit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    state.bodyLogs = state.bodyLogs.filter((item) => item.month !== data.month).concat(data).sort((a, b) => a.month.localeCompare(b.month));
    saveState();
    renderApp();
  };
  document.getElementById("skinForm").onsubmit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    state.skinLogs = state.skinLogs.filter((item) => item.week !== data.week).concat(data).sort((a, b) => a.week.localeCompare(b.week));
    saveState();
    renderApp();
  };
  document.getElementById("clearHabitsBtn").onclick = () => {
    if (!confirm("Limpar os hábitos de hoje? Métricas e históricos serão preservados.")) return;
    todayState().habits = {};
    saveState();
    renderApp();
  };
}

function renderSettings() {
  const target = document.getElementById("settingsPanel");
  if (!target) return;
  const diag = state.settings || {};
  document.getElementById("appVersionLabel").textContent = `v${APP_VERSION}`;
  target.innerHTML = `
    <article class="settings-card"><span>Versão instalada</span><strong>${APP_VERSION}</strong></article>
    <article class="settings-card"><span>Versão disponível</span><strong id="availableVersionLabel">${diag.availableVersion || APP_VERSION}</strong></article>
    <article class="settings-card"><span>Última atualização</span><strong>${diag.lastUpdatedAt ? formatDateTime(diag.lastUpdatedAt) : "-"}</strong></article>
    <article class="settings-card"><span>Último backup</span><strong>${diag.lastBackupAt ? formatDateTime(diag.lastBackupAt) : "nunca"}</strong></article>
    <article class="settings-card"><span>Sincronização futura</span><strong>Supabase/Firebase preparada</strong></article>
    ${diag.lastMigrationError ? `<div class="alert warn">Migração: ${escapeHtml(diag.lastMigrationError)} <button class="secondary-action" type="button" id="exportAfterMigrationErrorBtn">Exportar dados</button></div>` : ""}
    <div class="dialog-actions settings-actions">
      <button class="primary-action" type="button" id="exportBackupBtn">Exportar backup JSON</button>
      <label class="secondary-action import-label">Importar backup<input type="file" id="importBackupInput" accept="application/json" hidden></label>
      <button class="secondary-action" type="button" id="checkUpdateBtn">Verificar atualizações</button>
    </div>
  `;
  document.getElementById("exportBackupBtn").onclick = exportBackupJson;
  document.getElementById("exportAfterMigrationErrorBtn")?.addEventListener("click", exportBackupJson);
  document.getElementById("importBackupInput").onchange = importBackupJson;
  document.getElementById("checkUpdateBtn").onclick = () => checkForPwaUpdate(true);
}

function exportBackupJson() {
  const payload = { exportedAt: new Date().toISOString(), schemaVersion: SCHEMA_VERSION, appVersion: APP_VERSION, state, notificationSettings };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `bj-evolution-backup-${TODAY_KEY}.json`;
  link.click();
  URL.revokeObjectURL(url);
  state.settings ||= {};
  state.settings.lastBackupAt = new Date().toISOString();
  saveState();
  renderSettings();
}

function importBackupJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!confirm("Importar backup substituirá os dados locais atuais. Deseja continuar?")) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const payload = JSON.parse(reader.result);
      if (!payload.state) throw new Error("Arquivo sem dados do BJ Evolution.");
      createLocalBackupSnapshot(localStorage.getItem(STORE_KEY) || "{}", "before-import");
      state = normalizeState(payload.state);
      notificationSettings = payload.notificationSettings || notificationSettings;
      saveState();
      saveNotificationSettings();
      renderApp();
      showToast("Backup importado com sucesso.");
    } catch (error) {
      showToast(`Não foi possível importar: ${error.message}`);
    }
  };
  reader.readAsText(file);
}

function setupMobileMoreSheet() {
  const sheet = document.getElementById("mobileMoreSheet");
  const toggle = document.querySelector("[data-more-toggle]");
  if (!sheet || !toggle) return;
  toggle.onclick = () => {
    sheet.hidden = !sheet.hidden;
    toggle.classList.toggle("active", !sheet.hidden);
  };
  sheet.querySelectorAll("[data-screen]").forEach((button) => {
    button.onclick = () => {
      sheet.hidden = true;
      setScreen(button.dataset.screen);
    };
  });
}

function setupFabAutoHide() {
  const fab = document.getElementById("fabButton");
  const menu = document.getElementById("fabMenu");
  if (!fab) return;
  let timer = null;
  window.addEventListener("scroll", () => {
    fab.classList.add("fab-hidden");
    if (menu) menu.hidden = true;
    clearTimeout(timer);
    timer = setTimeout(() => fab.classList.remove("fab-hidden"), 420);
  }, { passive: true });
}

function setupExerciseForm() {
  document.getElementById("exerciseForm").onsubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const plan = getWorkout(data.workoutId);
    data.muscles = String(data.musclesText || "").split(",").map((item) => item.trim()).filter(Boolean);
    data.group = data.muscles.join(", ");
    delete data.musclesText;
    if (data.id) {
      const index = plan.exercises.findIndex((item) => item.id === data.id);
      plan.exercises[index] = { ...plan.exercises[index], ...data };
    } else {
      plan.exercises.push({ ...data, id: uid() });
    }
    saveState();
    document.getElementById("exerciseDialog").close();
    renderWorkouts();
  };
  document.getElementById("deleteExerciseBtn").onclick = () => {
    const form = document.getElementById("exerciseForm");
    const plan = getWorkout(form.elements.workoutId.value);
    plan.exercises = plan.exercises.filter((item) => item.id !== form.elements.id.value);
    saveState();
    document.getElementById("exerciseDialog").close();
    renderWorkouts();
  };
}

function openExerciseDialog(plan, item = null) {
  const form = document.getElementById("exerciseForm");
  const dialog = document.getElementById("exerciseDialog");
  form.reset();
  const data = item ? { ...item, musclesText: Array.isArray(item.muscles) ? item.muscles.join(", ") : item.group || "" } : { id: "", workoutId: plan.id, section: "Musculação", name: "", objective: "", musclesText: "", sets: "", reps: "", rest: "", targetRpe: "", safety: "green", media: "", image: "", execution: "", commonErrors: "", note: "" };
  Object.entries(data).forEach(([key, value]) => {
    if (form.elements[key]) form.elements[key].value = value;
  });
  form.elements.workoutId.value = plan.id;
  document.getElementById("deleteExerciseBtn").style.visibility = item ? "visible" : "hidden";
  dialog.showModal();
}

function bindRange(id, target, key, outputId, format = (v) => v) {
  const input = document.getElementById(id);
  input.value = target[key] ?? input.value;
  document.getElementById(outputId).textContent = format(input.value);
  input.oninput = () => {
    target[key] = Number(input.value);
    document.getElementById(outputId).textContent = format(input.value);
    saveState();
    renderProgressBars();
    renderSmartAlerts();
    renderInsights();
    renderWeeklySummary();
    renderGlow();
  };
}

function bindNumber(id, target, key) {
  const input = document.getElementById(id);
  if (!input) return;
  input.value = target[key] ?? "";
  input.oninput = () => {
    target[key] = Number(input.value);
    saveState();
    renderProgressBars();
    renderWeeklySummary();
    renderSmartAlerts();
    renderInsights();
    renderGlow();
  };
  input.onchange = () => {
    target[key] = Number(input.value);
    addCoachMessage("habits_updated", { field: key });
    saveState();
    renderApp();
  };
}

function drawLineChart(canvasId, labels, series, maxValue, colors) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const safeMax = Math.max(maxValue || 1, ...series.flatMap((set) => set.values.map((value) => Number(value || 0))), 1);
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  const pad = 34;
  ctx.strokeStyle = "#eadfe3";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad + ((h - pad * 2) / 4) * i;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(w - pad, y);
    ctx.stroke();
  }
  series.forEach((set, idx) => {
    ctx.strokeStyle = colors[idx % colors.length];
    ctx.fillStyle = colors[idx % colors.length];
    ctx.lineWidth = 3;
    ctx.beginPath();
    set.values.forEach((value, i) => {
      const x = pad + ((w - pad * 2) / Math.max(labels.length - 1, 1)) * i;
      const y = h - pad - (Number(value || 0) / safeMax) * (h - pad * 2);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    set.values.forEach((value, i) => {
      const x = pad + ((w - pad * 2) / Math.max(labels.length - 1, 1)) * i;
      const y = h - pad - (Number(value || 0) / safeMax) * (h - pad * 2);
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    });
  });
  ctx.fillStyle = "#776d75";
  ctx.font = "13px system-ui";
  labels.forEach((label, i) => {
    const x = pad + ((w - pad * 2) / Math.max(labels.length - 1, 1)) * i;
    ctx.fillText(String(label).slice(-5), x - 18, h - 14);
  });
}

function drawDashboardCharts() {
  const body = state.bodyLogs.slice(-8);
  const days = lastNDaily(7);
  const spine = state.spineLogs.slice(-7);
  const weekOffsets = [-5, -4, -3, -2, -1, 0];
  const weekStats = weekOffsets.map((offset) => weeklyStats(offset));
  const loadSeries = mostRecordedExerciseSeries();
  drawLineChart("chartWeight", body.map((l) => l.month), [{ values: body.map((l) => l.weight || 0) }], maxFrom(body.map((l) => l.weight), 80), ["#944a63"]);
  drawLineChart("chartWaist", body.map((l) => l.month), [{ values: body.map((l) => l.waist || 0) }], maxFrom(body.map((l) => l.waist), 100), ["#7e9d86"]);
  drawLineChart("chartPainMini", spine.map((l) => l.date), [{ values: spine.map((l) => l.lumbarPain || 0) }], 10, ["#b95757"]);
  drawLineChart("chartSleep", days.map((d) => d.date), [{ values: days.map((d) => d.sleep || 0) }], 10, ["#5f88a8"]);
  drawLineChart("chartWater", days.map((d) => d.date), [{ values: days.map((d) => d.water || 0) }], APP_CONFIG.goals.waterLiters, ["#7e9d86"]);
  drawLineChart("chartCardioWeekly", weekStats.map((s) => s.start), [{ values: weekStats.map((s) => s.cardioMinutes || 0) }], APP_CONFIG.goals.cardioMinutesPerWeek, ["#5f88a8"]);
  drawLineChart("chartLoads", loadSeries.labels, [{ values: loadSeries.values }], maxFrom(loadSeries.values, 20), ["#944a63"]);
  drawLineChart("chartGlow", weekStats.map((s) => s.start), [{ values: weekStats.map((s) => s.glowScore || 0) }], 100, ["#c66a86"]);
  drawLineChart("chartRecovery", weekStats.map((s) => s.start), [{ values: weekStats.map((s) => recoveryScore(s, dailyForDate(s.end)) || 0) }], 100, ["#b99154"]);
}

function maxFrom(values, fallback) {
  const nums = values.map(Number).filter((value) => Number.isFinite(value) && value > 0);
  return nums.length ? Math.ceil(Math.max(...nums) * 1.15) : fallback;
}

function dailyForDate(date) {
  return state.daily[date] || {};
}

function mostRecordedExerciseSeries() {
  const groups = groupBy(Object.values(state.exercisePain).filter((record) => Number.isFinite(parseLoad(record.loadUsed))), (record) => `${record.workoutId}:${record.exerciseId}`);
  const best = groups.sort((a, b) => b[1].length - a[1].length)[0];
  if (!best) return { labels: [], values: [] };
  const records = best[1].sort((a, b) => String(a.date).localeCompare(String(b.date))).slice(-8);
  return { labels: records.map((r) => r.date), values: records.map((r) => parseLoad(r.loadUsed)) };
}

function drawPainChart() {
  const last = state.spineLogs.slice(-7);
  drawLineChart("painChart", last.map((l) => l.date), [{ values: last.map((l) => l.lumbarPain) }], 10, ["#944a63"]);
}

function drawBodyChart() {
  const logs = state.bodyLogs.slice(-6);
  drawLineChart("bodyChart", logs.map((l) => l.month), [
    { values: logs.map((l) => l.waist) },
    { values: logs.map((l) => l.hip) },
    { values: logs.map((l) => l.thigh) }
  ], 120, ["#944a63", "#7e9d86", "#5f88a8"]);
}

function drawSkinChart() {
  const months = state.skinLogs.slice(-8);
  const values = months.map((log) => average([log.shine, log.elasticity, log.hydration, 6 - Number(log.oil || 3), 6 - Number(log.acne || 3), 6 - Number(log.sensitivity || 3)]));
  drawLineChart("skinChart", months.map((l) => l.month || l.week), [{ values }], 5, ["#c66a86"]);
}

function setDefaultFormDates() {
  document.querySelectorAll('[name="month"]').forEach((input) => input.value ||= TODAY_KEY.slice(0, 7));
  const weekInput = document.querySelector('[name="week"]');
  if (weekInput) weekInput.value = isoWeekKey(new Date());
}

function getWorkout(id) {
  return state.workouts.find((plan) => plan.id === id) || state.workouts[0];
}

function latestBodyLog() {
  return state.bodyLogs.slice().sort((a, b) => a.month.localeCompare(b.month)).at(-1) || {};
}

function findExercise(workoutId, exerciseId) {
  const plan = getWorkout(workoutId);
  return plan?.exercises?.find((exercise) => exercise.id === exerciseId);
}

function weeklyRangeFromToday(offsetWeeks) {
  const now = new Date(`${TODAY_KEY}T00:00:00`);
  const day = (now.getDay() + 6) % 7;
  const start = new Date(now);
  start.setDate(now.getDate() - day + offsetWeeks * 7);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return { start: toKey(start), end: toKey(end) };
}

function weekRange(offset) {
  return weeklyRangeFromToday(offset);
}

function weekLabel(offset) {
  const range = weekRange(offset);
  return `${formatDate(range.start)} a ${formatDate(range.end)}`;
}

function isoWeekKey(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function latestBodyDelta() {
  const logs = state.bodyLogs.slice().sort((a, b) => a.month.localeCompare(b.month));
  if (logs.length < 2) return "";
  const previous = Number(logs.at(-2).waist || 0);
  const current = Number(logs.at(-1).waist || 0);
  if (!previous || !current) return "";
  const diff = current - previous;
  if (diff < 0) return `Sua cintura reduziu ${Math.abs(diff).toFixed(1)} cm.`;
  if (diff === 0) return "Sua cintura ficou estável, uma boa base para seguir ajustando o plano.";
  return "Suas medidas foram registradas e ajudam a orientar os próximos ajustes.";
}

function bodyComparison() {
  const logs = state.bodyLogs.slice().sort((a, b) => a.month.localeCompare(b.month));
  const previous = logs.at(-2) || {};
  const current = logs.at(-1) || {};
  const weightDelta = Number(current.weight || 0) - Number(previous.weight || 0);
  const waistDelta = Number(current.waist || 0) - Number(previous.waist || 0);
  return {
    hasWeight: Boolean(current.weight && previous.weight),
    hasWaist: Boolean(current.waist && previous.waist),
    weightDelta,
    waistDelta
  };
}

function workoutPainInsight() {
  const entries = Object.values(state.exercisePain).filter((p) => Number(p.after2h || p.nextDay || 0) >= 5);
  const latest = entries.at(-1);
  if (!latest?.workoutId) return "";
  return `Sua dor pediu observação após o Treino ${latest.workoutId}. Vale acompanhar os exercícios desse treino com calma.`;
}

function compareText(label, current, previous, improvedText, stableText) {
  if (!previous) return `Sua ${label} começou a formar uma base de acompanhamento.`;
  if (current > previous + 0.2) return `Seu nível de ${label} ${improvedText} em relação à semana passada.`;
  return `Seu nível de ${label} ${stableText}.`;
}

function comparePain(current, previous) {
  if (!previous && previous !== 0) return "Sua dor lombar já tem uma base para acompanhamento semanal.";
  const diff = current - previous;
  if (diff <= -1) return `Sua dor lombar diminuiu ${Math.abs(diff).toFixed(1)} ponto(s).`;
  if (diff >= 1) return "Sua lombar pediu mais atenção esta semana. Ajustes leves podem preservar sua evolução.";
  return "Sua dor lombar ficou estável, com dados suficientes para observar padrões.";
}

function compareGlow(current, previous) {
  if (!previous) return `Seu Glow Score atual é ${current}.`;
  const diff = Math.round(((current - previous) / Math.max(previous, 1)) * 100);
  if (diff > 0) return `Seu Glow Score aumentou ${diff}%.`;
  if (diff === 0) return "Seu Glow Score ficou estável e consistente.";
  return "Seu Glow Score trouxe pistas para cuidar melhor de sono, água e recuperação.";
}

function lastNDaily(n) {
  return Array.from({ length: n }, (_, i) => {
    const date = dateOffset(-(n - 1 - i));
    return { date, ...(state.daily[date] || {}) };
  });
}

function streak(items, predicate) {
  let count = 0;
  for (let i = items.length - 1; i >= 0; i--) {
    if (!predicate(items[i])) break;
    count += 1;
  }
  return count;
}

function datesBetween(start, end) {
  const dates = [];
  const d = new Date(`${start}T00:00:00`);
  const last = new Date(`${end}T00:00:00`);
  while (d <= last) {
    dates.push(toKey(d));
    d.setDate(d.getDate() + 1);
  }
  return dates;
}

function dateOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return toKey(d);
}

function toKey(date) {
  return date.toISOString().slice(0, 10);
}

function inRange(date, start, end) {
  return date >= start && date <= end;
}

function daysBetween(start, end) {
  return Math.floor((new Date(`${end}T00:00:00`) - new Date(`${start}T00:00:00`)) / 86400000);
}

function average(values) {
  const nums = values.map(Number).filter((v) => Number.isFinite(v) && v > 0);
  return nums.length ? nums.reduce((sum, v) => sum + v, 0) / nums.length : 0;
}

function groupBy(items, getKey) {
  const groups = new Map();
  items.forEach((item) => {
    const key = getKey(item) || "Geral";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });
  return [...groups.entries()];
}

function ratio(value, goal) {
  return Math.max(0, Math.min(Number(value || 0) / goal, 1));
}

function percent(value, goal) {
  return Math.round(ratio(value, goal) * 100);
}

function parseMinutes(text) {
  const numbers = String(text || "").match(/\d+/g)?.map(Number) || [];
  return numbers.length ? Math.round(average(numbers)) : 0;
}

function parseSittingMinutes(text) {
  const raw = String(text || "").toLowerCase();
  const numbers = raw.match(/\d+/g)?.map(Number) || [];
  if (!numbers.length) return 0;
  const value = Math.round(average(numbers));
  return raw.includes("h") && !raw.includes("min") ? value * 60 : value;
}

function calculateSleepHours(start, end) {
  if (!start || !end) return Number(todayState().sleep || 0);
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  let startMinutes = sh * 60 + sm;
  let endMinutes = eh * 60 + em;
  if (endMinutes <= startMinutes) endMinutes += 24 * 60;
  return Math.max(0, (endMinutes - startMinutes) / 60);
}

function upsertBodyLog(data) {
  const month = TODAY_KEY.slice(0, 7);
  const current = state.bodyLogs.find((item) => item.month === month) || { month };
  const next = { ...current };
  ["weight", "waist", "hip", "thigh", "arm"].forEach((key) => {
    if (data[key] !== undefined && data[key] !== "") next[key] = Number(data[key]);
  });
  state.bodyLogs = state.bodyLogs.filter((item) => item.month !== month).concat(next).sort((a, b) => a.month.localeCompare(b.month));
}

function energyLabel(value) {
  return {
    5: "Excelente",
    4: "Boa",
    3: "Média",
    2: "Baixa",
    1: "Muito baixa"
  }[Number(value)] || "Média";
}

function moodLabel(value) {
  return {
    5: "Muito bem",
    4: "Bem",
    3: "Neutra",
    2: "Sensível",
    1: "Exausta"
  }[Number(value)] || "Neutra";
}

function weeklyTrainingMinutes(stats) {
  const logged = stats.days.reduce((sum, date) => sum + Number(state.daily[date]?.trainingMinutes || 0), 0);
  return logged || Number(stats.workouts || 0) * 45;
}

function recoveryBreakdown(stats, daily = todayState()) {
  return [
    { label: "Sono", points: Math.round(30 * ratio(daily.sleep || stats.avgSleep, APP_CONFIG.goals.sleepHours)), potential: 30 },
    { label: "Dor", points: Math.round(25 * ratio(10 - Number(daily.painNow || stats.avgPain || 0), 10)), potential: 25 },
    { label: "Energia", points: Math.round(15 * ratio(daily.energy || stats.avgEnergy, 5)), potential: 15 },
    { label: "RPE", points: Math.round(10 * ratio(10 - Number(stats.avgRpe || 5), 10)), potential: 10 },
    { label: "Cardio", points: Math.round(10 * ratio(stats.cardioMinutes, APP_CONFIG.goals.cardioMinutesPerWeek)), potential: 10 },
    { label: "Treino", points: Math.round(10 * ratio(stats.workouts, APP_CONFIG.goals.workoutsPerWeek)), potential: 10 }
  ];
}

function recoveryScore(stats, daily = todayState()) {
  return recoveryBreakdown(stats, daily).reduce((sum, part) => sum + part.points, 0);
}

function recoveryLabel(score) {
  if (score >= 85) return "Excelente";
  if (score >= 70) return "Muito bom";
  if (score >= 55) return "Bom";
  if (score >= 40) return "Atenção";
  return "Precisa de cuidado";
}

function recoveryImprovementText(stats, daily = todayState()) {
  const target = recoveryBreakdown(stats, daily).slice().sort((a, b) => (a.points / a.potential) - (b.points / b.potential))[0];
  return target ? `Para recuperar melhor, o maior espaço hoje está em ${target.label.toLowerCase()}.` : "Seu Recovery Score está sendo calculado automaticamente.";
}

function exerciseProgressionLeaders() {
  return groupBy(Object.values(state.exercisePain), (record) => `${record.workoutId}:${record.exerciseId}`)
    .map(([, records]) => records.sort((a, b) => String(a.date).localeCompare(String(b.date))))
    .map((records) => {
      const first = records.find((record) => Number.isFinite(parseLoad(record.loadUsed)));
      const last = records.slice().reverse().find((record) => Number.isFinite(parseLoad(record.loadUsed)));
      if (!first || !last || first === last) return null;
      return { name: last.exerciseName || "Exercício", delta: parseLoad(last.loadUsed) - parseLoad(first.loadUsed), records };
    })
    .filter((item) => item && item.delta > 0)
    .sort((a, b) => b.delta - a.delta);
}

function painfulExerciseLeaders() {
  return groupBy(Object.values(state.exercisePain), (record) => record.exerciseName || "Exercício")
    .map(([name, records]) => ({ name, maxPain: Math.max(...records.map((record) => Math.max(Number(record.during || 0), Number(record.after2h || 0), Number(record.nextDay || 0)))) }))
    .filter((item) => item.maxPain > 0)
    .sort((a, b) => b.maxPain - a.maxPain);
}

function averageTrainingMinutes(stats) {
  const logs = state.workoutLogs.filter((log) => inRange(log.date, stats.start, stats.end));
  return logs.length ? Math.round(average(logs.map((log) => log.realMinutes || log.plannedMinutes || 0))) : 0;
}

function parseLoad(value) {
  const parsed = parseFloat(String(value || "").replace(",", "."));
  return Number.isFinite(parsed) ? parsed : NaN;
}

function phaseStatus() {
  const current = APP_CONFIG.phases.find((phase) => phase.id === state.currentPhaseId) || APP_CONFIG.phases[0];
  const stats = weeklyStats(0);
  const achieved = stats.workouts >= current.minWorkouts && Number(stats.avgPain || 0) <= current.maxAvgPain && (!current.minCardio || stats.cardioMinutes >= current.minCardio);
  return {
    current,
    achieved,
    summary: `${stats.workouts}/${current.minWorkouts} treinos • dor média ${formatNumber(stats.avgPain, 1)}/${current.maxAvgPain}${current.minCardio ? ` • cardio ${stats.cardioMinutes}/${current.minCardio}min` : ""}`,
    nextStep: "Continue registrando treino, dor, sono e cardio para validar a fase com segurança."
  };
}

function glowBreakdown() {
  const stats = weeklyStats(0);
  const items = [
    ["Sono", APP_CONFIG.glowWeights.sleep, ratio(stats.avgSleep, APP_CONFIG.goals.sleepHours)],
    ["Água", APP_CONFIG.glowWeights.hydration, ratio(stats.avgWater, APP_CONFIG.goals.waterLiters)],
    ["Treino", APP_CONFIG.glowWeights.workouts, ratio(stats.workouts, APP_CONFIG.goals.workoutsPerWeek)],
    ["Cardio", APP_CONFIG.glowWeights.cardio, ratio(stats.cardioMinutes, APP_CONFIG.goals.cardioMinutesPerWeek)],
    ["Skincare", APP_CONFIG.glowWeights.skincare, ratio(stats.skincareDays, APP_CONFIG.goals.skincarePerWeek)],
    ["Protetor solar", APP_CONFIG.glowWeights.morningSun, ratio(stats.sunDays, APP_CONFIG.goals.morningSunPerWeek)],
    ["Humor", APP_CONFIG.glowWeights.stress, ratio(stats.avgMood || 3, 5)],
    ["Consistência", 10, ratio(stats.habitConsistency || 0, 1)]
  ];
  const totalWeight = items.reduce((sum, item) => sum + item[1], 0);
  return items.map(([label, weight, value]) => ({ label, points: Math.round((weight / totalWeight) * 100 * value), potential: Math.round((weight / totalWeight) * 100) }));
}

function glowImprovementText(parts) {
  const target = parts.slice().sort((a, b) => (a.points / a.potential) - (b.points / b.potential))[0];
  return target ? `Para melhorar com leveza, o maior espaço hoje está em ${target.label.toLowerCase()}.` : "Seu Glow Score está sendo calculado automaticamente.";
}

function drawModalBodyChart() {
  const canvas = document.getElementById("modalBodyChart");
  if (!canvas) return;
  const logs = state.bodyLogs.slice(-6);
  drawLineChart("modalBodyChart", logs.map((l) => l.month), [
    { values: logs.map((l) => l.weight || 0) },
    { values: logs.map((l) => l.waist || 0) }
  ], 120, ["#944a63", "#7e9d86"]);
}

function isWalkingCardio(type) {
  const text = String(type || "").toLowerCase();
  return APP_CONFIG.insights.walkingKeywords.some((keyword) => text.includes(keyword));
}

function hoursText(value) {
  const hours = Math.floor(value || 0);
  const minutes = Math.round(((value || 0) - hours) * 60);
  return `${hours}h${String(minutes).padStart(2, "0")}`;
}

function formatNumber(value, digits = 0) {
  return Number(value || 0).toFixed(digits);
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}

function formatDateTime(value) {
  if (!value) return "-";
  return new Date(value).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
}

function plural(count, singular, plural) {
  return count === 1 ? singular : plural;
}

function capitalizeWords(text) {
  return String(text).replace(/\b\p{L}/gu, (char) => char.toUpperCase());
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}

function registerPwa() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").then((registration) => {
      registration.addEventListener("updatefound", () => {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            pendingServiceWorker = worker;
            showUpdateBanner();
          }
        });
      });
    }).catch(() => {});
  });
  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (refreshing || sessionStorage.getItem("bj-updated-once") === "true") return;
    refreshing = true;
    sessionStorage.setItem("bj-updated-once", "true");
    state.settings ||= {};
    state.settings.lastUpdatedAt = new Date().toISOString();
    saveState();
    window.location.reload();
  });
}

async function checkForPwaUpdate(manual = false) {
  if (!("serviceWorker" in navigator)) return;
  if (updateCheckStarted && !manual) return;
  updateCheckStarted = true;
  const registration = await navigator.serviceWorker.getRegistration().catch(() => null);
  if (!registration) return;
  await registration.update().catch(() => null);
  if (registration.waiting) {
    pendingServiceWorker = registration.waiting;
    showUpdateBanner();
  } else if (manual) {
    showToast("BJ Evolution já está atualizado.");
  }
}

function showUpdateBanner() {
  const banner = document.getElementById("updateBanner");
  const button = document.getElementById("updateNowBtn");
  if (!banner || !button) return;
  banner.hidden = false;
  button.onclick = () => {
    if (!pendingServiceWorker) return;
    sessionStorage.removeItem("bj-updated-once");
    pendingServiceWorker.postMessage({ type: "SKIP_WAITING" });
  };
}

async function requestNotificationPermission() {
  if (!("Notification" in window)) {
    showToast("Este navegador não permite notificações locais. Você ainda pode usar os lembretes dentro do app.");
    renderNotificationSettings();
    return;
  }
  if (isIosDevice() && !isStandaloneApp()) {
    showToast("Para receber notificações no iPhone, adicione o BJ Evolution à Tela de Início e abra pelo ícone instalado.");
    renderNotificationSettings();
    return;
  }
  await navigator.serviceWorker?.register("./sw.js").catch(() => null);
  const result = await Notification.requestPermission();
  if (result === "granted") {
    const token = await registerRealPushToken();
    showToast(token ? "Notificações push ativas. O token foi registrado para envio pelo backend." : "Permissão concedida. Configure Firebase para ativar push com app fechado.");
  } else {
    showToast("Notificações não foram permitidas. Você pode ativar depois nas permissões do navegador.");
  }
  renderNotificationSettings();
}

function notificationSupportStatus() {
  if (!("Notification" in window)) {
    return { kind: "warn", message: "Este navegador não permite notificações locais. O app continuará salvando seus lembretes e dados normalmente." };
  }
  if (Notification.permission === "granted") {
    return { kind: firebaseMessagingConfigured() ? "" : "warn", message: firebaseMessagingConfigured() ? "Notificações push prontas para serem enviadas pelo backend." : "Permissão concedida. Para receber com o app fechado, conecte Firebase Cloud Messaging e faça deploy do backend." };
  }
  if (Notification.permission === "denied") {
    return { kind: "warn", message: "Notificações bloqueadas pelo navegador. Ative nas configurações do site para receber lembretes." };
  }
  return { kind: "", message: "Permita notificações para receber lembretes locais do BJ Evolution." };
}

async function registerRealPushToken() {
  state.pushDiagnostics ||= {};
  if (!firebaseMessagingConfigured()) {
    state.pushDiagnostics.fcmToken = "";
    state.pushDiagnostics.lastTokenError = "Firebase Cloud Messaging não configurado.";
    saveState();
    return "";
  }
  const env = appEnv();
  try {
    if (!window.firebase) await loadFirebaseCompatScripts();
    firebase.initializeApp(env.firebase);
    const messaging = firebase.messaging();
    const registration = await navigator.serviceWorker.ready;
    const token = await messaging.getToken({ vapidKey: env.firebase.vapidKey, serviceWorkerRegistration: registration });
    state.pushDiagnostics.fcmToken = token;
    state.pushDiagnostics.tokenRegisteredAt = new Date().toISOString();
    await savePushTokenToBackend(token);
    saveState();
    return token;
  } catch (error) {
    state.pushDiagnostics.lastTokenError = error.message || String(error);
    saveState();
    return "";
  }
}

function loadFirebaseCompatScripts() {
  return Promise.all([
    loadScript("https://www.gstatic.com/firebasejs/10.12.4/firebase-app-compat.js"),
    loadScript("https://www.gstatic.com/firebasejs/10.12.4/firebase-messaging-compat.js")
  ]);
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if ([...document.scripts].some((script) => script.src === src)) return resolve();
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

async function savePushTokenToBackend(token) {
  const baseUrl = appEnv().backend?.baseUrl;
  if (!baseUrl) return;
  await fetch(`${baseUrl.replace(/\/$/, "")}/registerPushToken`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: localUserId(),
      token,
      timezone: userTimezone(),
      preferences: notificationSettings
    })
  });
}

async function syncNotificationPreferencesToBackend() {
  const baseUrl = appEnv().backend?.baseUrl;
  if (!baseUrl || !state.pushDiagnostics?.fcmToken) return;
  await fetch(`${baseUrl.replace(/\/$/, "")}/registerPushToken`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: localUserId(),
      token: state.pushDiagnostics.fcmToken,
      timezone: userTimezone(),
      preferences: notificationSettings
    })
  }).catch(() => null);
}

function scheduleLocalNotifications() {
  notificationTimers.forEach((timer) => clearTimeout(timer));
  notificationTimers = [];
}

function localUserId() {
  let id = localStorage.getItem("bj-local-user-id");
  if (!id) {
    id = uid();
    localStorage.setItem("bj-local-user-id", id);
  }
  return id;
}

async function sendTestPush() {
  if (!("Notification" in window) || Notification.permission !== "granted") {
    showToast("Ative as notificações antes de enviar o teste.");
    return;
  }
  const baseUrl = appEnv().backend?.baseUrl;
  if (baseUrl && state.pushDiagnostics?.fcmToken) {
    await fetch(`${baseUrl.replace(/\/$/, "")}/sendTestPush`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: localUserId(), route: "/coach" })
    }).catch(() => null);
    state.pushDiagnostics.lastPushSentAt = new Date().toISOString();
    saveState();
    renderNotificationSettings();
    showToast("Teste solicitado ao backend.");
    return;
  }
  sendLocalNotification({ id: "test", text: "Teste do BJ Evolution. Push real será enviado após conectar Firebase.", route: "/coach" });
  state.pushDiagnostics.lastPushSentAt = new Date().toISOString();
  saveState();
  renderNotificationSettings();
}

function sendLocalNotification(item) {
  const title = "BJ Evolution";
  const options = {
    body: item.text,
    icon: "assets/icon-192.png",
    badge: "assets/icon-192.png",
    data: { route: item.route || "/hoje" },
    tag: `bj-${item.id}`,
    renotify: false
  };
  if (navigator.serviceWorker?.ready) {
    navigator.serviceWorker.ready.then((registration) => registration.showNotification(title, options)).catch(() => new Notification(title, options));
  } else {
    new Notification(title, options);
  }
}

function isWeekend(date) {
  return [0, 6].includes(date.getDay());
}

function setupInstallPrompt() {
  const banner = document.getElementById("installBanner");
  const installButton = document.getElementById("installAppBtn");
  const dismissButton = document.getElementById("dismissInstallBtn");
  const hint = document.getElementById("installHint");
  const dismissedKey = "bj-install-dismissed-v2";
  if (!banner || localStorage.getItem(dismissedKey) === "true" || isStandaloneApp()) return;

  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIos) {
    hint.textContent = "No iPhone: toque em Compartilhar e depois em Adicionar à Tela de Início.";
    installButton.textContent = "Entendi";
    banner.hidden = false;
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    hint.textContent = "Instale para abrir como app e manter funcionamento local.";
    installButton.textContent = "Instalar";
    banner.hidden = false;
  });

  installButton.onclick = async () => {
    if (!deferredInstallPrompt) {
      localStorage.setItem(dismissedKey, "true");
      banner.hidden = true;
      return;
    }
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    banner.hidden = true;
  };

  dismissButton.onclick = () => {
    localStorage.setItem(dismissedKey, "true");
    banner.hidden = true;
  };

  window.addEventListener("appinstalled", () => {
    banner.hidden = true;
    localStorage.setItem(dismissedKey, "true");
  });
}

function isStandaloneApp() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

setupForms();
setDefaultFormDates();
renderApp();
registerPwa();
setupInstallPrompt();
handleDeepLink();
