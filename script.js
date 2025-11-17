const questions = [
  {
    question: "Encuentre la longitud de un péndulo simple que tiene 2 s de periodo:",
    options: [
      "A: 0.95 m",
      "B: 0.99 cm",
      "C: 0.99 m",
      "D: 1.99 cm"
    ],
    answer: "C: 0.99 m"
  },

  {
    question: "El periodo de oscilación es de 1.2 s en un lugar donde la gravedad es 7.8 m/s². Hallar la longitud:",
    options: [
      "A: 1.28m",
      "B: 0.28m",
      "C: 0.38m",
      "D: 2.28m"
    ],
    answer: "B: 0.28m"
  },

  {
    question: "Un resorte se alarga 8 cm al aplicarle una fuerza de 20 N. Calcula su constante elástica k:",
    options: [
      "A: 2.04 N",
      "B: 2.40 kg",
      "C: 2.04 kg",
      "D: 2.44 N"
    ],
    answer: "C: 2.04 kg"
  },

  {
    question: "Un resorte con constante k = 120 N/m se estira 0.15 m. ¿Qué fuerza se ejerce?",
    options: [
      "A: 1.83 N",
      "B: 1.83 kg",
      "C: 2.83 N",
      "D: 1.88 kg"
    ],
    answer: "B: 1.83 kg"
  },

  {
    question: "¿Cuál de estas fórmulas es parte de las ondas (mecánicas y electromagnéticas)?",
    options: [
      "A: v = λ f",
      "B: L = (T^2 g) / (4 π^2)",
      "C: F = mg",
      "D: Ninguna de las anteriores"
    ],
    answer: "A: v = λ f"
  },

  {
    question: "Encuentre el periodo T de una onda con frecuencia f = 50 Hz:",
    options: [
      "A: 0.002 s",
      "B: 0.02 s",
      "C: 0.08 s",
      "D: 0.02 min"
    ],
    answer: "B: 0.02 s"
  },

  {
    question: "¿Cuál es la definición correcta de reflexión?",
    options: [
      "A: Ocurre cuando una onda, al incidir sobre una superficie, cambia de dirección y rebota sin cambiar de medio de propagación.",
      "B: Ocurre cuando una onda cambia su frecuencia al pasar de un medio a otro.",
      "C: Ocurre cuando una onda se detiene por completo al llegar a una superficie.",
      "D: Ocurre cuando una onda desaparece al interactuar con un objeto, convirtiéndose totalmente en energía térmica."
    ],
    answer: "A: Ocurre cuando una onda, al incidir sobre una superficie, cambia de dirección y rebota sin cambiar de medio de propagación."
  },

  {
    question: "Dado fe = 500 Hz, vs = 340 m/s, vf (velocidad fuente?) no, aquí vf = v_f = 25 m/s (receptor relativo). Calcular la frecuencia percibida fr usando la fórmula f_r = f_e * (v_s / (v_s + v_f)).",
    options: [
      "A: 456.43 Hz",
      "B: 30 Hz",
      "C: 364.23 Hz",
      "D: 465.75 Hz"
    ],
    answer: "D: ≈ 465.75 Hz (fr = 500 * 340/365 ≈ 465.75 Hz)"
  },

  {
    question: "Una onda tiene longitud de onda λ = 3 m y frecuencia f = 10 Hz. Calcule su velocidad.",
    options: [
      "A: 10 m/s",
      "B: 30 m/s",
      "C: 3 m/s",
      "D: 300 m/s"
    ],
    answer:"B: 30 m/s"
  },

  {
    question: "Una onda viaja a 80 m/s y su longitud de onda es 4 m. Calcule la frecuencia.",
    options: [
      "A: 10 Hz",
      "B: 16 Hz",
      "C: 20 Hz",
      "D: 320 Hz"
    ],
    answer: "C: 20 Hz"
  },

  {
    question: "¿Cuál es la definición correcta de refracción?",
    options: [
      "A: Cuando una onda rebota sin cambiar de medio.",
      "B: Cuando una onda cambia de dirección al pasar de un medio a otro.",
      "C: Cuando una onda se destruye por completo.",
      "D: Cuando una onda se convierte en energía térmica."
    ],
    answer: "B: Cuando una onda cambia de dirección al pasar de un medio a otro."
  },

  {
    question: "¿Qué es la difracción?",
    options: [
      "A: Cambio de frecuencia al cambiar de medio.",
      "B: Cambio de dirección al rebotar en una superficie.",
      "C: Curvatura de una onda al pasar por un orificio o borde.",
      "D: Interferencia entre dos ondas."
    ],
    answer: "C: Curvatura de una onda al pasar por un orificio o borde."
  },

  {
    question: "Dos ondas se superponen con la misma fase. ¿Qué ocurre?",
    options: [
      "A: Se anulan completamente.",
      "B: Sus amplitudes se suman.",
      "C: Sus amplitudes se restan.",
      "D: No ocurre ningún cambio."
    ],
    answer: "B: Sus amplitudes se suman"
  },

  {
    question: "Dos ondas iguales se superponen en oposición de fase. ¿Qué ocurre?",
    options: [
      "A: Aumenta la frecuencia.",
      "B: La amplitud aumenta.",
      "C: La amplitud disminuye o se anula.",
      "D: Nada cambia."
    ],
    answer: "C: La amplitud disminuye o se anula."
  },

  {
    question: "Una fuente emite P = 20 W. Calcule la intensidad a r = 2 m: I = P / (4π r²).",
    options: [
      "A: 0.398 W/m²",
      "B: 0.796 W/m²",
      "C: 1.59 W/m²",
      "D: 3.98 W/m²"
    ],
    answer: "A: 0.398 W/m²"
  },

  {
    question: "Calcule el nivel de sonido (decibeles) para I = 10⁻⁵ W/m² con I₀ = 10⁻¹² W/m² usando β = 10 log10(I/I₀):",
    options: [
      "A: 60 dB",
      "B: 70 dB",
      "C: 50 dB",
      "D: 90 dB"
    ],
    answer:" B. 70 dB"
  },

  {
    question: "Una ambulancia emite 600 Hz y se acerca al observador a 20 m/s (vs = 340 m/s, vo = 0). Calcule la frecuencia percibida fr usando fr = fe * (vs / (vs - vf)):",
    options: [
      "A: 610 Hz",
      "B: 637 Hz",
      "C: 560 Hz",
      "D: 700 Hz"
    ],
    answer: "B: 637 Hz"
  },

  {
    question: "Una sirena emite 400 Hz. El observador se mueve hacia la fuente a 15 m/s (vs = 340 m/s). Calcule fr usando fr = fe * ((vs + vo) / vs):",
    options: [
      "A: 418 Hz",
      "B: 450 Hz",
      "C: 417.6 Hz",
      "D: 380 Hz"
    ],
    answer:"C: 417.6 Hz"
  }
];
const questionsElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultElement = document.getElementById("result");
const container = document.querySelector(".container");

