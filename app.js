const VEHICLES = [
  {
    id: "taycan-4s",
    name: "Porsche Taycan 4S",
    year: 2024,
    category: "electric",
    categoryLabel: "Electric",
    image: "assets/images/car-taycan.jpg",
    buyPrice: 94500,
    rentDaily: 245,
    mileage: "4,200 mi",
    powertrain: "Dual-Motor Electric",
    acceleration: "3.8s (0–60 mph)",
    rangeOrOutput: "280 mi range",
    drivetrain: "All-Wheel Drive",
    seats: "4 Seats",
    description:
      "Dolomite silver-grey exterior with calm slate leather cabin. Inspected battery state of health at 99% and ready for immediate handover."
  },
  {
    id: "911-carrera",
    name: "Porsche 911 Carrera",
    year: 2023,
    category: "sports",
    categoryLabel: "Sports",
    image: "assets/images/car-911.jpg",
    buyPrice: 116800,
    rentDaily: 310,
    mileage: "6,850 mi",
    powertrain: "3.0L Twin-Turbo Flat-6",
    acceleration: "4.0s (0–60 mph)",
    rangeOrOutput: "379 hp",
    drivetrain: "Rear-Wheel Drive",
    seats: "2+2 Coupe",
    description:
      "Finished in warm chalk cream with minimal truffle-brown upholstery. Full documented studio service history and ceramic paint protection."
  },
  {
    id: "xc60-recharge",
    name: "Volvo XC60 Recharge",
    year: 2024,
    category: "suv",
    categoryLabel: "SUV",
    image: "assets/images/car-xc60.jpg",
    buyPrice: 58900,
    rentDaily: 145,
    mileage: "5,100 mi",
    powertrain: "Plug-In Hybrid",
    acceleration: "4.5s (0–60 mph)",
    rangeOrOutput: "455 hp · 35 mi EV",
    drivetrain: "All-Wheel Drive",
    seats: "5 Seats",
    description:
      "Pebble-grey Scandinavian tourer featuring wool-blend tailored seating, acoustic laminated glass, and Pilot Assist highway touring."
  },
  {
    id: "range-rover-velar",
    name: "Range Rover Velar",
    year: 2024,
    category: "suv",
    categoryLabel: "SUV",
    image: "assets/images/car-velar.jpg",
    buyPrice: 69400,
    rentDaily: 185,
    mileage: "3,900 mi",
    powertrain: "3.0L Mild Hybrid",
    acceleration: "5.2s (0–60 mph)",
    rangeOrOutput: "395 hp",
    drivetrain: "All-Wheel Drive",
    seats: "5 Seats",
    description:
      "Champagne-silver silhouette with flush door handles, electronic air suspension, and a serene quiet-cabin acoustic package."
  },
  {
    id: "polestar-2",
    name: "Polestar 2 Long Range",
    year: 2024,
    category: "electric",
    categoryLabel: "Electric",
    image: "assets/images/car-polestar.jpg",
    buyPrice: 49800,
    rentDaily: 125,
    mileage: "2,740 mi",
    powertrain: "Dual-Motor Electric",
    acceleration: "4.2s (0–60 mph)",
    rangeOrOutput: "320 mi range",
    drivetrain: "All-Wheel Drive",
    seats: "5 Seats",
    description:
      "Matte magnesium finish with minimalist zinc textile interior, panoramic glass roof, and native Google automotive navigation."
  },
  {
    id: "bmw-i4",
    name: "BMW i4 eDrive40",
    year: 2024,
    category: "sedan",
    categoryLabel: "Sedan",
    image: "assets/images/car-bmwi4.jpg",
    buyPrice: 55200,
    rentDaily: 138,
    mileage: "3,450 mi",
    powertrain: "Single-Motor Electric",
    acceleration: "5.4s (0–60 mph)",
    rangeOrOutput: "301 mi range",
    drivetrain: "Rear-Wheel Drive",
    seats: "5 Seats",
    description:
      "Satin warm-white Gran Coupe with balanced grand-touring suspension, liftback cargo versatility, and fast DC charging."
  }
];

