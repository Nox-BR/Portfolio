// =========================
// Hamburger Menu
// =========================

const menuToggle = document.getElementById("menuToggle");

const nav = document.getElementById("navbar");

const navLinks = document.querySelectorAll("#navLinks a");


// Open and Close Menu

menuToggle.addEventListener("click", () => {
  
  nav.classList.toggle("active");
  
  const isOpen = nav.classList.contains("active");
  
  menuToggle.innerHTML = isOpen ?
    '<i class="fa-solid fa-xmark"></i>' :
    '<i class="fa-solid fa-bars"></i>';
  
  menuToggle.setAttribute("aria-expanded", isOpen);
  
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "إغلاق القائمة" : "فتح القائمة"
  );
  
});


// Close Menu When Clicking a Link

navLinks.forEach(link => {
  
  link.addEventListener("click", () => {
    
    closeMenu();
    
  });
  
});


// Close Menu When Clicking Outside

document.addEventListener("click", (event) => {
  
  if (!nav.contains(event.target)) {
    
    closeMenu();
    
  }
  
});


// Close Menu With Escape Key

document.addEventListener("keydown", (event) => {
  
  if (event.key === "Escape") {
    
    closeMenu();
    
  }
  
});


// Close Menu Function

function closeMenu() {
  
  nav.classList.remove("active");
  
  menuToggle.innerHTML =
    '<i class="fa-solid fa-bars"></i>';
  
  menuToggle.setAttribute("aria-expanded", "false");
  
  menuToggle.setAttribute("aria-label", "فتح القائمة");
  
}