// Tab switching
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

// Stay type switching
document.querySelectorAll(".stay").forEach(stay => {
  stay.addEventListener("click", () => {
    document.querySelectorAll(".stay").forEach(s => s.classList.remove("active"));
    stay.classList.add("active");
  });
});

// Search action
document.getElementById("searchForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("🔍 Searching available options...");
});
document.querySelector(".search-btn").addEventListener("click", function () {

  const destination = document.querySelector("input").value;

  if (!destination) {
    alert("Please enter destination");
    return;
  }

  const results = [
    { name: "Hotel Sunrise", price: "₹2,500 / night" },
    { name: "Hotel Paradise", price: "₹3,200 / night" },
    { name: "Luxury Stay", price: "₹5,000 / night" }
  ];

  const resultList = document.getElementById("resultList");
  resultList.innerHTML = "";

  results.forEach(r => {
    resultList.innerHTML += `
      <div class="result-card">
        <div>
          <h3>${r.name}</h3>
          <p>${destination}</p>
          <strong>${r.price}</strong>
        </div>
        <button>Book</button>
      </div>
    `;
  });

  document.getElementById("results").style.display = "block";
});
document.querySelector(".see-more").addEventListener("click", function() {
  alert("More properties coming soon!");
});
// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

// Handle booking button clicks
document.getElementById("resultList").addEventListener("click", function (e) {
  if (e.target.tagName === "BUTTON") {
    const hotelName = e.target.parentElement.querySelector("h3").innerText;
    alert(`Proceeding to book: ${hotelName}`);
  }
});
// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Sticky header on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
// Newsletter subscription handling
const newsletterForm = document.querySelector(".newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector("input[type='email']");
    if (emailInput.value) {
      alert(`Thank you for subscribing with: ${emailInput.value}`);
      emailInput.value = "";
    }
  });
}

// Animation on scroll for result cards
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Function to observe new results
function observeResults() {
  document.querySelectorAll(".result-card").forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "all 0.5s ease-out";
    observer.observe(card);
  });
}
 