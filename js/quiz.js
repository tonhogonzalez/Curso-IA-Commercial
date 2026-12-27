/**
 * CURSO IA COMMERCIAL - Interactive Quiz Engine
 * Pedagogical quizzes for self-assessment at the end of each notebook.
 */

(function(fn) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn);
  } else {
    fn();
  }
})(function() {
  'use strict';

  const QUIZ_DATA = {
    "01-pep-martorell": [
      {
        question: "¿Por qué la arquitectura Transformer supuso una revolución sobre las redes recurrentes (RNN)?",
        options: [
          "Porque procesa todos los tokens en paralelo y calcula atención global cruzada, resolviendo la polisemia gracias a todo el contexto circundante.",
          "Porque elimina por completo la necesidad de usar memoria GPU durante el preentrenamiento.",
          "Porque funciona mediante reglas lógicas deterministas programadas por ingenieros."
        ],
        correct: 0,
        explanation: "Los Transformers sustituyeron la secuencialidad lenta de las RNNs por mecanismos de Self-Attention altamente paralelizables en GPUs, capturando relaciones complejas de largo alcance y resolviendo la ambigüedad del lenguaje."
      },
      {
        question: "Según Pep Martorell, ¿por qué la IA actúa como un 'superinterpolador estadístico'?",
        options: [
          "Porque realiza deducciones causales directas idénticas al razonamiento biológico humano.",
          "Porque predice y sintetiza navegando dentro del espacio multidimensional de datos donde fue entrenada, sin inventar leyes físicas de la nada.",
          "Porque comprime tablas relacionales SQL sin pérdida de precisión."
        ],
        correct: 1,
        explanation: "La IA no posee un modelo mental causal intrínseco del mundo; es un extraordinario sistema de interpolación matemática que encuentra correlaciones extremadamente sutiles en espacios de millones de dimensiones."
      },
      {
        question: "¿Cuál es la diferencia operativa clave entre el software tradicional y los sistemas basados en IA?",
        options: [
          "El software tradicional es determinista y predecible; los modelos de IA son probabilísticos y estocásticos.",
          "El software clásico requiere hardware cuántico y la IA solo servidores convencionales.",
          "El software tradicional falla con frecuencia de sintaxis mientras que la IA nunca se equivoca."
        ],
        correct: 0,
        explanation: "El software tradicional sigue flujos deterministas ($A \\rightarrow B$). La IA calcula distribuciones de probabilidad sobre el siguiente token, introduciendo variabilidad, creatividad y la necesidad de validación constante."
      }
    ],

    "02-javier-ideami": [
      {
        question: "¿Cuál es la diferencia crítica entre Correlación y Causalidad según Javier Ideami?",
        options: [
          "La correlación solo ocurre en visión artificial, mientras que la causalidad es exclusiva de los LLMs.",
          "La correlación detecta que dos variables varían juntas estadísticamente; la causalidad comprende el mecanismo estructural que produce el efecto.",
          "No existe ninguna diferencia; con suficientes datos toda correlación se convierte en causalidad."
        ],
        correct: 1,
        explanation: "Como explica Ideami citando a Judea Pearl, los modelos actuales son maestros de la correlación estadística en el Nivel 1 de la escalera causal, pero no razonan de forma nativa sobre intervenciones (¿qué pasaría si...?) ni contrafácticos (Nivel 3)."
      },
      {
        question: "¿En qué consiste la técnica de 'Metaprompting' recomendada para tareas complejas?",
        options: [
          "En pedirle al propio modelo de lenguaje que diseñe, optimice y estruture el prompt y los criterios de evaluación antes de ejecutar la tarea.",
          "En escribir prompts muy breves de una sola palabra para ahorrar dinero.",
          "En evitar darle instrucciones al modelo para no sesgar su creatividad."
        ],
        correct: 0,
        explanation: "El metaprompting utiliza la propia capacidad de razonamiento del LLM como arquitecto del prompt, definiendo roles, restricciones, formatos y rúbricas de autocorrección antes de generar la respuesta final."
      },
      {
        question: "¿Por qué es crucial entrenar la 'musculatura cognitiva' en la era de la IA?",
        options: [
          "Para no atrofiar el pensamiento crítico y ser capaces de auditar, cuestionar y verificar con rigor las respuestas generadas por los modelos.",
          "Porque los humanos dejaremos de programar en 2026 y solo se necesitará velocidad de lectura.",
          "Porque la IA solo responderá a usuarios que posean certificaciones universitarias."
        ],
        correct: 0,
        explanation: "Si delegamos ciegamente la síntesis y el razonamiento sin ejercitar la cognición propia, perdemos la capacidad de detectar alucinaciones y sesgos sutiles en sistemas cada vez más persuasivos."
      }
    ],

    "03-compendio-tecnico": [
      {
        question: "¿Cuál es el propósito fundamental del KV Cache durante la inferencia de un LLM?",
        options: [
          "Comprimir el modelo a 1 bit por parámetro para que quepa en un teléfono.",
          "Almacenar en VRAM los tensores de Claves (K) y Valores (V) de los tokens previos para evitar recalcularlos en cada paso autoregresivo.",
          "Entrenar los pesos del modelo en tiempo real mientras el usuario escribe."
        ],
        correct: 1,
        explanation: "En la generación token por token, el KV Cache transforma la complejidad de recálculo de $O(N^2)$ a $O(1)$ por token nuevo, acelerando drásticamente la velocidad de generación a cambio de memoria VRAM."
      },
      {
        question: "¿Qué ventaja diferencial introduce el optimizador AdamW frente a Adam estándar?",
        options: [
          "Desacopla el decaimiento de pesos (Weight Decay) de la actualización basada en gradientes adaptativos, mejorando la generalización.",
          "Elimina el uso de matrices de atención en la red.",
          "Multiplica por 10 la tasa de aprendizaje sin riesgo de divergencia."
        ],
        correct: 0,
        explanation: "Ilya Loshchilov y Frank Hutter demostraron que en Adam clásico el weight decay se escala erróneamente con las medias de los gradientes. AdamW aplica la regularización $L_2$ directamente sobre los pesos, logrando un entrenamiento más estable y con mejor generalización."
      },
      {
        question: "En sistemas RAG, ¿qué valor diferencial aporta GraphRAG frente a la búsqueda vectorial convencional?",
        options: [
          "No necesita ningún modelo de embeddings ni base de datos.",
          "Construye grafos de conocimiento jerárquicos que conectan entidades, facilitando la síntesis temática global sobre grandes colecciones de documentos.",
          "Garantiza un 100% de precisión matemática en operaciones aritméticas complejas."
        ],
        correct: 1,
        explanation: "Mientras que el RAG vectorial clásico recupera fragmentos aislados por similitud semántica (búsqueda puntual), GraphRAG agrupa comunidades temáticas y sintetiza resúmenes cruzados entre múltiples documentos interconectados."
      }
    ],

    "04-el-universo-del-transformer": [
      {
        question: "¿Por qué es matemáticamente necesario el factor de escala 1/√d_k en la autoatención?",
        options: [
          "Porque la varianza del producto escalar de dos vectores aleatorios crece proporcionalmente con d_k, empujando la función softmax a regiones de saturación donde los gradientes se desvanecen.",
          "Porque reduce el consumo de memoria VRAM a una fracción logarítmica O(log N).",
          "Porque invierte el orden temporal de las secuencias para acelerar la decodificación."
        ],
        correct: 0,
        explanation: "Como se demuestra formalmente, Var(q · k) = d_k. Al dividir por √d_k, la varianza se normaliza a 1.0, manteniendo las puntuaciones en la región sensible de la softmax donde el gradiente no se extingue."
      },
      {
        question: "¿Cuál es la ventaja arquitectónica de Rotary Position Embedding (RoPE) frente a la codificación absoluta (APE)?",
        options: [
          "Suma vectores estáticos fijos únicamente al inicio de la primera capa para no alterar los pesos.",
          "Aplica una rotación geométrica ortogonal en Q y K que preserva la norma vectorial, haciendo que la atención dependa de la distancia relativa (m - n) y facilitando la extrapolación de contexto.",
          "Elimina la necesidad de usar matrices de proyección de Valores (V)."
        ],
        correct: 1,
        explanation: "RoPE rota los vectores en el plano complejo con matrices ortogonales, garantizando que el producto escalar resultante dependa exclusivamente del desplazamiento relativo entre tokens y habilitando técnicas de escalado como YaRN."
      },
      {
        question: "En sistemas de IA en producción, ¿cuál es el propósito del Anclaje (Grounding) y los arneses de evaluación (Harness)?",
        options: [
          "El Grounding inyecta hechos verídicos externos (RAG/GraphRAG) para mitigar alucinaciones, y el Harness evalúa científicamente las capacidades cognitivas del modelo bajo benchmarks estandarizados (MMLU, GSM8K).",
          "El Grounding comprime los pesos a 1 bit y el Harness mide la temperatura física de la GPU.",
          "El Grounding sustituye al tokenizador BPE por uno binario y el Harness elimina el aprendizaje por refuerzo."
        ],
        correct: 0,
        explanation: "El Grounding dota al modelo de veracidad fáctica consultando fuentes de verdad externas en tiempo real, mientras que arneses como lm-evaluation-harness someten al LLM a pruebas reproducibles de razonamiento y conocimiento."
      }
    ],

    "05-paradigmas-y-computacion": [
      {
        question: "¿Por qué el aprendizaje automático invierte el flujo computacional clásico de Turing?",
        options: [
          "Porque en lugar de programar reglas lógicas explícitas a mano, el modelo deduce de forma autónoma la función de transformación óptima f(x) mediante optimización sobre datos de entrada y salida.",
          "Porque prescinde por completo del uso de hardware y microprocesadores de silicio.",
          "Porque elimina toda incertidumbre y convierte los modelos en sistemas 100% deterministas."
        ],
        correct: 0,
        explanation: "El paradigma conexionista de Machine Learning invierte la algoritmia tradicional: toma muestras históricas de entrada y salida para que los algoritmos de optimización (descenso de gradiente) ajusten los pesos matriciales y aproximen la función subyacente."
      },
      {
        question: "En minería de reglas de asociación, ¿qué indica un valor de Lift(X => Y) superior a 1?",
        options: [
          "Que los ítems X e Y son estadísticamente independientes.",
          "Que existe una correlación positiva fuerte, indicando que la presencia de X incrementa significativamente la probabilidad de aparición de Y respecto a lo esperado por azar.",
          "Que la regla de asociación es inválida y debe ser podada de inmediato."
        ],
        correct: 1,
        explanation: "El Lift mide la razón entre la co-ocurrencia real observada y la probabilidad esperada bajo independencia estadística. Si Lift > 1, la presencia del antecedente X ejerce una tracción positiva sobre la aparición del consecuente Y."
      },
      {
        question: "¿Cuál es la principal ventaja operativa del algoritmo Dynamic Itemset Counting (DIC) frente a Apriori clásico?",
        options: [
          "Segmenta la base de datos en bloques de tamaño M e inicia el conteo de candidatos de forma asíncrona sobre la marcha, reduciendo drásticamente las lecturas secuenciales a disco.",
          "Permite ejecutar minería asociativa sin definir ningún soporte mínimo.",
          "Transforma los datos de transacciones en imágenes para procesarlos con redes convolucionales."
        ],
        correct: 0,
        explanation: "Mientras que Apriori requiere k lecturas completas a disco para k-itemsets, DIC evalúa candidatos en puntos de control intermedios y siembra nuevos candidatos de forma asíncrona, logrando reducciones de hasta un 45% en operaciones de I/O."
      },
      {
        question: "¿Por qué la Diferenciación Automática en Modo Inverso (Reverse-Mode AD) es el estándar universal en Deep Learning frente al Modo Directo?",
        options: [
          "Porque evalúa el gradiente completo respecto a billones de parámetros en una única pasada hacia atrás con coste computacional O(1) relativo al paso forward, mientras que el Modo Directo exigiría una pasada por cada parámetro O(N).",
          "Porque no requiere almacenar ninguna activación en la memoria VRAM de la GPU.",
          "Porque calcula de forma determinista la inversa de la Matriz Hessiana en tiempo lineal."
        ],
        correct: 0,
        explanation: "El Modo Inverso calcula el Producto Vector-Jacobiano (VJP) desde la pérdida escalar de salida hacia todos los parámetros de entrada simultáneamente en un único pase backward, permitiendo entrenar modelos masivos de forma computacionalmente viable."
      },
      {
        question: "En el procesamiento secuencial con redes recurrentes (RNNs), ¿cuál es el trade-off crítico entre BPTT y RTRL?",
        options: [
          "BPTT es eficiente en tiempo O(T·d²) pero demanda memoria O(T·d) al retener toda la cinta temporal; RTRL elimina el almacenamiento de historial pero su tiempo escala de forma prohibitiva a O(T·d⁴).",
          "BPTT solo calcula derivadas de orden cero y RTRL utiliza derivadas simbólicas exactas.",
          "BPTT no permite el uso de GPUs mientras que RTRL requiere clústeres cuánticos."
        ],
        correct: 0,
        explanation: "BPTT (Modo Inverso temporal) es muy rápido pero está acotado por la VRAM para secuencias largas. RTRL (Modo Directo temporal) permite aprendizaje online sin guardar historial, pero la multiplicación continua de tensores de sensibilidad de cuarto orden lo vuelve impracticable para modelos reales."
      },
      {
        question: "¿Qué ventaja diferencial aporta la optimización de Orden Cero (SPSA) en hardware neuromórfico biológicamente plausible?",
        options: [
          "Estima el gradiente con solo dos pasadas de inferencia y aprovecha el propio ruido térmico del silicio para las perturbaciones estocásticas, superando el 'Weight Transport Problem' de la retropropagación.",
          "Garantiza encontrar el mínimo global de cualquier función no convexa en una sola iteración.",
          "Elimina la necesidad de suministrar energía eléctrica al chip."
        ],
        correct: 0,
        explanation: "En la biología y en chips neuromórficos analógicos (Loihi, TrueNorth), no existen vías de retropropagación simétrica analógica. Los métodos de orden cero como SPSA utilizan perturbaciones locales guiadas por señales globales de refuerzo (dopamina/moduladores), operando con consumos de milivatios."
      },
      {
        question: "¿Por qué el 'ruido de gradiente' introducido por los minilotes en SGD favorece una mayor generalización en modelos de Deep Learning?",
        options: [
          "Porque expulsa la optimización de mínimos estrechos y empinados (sharp minima) y la empuja hacia mínimos planos (flat minima), cuya menor curvatura y valores propios del Hessiano reducen la sensibilidad ante datos no vistos.",
          "Porque reduce el número de parámetros del modelo a la mitad en cada época.",
          "Porque anula completamente las oscilaciones transversales sin requerir hiperparámetros."
        ],
        correct: 0,
        explanation: "La varianza estocástica actúa como una fuerza perturbadora que no puede estabilizarse en valles estrechos, guiando los pesos hacia cuencas de atracción planas y robustas donde pequeñas variaciones en la distribución de entrada no alteran la pérdida."
      },
      {
        question: "En la formulación analítica de Adam, ¿cuál es el origen matemático del término de corrección de sesgo 1/(1 - β₁ᵗ)?",
        options: [
          "Al inicializar m₀ = 0, la esperanza del momento acumulado queda escalada por la suma de la serie geométrica finita (1 - β₁ᵗ), subestimando la velocidad real del gradiente en las iteraciones iniciales.",
          "Proviene de invertir la matriz de covarianza de los pesos en cada paso.",
          "Es una constante heurística para evitar divisiones por cero en el denominador."
        ],
        correct: 0,
        explanation: "Dado que m₀ se inicializa en cero, la esperanza E[m_t] = E[g_t](1 - β₁ᵗ). Para obtener un estimador insesgado de la media del gradiente, es matemáticamente necesario dividir por el factor (1 - β₁ᵗ), el cual tiende a 1 conforme t crece."
      },
      {
        question: "¿Por qué la regularización L₂ integrada en Adam quiebra el decaimiento de pesos y cómo lo resuelve AdamW?",
        options: [
          "En Adam clásico, la penalización cuadrática se divide por la raíz del segundo momento √(v_t), subregularizando pesos con gradientes grandes y castigando en exceso a pesos dispersos; AdamW desacopla el decaimiento aplicándolo de forma directa sobre los parámetros.",
          "En Adam clásico, L₂ hace que la tasa de aprendizaje colapse monótonamente a cero como en AdaGrad; AdamW elimina la constante épsilon.",
          "AdamW sustituye la penalización L₂ por una norma L₁ para forzar esparcidad matricial."
        ],
        correct: 0,
        explanation: "Loshchilov y Hutter demostraron que al ligar la regularización al gradiente adaptativo, el decaimiento efectivo queda distorsionado por √(v_t). AdamW preserva la regularización homogénea de Tikhonov desacoplando el decaimiento de pesos del gradiente adaptativo puro."
      },
      {
        question: "¿Por qué la varianza del producto escalar crece como Var(q · k) = d_k y cómo lo normaliza la autoatención?",
        options: [
          "Al ser suma de d_k variables independientes de varianza 1, la varianza acumulada es d_k; al dividir por √d_k, la varianza se normaliza a 1.0, evitando la saturación de la softmax y el desvanecimiento de gradientes.",
          "Porque el producto escalar cuadruplica el tamaño de los tensores de activación.",
          "Porque elimina la necesidad de calcular derivadas en el paso hacia atrás."
        ],
        correct: 0,
        explanation: "Dado que Var(q_i · k_i) = 1, Var(q · k) = d_k. Puntuaciones sin escalar saturan la función softmax en asíntotas de derivada nula; el factor 1/√d_k restaura la varianza unitaria y la salud del gradiente."
      },
      {
        question: "En Multi-Head Attention (MHA), ¿por qué utilizar h cabezas independientes con d_k = d_model / h mantiene la misma complejidad computacional que una sola cabeza?",
        options: [
          "Porque el factor h en el denominador de las proyecciones y productos de atención por cabeza se cancela de forma exacta al sumar los h cabezales en paralelo, manteniendo el coste en O(n²·d_model + n·d_model²).",
          "Porque los cabezales se ejecutan de forma secuencial eliminando el paralelismo.",
          "Porque omite el uso de matrices de proyección de Valores V."
        ],
        correct: 0,
        explanation: "El coste por cabeza es O((n·d_model² + n²·d_model)/h). Al multiplicar por h cabezas, el divisor se cancela exactamente, aumentando la expresividad en subespacios sin sobrecoste computacional."
      },
      {
        question: "¿Por qué la tarea Match2 se resuelve con 1 sola capa de autoatención pero Match3 exige apilamiento secuencial (D ≥ 2)?",
        options: [
          "Match2 es una afinidad bilateral de segundo orden resoluble con mapeo trigonométrico en dimensión m=3; Match3 es intrínsecamente triádica y por el teorema de complejidad de comunicación para DISJ exige apilar capas para que la segunda capa combine pares preprocesados.",
          "Match2 solo opera en matrices 2D mientras que Match3 requiere matrices 3D.",
          "Match3 requiere optimizadores de segundo orden para converger."
        ],
        correct: 0,
        explanation: "La autoatención estándar realiza operaciones puramente bilaterales. Resolver problemas triádicos (ternas) sin coste exponencial exige que la primera capa resuelva pares temporales y la segunda capa integre el tercer elemento de la secuencia."
      },
      {
        question: "¿Por qué la Codificación Posicional Sinusoidal original permite aprender relaciones de distancia relativa de forma lineal?",
        options: [
          "Porque por las identidades trigonométricas de adición de ángulos, el vector posicional en pos+k equivale a multiplicar el vector en pos por una matriz de rotación pura R_i(k) que depende exclusivamente del desfase k.",
          "Porque suma un número entero creciente a cada vector de embedding.",
          "Porque sustituye los embeddings por vectores aleatorios no entrenables."
        ],
        correct: 0,
        explanation: "La formulación sinusoidal garantiza que PE(pos+k) = M(k)·PE(pos), donde M(k) es una matriz ortogonal diagonal por bloques. Esto permite que el producto escalar Q·K aproxime distancias relativas mediante simples proyecciones lineales."
      },
      {
        question: "En el decodificador causal del Transformer, ¿cuál es el propósito matemático de fijar M_causal(i, j) = -∞ para j > i?",
        options: [
          "Anular el peso de atención asignado a tokens futuros tras la función softmax (e^(-∞) → 0), garantizando la generación autorregresiva estricta durante el entrenamiento en paralelo.",
          "Reducir a la mitad el consumo de memoria VRAM del codificador.",
          "Eliminar la necesidad de calcular gradientes en el decodificador."
        ],
        correct: 0,
        explanation: "La máscara causal triangular superior fuerza que los logits futuros se vuelvan infinitamente negativos, haciendo que la softmax les asigne una probabilidad de atención exactamente igual a 0.0."
      },
      {
        question: "En arquitecturas Transformer profundas, ¿cuál es la ventaja matemática fundamental de Pre-LN sobre Post-LN?",
        options: [
          "En Pre-LN, la salida acumulada x_L = x_0 + ∑ F_l(x_l) genera un término de identidad puro I en la retropropagación, transportando la señal del gradiente sin atenuación hasta la primera capa e impidiendo el desvanecimiento de gradientes.",
          "Pre-LN duplica la cantidad de parámetros del bloque de atención.",
          "Pre-LN sustituye la normalización por un optimizador de segundo orden."
        ],
        correct: 0,
        explanation: "En Pre-LN, ∂L/∂x_0 = (∂L/∂x_L)(I + ∑ ∂F_l/∂x_0). La presencia del término identidad I proporciona una autopista directa y robusta de gradientes a través de toda la profundidad de la red sin requerir complejas planificaciones de warmup."
      },
      {
        question: "En el muestreo estocástico de un LLM, ¿qué efecto matemático produce configurar una Temperatura T > 1?",
        options: [
          "Divide los logits por un factor mayor a 1, reduciendo las diferencias relativas entre puntuaciones y generando una distribución softmax más plana (mayor entropía), incrementando la creatividad y variedad de tokens muestreados.",
          "Anula completamente los primeros K tokens dominantes.",
          "Fuerza una búsqueda puramente codiciosa (Greedy Search) determinista."
        ],
        correct: 0,
        explanation: "Al dividir los logits por T > 1, las magnitudes relativas se comprimen, suavizando los picos de probabilidad y distribuyendo la masa entre más alternativas léxicas."
      },
      {
        question: "¿Cuál es la ventaja de adaptabilidad de Top-P (Nucleus Sampling) frente a Top-K?",
        options: [
          "Trunca la distribución basándose en la masa de probabilidad acumulada (p): si hay alta certeza estrecha el conjunto a 1-2 tokens, mientras que si hay ambigüedad amplía automáticamente el abanico de candidatos.",
          "Top-P selecciona un número constante de 10 palabras en cada paso.",
          "Top-P desactiva la capa de desembebido (Unembedding)."
        ],
        correct: 0,
        explanation: "Top-P ajusta dinámicamente el tamaño del conjunto candidato en función de la confianza del modelo, a diferencia de Top-K que mantiene un número rígido de opciones."
      },
      {
        question: "¿Por qué la técnica de Label Smoothing mezcla la etiqueta objetivo con una distribución uniforme de ruido ε/|V|?",
        options: [
          "Evita que el optimizador fuerce los logits hacia magnitudes infinitas buscando probabilidad 1.0, previniendo la saturación de la softmax y mejorando la calibración y generalización.",
          "Aumenta la tasa de aprendizaje un 50% en las últimas capas.",
          "Elimina la necesidad de usar funciones de pérdida de entropía cruzada."
        ],
        correct: 0,
        explanation: "Al reemplazar los objetivos duros one-hot por distribuciones suaves, Label Smoothing limita la penalización del error y frena la sobreconfianza patológica de la red."
      },
      {
        question: "En el pipeline de alineación, ¿cuál fue la tesis validada por el paper seminal LIMA (Less Is More for Alignment)?",
        options: [
          "Que un conjunto reducido (apenas 1,000 ejemplos) de SFT con un estándar de calidad, riqueza y consistencia humana excepcional es suficiente para activar todo el conocimiento latente del preentrenamiento.",
          "Que se requieren millones de diálogos sintéticos para aprender a conversar.",
          "Que el entrenamiento no supervisado puede ser omitido por completo."
        ],
        correct: 0,
        explanation: "LIMA demostró que casi todo el conocimiento y capacidades del LLM se forjan en el preentrenamiento causal; el SFT de alta calidad actúa como una fina capa de formato conversacional y estilo."
      },
      {
        question: "Desde el punto de vista de la teoría de la información y la atención, ¿cómo opera el Grounding para mitigar las alucinaciones?",
        options: [
          "Expande la entrada con el contexto fáctico X' = [C; X], haciendo que la softmax asigne pesos probabilísticos masivos a las claves de las fuentes de verdad externas, contrayendo la entropía de salida y anclando el subespacio vectorial de generación.",
          "Elimina todos los pesos del modelo y los sustituye por un motor de base de datos relacional SQL.",
          "Desactiva las capas de autoatención durante la fase de decodificación."
        ],
        correct: 0,
        explanation: "Al inyectar el contexto fáctico C en el prompt, las proyecciones Q, K y V incorporan la información de verdad, guiando los pesos de la softmax hacia los tokens de evidencia y evitando que el modelo muestree de la cola estocástica."
      },
      {
        question: "¿Cuál es la ventaja estructural de GraphRAG jerárquico frente al RAG semántico clásico?",
        options: [
          "Construye un grafo de conocimiento particionado en comunidades mediante el algoritmo de Leiden con resúmenes precalculados, permitiendo resolver consultas holísticas y transversales sobre todo el corpus (QFS), donde el RAG clásico de chunks locales falla.",
          "GraphRAG no necesita embeddings ni bases de datos vectoriales.",
          "GraphRAG reduce la longitud de los prompts a un único token."
        ],
        correct: 0,
        explanation: "El RAG clásico recupera fragmentos aislados por similitud local. GraphRAG estructura el conocimiento global en jerarquías de comunidad con resúmenes sintéticos, facilitando la síntesis temática de documentos completos."
      },
      {
        question: "¿Cuál es el propósito técnico fundamental de un Evaluation Harness (ej. lm-evaluation-harness de EleutherAI)?",
        options: [
          "Automatizar la evaluación cuantitativa, científica y reproducible de modelos bajo condiciones estrictas (temperatura T=0, plantillas unificadas y parsers de regex) sobre benchmarks de frontera como MMLU, GSM8K y ARC.",
          "Servir como interfaz de chat para usuarios finales en aplicaciones web.",
          "Acelerar la velocidad de cómputo en inferencia mediante cuantización de tensores."
        ],
        correct: 0,
        explanation: "Un Harness estandariza la batería de exámenes, el formateo de prompts y la extracción objetiva de respuestas numéricas o de opción múltiple, evitando la subjetividad de pruebas no controladas."
      }
    ],

    "06-m365-copilot-banca-comercial": [
      {
        question: "¿Cuáles son los cuatro componentes obligatorios del Framework OCFE para ingeniería de prompts en banca corporativa?",
        options: [
          "Objetivo (Goal), Contexto (Context), Fuente (Source) y Expectativas (Expectations).",
          "Origen, Calidad, Frecuencia y Eficiencia.",
          "Orden, Causalidad, Formato y Estilo."
        ],
        correct: 0,
        explanation: "El framework OCFE garantiza instrucciones estructuradas y un anclaje inequívoco (grounding), evitando que el LLM recurra a promedios probabilísticos generales y previniendo alucinaciones en análisis de riesgos o contratos."
      },
      {
        question: "¿Qué diferencia crítica aporta Copilot Notebooks (Cuadernos) frente al chat conversacional estándar de Microsoft 365 Copilot?",
        options: [
          "Aplica Grounding Restrictivo Absoluto: desactiva las consultas abiertas al grafo general o web y procesa inferencias exclusivamente sobre un sandbox de hasta 300 referencias explícitamente cargadas.",
          "Solo funciona con comandos por voz y no admite texto.",
          "No permite guardar instrucciones personalizadas de comportamiento (Custom Instructions)."
        ],
        correct: 0,
        explanation: "Los Cuadernos de Copilot actúan como sandboxes aislados y curados, limitando el espacio de atención a documentos cargados explícitamente (ej. balances, tasaciones, contratos), eliminando el riesgo de contaminación informativa."
      },
      {
        question: "¿En qué escenario técnico es indispensable recurrir a Copilot Studio en lugar del Agent Builder no-code?",
        options: [
          "Cuando se requiere modelar lógica conversacional visual compleja, integrar conectores de Power Platform / Dataverse, gestionar variables de contexto y controlar el ciclo de vida ALM.",
          "Únicamente cuando el usuario no tiene cuenta de correo corporativo.",
          "Cuando se desea traducir un correo simple entre inglés y español."
        ],
        correct: 0,
        explanation: "Copilot Studio es la plataforma low-code empresarial para orquestación avanzada, integración con sistemas core bancarios mediante conectores de Power Platform y gobernanza estricta del ciclo de vida (ALM)."
      },
      {
        question: "Al analizar riesgos crediticios con Python integrado en Microsoft Excel, ¿cuál es el beneficio de ejecutar simulaciones Monte Carlo?",
        options: [
          "Proyectar la distribución de Pérdida Esperada (Expected Loss) y centiles de estrés mediante miles de iteraciones estocásticas sobre parámetros de PD, LGD y EAD directamente en la hoja.",
          "Reducir automáticamente el tipo de interés pactado con el cliente corporativo.",
          "Eliminar la necesidad de auditar los estados financieros del deudor."
        ],
        correct: 0,
        explanation: "Python en Excel permite ejecutar modelos estocásticos avanzados como Monte Carlo (ej. 10.000 iteraciones) para cuantificar la dispersión de pérdidas y evaluar la solidez del capital económico ante escenarios adversos."
      },
      {
        question: "¿Qué directriz de seguridad operativa debe incluirse obligatoriamente en las System Instructions de un agente bancario (ej. CreditRisk o AML Advisor)?",
        options: [
          "Indicar de forma taxativa que si faltan datos financieros en las fuentes escriba 'INFORMACIÓN NO DISPONIBLE', proteger secretos y heredar etiquetas de sensibilidad Purview (Confidencial).",
          "Permitir que el agente adivine cifras aproximadas de EBITDA basándose en empresas de la competencia.",
          "Desactivar el cumplimiento de normativas de protección de datos (RGPD) para acelerar las respuestas."
        ],
        correct: 0,
        explanation: "Las directrices de un agente corporativo deben prohibir la invención de datos financieros no verificados, aplicar el principio de menor privilegio y asegurar el etiquetado estricto de sensibilidad de la información."
      }
    ],

    "07-migracion-chatgpt-copilot-m365": [
      {
        question: "¿Por qué suele fallar la migración directa de un flujo mensual de Excel desde un ChatGPT Project hacia Microsoft 365 Copilot si solo se copia el último prompt?",
        options: [
          "Porque las reglas de negocio reales y las excepciones quedaron dispersas como deuda técnica conversacional (correcciones iterativas y scripts parciales de Python) a lo largo del historial del chat.",
          "Porque Microsoft 365 Copilot no es compatible con archivos con extensión .xlsx.",
          "Porque los modelos de lenguaje cambian automáticamente los nombres de las columnas al cambiar de mes."
        ],
        correct: 0,
        explanation: "En un proyecto de ChatGPT entrenado por prueba y error durante meses, el contexto crítico está enterrado en correcciones históricas y celdas de código previas. Por ello es imprescindible extraer primero el script monolítico (Prompt 1.1) y la Especificación Técnica con reglas negativas (Prompt 1.2)."
      },
      {
        question: "Al configurar el nuevo Agente en Microsoft 365 Copilot (Fase 2), ¿qué ajuste técnico es indispensable para que procese miles de filas de forma determinista y entregue un archivo .xlsx descargable?",
        options: [
          "Activar la capacidad 'Code Interpreter' (Intérprete de código) e incluir en las Instructions la directiva explícita de ejecutar siempre Python (pandas/openpyxl) en lugar de procesar la tabla mediante texto.",
          "Desactivar todas las instrucciones del sistema y subir el archivo como imagen PNG.",
          "Reducir el archivo de entrada a un máximo de 10 filas antes de subirlo."
        ],
        correct: 0,
        explanation: "Sin Code Interpreter activo y una directiva explícita de ejecución en Python, el agente intenta manipular los datos lingüísticamente en el chat, truncando las filas y cometiendo errores aritméticos."
      },
      {
        question: "¿Cuál es la función del 'Shadow Testing' (Fase 3) y del Checklist de Autocontrol en la migración del agente?",
        options: [
          "Ejecutar el agente en paralelo con los datos cerrados del mes anterior (t-1), verificar el cuadre exacto de filas e importes totales (Input vs Output) y auditar celda a celda el Archivo A (ChatGPT) frente al Archivo B (Copilot).",
          "Ocultar los resultados al usuario final durante un año completo.",
          "Eliminar automáticamente las filas que presenten diferencias numéricas sin avisar al usuario."
        ],
        correct: 0,
        explanation: "El Shadow Testing permite validar con datos reales ya auditados del mes anterior que el nuevo agente de Copilot produce exactamente el mismo resultado que el flujo histórico de ChatGPT, identificando qué regla del System Prompt debe ajustarse si existe alguna discrepancia."
      }
    ],

    "08-agente-copilot-confluence-po-tier1": [
      {
        question: "¿Por qué la arquitectura de un Agente Especialista Confluence en Copilot Studio limita las Instrucciones del Sistema a < 8.000 caracteres y delega el detalle en SKILL.md?",
        options: [
          "Porque Copilot Studio impone un tope estricto de 8.000 caracteres en Instructions; mantener un enrutador modular (A–E) en las instrucciones y el conocimiento profundo en ficheros adjuntos maximiza precisión sin truncar reglas.",
          "Porque los modelos de Microsoft Graph no pueden leer archivos de más de 8 KB.",
          "Para impedir que el agente cite páginas de SharePoint o Teams."
        ],
        correct: 0,
        explanation: "El límite de 8.000 caracteres en Copilot Studio obliga a reservar Instructions para el rol, guardrails y enrutador, moviendo plantillas y catálogos UX (01 a 04) a ficheros de conocimiento."
      },
      {
        question: "¿Qué aporta conectar el Agente Confluence PO al Microsoft Graph en un entorno de Banca Tier 1?",
        options: [
          "Permite cruzar automáticamente acuerdos de reuniones de Teams, hilos de correo, chats y documentos de SharePoint para generar historias de usuario y criterios Gherkin con trazabilidad real.",
          "Permite ejecutar transacciones bancarias directas en el Core sin aprobación.",
          "Sustituye por completo la necesidad de validar requisitos funcionales con el Product Owner."
        ],
        correct: 0,
        explanation: "El acceso acotado a Microsoft Graph unifica decisiones dispersas en Teams/Outlook/SharePoint en una especificación estructurada lista para Confluence y Jira."
      },
      {
        question: "¿Cuál es la finalidad de incluir un módulo de Red Team y validación regulatoria (SCA PSD2 / EU AI Act) en los Mega-Prompts del Cuaderno 08?",
        options: [
          "Detectar desde la fase de diseño funcional huecos de autenticación reforzada, riesgos de fraude y obligaciones de transparencia antes de pasar a desarrollo.",
          "Aumentar artificialmente el tamaño del documento Confluence con texto legal genérico.",
          "Evitar que el equipo de QA ejecute pruebas funcionales."
        ],
        correct: 0,
        explanation: "En Banca Tier 1 los requisitos de SCA PSD2, GDPR y EU AI Act deben quedar bloqueados en la definición del PO para evitar retrabajo tardío en homologación."
      }
    ],

    "09-agentes-m365-copilot-ui-pptx-xlsx": [
      {
        question: "¿Qué ocurre si en openpyxl abres un libro .xlsx con load_workbook(path, data_only=True) y luego llamas a .save()?",
        options: [
          "Destruyes permanentemente todas las fórmulas del libro sustituyéndolas por sus valores cacheados (o None si no estaban calculados); debes usar lectura dual (data_only=False para editar y True solo para leer caché).",
          "Excel recalcula automáticamente todas las macros VBA del libro.",
          "Acelera la apertura del archivo sin ningún efecto secundario."
        ],
        correct: 0,
        explanation: "La trampa de data_only=True es uno de los errores más graves con openpyxl: al guardar un workbook abierto así se pierden todas las fórmulas dinámicas."
      },
      {
        question: "¿Por qué la Suite Tri-Agente M365 Copilot exige activar Code Interpreter y usar sintaxis canónica en inglés con comas en fórmulas Excel?",
        options: [
          "Porque el estándar OOXML interno de .xlsx exige nombres de función en inglés (SUM, IFERROR, INDEX/MATCH) y comas (,) como separador aunque Excel Desktop esté en español; usar ';' corrompe las fórmulas.",
          "Porque Code Interpreter solo funciona si el idioma del sistema operativo es inglés.",
          "Para desactivar los gráficos nativos de openpyxl."
        ],
        correct: 0,
        explanation: "El XML subyacente de Excel almacena fórmulas en inglés con separador coma; Excel las traduce visualmente al idioma del usuario al abrir el archivo."
      },
      {
        question: "¿Qué papel cumple el script recalc.py dentro del agente XLSX Architect antes de entregar un libro Excel?",
        options: [
          "Audita todas las pestañas buscando errores (#REF!, #DIV/0!, #VALUE!, #NAME?), paréntesis desbalanceados o puntos y coma ilegales, reportando un JSON de verificación cero-errores.",
          "Convierte las hojas Excel en diapositivas PowerPoint.",
          "Elimina las pestañas de hipótesis (Assumptions) del modelo financiero."
        ],
        correct: 0,
        explanation: "recalc.py actúa como control de calidad programático pre-entrega para garantizar libros financieros auditables sin errores de fórmula."
      }
    ],

    "10-agentes-vscode-ux-dashboards": [
      {
        question: "¿Cuál es el principio fundamental de diseño visual del estándar PaceUI ('Alive UI') frente a plantillas genéricas con sombras difusas?",
        options: [
          "Sustituir sombras pesadas por profundidad por luminancia en capas, bordes hairline de 1px semitransparentes, tipografía tabular (tabular-nums) y micro-interacciones fluidas a 60fps.",
          "Usar colores neón saturados en toda la pantalla y fuentes decorativas variables.",
          "Eliminar cualquier transición o estado de foco para ahorrar CSS."
        ],
        correct: 0,
        explanation: "PaceUI logra legibilidad financiera de alta densidad combinando jerarquía de superficies, bordes de 1px y cifras tabulares que no vibran al actualizarse."
      },
      {
        question: "¿Cómo se estructuran los conocimientos y flujos reutilizables de un agente de diseño en VS Code Copilot?",
        options: [
          "Mediante instrucciones globales (.github/copilot-instructions.md), habilidades modulares (SKILL.md) y Prompt Files invocables (.github/prompts/*.prompt.md).",
          "Pegando manualmente 500 líneas de CSS en cada conversación nueva.",
          "Guardando las instrucciones únicamente en comentarios de HTML."
        ],
        correct: 0,
        explanation: "Versionar instrucciones, skills y Prompt Files en el repositorio convierte las reglas UX/UI en infraestructura repetible para todo el equipo."
      },
      {
        question: "¿Por qué es obligatorio aplicar font-variant-numeric: tabular-nums en KPIs y tablas financieras?",
        options: [
          "Porque asigna el mismo ancho horizontal a todos los dígitos (0-9), manteniendo alineadas las columnas monetarias y evitando temblores visuales en contadores animados.",
          "Porque convierte automáticamente euros a dólares en el navegador.",
          "Porque oculta los decimales en pantalla."
        ],
        correct: 0,
        explanation: "Sin tabular-nums, dígitos como '1' y '8' tienen distinto ancho, desalineando importes y provocando vibración lateral cuando cambian los valores."
      }
    ],

    "11-ingenieria-visual-databricks-m365-vscode": [
      {
        question: "¿Por qué es crítico desacoplar el HTML en 3 bloques (Design Tokens CSS, Payload JSON window.REPORT_DATA y Motor de Renderizado JS) cuando un agente genera un dashboard en Databricks?",
        options: [
          "Para evitar que el LLM agote su presupuesto de atención y tokens mezclando datos con HTML, lo que suele provocar que recorte las curvas de animación, micro-interacciones y estados interactivos.",
          "Porque Apache ECharts no puede renderizar gráficos si los datos no están en un archivo externo separado.",
          "Para que el navegador desactive las hojas de estilo en cascada y cargue únicamente fuentes del sistema."
        ],
        correct: 0,
        explanation: "Cuando un LLM incrusta datos directamente en el marcado HTML o dentro de las opciones de los gráficos, el archivo crece tanto que el modelo comprime la capa de CSS y JavaScript. Aislar window.REPORT_DATA (precalculado en PySpark) libera presupuesto de atención para el motor de interacción."
      },
      {
        question: "¿Qué problema técnico resuelve la función openCleanFullscreen() al abrir un informe de displayHTML() de Databricks en una nueva pestaña mediante Blob URL?",
        options: [
          "Clona el DOM eliminando el atributo _echarts_instance_ y vaciando los contenedores de gráficos antes de serializar el HTML, evitando que la nueva pestaña herede etiquetas <canvas> muertas sin contexto WebGL/2D.",
          "Comprime las imágenes en formato JPEG para reducir el consumo de memoria RAM del clúster Spark.",
          "Desactiva la ejecución de JavaScript en la nueva pestaña por motivos de seguridad."
        ],
        correct: 0,
        explanation: "Al usar document.documentElement.innerHTML directamente sobre un gráfico ECharts ya inicializado, se copian nodos <canvas> cuyo contexto gráfico no se transfiere al nuevo documento, dejando los gráficos en blanco. Limpiar _echarts_instance_ permite que window.onload los inicialice limpiamente."
      },
      {
        question: "En la métrica de rentabilidad bancaria ajustada al riesgo, ¿qué mide exactamente el RORWA y cuándo genera valor económico real (EVA > 0)?",
        options: [
          "Mide el beneficio neto dividido por los Activos Ponderados por Riesgo (RWA); genera valor económico (EVA > 0) únicamente cuando el RORWA supera el Coste de Capital (Ke) exigido por el banco.",
          "Mide el volumen total de préstamos concedidos sin restar la pérdida esperada (EL) ni los costes operativos.",
          "Mide el porcentaje de clientes que abandonan el formulario web antes de firmar el contrato."
        ],
        correct: 0,
        explanation: "El crecimiento de volumen (NII alto) puede destruir capital si consume demasiado RWA. Solo cuando el retorno sobre RWA (RORWA) supera el umbral del coste de capital (Hurdle Rate / Ke), la cartera genera Economic Value Added (EVA > 0)."
      },
      {
        question: "¿Cuál es la regla de oro para lograr una estética institucional tipo Banca de Inversión en archivos Excel generados con openpyxl?",
        options: [
          "Ocultar la cuadrícula base (ws.views.sheetView[0].showGridLines = False), dejar margen en Fila 1 y Columna A, aplicar aire vertical (22pt en datos, 30pt en cabeceras) y usar tipografía diferenciada para Inputs (azul) y Fórmulas (negro).",
          "Pintar todas las celdas con colores primarios saturados y bordes gruesos negros en las cuatro caras de cada celda.",
          "Incrustar macros VBA con temporizadores para animar el color de las celdas cada segundo."
        ],
        correct: 0,
        explanation: "En Excel corporativo las macros suelen estar bloqueadas. La excelencia visual proviene de eliminar el ruido de la cuadrícula base, dar aire vertical a las celdas, aplicar formatos numéricos explícitos con negativos en rojo entre paréntesis y usar DataBarRule sobrios."
      }
    ],

    "12-spec-driven-analytics-databricks": [
      {
        question: "¿Qué problema fundamental del método «explorar en chat y pedir un mega-prompt final» resuelve Spec-Driven Analytics en VS Code con GitHub Copilot?",
        options: [
          "Sustituye la memoria volátil del chat por ficheros vivos en el repositorio (constitution.md, spec.md, data-model.md, plan.md y catálogo knowledge/) que Copilot lee siempre sin degradación de contexto ni necesidad de repetir cruces en futuros análisis.",
          "Elimina la necesidad de usar PySpark en Databricks reemplazándolo por hojas de cálculo locales.",
          "Ejecuta automáticamente cambios en producción sin pasar por controles de calidad ni validaciones de negocio."
        ],
        correct: 0,
        explanation: "En hilos largos de chat, el LLM olvida filtros o cardinalidades descubiertas al principio. Guardar la verdad verificada en data-model.md y en .specify/knowledge/ permite que cada paso y cada análisis futuro partan del conocimiento exacto."
      },
      {
        question: "¿Por qué la función profile_join() de profile_tables.py es crítica antes de escribir el código del notebook?",
        options: [
          "Porque detecta en seco el factor de multiplicación (fan-out) y la deriva de importes (ej. duplicar el margen ordinario de un cliente al cruzarlo con múltiples contratos de circulante) sin necesidad de materializar el JOIN completo.",
          "Porque borra automáticamente las filas duplicadas de las tablas maestras de Unity Catalog.",
          "Porque convierte todas las columnas numéricas a formato texto para acelerar la lectura."
        ],
        correct: 0,
        explanation: "Cruzar una tabla a nivel cliente-mes con otra a nivel contrato-mes multiplica las filas y las sumas de importes de la tabla izquierda. profile_join() mide el factor de fan-out antes de programar y obliga a pre-agregar en plan.md."
      },
      {
        question: "¿Cómo garantiza safe_join() de dq_utils.py que un cruce en el notebook .ipynb no corrompa silenciosamente las cifras?",
        options: [
          "Compara el conteo de filas y la suma exacta de las columnas monetarias indicadas en sum_cols antes y después del JOIN, lanzando un DQError que detiene el notebook si hay variación no autorizada.",
          "Redondea todos los importes al millón de euros más cercano para absorber las diferencias.",
          "Oculta los avisos de error para que el notebook termine siempre sin interrupciones."
        ],
        correct: 0,
        explanation: "Con STRICT = True, safe_join() verifica matemáticamente que tanto el número de filas como la suma de las métricas de la tabla izquierda permanezcan intactos tras un LEFT JOIN, deteniendo la ejecución antes de llevar un dato erróneo a un comité."
      },
      {
        question: "¿Cómo queda preparado el kit para pasar del modo copiar/pegar actual al futuro servidor MCP de Databricks sin reescribir los comandos?",
        options: [
          "Mediante el interruptor EXEC_MODE (MANUAL vs MCP) en constitution.md y la plantilla .vscode/mcp.json.example, manteniendo en los prompts las salvaguardas de solo lectura, agregación obligatoria y ocultación de datos personales.",
          "Obligando a reinstalar VS Code desde cero cuando se publique el servidor MCP.",
          "Dando permisos de borrado de tablas (DROP TABLE) al agente cuando opera por MCP."
        ],
        correct: 0,
        explanation: "Los comandos /speckit.discover y /speckit.review leen EXEC_MODE en la constitución: hoy entregan la celda lista para pegar (MANUAL) y mañana pueden invocar la herramienta MCP en modo solo lectura con las mismas reglas de privacidad."
      }
    ],

    "13-autoresearch-ratchet-pyspark-databricks": [
      {
        question: "¿Por qué usar el tiempo de ejecución local (wall_time_ms) como métrica principal de un bucle Autoresearch en PySpark es una trampa peligrosa antes de subir a Databricks?",
        options: [
          "Porque en local[*] no hay red ni shuffle distribuido ni Photon, y el agente puede 'acelerar' metiendo .toPandas() o .collect() que luego provocan OutOfMemoryError en el Driver de Databricks.",
          "Porque PySpark no soporta funciones de tiempo en Python 3.10.",
          "Porque Databricks solo ejecuta código escrito en lenguaje R."
        ],
        correct: 0,
        explanation: "En local con muestras pequeñas, .toPandas() o .collect() parecen rápidos, pero en producción destruyen el Driver. La solución es inspeccionar el plan físico Catalyst (Exchange, PythonUDF, Cartesian) y vetar llamadas peligrosas mediante AST."
      },
      {
        question: "¿Cuál es la función del archivo .eval.sha256 y la carpeta externa ../heldout/ en el patrón Ratchet?",
        options: [
          ".eval.sha256 impide que el agente modifique el evaluador eval.py durante las rondas, y ../heldout/ queda fuera del repositorio para validar al cierre que no hubo sobreajuste a los fixtures.",
          "Sirven para encriptar las contraseñas de Unity Catalog dentro del código del notebook.",
          "Permiten que GitHub Copilot borre automáticamente la rama main tras cada experimento."
        ],
        correct: 0,
        explanation: "Separar el juez inmutable (verificado por SHA-256) y mantener casos límite ciegos fuera del repo en ../heldout/ evita que el agente haga trampas o memorice los casos de prueba."
      },
      {
        question: "¿Por qué el kit optimiza un archivo src/target_pipeline.py en formato Databricks Source (# Databricks notebook source) en lugar de un archivo .ipynb?",
        options: [
          "Porque un .ipynb es un JSON con outputs y execution_count que ensucia los git diff y rompe git reset --hard, mientras que un .py con # COMMAND ---------- tiene diffs limpios y se importa directamente en Databricks.",
          "Porque Databricks no permite importar archivos con extensión .py.",
          "Porque los archivos .ipynb no pueden ejecutar código PySpark."
        ],
        correct: 0,
        explanation: "El formato Databricks Source (.py) combina git diffs limpios en VS Code con importación nativa en Databricks Workspace o Git Folders sin necesidad de conversión."
      },
      {
        question: "¿Cómo se complementan el Cuaderno 12 (Spec-Driven Analytics) y el Cuaderno 13 (Autoresearch Ratchet)?",
        options: [
          "El Cuaderno 12 define la especificación, el perfil de tablas y produce el Baseline Run 0 funcionalmente correcto; el Cuaderno 13 lo optimiza iterativamente en Catalyst, AST y simplicidad antes de subir a Databricks.",
          "El Cuaderno 13 sustituye y elimina la necesidad de especificar reglas de negocio o perfilar tablas.",
          "Son incompatibles porque usan lenguajes de programación distintos."
        ],
        correct: 0,
        explanation: "Optimizar sin especificación previa solo automatiza errores de negocio. Primero Spec-Kit fija la verdad funcional (Run 0) y después el bucle Ratchet optimiza el plan físico y la limpieza del código."
      }
    ],

    "14-presentaciones-cinematograficas-scrolltide": [
      {
        question: "¿Cuál es la mecánica fundamental del patrón «Single Sticky Stage + Cámara Lerp» que hace que una presentación estilo Scrolltide se sienta como una película fluida?",
        options: [
          "Mantener un escenario tridimensional fijo donde el progreso normalizado p ∈ [0,1] interpola con amortiguación (currentP += (targetP - currentP) * 0.08) la geometría del Objeto Héroe 3D, las ondas del Shader de fondo y la entrada de las tarjetas narrativas.",
          "Recargar una página web distinta del servidor cada vez que el usuario pulsa la tecla de avance.",
          "Incrustar vídeos MP4 sin comprimir de 100 MB por cada diapositiva."
        ],
        correct: 0,
        explanation: "El uso de una única variable de progreso interpolada (currentP) sincroniza todos los planos visuales a 60 FPS sin cortes ni recargas, permitiendo tanto scrollytelling libre con rueda como avance por capítulos con teclado."
      },
      {
        question: "¿Por qué el comando /scrolltide.deck separa el escenario en 3 planos de profundidad (Shader GPU, Objeto Héroe 3D y Cristal Narrativo 2.5D)?",
        options: [
          "Para crear paralelaje real y permitir que el Objeto Héroe 3D mute entre estados geométricos (ring, stack, globe, tunnel) según el capítulo de la historia sin interferir en la legibilidad del texto.",
          "Porque los navegadores web no permiten dibujar texto y gráficos en la misma pantalla.",
          "Para desactivar la aceleración por hardware del navegador."
        ],
        correct: 0,
        explanation: "Separar el fondo Shader, el modelo 3D interactivo y la tarjeta de cristal con backdrop-filter garantiza legibilidad ejecutiva sobre fondos en movimiento y aporta profundidad espacial 2.5D/3D."
      },
      {
        question: "¿Qué ventaja aporta generar fondos tipo Liquid Metal, Silk Aurora o Halftone Matrix mediante Shaders matemáticos en Canvas/WebGL frente a usar vídeos MP4?",
        options: [
          "El archivo .HTML pesa menos de 65 KB, funciona 100% offline sin bloqueos de red corporativos y reacciona en tiempo real a la posición del cursor y al progreso de la presentación.",
          "Los vídeos MP4 se adaptan mejor al movimiento del ratón que los shaders.",
          "Ninguna, ambos pesan exactamente lo mismo."
        ],
        correct: 0,
        explanation: "Un shader procedural calcula las ondas en tiempo real en cada fotograma, logrando un archivo HTML ultraligero, interactivo al ratón y libre de dependencias externas."
      }
    ],

    "15-arquitectura-chatbot-agentes-a2a-commercial": [
      {
        question: "En la arquitectura del Chatbot Commercial (Web & App), ¿cuándo se utiliza RAG Híbrido frente al Protocolo A2A (Agent-to-Agent)?",
        options: [
          "RAG Híbrido responde preguntas informativas sobre normativa, productos o guías recuperando chunks verificados; el Protocolo A2A delega tareas operativas transaccionales entre agentes especializados (JSON-RPC 2.0 + SSE) conectados a APIs Core.",
          "RAG Híbrido ejecuta transferencias bancarias y A2A sirve únicamente para traducir PDFs.",
          "Ambos son idénticos y nunca pueden coexistir en un mismo orquestador."
        ],
        correct: 0,
        explanation: "La doble vía separa el conocimiento documental estático/semi-estático (RAG Híbrido) de la orquestación agencial sobre datos vivos y acciones Core (A2A)."
      },
      {
        question: "¿Qué función cumple el flujo OAuth2 OBO (On-Behalf-Of) en la flota de agentes Python (FastAPI + LangGraph)?",
        options: [
          "Propaga la identidad y permisos reales del usuario autenticado en Web/App hasta las APIs Core bancarias, evitando que un agente escale privilegios o consulte datos de otros clientes.",
          "Almacena contraseñas en texto plano dentro de las Agent Cards.",
          "Desactiva la auditoría OpenTelemetry en producción."
        ],
        correct: 0,
        explanation: "OAuth2 OBO garantiza el principio de mínimo privilegio: cada agente actúa estrictamente con los permisos del usuario que inició la sesión."
      },
      {
        question: "¿Para qué sirve el archivo /.well-known/agent.json (Agent Card) dentro del estándar A2A?",
        options: [
          "Publica las capacidades, habilidades, esquemas de entrada/salida y requisitos de autenticación de cada agente operativo para que el orquestador pueda descubrirlo e invocarlo dinámicamente.",
          "Sustituye al motor FastAPI por una hoja de estilos CSS.",
          "Guarda el historial completo de chats de todos los clientes."
        ],
        correct: 0,
        explanation: "La Agent Card actúa como contrato público de descubrimiento e interoperabilidad entre el agente cliente y los agentes especialistas remotos."
      }
    ],

    "16-consultoria-decks-hire-your-mck-vscode": [
      {
        question: "¿Por qué la arquitectura de hire-your-mck separa la generación de contenido (spec.json redactado por el LLM) de la validación (check.py) y el renderizado (render.py)?",
        options: [
          "Para evitar que el modelo dibuje coordenadas a mano o invente cifras: el JSON Schema impide números sin data_ref/source_id, check.py audita reglas B>A>G y render.py mide fuentes reales con Pillow y genera gráficos OOXML editables y fórmulas Excel vivas.",
          "Porque python-pptx solo funciona si se ejecuta desde un servidor externo en la nube.",
          "Para convertir todas las diapositivas en imágenes PNG estáticas sin texto editable."
        ],
        correct: 0,
        explanation: "El desacoplamiento LLM → spec.json → check.py → render.py garantiza que ninguna cifra aparezca sin trazabilidad, que los textos no desborden las cajas y que tanto los gráficos PowerPoint como las fórmulas de -sources.xlsx sean nativos y auditables."
      },
      {
        question: "¿Cómo se distribuyen las capacidades y comandos de hire-your-mck dentro de un workspace local de VS Code + GitHub Copilot?",
        options: [
          "Combinando el estándar abierto Agent Skills (.github/skills/hire-your-mck/SKILL.md + references/ + scripts/) con Prompt Files invocables (.github/prompts/deck-*.prompt.md) activados mediante chat.useAgentSkills y chat.promptFiles en .vscode/settings.json.",
          "Instalando una extensión binaria sin código fuente que oculta las reglas de diseño.",
          "Pegando manualmente las 15.000 líneas de pptx_render.py en cada chat de Copilot."
        ],
        correct: 0,
        explanation: "VS Code carga automáticamente la skill desde .github/skills/hire-your-mck/ y expone los flujos /deck-ejecutivo, /deck-compilar y /deck-auditar en Copilot Agent Mode usando el intérprete aislado .venv/Scripts/python.exe."
      },
      {
        question: "¿Qué adaptaciones clave aporta la edición corporativa ES/€ respecto al repositorio original para entornos bancarios offline en Windows?",
        options: [
          "Soporte I18N para meta.language 'es-ES' en títulos/etiquetas del sistema, formateo nativo de euros (€M, €K, €) en pptx_render.py y check.py, tema 'corporate', corrección del alcance de tablas en check.py, instalador 1-clic con -Proxy/-Wheelhouse y flujo 100% offline con fuentes user_provided sin llamar a verify.py.",
          "Obliga a subir todos los documentos confidenciales del banco a servidores públicos para validar URLs.",
          "Elimina la hoja Calculations de -sources.xlsx para simplificar la entrega."
        ],
        correct: 0,
        explanation: "La edición corporativa permite trabajar 100% dentro del perímetro local con fuentes user_provided (word/markdown/M365 Copilot), formatos en español y euros (€), y cero dependencias de acceso público a internet."
      },
      {
        question: "¿Qué papel cumplen el Paso 2b (decision_audit) y la hoja Calculations de <spec>-sources.xlsx antes de entregar la presentación?",
        options: [
          "decision_audit obliga al agente a realizar un estrés adversarial (restricciones, alternativa más fuerte, umbral de fallo, caso base vs estrés y puertas de decisión), mientras Calculations convierte cada calc en una fórmula viva (=...) de Excel vinculada a sus celdas fuente y rangos de sensibilidad.",
          "Ambos son comentarios decorativos que se borran antes de ejecutar render.py.",
          "Sirven únicamente para generar portadas animadas en formato vídeo MP4."
        ],
        correct: 0,
        explanation: "check.py falla un deck completo si falta decision_audit o si alguna fórmula calc no recomputa su valor; además, xlsx_render.py traduce cada calc a fórmulas Excel auditables con grados de confianza A/B/C/E."
      }
    ],

    "17-sistema-editorial-folio-anti-slop": [
      {
        question: "¿Qué define la estética editorial «print-first» del sistema Folio frente al «AI Design Slop» habitual en prototipos generados por IA?",
        options: [
          "Elimina la sopa de tarjetas redondeadas, las sombras difusas y los degradados violeta-cian; estructura la interfaz sobre una retícula de 12 columnas (activable con la tecla G) con pliegos con lomo central (.spread--spined), líneas hairline de 1px (--rule), esquinas afiladas (0px–2px), tipografía Geist + Geist Mono con tabular-nums, pies FIG. XX, colofón de 4 columnas y botón «Ver tabla de datos ↓» bajo cada visualización.",
          "Aplica glassmorphism intenso con desenfoque extremo, emojis en todos los títulos y bordes de 24px en cada métrica.",
          "Sustituye todas las cifras y gráficos por párrafos de texto plano sin interactividad."
        ],
        correct: 0,
        explanation: "El estándar editorial Folio aplica el principio Data-Ink de Edward Tufte (Border Audit): sustituye cajas decorativas por jerarquía tipográfica, espacio negativo, pliegos con lomo central, reglas hairline de 1px y trazabilidad directa hacia los datos subyacentes."
      },
      {
        question: "¿Cómo garantiza el sistema Folio la calidad cromática, la accesibilidad y el rendimiento sin dependencias externas en cualquier dominio corporativo?",
        options: [
          "Mediante 7 temas editoriales WCAG 2.2 AA (Lavender Press, Newsprint, Night Edition, Gazette Mono, Swiss Poster, Forest & Ochre y Riso Pastel) definidos en tokens.css con botón «Restablecer defecto», persistencia local y 21 visualizaciones y patrones interactivos en 14 capítulos (FIG. 01 a FIG. 14B) en 100 % SVG nativo.",
          "Usando negro puro #000000 con texto degradado multicolor para resaltar los KPIs.",
          "Hardcodeando códigos hexadecimales distintos dentro de cada componente HTML y dependiendo siempre de librerías CDN externas."
        ],
        correct: 0,
        explanation: "Al centralizar los 7 temas en variables CSS (tokens.css) y construir los 14 capítulos con 21 visualizaciones y patrones interactivos (incluyendo scoring ponderado, filtros facetados, acciones en lote y redactor IA con citas [1][2]) en 100 % SVG nativo sin librerías externas, toda la interfaz mantiene contraste WCAG 2.2 AA, carga al instante y funciona incluso sin conexión a Internet."
      },
      {
        question: "¿Cómo funciona el flujo Multi-Agente de Folio en VS Code local (incluido en el Kit ZIP descargable) para evitar saturar el contexto y errores matemáticos?",
        options: [
          "Divide el trabajo en 4 agentes especializados con Handoffs en 1 clic (folio-orchestrator coordina → folio-data-architect concilia datos en folio-spec.json → folio-ui-builder genera el HTML 100 % SVG y ejecuta node scripts/verify-folio.mjs → folio-critic audita en solo lectura con el Scorecard 25 pts), apoyados en 4 skills modulares y 5 prompts slash.",
          "Abre 4 copias del mismo archivo HTML simultáneamente para que los 4 agentes escriban encima a la vez sin coordinación.",
          "Sustituye GitHub Copilot por una hoja de cálculo vacía sin scripts de verificación."
        ],
        correct: 0,
        explanation: "Separar el análisis y conciliación de datos (folio-spec.json), la maquetación SVG con QA automático (verify-folio.mjs) y la auditoría independiente en solo lectura (folio-critic) evita despistes de contexto y garantiza exactitud matemática."
      },
      {
        question: "¿Cuáles son los límites reales que diferencian ejecutar Folio en Microsoft Copilot 365 frente a VS Code local?",
        options: [
          "VS Code local es 100 % viable para el sistema completo (14 capítulos, 21 patrones, 4 agentes y verify-folio.mjs); en M365 Copilot aplican topes de Agent Builder (Nombre ≤30, Descripción ≤1.000, Instrucciones ≤8.000 y aviso XPIA), no renderiza HTML interactivo inline en el chat (hay que descargar/guardar el .html) y conviene elegir 3–6 figuras por informe para evitar truncado.",
          "Microsoft Copilot 365 ejecuta Node.js localmente y renderiza aplicaciones HTML interactivas de 21 figuras directamente dentro del chat sin descargar archivos.",
          "VS Code local tiene un límite estricto de 8.000 caracteres totales para todo el proyecto y no admite archivos .github/skills/."
        ],
        correct: 0,
        explanation: "Conocer los límites reales evita bloqueos: VS Code local soporta la fábrica multi-agente completa sin tope de 8.000 caracteres, mientras que M365 Copilot brilla en paneles rápidos de 3–6 figuras descargando el .html para abrirlo en Edge/Chrome."
      },
      {
        question: "¿Qué condición debe cumplir una maqueta Folio antes de presentarse o compartirse externamente?",
        options: [
          "Pasar node scripts/verify-folio.mjs con 0 FAIL, alcanzar ≥22/25 sin fallos críticos [C] en el Scorecard Anti-Slop y anonimizar cualquier dato sensible embebido en el HTML/JSON (con /folio-share-pack) antes de enviarlo fuera o comprimirlo en .zip/PDF.",
          "Incluir al menos 12 tarjetas animadas con scale(0) y dejar los nombres reales de clientes dentro del script JSON.",
          "Omitir la validación en navegador siempre que el archivo tenga extensión .html."
        ],
        correct: 0,
        explanation: "Un HTML autocontenido incluye los datos JSON dentro del propio archivo; por eso antes de compartirlo externamente se valida con verify-folio.mjs, se audita el Scorecard Anti-Slop (≥22/25) y se anonimiza con /folio-share-pack."
      }
    ]
  };

  function initQuizzes() {
    const pageId = window.location.pathname.split('/').pop().replace('.html', '');
    const questions = QUIZ_DATA[pageId];
    if (!questions) return;

    const targets = document.querySelectorAll('.quiz-target');
    if (targets.length === 0) return;

    const storageKey = `quiz_${pageId}`;
    let savedState = {};
    try {
      savedState = JSON.parse(localStorage.getItem(storageKey) || '{}');
    } catch(e) {
      savedState = {};
    }

    targets.forEach(container => {
      container.innerHTML = `
        <div class="quiz-section">
          <div class="quiz-header">
            <span class="sim-badge" style="margin-bottom: 0.5rem; display: inline-block;">Autoevaluación Pedagógica</span>
            <h3>Comprueba tu Aprendizaje</h3>
            <p>Pon a prueba los conceptos clave tratados en este cuaderno con retroalimentación inmediata.</p>
          </div>
          <div class="quiz-cards-container"></div>
          <div style="text-align: center; margin-top: 1.5rem;">
            <button id="quiz-reset-btn" class="tool-btn" style="display: none;">Reiniciar Cuestionario</button>
          </div>
        </div>
      `;

      const cardsContainer = container.querySelector('.quiz-cards-container');
      const resetBtn = container.querySelector('#quiz-reset-btn');

      function renderQuestions() {
        cardsContainer.innerHTML = '';
        let answeredCount = 0;
        let correctCount = 0;

        questions.forEach((q, qIdx) => {
          const card = document.createElement('div');
          card.className = 'quiz-card';
          
          const isAnswered = savedState[qIdx] !== undefined;
          const userChoice = savedState[qIdx];
          const isCorrect = userChoice === q.correct;

          if (isAnswered) {
            answeredCount++;
            if (isCorrect) {
              correctCount++;
              card.classList.add('answered-correct');
            } else {
              card.classList.add('answered-wrong');
            }
          }

          let optionsHtml = '';
          q.options.forEach((opt, optIdx) => {
            let extraClass = '';
            if (isAnswered) {
              extraClass += ' disabled';
              if (optIdx === q.correct) extraClass += ' correct';
              else if (optIdx === userChoice) extraClass += ' incorrect';
            }

            optionsHtml += `
              <button class="quiz-opt${extraClass}" data-q="${qIdx}" data-opt="${optIdx}">
                <span style="font-family: var(--font-mono); font-weight: 700; color: var(--accent-violet);">${String.fromCharCode(65 + optIdx)}.</span>
                <span>${opt}</span>
              </button>
            `;
          });

          let feedbackHtml = '';
          if (isAnswered) {
            feedbackHtml = `
              <div class="quiz-feedback visible ${isCorrect ? 'correct' : 'wrong'}">
                <strong>${isCorrect ? '✓ ¡Correcto!' : '✗ Respuesta incorrecta.'}</strong>
                <p style="margin-top: 4px;">${q.explanation}</p>
              </div>
            `;
          }

          card.innerHTML = `
            <div class="quiz-question">
              <span class="quiz-question-num">0${qIdx + 1}.</span>
              <span>${q.question}</span>
            </div>
            <div class="quiz-options">
              ${optionsHtml}
            </div>
            ${feedbackHtml}
          `;

          // Bind option clicks
          if (!isAnswered) {
            card.querySelectorAll('.quiz-opt').forEach(btn => {
              btn.addEventListener('click', () => {
                const optIdx = parseInt(btn.getAttribute('data-opt'));
                savedState[qIdx] = optIdx;
                localStorage.setItem(storageKey, JSON.stringify(savedState));
                renderQuestions();
              });
            });
          }

          cardsContainer.appendChild(card);
        });

        if (answeredCount > 0) {
          resetBtn.style.display = 'inline-flex';
          resetBtn.textContent = `Reiniciar Cuestionario (${correctCount}/${questions.length} correctas)`;
        } else {
          resetBtn.style.display = 'none';
        }
      }

      resetBtn.addEventListener('click', () => {
        savedState = {};
        localStorage.removeItem(storageKey);
        renderQuestions();
      });

      renderQuestions();
    });
  }

  initQuizzes();
});
