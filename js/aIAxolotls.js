//↓↓ throwing things into a bin to scrounge through later
const axolotls = [ 
  { id: 1, name: "Forest Head", description: "3D, Weird, Spliced", color: "White and Red", image: "../assets/images/axolotlForestHead.jpg", alt: "A.I. Axolotl with branch like protrusions on its head." },
  { id: 2, name: "Pinky", description: "3D, Realistic, Illuminated, Spliced", color: "Pink", image: "../assets/images/axolotlPinkAI.jpg", alt: "A.I. Axolotl that is very pink and half snake." },
  { id: 3, name: "Capuchin", description: "Realistic, Normal, Spliced", color: "White and Brown", image: "../assets/images/axolotlCapuchinAI.jpg", alt: "A.I. Axolotl that looks realistic with markings similar to a capuchin monkey." }
]; 
//  ↓↓grabs the elements from the html. ↑↑ my master array
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const axolotlsList = document.getElementById("axolotls-list");
const resultStatus = document.getElementById("result-status");
const axolotlsImages = document.getElementById("axolotls-images");
// ↓↓ One Ring to find them....
function findAxolotls(items1, query) {
//  ↓↓ cleans input: trims spaces & converts to lowercases for case-homogenization.
  const normalizedQuery = query.trim().toLowerCase();
// ↓ empty bucket to catch winning axolotls.
  const matches = [];
// ↓ checks each axolotl1 in deck items1 one by one.
  for (const axolotl1 of items1) {
// ↓ temporarily lowercases all 4 keys' values; if any contain normalizedQuery... homogenization!
    if (axolotl1.name.toLowerCase().includes(normalizedQuery) ||
        axolotl1.description.toLowerCase().includes(normalizedQuery) ||
        axolotl1.color.toLowerCase().includes(normalizedQuery) ||
        axolotl1.alt.toLowerCase().includes(normalizedQuery)) {
// ↓ ...tosses that winner into the matches bucket.
      matches.push(axolotl1);
    }
  }
// ↓↓yeets matches back to become matched
  return matches;
}
// ↓↓ One Ring to rule them all, One Ring to find them, One Ring to bring items2 all, and in the dark curly braces... bind them.
function renderAxolotls(items2) {
  axolotlsList.replaceChildren();
//  ↑↓↑↓ refreshes ↑list & ↓card, so no stacking.
  axolotlsImages.replaceChildren();
// ↓↓ deals axolotl2 cards from deck items2 for fancification.
  for(const axolotl2 of items2) {
    const listItem = document.createElement("li");
//  ↑↓↑↓ creates a list item for each axolotl2 object and pins keys' values to the <li>s
    listItem.textContent = `${axolotl2.name} - ${axolotl2.description} - ${axolotl2.color}`;
    axolotlsList.append(listItem);
//    ↑↑ yeets the list items to the axolotlsList ul, the html element.
    const card = document.createElement("div");
    const img = document.createElement("img");  
    const txt = document.createElement("p");
//  ↑↑↑↑↑ varaibles for the pretty pretty pictures.
    img.src = axolotl2.image;
//     ↑↓↑↓ src and alt keys' values are pinned to axolotl2. 
    img.alt = axolotl2.alt;   
    txt.textContent = `${axolotl2.name} - ${axolotl2.description} - ${axolotl2.color}`;
//      ↓↓ adds img and txt to the card.
    card.append(img, txt);
    axolotlsImages.append(card);
//     ↑↑ yeets the cards to the axolotlsImages div.
  }  
// dynamic boolean mini if else !FINE! yes, (editor got→for pluralization←demanding). ternary! woot.
  resultStatus.textContent = `${items2.length} axolotl${items2.length !== 1 ? "s" : ""} found.`;
}
// ↓ gives "submit" a purpose.
function searchSubmit(event) {
  event.preventDefault();
// ↑lets us see the results because submit button says "these are not the results you were looking for" by default.
// ↓strings the field → sends it and my master array →|→ findAxolotls to populate matches = []
  const matched = findAxolotls(axolotls, searchInput.value);
// ↓sends another new variable to renderAxolotls.
  renderAxolotls(matched);
}
// ↓leashes the submit button to the searchSubmit function.
searchForm.addEventListener("submit", searchSubmit);
// ↓gives renderAxolotls the whole array on page load.
renderAxolotls(axolotls);
