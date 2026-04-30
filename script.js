const input      = document.getElementById("new-item");    // text input
const itemList   = document.getElementById("item-list");   
const banner     = document.getElementById("banner");      // yellow card

const btnAdd      = document.getElementById("btn-add");       // "Add new item on the list"
const btnBannerBg = document.getElementById("btn-banner-bg"); // "Change banner background"
const btnPageBg   = document.getElementById("btn-page-bg");   // "Change page background"


function getAllItems() {
  return itemList.querySelectorAll("li");
}


// Button: Add new to the list
btnAdd.addEventListener("click", function () {

  const text = input.value.trim();

  // Adding Empty Text-Alert User
  if (text === "") {
    alert("Please type something before adding!");
    return;
  }

  const newItem = document.createElement("li");
  newItem.textContent = text;

  // Add it to the bottom of the list
  itemList.appendChild(newItem);

  // Clear the input field and focus it for the next entry
  input.value = "";
  input.focus();
});


// Button: Change banner background 
// Cycles through a set of background colors for the yellow card

const bannerColors = [
  "#fafac8", 
  "#c8e6fa", 
  "#fac8e6", 
  "#c8fad4", 
  "#fad4c8", 
];

let bannerColorIndex = 0; // tracks the current color

btnBannerBg.addEventListener("click", function () {

  // Move to the next color
  bannerColorIndex = (bannerColorIndex + 1) % bannerColors.length;

  // Apply the new background color to the banner card
  banner.style.backgroundColor = bannerColors[bannerColorIndex];
});


// Button: Change page background
// Cycles through a set of background colors for the whole page

const pageColors = [
  "#a9bfcf", 
  "#c8a9cf", 
  "#a9cfb4", 
  "#cfbca9", 
  "#cfcfa9", 
];

let pageColorIndex = 0; // tracks the current color

btnPageBg.addEventListener("click", function () {

  // Move to the next color
  pageColorIndex = (pageColorIndex + 1) % pageColors.length;

  // Apply it to the body
  document.body.style.backgroundColor = pageColors[pageColorIndex];
});
