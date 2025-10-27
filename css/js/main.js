// main.js

document.addEventListener("DOMContentLoaded", () => {
  // SCROLL-TO-TOP BUTTON
  const scrollBtn = document.getElementById("scrollTopBtn");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) scrollBtn.style.display = "block";
    else scrollBtn.style.display = "none";
  });
  scrollBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // LIFE.HTML CARD FILTER
  const filterBtns = document.querySelectorAll(".filter-btn");
  const lifeCards = document.querySelectorAll(".life-card");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.type;
      lifeCards.forEach(card => {
        card.style.display = (type === "all" || card.dataset.type === type) ? "block" : "none";
      });
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // CONTACT FORM VALIDATION
  const contactForm = document.getElementById("contactForm");
  if(contactForm){
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      const antispam = document.getElementById("antispam").value;
      if (parseInt(antispam) !== 7) {
        alert("Антиспам: неверный ответ.");
        return;
      }
      contactForm.reset();
      document.getElementById("contactSuccess").classList.remove("d-none");
    });
  }

  // REGISTER FORM VALIDATION
  const registerForm = document.getElementById("registerForm");
  if(registerForm){
    registerForm.addEventListener("submit", e => {
      e.preventDefault();
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirmPassword").value;
      const policy = document.getElementById("policy").checked;

      if(password !== confirmPassword){
        alert("Пароли не совпадают!");
        return;
      }
      if(!policy){
        alert("Вы должны согласиться с политикой конфиденциальности.");
        return;
      }

      registerForm.reset();
      document.getElementById("registerSuccess").classList.remove("d-none");
    });
  }

  // SMOOTH SCROLL FOR ANCHORS
  const anchors = document.querySelectorAll('a[href^="#"]');
  anchors.forEach(anchor => {
    anchor.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if(target){
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});