const VIDEO_ORDER = [
  "taycan-4s",
  "911-carrera",
  "xc60-recharge",
  "range-rover-velar",
  "polestar-2",
  "bmw-i4"
];

const state = {
  mode: "all", // 'all' | 'buy' | 'rent'
  category: "all",
  sort: "featured",
  activeVehicle: null,
  activeTab: "rent"
};

const fleetGrid = document.getElementById("fleetGrid");
const modeButtons = document.querySelectorAll(".mode-btn");
const categoryPills = document.querySelectorAll(".pill");
const sortSelect = document.getElementById("sortSelect");
const heroRentJump = document.getElementById("heroRentJump");

// Video elements
const showcaseVideo = document.getElementById("showcaseVideo");
const videoToggle = document.getElementById("videoToggle");
const toggleIcon = document.getElementById("toggleIcon");
const videoProgress = document.getElementById("videoProgress");
const videoCaption = document.getElementById("videoCaption");
const videoCarName = document.getElementById("videoCarName");
const videoCarMeta = document.getElementById("videoCarMeta");

// Modal elements
const carModal = document.getElementById("carModal");
const modalClose = document.getElementById("modalClose");
const modalCarImg = document.getElementById("modalCarImg");
const modalSpecs = document.getElementById("modalSpecs");
const modalCarYearCat = document.getElementById("modalCarYearCat");
const modalCarTitle = document.getElementById("modalCarTitle");
const modalCarDesc = document.getElementById("modalCarDesc");
const tabButtons = document.querySelectorAll(".tab-btn");
const rentForm = document.getElementById("rentForm");
const buyForm = document.getElementById("buyForm");
const bookingConfirmation = document.getElementById("bookingConfirmation");
const confirmHeading = document.getElementById("confirmHeading");
const confirmDetails = document.getElementById("confirmDetails");
const confirmDone = document.getElementById("confirmDone");

// Rental inputs
const modalRentRate = document.getElementById("modalRentRate");
const rentStart = document.getElementById("rentStart");
const rentEnd = document.getElementById("rentEnd");
const rentHandover = document.getElementById("rentHandover");
const rentSummaryLabel = document.getElementById("rentSummaryLabel");
const rentTotalPrice = document.getElementById("rentTotalPrice");

// Purchase inputs
const modalBuyPrice = document.getElementById("modalBuyPrice");
const downPaymentSlider = document.getElementById("downPaymentSlider");
const downPaymentValue = document.getElementById("downPaymentValue");
const monthlyEstimate = document.getElementById("monthlyEstimate");

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
}

function getFilteredVehicles() {
  let list = VEHICLES.filter(
    (v) => state.category === "all" || v.category === state.category
  );

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) =>
      state.mode === "rent" ? a.rentDaily - b.rentDaily : a.buyPrice - b.buyPrice
    );
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) =>
      state.mode === "rent" ? b.rentDaily - a.rentDaily : b.buyPrice - a.buyPrice
    );
  }

  return list;
}

function renderFleet() {
  const list = getFilteredVehicles();
  fleetGrid.innerHTML = "";

  list.forEach((car, index) => {
    const card = document.createElement("article");
    card.className = "car-card reveal is-visible";
    card.style.transitionDelay = `${index * 45}ms`;
    card.tabIndex = 0;

    let priceHTML = "";
    let actionText = "Buy or rent";

    if (state.mode === "buy") {
      priceHTML = `
        <span class="price-primary">${formatCurrency(car.buyPrice)}</span>
        <span class="price-secondary">Or ${formatCurrency(car.rentDaily)} / day</span>
      `;
      actionText = "View purchase";
    } else if (state.mode === "rent") {
      priceHTML = `
        <span class="price-primary">${formatCurrency(car.rentDaily)} / day</span>
        <span class="price-secondary">Buy for ${formatCurrency(car.buyPrice)}</span>
      `;
      actionText = "Reserve days";
    } else {
      priceHTML = `
        <span class="price-primary">${formatCurrency(car.buyPrice)}</span>
        <span class="price-secondary">Rent ${formatCurrency(car.rentDaily)} / day</span>
      `;
    }

    card.innerHTML = `
      <div class="car-media">
        <img src="${car.image}" alt="${car.year} ${car.name}" loading="lazy" />
      </div>
      <div class="car-body">
        <div class="car-meta-top">
          <span>${car.year} · ${car.mileage}</span>
          <span class="car-badge">${car.categoryLabel}</span>
        </div>
        <h3 class="car-title">${car.name}</h3>
        <p class="car-specs-line">${car.powertrain} · ${car.rangeOrOutput} · ${car.drivetrain}</p>
        <div class="car-footer">
          <div class="price-stack">${priceHTML}</div>
          <button type="button" class="card-action">${actionText}</button>
        </div>
      </div>
    `;

    card.addEventListener("click", () => openModal(car));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(car);
      }
    });

    fleetGrid.appendChild(card);
  });
}

