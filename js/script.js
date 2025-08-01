// togle class active
const navbarNav = document.querySelector(".navbar-nav");
// ketika hamburger-menu di Klik
document.querySelector("#hamburger-menu").onclik = () => {
  navbarNav.classList.toggle("active");
};

//Klik diluar Side-bar untuk menghilangkan Hamburger-menu navbar-nav
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("clik", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});