let currentQuestionIndex = 0;
let score = 0;

// ---- AÑADIDO PARA ALEATORIEDAD ----

// función para mezclar arreglos
function shuffle(array) {
    return array
        .map(value => ({ value, sort: Math.random() }))
        .sort((a, b) => a.sort - b.sort)
        .map(({ value }) => value);
}

// Seleccionar 15 preguntas aleatorias
let selectedQuestions = shuffle([...questions]).slice(0, 15);

// Reemplazar el arreglo original por el reducido/mezclado
questions.length = 0; 
selectedQuestions.forEach(q => questions.push(q));

// ---- FIN DEL AÑADIDO ----


// Para guardar ✔ / ✘ y respuestas correctas
let summary = [];

function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionsElement.textContent = currentQuestion.question;

    optionsElement.innerHTML = "";
    resultElement.textContent = "";

    shuffle(currentQuestion.options).forEach(optionText => {

        const button = document.createElement("button");
        button.textContent = optionText;

        button.addEventListener("click", () => checkAnswer(button, optionText));
        optionsElement.appendChild(button);
    });
}


function checkAnswer(button, selectedOption) {
    const currentQuestion = questions[currentQuestionIndex];
    const buttons = optionsElement.querySelectorAll("button");

    // Desactivar botones
    buttons.forEach(btn => btn.disabled = true);

    let wasCorrect = false;

    if (selectedOption === currentQuestion.answer) {
        button.classList.add("correct");
        resultElement.textContent = "✔ Correcto";
        wasCorrect = true;
        score++;
    } else {
        button.classList.add("wrong");
        resultElement.textContent = "✘ Incorrecto";

        // Mostrar cuál era la correcta
        buttons.forEach(btn => {
            if (btn.textContent === currentQuestion.answer) {
                btn.classList.add("correct");
            }
        });
    }

    // Guardar en el resumen final
    summary.push({
        question: currentQuestion.question,
        correct: wasCorrect,
        correctAnswer: currentQuestion.answer
    });
}

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showFinalSummary();
    }
});

function showFinalSummary() {
    container.innerHTML = `
        <h1>Resultados finales</h1>
        <h2>Puntaje: ${score} / ${questions.length}</h2>
        <h3>Resumen por pregunta:</h3>
        <div id="summary"></div>
    `;

    const s = document.getElementById("summary");

    summary.forEach((item, i) => {
        const div = document.createElement("div");
        div.classList.add("summary-item");
        div.classList.add(item.correct ? "summary-correct" : "summary-wrong");

        div.innerHTML = `
            <span class="${item.correct ? "checkmark" : "crossmark"}">
                ${item.correct ? "✔" : "✘"}
            </span>
            <strong>Pregunta ${i + 1}:</strong> ${item.question}
            <br>
            ${item.correct 
                ? "Respuesta correcta ✔"
                : `Respuesta incorrecta ✘ — La correcta era: <strong>${item.correctAnswer}</strong>`
            }
        `;

        s.appendChild(div);
    });
}

showQuestion();
