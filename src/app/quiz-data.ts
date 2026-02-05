export interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  hint: string;
  explanation: string;
}

export const QUIZ_DATA: Question[] = [
  // --- SECCIÓN 1: CONCEPTUAL Y CASOS ---
  {
    question: "1. La planeación estratégica se enfoca en el ______ de la organización a largo plazo.",
    options: ["Pasado", "Futuro", "Presente", "Dinero"],
    correctAnswer: 1,
    hint: "Es como cuando una empresa grande decide qué productos venderá en los próximos 10 años.",
    explanation: "La planeación estratégica mira hacia el futuro para definir qué quiere lograr la organización."
  },
  {
    question: "2. Un modelo organizacional define la ______ y distribución de responsabilidades.",
    options: ["Venta", "Estructura", "Ganancia", "Publicidad"],
    correctAnswer: 1,
    hint: "Es el esqueleto de la empresa, la forma en que se organiza para funcionar.",
    explanation: "El modelo organizacional establece la estructura de cómo opera la empresa."
  },
  {
    question: "3. El modelo funcional se basa en la ______ de actividades.",
    options: ["Improvisación", "Generalización", "Especialización", "Unificación"],
    correctAnswer: 2,
    hint: "Piensa en un hospital: hay doctores, enfermeros y administrativos, cada uno en su área.",
    explanation: "El modelo funcional divide a la empresa por áreas de especialización, donde cada área tiene una función específica."
  },
  {
    question: "4. El eje sociotécnico integra el factor humano con la ______.",
    options: ["Naturaleza", "Política", "Tecnología", "Economía"],
    correctAnswer: 2,
    hint: "Es la relación entre las personas que trabajan y las herramientas o maquinaria que usan.",
    explanation: "El enfoque sociotécnico busca el equilibrio entre las personas y la tecnología que utilizan."
  },
  {
    question: "5. El análisis del entorno permite identificar oportunidades y ______.",
    options: ["Amenazas", "Amistades", "Inversiones", "Productos"],
    correctAnswer: 0,
    hint: "Son los factores externos negativos que podrían dañar a la organización.",
    explanation: "El análisis del entorno busca ver qué cosas externas representan amenazas para la organización."
  },
  {
    question: "6. El entorno político influye principalmente a través de ______ y regulaciones.",
    options: ["Leyes", "Precios", "Costumbres", "Tecnología"],
    correctAnswer: 0,
    hint: "Incluye las normativas laborales, fiscales y reglas impuestas por el gobierno.",
    explanation: "El entorno político dicta las reglas del juego a través de leyes y regulaciones gubernamentales."
  },
  {
    question: "7. El área de finanzas evalúa la ______ económica de la empresa.",
    options: ["Popularidad", "Viabilidad", "Creatividad", "Velocidad"],
    correctAnswer: 1,
    hint: "Analiza si es posible sostener el negocio con los recursos económicos disponibles.",
    explanation: "Finanzas analiza la viabilidad económica, controlando ingresos, gastos y riesgos."
  },
  {
    question: "8. El entorno cultural impacta directamente en el comportamiento del ______.",
    options: ["Gobierno", "Consumidor", "Proveedor", "Tecnológico"],
    correctAnswer: 1,
    hint: "Por ejemplo, una empresa de comida cambia su menú según las costumbres de cada país.",
    explanation: "La cultura (valores, costumbres) define cómo se comporta el consumidor y qué decide comprar."
  },
  {
    question: "9. ¿Cuál es el principal objetivo de la mercadotecnia?",
    options: ["Controlar el dinero", "Optimizar procesos", "Satisfacer al cliente", "Administrar personal"],
    correctAnswer: 2,
    hint: "Se enfoca en conocer qué quieren las personas y venderles productos.",
    explanation: "La mercadotecnia se enfoca en conocer y satisfacer las necesidades del cliente para vender productos."
  },
  {
    question: "10. ¿Qué modelo organizacional se caracteriza por jerarquía rígida?",
    options: ["Funcional", "Lineal", "Sociotécnico", "Estratégico"],
    correctAnswer: 1,
    hint: "Es el modelo clásico del ejército o la policía, con una cadena de mando directa.",
    explanation: "El modelo lineal tiene una estructura piramidal con órdenes claras de arriba hacia abajo."
  },
  {
    question: "11. ¿Cuál pertenece al entorno económico?",
    options: ["Valores sociales", "Inflación", "Avances tecnológicos", "Tradiciones"],
    correctAnswer: 1,
    hint: "Son factores que afectan el bolsillo, como el aumento de precios o las crisis financieras.",
    explanation: "La inflación, el empleo y los ingresos son variables clave del entorno económico."
  },
  {
    question: "12. ¿Qué eje NO pertenece al modelo de 4 ejes?",
    options: ["Estratégico", "Social", "Tecnológico", "Productivo"],
    correctAnswer: 3,
    hint: "Los 4 ejes son: Estratégico, Administrativo, Social y Tecnológico.",
    explanation: "El modelo de 4 ejes integra lo Estratégico, Administrativo, Social y Tecnológico. 'Productivo' no es uno de los ejes principales en esta clasificación."
  },
  {
    question: "13. El análisis del entorno tecnológico se relaciona con:",
    options: ["Leyes laborales", "Innovación y digitalización", "Costumbres sociales", "Clima organizacional"],
    correctAnswer: 1,
    hint: "Se refiere al uso de nuevas herramientas, apps, automatización e inteligencia artificial.",
    explanation: "El entorno tecnológico abarca la innovación y digitalización de procesos y servicios."
  },
  {
    question: "14. ¿Qué modelo prioriza roles y especialización?",
    options: ["Lineal", "Funcional", "Mercadotecnia", "Financiero"],
    correctAnswer: 1,
    hint: "Cada área tiene una función específica, como en un hospital con médicos y administrativos.",
    explanation: "El modelo funcional agrupa a las personas según su especialidad o función específica."
  },
  {
    question: "15. (Caso) Alguien financia tecnología, controla presupuestos y evalúa riesgos. ¿Modelo de...?",
    options: ["Producción", "Recursos Humanos", "Finanzas", "Mercadotecnia"],
    correctAnswer: 2,
    hint: "Se trata de administrar el dinero, las inversiones y los gastos.",
    explanation: "El área de Finanzas administra ingresos, gastos, inversiones y evalúa riesgos financieros."
  },
  {
    question: "16. (Caso) Un director organiza a su equipo asignando funciones específicas a cada uno. ¿Qué modelo aplica?",
    options: ["Lineal", "Funcional", "Ambiental", "Económico"],
    correctAnswer: 1,
    hint: "Se basa en dividir el trabajo según lo que cada persona sabe hacer mejor.",
    explanation: "Al asignar roles específicos según habilidades, se aplica un modelo Funcional."
  },
  {
    question: "17. (Caso) Un país protege sus recursos naturales y limita su explotación. ¿Qué entorno considera?",
    options: ["Tecnológico", "Social", "Ambiental", "Político"],
    correctAnswer: 2,
    hint: "Tiene que ver con la ecología, la naturaleza y la sostenibilidad.",
    explanation: "La protección de recursos naturales y el impacto ecológico corresponden al Entorno Ambiental."
  },
  {
    question: "18. (Caso Real) Una empresa reduce costos optimizando la fabricación sin afectar la calidad. ¿Área?",
    options: ["Mercadotecnia", "Producción", "Recursos Humanos", "Finanzas"],
    correctAnswer: 1,
    hint: "Se enfoca en mejorar sus líneas de ensamblaje y control de calidad.",
    explanation: "El área de Producción se encarga de optimizar la fabricación y la eficiencia de los procesos."
  },
  {
    question: "19. (Caso Real) Una empresa adapta su producto por cambios en leyes gubernamentales. ¿Entorno?",
    options: ["Cultural", "Tecnológico", "Político", "Social"],
    correctAnswer: 2,
    hint: "El gobierno cambió las reglas o impuestos y la empresa debe cumplir.",
    explanation: "Las leyes y regulaciones provienen del Entorno Político."
  },
  {
    question: "20. (Caso Real) Una compañía invierte en capacitación y clima laboral. ¿Modelo organizacional?",
    options: ["Producción", "Finanzas", "Recursos Humanos", "Mercadotecnia"],
    correctAnswer: 2,
    hint: "Se enfoca en motivar y formar a sus empleados.",
    explanation: "Recursos Humanos gestiona el talento, la capacitación y el bienestar del personal."
  },
  {
    question: "21. Cuando una empresa estudia inflación, empleo y poder adquisitivo, analiza el entorno ______.",
    options: ["Político", "Económico", "Social", "Tecnológico"],
    correctAnswer: 1,
    hint: "¿Tienen dinero las personas para comprar? ¿Hay crisis financiera?",
    explanation: "Inflación, empleo y poder adquisitivo son indicadores del entorno económico."
  },
  {
    question: "22. Si una organización incorpora nuevas tecnologías para mejorar la eficiencia, responde al entorno ______.",
    options: ["Tecnológico", "Ambiental", "Cultural", "Legal"],
    correctAnswer: 0,
    hint: "Se trata de digitalización, automatización y uso de software nuevo.",
    explanation: "La incorporación de herramientas digitales responde al entorno Tecnológico."
  },
  {
    question: "23. Un modelo organizacional mal definido puede provocar problemas de ______ y duplicidad.",
    options: ["Ventas", "Coordinación", "Marketing", "Inversión"],
    correctAnswer: 1,
    hint: "Si no está claro quién hace qué, las personas chocan o repiten el trabajo.",
    explanation: "La falta de claridad en la estructura causa mala coordinación y duplicidad de funciones."
  },
  {
    question: "24. La planeación estratégica permite a la empresa anticiparse a cambios del ______.",
    options: ["Entorno", "Pasado", "Dueño", "Presupuesto"],
    correctAnswer: 0,
    hint: "Hay que mirar hacia afuera (competencia, leyes, sociedad) para ver qué viene.",
    explanation: "El objetivo es anticipar los cambios externos (del entorno) para adaptarse."
  },
  {
    question: "25. (RETO) Una empresa analiza clientes, competidores, tecnología, leyes y cultura antes de decidir. Esto es:",
    options: ["Control administrativo", "Planeación operativa", "Análisis del entorno", "Producción estratégica"],
    correctAnswer: 2,
    hint: "Es mirar todo el panorama completo que rodea a la empresa.",
    explanation: "El Análisis del Entorno es el estudio integral de todos los factores externos que afectan a la organización."
  },

  // --- SECCIÓN 2: WORKHEET Y REPASO ---
  {
    question: "26. La ______ es el proceso mediante el cual una organización define sus objetivos.",
    options: ["Producción", "Planeación Estratégica", "Contabilidad", "Auditoría"],
    correctAnswer: 1,
    hint: "Es el primer paso: decidir qué se quiere lograr y cómo.",
    explanation: "La Planeación Estratégica es la definición del rumbo y objetivos de la organización."
  },
  {
    question: "27. La planeación estratégica permite anticiparse a los cambios del ______.",
    options: ["Personal", "Entorno", "Edificio", "Software"],
    correctAnswer: 1,
    hint: "Todo lo externo que rodea a la empresa y puede afectarla.",
    explanation: "El entorno es el contexto cambiante al que la empresa debe anticiparse."
  },
  {
    question: "28. Una estrategia debe considerar los ______ disponibles.",
    options: ["Recursos", "Deseos", "Sueños", "Colores"],
    correctAnswer: 0,
    hint: "¿Con qué contamos (dinero, personas, tecnología) para lograr la meta?",
    explanation: "Para lograr objetivos, es necesario saber con qué recursos cuenta la organización."
  },
  {
    question: "29. La planeación estratégica ayuda a reducir la ______ en la toma de decisiones.",
    options: ["Velocidad", "Incertidumbre", "Claridad", "Ganancia"],
    correctAnswer: 1,
    hint: "Tener un plan reduce el riesgo y el miedo a lo desconocido.",
    explanation: "Al planear, se reduce la incertidumbre sobre el futuro."
  },
  {
    question: "30. Toda estrategia tiene como finalidad alcanzar los ______ organizacionales.",
    options: ["Objetivos", "Problemas", "Gastos", "Despidos"],
    correctAnswer: 0,
    hint: "Son las metas finales que la empresa se propuso.",
    explanation: "Las estrategias son los caminos diseñados para llegar a los objetivos."
  },
  {
    question: "31. El modelo de ______ se enfoca en la venta y satisfacción del cliente.",
    options: ["Producción", "Finanzas", "Mercadotecnia", "Recursos Humanos"],
    correctAnswer: 2,
    hint: "Es el área que estudia al cliente y promueve los productos.",
    explanation: "Mercadotecnia es el área centrada en conocer y satisfacer al cliente."
  },
  {
    question: "32. La mercadotecnia busca conocer las ______ del consumidor.",
    options: ["Deudas", "Necesidades", "Familias", "Casas"],
    correctAnswer: 1,
    hint: "¿Qué le hace falta al cliente? ¿Qué problema podemos resolverle?",
    explanation: "El marketing identifica las necesidades del consumidor para ofrecer soluciones."
  },
  {
    question: "33. El modelo de ______ se centra en el producto y los procesos.",
    options: ["Mercadotecnia", "Producción", "Finanzas", "Ventas"],
    correctAnswer: 1,
    hint: "Se encarga de la fabricación y de cómo se hacen las cosas.",
    explanation: "Producción se enfoca en la fabricación y optimización de procesos."
  },
  {
    question: "34. La eficiencia en producción permite reducir ______ y mejorar la calidad.",
    options: ["Ventas", "Ingresos", "Costos", "Clientes"],
    correctAnswer: 2,
    hint: "Hacerlo bien y con menos desperdicio ahorra dinero.",
    explanation: "Al ser eficientes en producción, se reducen los costos operativos."
  },
  {
    question: "35. El área de ______ administra el dinero de la organización.",
    options: ["Finanzas", "Producción", "Legal", "Sistemas"],
    correctAnswer: 0,
    hint: "Es el departamento que maneja la tesorería y el capital.",
    explanation: "Finanzas es responsable de la administración del dinero."
  },
  {
    question: "36. Las finanzas se encargan del control de ingresos y ______.",
    options: ["Amigos", "Gastos", "Leyes", "Ideas"],
    correctAnswer: 1,
    hint: "El balance básico contable: lo que entra vs lo que sale.",
    explanation: "El área financiera controla los ingresos y los gastos de la organización."
  },
  {
    question: "37. El modelo de ______ se enfoca en la gestión del personal.",
    options: ["Recursos Materiales", "Recursos Humanos", "Recursos Financieros", "Recursos Tecnológicos"],
    correctAnswer: 1,
    hint: "Su prioridad es la gente, la contratación y el clima laboral.",
    explanation: "Recursos Humanos gestiona a las personas, que son el capital humano."
  },
  {
    question: "38. La capacitación y motivación son funciones de ______.",
    options: ["Finanzas", "Recursos Humanos", "Producción", "Ventas"],
    correctAnswer: 1,
    hint: "Mantener al equipo preparado y con ganas de trabajar.",
    explanation: "Recursos Humanos se encarga de la capacitación y motivación del personal."
  },
  {
    question: "39. El modelo ______ se caracteriza por una jerarquía clara.",
    options: ["Lineal", "Circular", "Caótico", "Horizontal"],
    correctAnswer: 0,
    hint: "Las órdenes viajan en una sola línea, de arriba hacia abajo.",
    explanation: "El modelo lineal es estricto y tiene una jerarquía muy definida."
  },
  {
    question: "40. En el modelo lineal las decisiones se toman de ______ hacia abajo.",
    options: ["Abajo", "Arriba", "El centro", "Los lados"],
    correctAnswer: 1,
    hint: "La cúpula directiva decide, los operativos ejecutan.",
    explanation: "Las órdenes fluyen desde arriba (jefes) hacia la base operativa."
  },
  {
    question: "41. El modelo ______ organiza la empresa por áreas especializadas.",
    options: ["Lineal", "Funcional", "Militar", "General"],
    correctAnswer: 1,
    hint: "Agrupa a los contadores con contadores, y a los vendedores con vendedores.",
    explanation: "El modelo funcional divide la empresa por funciones o especialidades."
  },
  {
    question: "42. En el modelo funcional cada trabajador cumple un ______ específico.",
    options: ["Deseo", "Rol", "Favor", "Castigo"],
    correctAnswer: 1,
    hint: "Es la tarea o función concreta que le toca hacer a una persona.",
    explanation: "Cada persona tiene un rol o función determinada dentro de su área."
  },
  {
    question: "43. El modelo de ______ ejes integra lo estratégico, sociotécnico y producción.",
    options: ["Dos", "Tres", "Cuatro", "Cinco"],
    correctAnswer: 1,
    hint: "Es un triángulo de factores clave.",
    explanation: "El modelo de tres ejes considera: Estratégico, Sociotécnico y Producción."
  },
  {
    question: "44. El modelo de ______ ejes incluye los aspectos estratégico, administrativo, social y tecnológico.",
    options: ["Dos", "Tres", "Cuatro", "Cinco"],
    correctAnswer: 2,
    hint: "Es un cuadrado de factores que integra gestión y tecnología.",
    explanation: "Son cuatro ejes: Estratégico, Administrativo, Social y Tecnológico."
  },
  {
    question: "45. El eje sociotécnico combina personas y ______.",
    options: ["Tecnología", "Dinero", "Naturaleza", "Política"],
    correctAnswer: 0,
    hint: "La interacción entre el ser humano y las herramientas técnicas.",
    explanation: "Sociotécnico integra el factor humano con la tecnología."
  },
  {
    question: "46. El entorno ______ se relaciona con el nivel de educación de la sociedad.",
    options: ["Político", "Educativo", "Económico", "Ambiental"],
    correctAnswer: 1,
    hint: "Se refiere a escuelas, universidades y la preparación de la gente.",
    explanation: "El entorno educativo mide el nivel de preparación académica de la población."
  },
  {
    question: "47. El entorno ______ incluye valores, costumbres y tradiciones.",
    options: ["Cultural", "Legal", "Técnico", "Físico"],
    correctAnswer: 0,
    hint: "Son las creencias y formas de vida de una sociedad.",
    explanation: "El entorno cultural abarca las tradiciones, valores y costumbres."
  },
  {
    question: "48. La inflación y el empleo forman parte del entorno ______.",
    options: ["Cultural", "Económico", "Ambiental", "Político"],
    correctAnswer: 1,
    hint: "Indicadores financieros que afectan al país.",
    explanation: "Son factores del entorno económico."
  },
  {
    question: "49. Las leyes y regulaciones pertenecen al entorno ______.",
    options: ["Social", "Político", "Tecnológico", "Natural"],
    correctAnswer: 1,
    hint: "Todo lo relacionado con el gobierno y la legislación.",
    explanation: "El marco legal y gubernamental es parte del entorno político."
  },
  {
    question: "50. El comportamiento de la población corresponde al entorno ______.",
    options: ["Social", "Ambiental", "Financiero", "Productivo"],
    correctAnswer: 0,
    hint: "Analiza el estilo de vida y problemas de la sociedad.",
    explanation: "El entorno social estudia el comportamiento y estilo de vida de la gente."
  },
  {
    question: "51. El cuidado de los recursos naturales pertenece al entorno ______.",
    options: ["Ambiental", "Social", "Político", "Educativo"],
    correctAnswer: 0,
    hint: "Se refiere a la ecología y sostenibilidad.",
    explanation: "Tiene que ver con el impacto ecológico y el entorno ambiental."
  },
  {
    question: "52. La innovación y el uso de tecnología forman parte del entorno ______.",
    options: ["Tecnológico", "Cultural", "Social", "Legal"],
    correctAnswer: 0,
    hint: "Digitalización, internet y nuevos inventos.",
    explanation: "Es el entorno tecnológico que incluye la innovación."
  },
  {
    question: "53. Cuando una empresa analiza su competencia y el mercado, está realizando un análisis del ______.",
    options: ["Interior", "Entorno", "Pasado", "Suelo"],
    correctAnswer: 1,
    hint: "Mirar lo que ocurre fuera de la empresa.",
    explanation: "El mercado y la competencia son parte del entorno externo que debe estudiarse."
  },
  {
    question: "54. Un buen modelo organizacional permite una mejor ______ interna.",
    options: ["Discusión", "Organización", "Confusión", "Competencia"],
    correctAnswer: 1,
    hint: "Poner orden para que todo fluya correctamente.",
    explanation: "El fin del modelo es lograr una mejor organización y funcionamiento interno."
  },
  {
    question: "55. La correcta planeación estratégica ayuda a la organización a ______ en un entorno cambiante.",
    options: ["Morir", "Adaptarse", "Rendirse", "Ignorar"],
    correctAnswer: 1,
    hint: "La capacidad de ajustarse a las nuevas circunstancias para sobrevivir.",
    explanation: "La estrategia busca que la empresa pueda adaptarse a los cambios del entorno."
  }
];