const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

// Mobile menu open/close
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Mobile menu link click par close ho jayega
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Footer mein current year show karna
document.querySelector("#year").textContent = new Date().getFullYear();

// Demo contact form: backend/email service ke baghair message send nahi hota
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const contact = formData.get("contact").trim();
  const message = formData.get("message").trim();

  if (!name || !contact || !message) {
    formMessage.textContent = "براہِ کرم تمام خانے پُر کریں۔";
    return;
  }

  formMessage.textContent =
    "شکریہ! فارم درست ہے۔ پیغام بھیجنے کے لیے بعد میں مدرسے کا ای میل یا بیک اینڈ منسلک کرنا ہوگا۔";
  contactForm.reset();
});