function setMode(nextMode) {
  state.mode = nextMode;
  modeButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.mode === nextMode);
  });
  renderFleet();
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => setMode(btn.dataset.mode));
});

categoryPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    state.category = pill.dataset.category;
    categoryPills.forEach((p) => p.classList.toggle("is-active", p === pill));
    renderFleet();
  });
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  renderFleet();
});

heroRentJump.addEventListener("click", () => {
  setMode("rent");
  document.getElementById("fleet").scrollIntoView({ behavior: "smooth" });
});

// Video Showcase Controls & Synced Captions
let lastChapterIdx = -1;

function updateVideoOverlay() {
  if (!showcaseVideo || !showcaseVideo.duration) return;
  const current = showcaseVideo.currentTime;
  const duration = showcaseVideo.duration;
  const pct = Math.min(100, (current / duration) * 100);
  videoProgress.style.width = `${pct}%`;

  const chapterIdx = Math.min(
    VIDEO_ORDER.length - 1,
    Math.floor((current / duration) * VIDEO_ORDER.length)
  );

  if (chapterIdx !== lastChapterIdx) {
    lastChapterIdx = chapterIdx;
    const car = VEHICLES.find((v) => v.id === VIDEO_ORDER[chapterIdx]);
    if (car) {
      videoCaption.classList.add("is-fading");
      setTimeout(() => {
        videoCarName.textContent = car.name;
        videoCarMeta.textContent = `${formatCurrency(car.buyPrice)} · ${formatCurrency(car.rentDaily)} / day`;
        videoCaption.classList.remove("is-fading");
      }, 180);
    }
  }
}

if (showcaseVideo) {
  showcaseVideo.addEventListener("timeupdate", updateVideoOverlay);

  videoToggle.addEventListener("click", () => {
    if (showcaseVideo.paused) {
      showcaseVideo.play();
      toggleIcon.textContent = "Pause";
      videoToggle.setAttribute("aria-label", "Pause showcase video");
    } else {
      showcaseVideo.pause();
      toggleIcon.textContent = "Play";
      videoToggle.setAttribute("aria-label", "Play showcase video");
    }
  });
}

// Modal Logic
function toInputDate(dateObj) {
  return dateObj.toISOString().split("T")[0];
}

function setDefaultDates() {
  const start = new Date();
  start.setDate(start.getDate() + 1);
  const end = new Date(start);
  end.setDate(end.getDate() + 3);
  rentStart.value = toInputDate(start);
  rentEnd.value = toInputDate(end);
  rentStart.min = toInputDate(new Date());
  rentEnd.min = toInputDate(start);
}

function updateRentalCalculation() {
  if (!state.activeVehicle) return;
  const start = new Date(rentStart.value);
  const end = new Date(rentEnd.value);
  const diffDays = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
  const deliveryFee = Number(rentHandover.value || 0);
  const total = diffDays * state.activeVehicle.rentDaily + deliveryFee;

  rentSummaryLabel.textContent = `${diffDays} day${diffDays > 1 ? "s" : ""}${deliveryFee ? " + delivery" : ""}`;
  rentTotalPrice.textContent = formatCurrency(total);
}

