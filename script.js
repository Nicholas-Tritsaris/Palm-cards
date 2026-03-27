const facts = [
  "Honey never spoils. Archaeologists have found edible honey in 3000-year-old tombs.",
  "Bananas are berries, but strawberries are not.",
  "Octopuses have three hearts and blue blood.",
  "There’s a species of jellyfish that can live forever.",
  "A day on Venus is longer than a year on Venus.",
  "Sea otters hold hands while they sleep to keep from drifting apart.",
  "Sloths can hold their breath longer than dolphins.",
  "A bolt of lightning contains enough energy to toast 100,000 slices of bread."
];

const cardsContainer = document.getElementById('cardsContainer');

// Generate cards dynamically
facts.forEach(fact => {
  const card = document.createElement('div');
  card.classList.add('card');
  card.innerHTML = `
    <div class="card-inner">
      <div class="card-front">Click to reveal a fun fact!</div>
      <div class="card-back">${fact}</div>
    </div>
  `;
  cardsContainer.appendChild(card);
});

// Share prompt for Goodwall
function sharePrompt() {
  alert("🎉 Take a screenshot or record a short video showing your fun fact cards in action! Then share on Goodwall using #MyFirstWebsite.\n\nThis counts toward your GitHub certificate reward!");
}
