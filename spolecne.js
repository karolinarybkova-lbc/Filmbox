
// 1. Funkce pro přepínání menu
const changeHamburger = () => {
  const navbarElement = document.querySelector("#menu-polozky");
  navbarElement.classList.toggle("show");

  // bonus: přepínání ikonky
  const icon = document.querySelector("#menu-tlacitko i");
  if (navbarElement.classList.contains("show")) {
    icon.className = "fas fa-xmark";
  } else {
    icon.className = "fas fa-bars";
  }
};

// 2. Najít prvek menu-tlacitko
const hamburger = document.querySelector("#menu-tlacitko");

// 3. Přidat posluchač událostí
hamburger.addEventListener("click", changeHamburger);


