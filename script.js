let scorJucator = 0;
let scorCalculator = 0;
const scorMaxim = 5;

function joaca(alegereJucator) {
  
  let optiuni = ["Piatra", "Hartie", "Foarfeca"];
  let alegereCalculator = optiuni[Math.floor(Math.random() * 3)];

  let rezultat = "";

  if (alegereJucator === alegereCalculator) {
    rezultat = "Egalitate!";
  } else if (
    (alegereJucator === "Piatra" && alegereCalculator === "Foarfeca") ||
    (alegereJucator === "Hartie" && alegereCalculator === "Piatra") ||
    (alegereJucator === "Foarfeca" && alegereCalculator === "Hartie")
  ) {
    rezultat = "Ai câștigat runda!";
    scorJucator++;
  } else {
    rezultat = "Calculatorul a câștigat runda!";
    scorCalculator++;
  }

  document.getElementById("scorJucator").textContent = scorJucator;
  document.getElementById("scorCalculator").textContent = scorCalculator;

  document.getElementById("mesajRunda").textContent =
    "Tu ai ales: " + alegereJucator +
    "......Calculatorul a ales: " + alegereCalculator +
    " =>>> " + rezultat;


  if (scorJucator === scorMaxim) {
    alert("🎉 Ai câștigat jocul!");
    scorJucator = 0;
    scorCalculator = 0;
    document.getElementById("scorJucator").textContent = 0;
    document.getElementById("scorCalculator").textContent = 0;
    document.getElementById("mesajRunda").textContent = "";
  } else if (scorCalculator === scorMaxim) {
    alert("😢 Calculatorul a câștigat jocul!");
    scorJucator = 0;
    scorCalculator = 0;
    document.getElementById("scorJucator").textContent = 0;
    document.getElementById("scorCalculator").textContent = 0;
    document.getElementById("mesajRunda").textContent = "";
  }
}

