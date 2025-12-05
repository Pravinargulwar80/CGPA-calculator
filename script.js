// Grade Mapping
const gradePoints = {
  'A+': 10,
  'A': 9,
  'B+': 8,
  'B': 7,
  'C+': 6,
  'C': 5,
  'D': 4,
  'F': 0
};

const subjectsDiv = document.getElementById("subjects");
const addBtn = document.getElementById("addBtn");
const calcBtn = document.getElementById("calcBtn");
const resultDiv = document.getElementById("result");
const themeBtn = document.getElementById("themeBtn");

// -------------------------
// ADD SUBJECT ROW
// -------------------------
function addSubject(grade = "A", credit = "") {
  let row = document.createElement("div");
  row.classList.add("subject");

  row.innerHTML = `
      <select class="grade">
        <option value="A+" ${grade === "A+" ? "selected" : ""}>A+</option>
        <option value="A" ${grade === "A" ? "selected" : ""}>A</option>
        <option value="B+" ${grade === "B+" ? "selected" : ""}>B+</option>
        <option value="B" ${grade === "B" ? "selected" : ""}>B</option>
        <option value="C+" ${grade === "C+" ? "selected" : ""}>C+</option>
        <option value="C" ${grade === "C" ? "selected" : ""}>C</option>
        <option value="D" ${grade === "D" ? "selected" : ""}>D</option>
        <option value="F" ${grade === "F" ? "selected" : ""}>F</option>
      </select>

      <input type="number" class="credit" placeholder="Credits" min="0" value="${credit}" />

      <button class="deleteBtn">X</button>
  `;

  // DELETE BUTTON FUNCTION
  row.querySelector(".deleteBtn").addEventListener("click", () => {
    row.remove();
    saveData();
  });

  subjectsDiv.appendChild(row);
}

addBtn.addEventListener("click", () => {
  addSubject();
  saveData();
});

// -------------------------
// CALCULATE CGPA
// -------------------------
calcBtn.addEventListener("click", () => {
  let grades = document.querySelectorAll('.grade');
  let credits = document.querySelectorAll('.credit');

  let totalPoints = 0;
  let totalCredits = 0;

  for (let i = 0; i < grades.length; i++) {
    let g = grades[i].value;
    let c = parseFloat(credits[i].value);

    if (!isNaN(c) && c > 0) {
      totalCredits += c;
      totalPoints += gradePoints[g] * c;
    }
  }

  if (totalCredits === 0) {
    resultDiv.innerHTML = "Enter valid credits!";
  } else {
    let cgpa = totalPoints / totalCredits;
    resultDiv.innerHTML = `SGPA: ${cgpa.toFixed(2)}`;
  }

  saveData();
});

// -------------------------
// THEME SWITCHING
// -------------------------
function applyTheme(mode) {
  if (mode === "light") {
    document.body.classList.add("light");
  } else {
    document.body.classList.remove("light");
  }
}

themeBtn.addEventListener("click", () => {
  let current = document.body.classList.contains("light") ? "light" : "dark";
  let next = current === "light" ? "dark" : "light";

  applyTheme(next);
  localStorage.setItem("theme", next);
});

// -------------------------
// LOCAL STORAGE SAVE/LOAD
// -------------------------
function saveData() {
  let grades = document.querySelectorAll('.grade');
  let credits = document.querySelectorAll('.credit');

  let data = [];
  for (let i = 0; i < grades.length; i++) {
    data.push({ grade: grades[i].value, credit: credits[i].value });
  }

  localStorage.setItem("subjects", JSON.stringify(data));
  localStorage.setItem("result", resultDiv.innerHTML);
}

function loadData() {
  let stored = localStorage.getItem("subjects");
  let theme = localStorage.getItem("theme");
  let result = localStorage.getItem("result");

  if (theme) applyTheme(theme);

  if (stored) {
    let subjects = JSON.parse(stored);
    subjects.forEach(s => addSubject(s.grade, s.credit));
  }

  if (result) resultDiv.innerHTML = result;
}

window.onload = loadData;
