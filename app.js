const MAX_LENGTH = 3; // chiffres max dans case entrée
let code = "";

const pages = {
  rules: document.getElementById("page-rules"),
  answers: document.getElementById("page-answers"),
};

async function loadPage(name) {
  const response = await fetch(`pages/${name}.html`);
  pages[name].innerHTML = await response.text();
}

// ===================================================================================

function showTab(name) {
  for (const key in pages) {
    pages[key].classList.toggle("hidden", key !== name);
  }
  document.querySelectorAll("[data-tab]").forEach((tab) => {
    tab.classList.toggle("tab-active", tab.dataset.tab === name);
  });
}

function setupTabs() {
  document.querySelectorAll("[data-tab]").forEach((tab) => {
    tab.addEventListener("click", () => showTab(tab.dataset.tab));
  });
}

// ================================================================================
function setupKeypad() {
  const codeDisplay = document.getElementById("code-display");
  const answerText = document.getElementById("answer-text");
  const answerExtra = document.getElementById("answer-extra");

  const refresh = () => {
    codeDisplay.textContent = code; // → text dans case entré
  };

  document.getElementById("keypad").addEventListener("click", (e) => {
    const key = e.target.closest("[data-key]");
    if (key && code.length < MAX_LENGTH) {
      code += key.dataset.key; //→ pour coller et pas additionner
      refresh();
    }
  });

  document.getElementById("clear").addEventListener("click", () => {
    code = "";
    refresh();
  });

  document.getElementById("enter").addEventListener("click", () => {
    if (code === "") return;
    const answer = ANSWERS[code];
    answerText.textContent = answer ? answer.text : "No card with this number";
    answerExtra.textContent = answer?.extra ?? "";
    code = "";
    refresh();
  });
}

async function init() {
  await Promise.all([loadPage("rules"), loadPage("answers")]); // charge les 2 pages
  setupTabs();
  setupKeypad(); // doit venir APRÈS le chargement : les touches viennent de answers.html
  showTab("answers");
}

init();
