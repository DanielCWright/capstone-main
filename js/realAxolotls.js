const axolotls = [ 
  { id: 1, name: "On The Rocks", description: "Profile, Well Lit, Underwater, Indeterminable", color: "Pink, Gray", image: "../assets/images/axolotl.jpg", alt: "Real Axolotl, full body, profile view." },
  { id: 2, name: "Flathead", description: "Three Quarter, Well Lit, Underwater, Aquarium", color: "Pink, Bright", image: "../assets/images/axolotl2.jpg", alt: "Real Axolotl, with a flatter head, three quarter view." },
  { id: 3, name: "Tadpole", description: "Front Facing, Poorly Lit, Underwater, Aquarium", color: "Pink, Green", image: "../assets/images/axolotl3.jpg", alt: "Real Axolotl, large head, front facing view." }
]; 

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const axolotlsList = document.getElementById("axolotls-list");
const resultStatus = document.getElementById("result-status");
const axolotlsImages = document.getElementById("axolotls-images");

function findAxolotls(items1, query) {

  const normalizedQuery = query.trim().toLowerCase();

  const matches = [];

  for (const axolotl1 of items1) {

    if (axolotl1.name.toLowerCase().includes(normalizedQuery) ||
        axolotl1.description.toLowerCase().includes(normalizedQuery) ||
        axolotl1.color.toLowerCase().includes(normalizedQuery) ||
        axolotl1.alt.toLowerCase().includes(normalizedQuery)) {

      matches.push(axolotl1);
    }
  }

  return matches;
}

function renderAxolotls(items2) {
  axolotlsList.replaceChildren();

  axolotlsImages.replaceChildren();

  for(const axolotl2 of items2) {
    const listItem = document.createElement("li");

    listItem.textContent = `${axolotl2.name} - ${axolotl2.description} - ${axolotl2.color}`;
    axolotlsList.append(listItem);

    const card = document.createElement("div");
    const img = document.createElement("img");  
    const txt = document.createElement("p");

    img.src = axolotl2.image;

    img.alt = axolotl2.alt;   
    txt.textContent = `${axolotl2.name} - ${axolotl2.description} - ${axolotl2.color}`;

    card.append(img, txt);
    axolotlsImages.append(card);

  }  

  resultStatus.textContent = `${items2.length} axolotl${items2.length !== 1 ? "s" : ""} found.`;
}

function searchSubmit(event) {
  event.preventDefault();


  const matched = findAxolotls(axolotls, searchInput.value);

  renderAxolotls(matched);
}

searchForm.addEventListener("submit", searchSubmit);

renderAxolotls(axolotls);

