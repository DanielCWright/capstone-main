const container = document.getElementById("app-container");

function showQuestion() {

container.innerHTML = `
  <p>Do you like axolotls?</p>
  <button id="yes-btn">Yes</button>
  <button id="no-btn">No</button>
  <p id="axolotl-reply"></p>
  <div id="next-area"></div>
`;

const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const reply = document.getElementById("axolotl-reply");
const nextArea = document.getElementById("next-area");

function handleAnswer(likesAxolotls) {
  if (likesAxolotls === true) {
    reply.textContent = "Awesome! Axolotls are the best little water dragons.";
  } else {
    reply.textContent = "That's okay! Maybe their tiny smiles will win you over later.";
  }

  nextArea.innerHTML = `<button id="next-btn">Next</button>`;

  const nextBtn = document.getElementById("next-btn");
  nextBtn.addEventListener("click", showCalculator);
}

yesBtn.addEventListener("click", function () {
  handleAnswer(true);
});

noBtn.addEventListener("click", function () {
  handleAnswer(false);
});
}

function showCalculator() {
  container.innerHTML = `
    <p>How old are you in human years?</p>
    <input type="number" id="age-input" placeholder="Enter your age">
    <button id="calc-btn">Calculate</button>
    <p id="age-result"></p>
    <div id="next-area"></div>
  `;

  const ageInput = document.getElementById("age-input");
  const calcBtn = document.getElementById("calc-btn");
  const ageResult = document.getElementById("age-result");
  const nextArea = document.getElementById("next-area");

  calcBtn.addEventListener("click", function () {
    const age = Number(ageInput.value);

    if (age > 0) {
      const axolotlAge = Math.round(age * 12.88);
      ageResult.textContent = "You are " + axolotlAge + " years old in axolotl years!";
    } else {
      ageResult.textContent = "Please enter a valid age.";
    }

    nextArea.innerHTML = `<button id="next-btn">Next</button>`;

    const nextBtn = document.getElementById("next-btn");
    nextBtn.addEventListener("click", showFunFact);
  });
}

function showFunFact() {
  container.innerHTML = `
    <p>How long can you hold your breath?</p>
    <input type="number" id="breathInput" placeholder="In seconds?">
    <button id="calc-btn">Calculate</button>
    <p id="breathLength"></p>
    <div id="next-area"></div>
  `;

  const breathInput = document.getElementById("breathInput");
  const calcBtn = document.getElementById("calc-btn");
  const breathLength = document.getElementById("breathLength");
  const nextArea = document.getElementById("next-area");

  calcBtn.addEventListener("click", function () {
    const breath = Number(breathInput.value);

    if (breath <= 0) {
      console.log("Trace: Case 1 ran because breath (" + breath + ") is <= 0.");
      breathLength.textContent = "Please enter a valid breath length greater than 0.";
    } else if (breath > 0 && breath < 60) {
      console.log("Trace: Case 2 ran because breath (" + breath + ") is between 1 and 59.");
      const axolotlBreath = Math.round(breath * 37.5);
      breathLength.textContent = "Axolotls are amphibians! If you morphed into a terrestrial salamander, you could hold your breath for " + axolotlBreath + " seconds!";
    } else {
      console.log("Trace: Case 3 ran because breath (" + breath + ") is >= 60.");
      const axolotlBreath = Math.round(breath * 37.5);
      breathLength.textContent = "Impressive lungs! Morphed, you could hold your breath for " + axolotlBreath + " seconds!";
    }
     nextArea.innerHTML = `<button id="next-btn">Next</button>`;

    const nextBtn = document.getElementById("next-btn");
    nextBtn.addEventListener("click", showEnding);
  });
}

function showEnding() {
  container.innerHTML = `
    <p>Aren't axolotls grand?</p>
    <button id="reset-btn">Start Over</button>
  `;

  const resetBtn = document.getElementById("reset-btn");
  resetBtn.addEventListener("click", showQuestion);
}

showQuestion();
