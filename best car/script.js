const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const cars = [
  { make: "Toyota", model: "Land Cruiser", type: "suv", detail: "Full-size SUV · All-terrain comfort", image: "photo-1492144534655-ae79c964c9d7" },
  { make: "Mercedes-Benz", model: "GLE", type: "suv", detail: "Luxury SUV · Refined and versatile", image: "photo-1618843479313-40f8afb4b4d8" },
  { make: "Lexus", model: "RX", type: "suv", detail: "Luxury SUV · Comfort for every day", image: "photo-1606664515524-ed2f786a0bd6" },
  { make: "BMW", model: "5 Series", type: "saloon", detail: "Executive saloon · Made for the drive", image: "photo-1555215695-3004980ad54e" },
  { make: "Honda", model: "Accord", type: "saloon", detail: "Modern saloon · A smart daily choice", image: "photo-1552519507-da3b142c6e3d" },
  { make: "Tesla", model: "Model Y", type: "electric", detail: "Electric SUV · A different kind of drive", image: "photo-1560958089-b8a1929cea89" }
];

const carGrid = document.querySelector("#car-grid");

if (carGrid) {
  const searchInput = document.querySelector("#car-search");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const emptyState = document.querySelector("#empty-state");
  let activeFilter = "all";

  function showCars() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const visibleCars = cars.filter((car) => {
      const matchesFilter = activeFilter === "all" || car.type === activeFilter;
      const matchesSearch = `${car.make} ${car.model} ${car.detail}`.toLowerCase().includes(searchTerm);
      return matchesFilter && matchesSearch;
    });

    carGrid.innerHTML = visibleCars.map((car) => `
      <article class="car-card">
        <div class="inventory-photo" style="--car-image: url('https://images.unsplash.com/${car.image}?auto=format&fit=crop&w=900&q=80')">
          <span class="car-badge">Example model</span>
        </div>
        <div class="car-card-body">
          <div class="car-card-meta"><span>${car.make.toUpperCase()}</span><span>${car.type.toUpperCase()}</span></div>
          <h3>${car.model}</h3>
          <p class="inventory-description">${car.detail}</p>
          <div class="car-card-bottom"><span>Price & availability on enquiry</span><a class="round-arrow" href="contact.html?interest=${encodeURIComponent(`${car.make} ${car.model}`)}" aria-label="Ask about ${car.make} ${car.model}">↗</a></div>
        </div>
      </article>
    `).join("");
    emptyState.hidden = visibleCars.length > 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });
      showCars();
    });
  });

  searchInput.addEventListener("input", showCars);
  showCars();
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const interestSelect = document.querySelector("#contact-interest");
  const searchParams = new URLSearchParams(window.location.search);
  const requestedInterest = searchParams.get("interest");
  if (requestedInterest) {
    const customOption = document.createElement("option");
    customOption.value = requestedInterest;
    customOption.textContent = requestedInterest;
    customOption.selected = true;
    interestSelect.append(customOption);
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const subject = `Enquiry from ${formData.get("name")}`;
    const message = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Interested in: ${formData.get("interest") || "Not specified"}`,
      "",
      formData.get("message")
    ].join("\n");
    const mailto = `mailto:ifeanyiezenwa12@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    document.querySelector("#form-note").textContent = "Your email app should open with your enquiry. If it does not, call us on 0903 995 4141.";
    window.location.href = mailto;
  });
}
