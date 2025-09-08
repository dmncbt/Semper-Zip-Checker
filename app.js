const greenStates = [
      "91901",
      "91902",
      "91905",
      "91906",
      "91910",
      "91911",
      "91913",
      "91914",
      "91915",
      "91916",
      "91917",
      "91931",
      "91932",
      "91934",
      "91935",
      "91941",
      "91942",
      "91945",
      "91948",
      "91950",
      "91962",
      "91963",
      "91977",
      "91978",
      "91980",
      "92003",
      "92007",
      "92008",
      "92009",
      "92010",
      "92011",
      "92014",
      "92019",
      "92020",
      "92021",
      "92024",
      "92025",
      "92026",
      "92027",
      "92028",
      "92029",
      "92036",
      "92037",
      "92040",
      "92054",
      "92055",
      "92056",
      "92057",
      "92058",
      "92059",
      "92060",
      "92061",
      "92064",
      "92065",
      "92066",
      "92067",
      "92069",
      "92070",
      "92071",
      "92075",
      "92078",
      "92081",
      "92082",
      "92083",
      "92084",
      "92086",
      "92091",
      "92093",
      "92101",
      "92102",
      "92103",
      "92104",
      "92105",
      "92106",
      "92107",
      "92108",
      "92109",
      "92110",
      "92111",
      "92113",
      "92114",
      "92115",
      "92116",
      "92117",
      "92118",
      "92119",
      "92120",
      "92121",
      "92122",
      "92123",
      "92124",
      "92126",
      "92127",
      "92128",
      "92129",
      "92130",
      "92131",
      "92132",
      "92134",
      "92136",
      "92139",
      "92140",
      "92145",
      "92147",
      "92152",
      "92154",
      "92155",
      "92158",
      "92173",
      "92182"
    ];

const resultElement = document.getElementById("result");
const inputField = document.getElementById("state");

// Check State Function
function check() {
  const inputtedState = inputField.value.trim().toUpperCase();

  resultElement.textContent = "Checking...";
  resultElement.className = "mt-6 text-xl font-medium text-gray-600 dark:text-gray-300";

  if (greenStates.includes(inputtedState)) {
    resultElement.textContent = `${inputtedState} is an ACCEPTED ZIP.`;
    resultElement.className = "mt-6 text-xl font-bold text-green-600 dark:text-green-400";
  } else {
    resultElement.textContent = `${inputtedState} is NOT an ACCEPTED ZIP.`;
    resultElement.className = "mt-6 text-xl font-bold text-red-600 dark:text-red-400";
  }

  // Clear input after result
  inputField.value = '';
}

// Toggle Dark Mode
function toggleDarkMode() {
  document.documentElement.classList.toggle('dark');
}
