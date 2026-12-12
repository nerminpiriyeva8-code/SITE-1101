const themeButton = document.querySelector("[data-theme-toggle]");

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const root = document.documentElement;
    const isDark = root.dataset.theme !== "dark";

    root.dataset.theme = isDark ? "dark" : "light";
    themeButton.setAttribute("aria-pressed", String(isDark));
  });
}

const yearElement = document.querySelector("[data-current-year]");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

const skillCards = document.querySelectorAll(".about-page [data-skill-card]");

skillCards.forEach((card) => {
  const detail = card.querySelector("[data-skill-detail]");
  const prompt = card.querySelector("[data-skill-prompt]");

  if (!(card instanceof HTMLButtonElement) || !(detail instanceof HTMLElement) || !(prompt instanceof HTMLElement)) {
    throw new Error("Each skill card needs a button, a detail panel, and a prompt.");
  }

  card.addEventListener("click", () => {
    const isExpanded = card.getAttribute("aria-expanded") === "true";

    card.setAttribute("aria-expanded", String(!isExpanded));
    detail.hidden = isExpanded;
    prompt.textContent = isExpanded ? "Reveal details" : "Hide details";
  });
});

const programmingQuiz = document.querySelector(".about-page [data-programming-quiz]");

if (programmingQuiz instanceof HTMLFormElement) {
  const questions = Array.from(programmingQuiz.querySelectorAll("[data-quiz-question]"));
  const progressBar = programmingQuiz.querySelector("[data-quiz-progress]");
  const progressCount = programmingQuiz.querySelector("[data-quiz-count]");
  const feedback = programmingQuiz.querySelector("[data-quiz-feedback]");

  if (!(progressBar instanceof HTMLProgressElement) || !(progressCount instanceof HTMLElement) || !(feedback instanceof HTMLElement)) {
    throw new Error("The programming quiz needs a progress bar, count, and feedback element.");
  }

  const answerKey = questions.map((question) => {
    const name = question.getAttribute("data-quiz-question");
    const answer = question.getAttribute("data-correct-answer");

    if (!name || !answer) {
      throw new Error("Each quiz question needs a name and a correct answer.");
    }

    return { name, answer };
  });

  const updateQuizProgress = () => {
    const answered = questions.filter((question) => question.querySelector('input[type="radio"]:checked')).length;

    progressBar.max = questions.length;
    progressBar.value = answered;
    progressCount.textContent = `${answered} of ${questions.length} answered`;
  };

  programmingQuiz.addEventListener("change", (event) => {
    if (event.target instanceof HTMLInputElement && event.target.type === "radio") {
      updateQuizProgress();
      feedback.textContent = "";
    }
  });

  programmingQuiz.addEventListener("submit", (event) => {
    event.preventDefault();

    const responses = new FormData(programmingQuiz);
    const score = answerKey.filter(({ name, answer }) => responses.get(name) === answer).length;

    feedback.textContent = score === questions.length
      ? `Perfect score! You answered all ${questions.length} correctly.`
      : `You got ${score} of ${questions.length} correct. Try again to improve your score.`;
  });

  programmingQuiz.addEventListener("reset", () => {
    window.setTimeout(() => {
      updateQuizProgress();
      feedback.textContent = "";
    }, 0);
  });

  updateQuizProgress();
}