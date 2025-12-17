
// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
    // اختياري: ممكن تضيف تأثير على Nav Links مباشرة
    navLinks.classList.toggle("active");
  });
}


// ===== Back to Top Button =====
let backToTop = document.getElementById("backToTop");
if(backToTop){
  window.addEventListener("scroll", () => {
    if(window.scrollY > 300){
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }
  });

  backToTop.addEventListener("click", e => {
    e.preventDefault();
    window.scrollTo({top: 0, behavior: "smooth"});
  });
}

// ===== Explore Collection Button =====
const exploreBtn = document.querySelector(".btn-primary");
if(exploreBtn){
  exploreBtn.addEventListener("click", e => {
    e.preventDefault();
    const productsSection = document.getElementById("products");
    if(productsSection){
      productsSection.scrollIntoView({behavior: "smooth"});
    }
  });
}

// ===== Add to Cart Buttons =====
const addButtons = document.querySelectorAll(".btn-add");
addButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    showToast("تم إضافة المنتج إلى السلة بنجاح!");
    // تحديث عدد المنتجات في السلة (اختياري)
    const cartCount = document.getElementById("cart-count");
    if(cartCount){
      cartCount.textContent = parseInt(cartCount.textContent) + 1;
    }
  });
});

// ===== Subscribe Button =====
const newsletterForm = document.querySelector(".newsletter form");
if(newsletterForm){
  newsletterForm.addEventListener("submit", e => {
    e.preventDefault();
    showToast("تم الاشتراك بنجاح!");
    newsletterForm.reset();
  });
}

// ===== Toast Notification =====
function showToast(message){
  const toast = document.getElementById("toast");
  if(!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}
