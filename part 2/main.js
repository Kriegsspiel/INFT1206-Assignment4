/*
    Name: Olivier J.R Blot-Fouche
    File: main.js
    Date: 07 December 2026
    Implements image selection and darkening and lightening functionality.
*/
const displayedImage = document.querySelector(".displayed-img");
const thumbBar = document.querySelector(".thumb-bar");

const btn = document.querySelector("button");
const overlay = document.querySelector(".overlay");

// Create a data object
const images = [
    {filename: "pic1.jpg", alt: "Closeup of a human eye"},
    {filename: "pic2.jpg", alt: "Rock that looks like a wave"},
    {filename: "pic3.jpg", alt: "Purple and white pansies"},
    {filename: "pic4.jpg", alt: "Section of wall from a pharaoh's tomb"},
    {filename: "pic5.jpg", alt: "Large moth on a leaf"}
];
// Add the images to the thumbnail bar

const baseURL = "images/";

for (let i = 1; i <= images.length; i++) {
  const image = images[i - 1];

  const newImage = document.createElement("img");

  newImage.src = `${baseURL}${image.filename}`;
  newImage.alt = image.alt;
  newImage.tabIndex = 0;

  thumbBar.appendChild(newImage);
  newImage.addEventListener("click", updateDisplayedImage);
}
// Update the displayed image

function updateDisplayedImage(e) {
  displayedImage.src = e.target.src;
  displayedImage.alt = e.target.alt;
}
// Wire up the Darken/Lighten button
btn.addEventListener("click", function () {
  const btnClass = btn.getAttribute("class");

  if (btnClass === "dark") {
    btn.setAttribute("class", "light");
    btn.textContent = "Lighten";
    overlay.style.backgroundColor = "rgba(0,0,0,0.5)";
  } else {
    btn.setAttribute("class", "dark");
    btn.textContent = "Darken";
    overlay.style.backgroundColor = "rgba(0,0,0,0)";
  }
  });