function updatePurchaseCalculation() {
  if (!state.activeVehicle) return;
  const price = state.activeVehicle.buyPrice;
  const pct = Number(downPaymentSlider.value);
  const down = Math.round((price * pct) / 100);
  const principal = price - down;
  const monthlyRate = 0.049 / 12;
  const months = 60;
  const monthly = Math.round(
    (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months))
  );

  downPaymentValue.textContent = `${pct}% (${formatCurrency(down)})`;
  monthlyEstimate.textContent = `${formatCurrency(monthly)} / mo`;
}

function switchModalTab(tab) {
  state.activeTab = tab;
  tabButtons.forEach((btn) => {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  bookingConfirmation.classList.add("is-hidden");
  rentForm.classList.toggle("is-hidden", tab !== "rent");
  buyForm.classList.toggle("is-hidden", tab !== "buy");
}

function openModal(car) {
  state.activeVehicle = car;
  modalCarImg.src = car.image;
  modalCarImg.alt = `${car.year} ${car.name}`;
  modalCarYearCat.textContent = `${car.year} · ${car.categoryLabel}`;
  modalCarTitle.textContent = car.name;
  modalCarDesc.textContent = car.description;

  modalSpecs.innerHTML = `
    <div class="spec-item"><span>Powertrain</span><strong>${car.powertrain}</strong></div>
    <div class="spec-item"><span>Output / Range</span><strong>${car.rangeOrOutput}</strong></div>
    <div class="spec-item"><span>0–60 mph</span><strong>${car.acceleration}</strong></div>
    <div class="spec-item"><span>Mileage</span><strong>${car.mileage}</strong></div>
    <div class="spec-item"><span>Drivetrain</span><strong>${car.drivetrain}</strong></div>
    <div class="spec-item"><span>Cabin</span><strong>${car.seats}</strong></div>
  `;

  modalRentRate.textContent = `${formatCurrency(car.rentDaily)} / day`;
  modalBuyPrice.textContent = formatCurrency(car.buyPrice);

  setDefaultDates();
  updateRentalCalculation();
  updatePurchaseCalculation();

  const initialTab = state.mode === "buy" ? "buy" : "rent";
  switchModalTab(initialTab);

  carModal.classList.add("is-open");
  carModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  carModal.classList.remove("is-open");
  carModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchModalTab(btn.dataset.tab));
});

rentStart.addEventListener("change", () => {
  if (rentEnd.value <= rentStart.value) {
    const next = new Date(rentStart.value);
    next.setDate(next.getDate() + 1);
    rentEnd.value = toInputDate(next);
  }
  rentEnd.min = rentStart.value;
  updateRentalCalculation();
});

rentEnd.addEventListener("change", updateRentalCalculation);
rentHandover.addEventListener("change", updateRentalCalculation);
downPaymentSlider.addEventListener("input", updatePurchaseCalculation);

function showConfirmation(heading, details) {
  rentForm.classList.add("is-hidden");
  buyForm.classList.add("is-hidden");
  confirmHeading.textContent = heading;
  confirmDetails.textContent = details;
  bookingConfirmation.classList.remove("is-hidden");
}

rentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("rentName").value.trim();
  const ref = `SR-${Math.floor(1000 + Math.random() * 9000)}`;
  showConfirmation(
    `Rental reserved for ${state.activeVehicle.name}`,
    `Thank you, ${name}. Reservation ${ref} (${rentStart.value} to ${rentEnd.value}, total ${rentTotalPrice.textContent}) has been held. Our concierge will send handover details shortly.`
  );
  rentForm.reset();
});

buyForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("buyName").value.trim();
  const ref = `SB-${Math.floor(1000 + Math.random() * 9000)}`;
  showConfirmation(
    `Purchase hold placed on ${state.activeVehicle.name}`,
    `Thank you, ${name}. Inquiry ${ref} at ${formatCurrency(state.activeVehicle.buyPrice)} has been registered. A studio specialist will share the inspection dossier today.`
  );
  buyForm.reset();
});

confirmDone.addEventListener("click", closeModal);
modalClose.addEventListener("click", closeModal);
carModal.addEventListener("click", (e) => {
  if (e.target === carModal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && carModal.classList.contains("is-open")) {
    closeModal();
  }
});

// Scroll Reveal Observer
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

renderFleet();
