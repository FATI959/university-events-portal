/* ==========================================================================
   LOGIQUE INTERACTIVE DU PORTAIL (js/main.js)
   --------------------------------------------------------------------------
   Ce fichier rend la page vivante grâce au DOM (Document Object Model) :
   1. Affichage automatique des cartes d'événements
   2. Recherche en temps réel et filtres par catégorie
   3. Ouverture / fermeture de la fenêtre modale de détails
   4. Sauvegarde locale des événements favoris ("Save My Seat")
   5. Menu de navigation mobile (hamburger)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------------------------------------
  // 1. SÉLECTION DES ÉLÉMENTS HTML (DOM)
  // ------------------------------------------------------------------------
  const eventsGrid = document.getElementById("events-grid");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const footerCategoryLinks = document.querySelectorAll("[data-footer-category]");
  const resultsCount = document.getElementById("results-count");
  const emptyState = document.getElementById("empty-state");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const statTotalEvents = document.getElementById("stat-total-events");
  const currentYearEl = document.getElementById("current-year");

  // Éléments de la navigation mobile
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".primary-nav a");

  // Éléments de la fenêtre modale
  const modal = document.getElementById("event-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalCloseSecondary = document.getElementById("modal-close-secondary");
  const modalImage = document.getElementById("modal-image");
  const modalCategory = document.getElementById("modal-category");
  const modalFormat = document.getElementById("modal-format");
  const modalSeats = document.getElementById("modal-seats");
  const modalTitle = document.getElementById("modal-title");
  const modalDate = document.getElementById("modal-date");
  const modalLocation = document.getElementById("modal-location");
  const modalOrganizer = document.getElementById("modal-organizer");
  const modalLevel = document.getElementById("modal-level");
  const modalDescription = document.getElementById("modal-description");
  const modalTags = document.getElementById("modal-tags");
  const modalRegisterBtn = document.getElementById("modal-register-btn");
  const registerFeedback = document.getElementById("register-feedback");

  // ------------------------------------------------------------------------
  // 2. ÉTAT DE L'APPLICATION (STATE)
  // ------------------------------------------------------------------------
  let activeCategory = "All";
  let searchQuery = "";
  let currentModalEventId = null;

  // Récupère les événements déjà enregistrés dans le navigateur (localStorage)
  const STORAGE_KEY = "unitech_saved_events";
  let savedEventIds = loadSavedEvents();

  function loadSavedEvents() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function persistSavedEvents() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedEventIds));
    } catch {
      // Ignore si le stockage local est bloqué par le navigateur
    }
  }

  // Associe chaque catégorie à sa classe CSS de couleur
  function getCategoryBadgeClass(category) {
    const classMap = {
      AI: "badge-ai",
      "Data Science": "badge-data-science",
      "Cloud Computing": "badge-cloud-computing",
      Hackathons: "badge-hackathons",
      Programming: "badge-programming",
    };
    return classMap[category] || "badge-programming";
  }

  // Applique une image de secours si l'image distante échoue
  function attachImageFallback(imgElement) {
    imgElement.addEventListener("error", () => {
      if (imgElement.dataset.fallbackApplied === "true") return;
      imgElement.dataset.fallbackApplied = "true";
      imgElement.src = FALLBACK_EVENT_IMAGE;
    });
  }

  // ------------------------------------------------------------------------
  // 3. CRÉATION ET AFFICHAGE DES CARTES D'ÉVÉNEMENTS
  // ------------------------------------------------------------------------
  function createEventCard(eventItem) {
    const card = document.createElement("article");
    card.className = "event-card";

    // Zone média (image + badge catégorie + format)
    const media = document.createElement("div");
    media.className = "event-card-media";

    const img = document.createElement("img");
    img.className = "event-card-image";
    img.src = eventItem.image;
    img.alt = eventItem.imageAlt;
    img.loading = "lazy";
    attachImageFallback(img);

    const categoryBadge = document.createElement("span");
    categoryBadge.className = `category-badge ${getCategoryBadgeClass(eventItem.category)}`;
    categoryBadge.textContent = eventItem.category;

    const formatPill = document.createElement("span");
    formatPill.className = "event-format-pill";
    formatPill.textContent = eventItem.format;

    media.append(img, categoryBadge, formatPill);

    // Corps de la carte
    const body = document.createElement("div");
    body.className = "event-card-body";

    const title = document.createElement("h3");
    title.className = "event-card-title";
    title.textContent = eventItem.title;

    const meta = document.createElement("div");
    meta.className = "event-meta";

    const dateItem = document.createElement("span");
    dateItem.className = "event-meta-item";
    dateItem.textContent = `📅 ${eventItem.date}`;

    const locationItem = document.createElement("span");
    locationItem.className = "event-meta-item";
    locationItem.textContent = `📍 ${eventItem.location}`;

    meta.append(dateItem, locationItem);

    const description = document.createElement("p");
    description.className = "event-card-description";
    description.textContent = eventItem.shortDescription;

    // Pied de carte : niveau + bouton "View Details"
    const footer = document.createElement("div");
    footer.className = "event-card-footer";

    const levelBadge = document.createElement("span");
    levelBadge.className = "event-level";
    levelBadge.textContent = eventItem.level;

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "btn btn-primary btn-sm";
    detailsBtn.textContent = "View Details";
    detailsBtn.addEventListener("click", () => openEventModal(eventItem));

    footer.append(levelBadge, detailsBtn);
    body.append(title, meta, description, footer);
    card.append(media, body);

    return card;
  }

  // Filtre les événements selon la catégorie active et la recherche texte
  function getFilteredEvents() {
    const query = searchQuery.trim().toLowerCase();

    return UNIVERSITY_EVENTS.filter((eventItem) => {
      const matchesCategory =
        activeCategory === "All" || eventItem.category === activeCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      // Recherche dans plusieurs champs pour des résultats pertinents
      const searchableText = [
        eventItem.title,
        eventItem.category,
        eventItem.format,
        eventItem.location,
        eventItem.organizer,
        eventItem.shortDescription,
        eventItem.fullDescription,
        ...eventItem.tags,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }

  // Met à jour l'affichage de la grille et du compteur
  function renderEvents() {
    const filteredEvents = getFilteredEvents();
    eventsGrid.innerHTML = "";

    const total = UNIVERSITY_EVENTS.length;
    const count = filteredEvents.length;

    if (activeCategory === "All" && !searchQuery.trim()) {
      resultsCount.textContent = `Showing all ${total} upcoming university events`;
    } else {
      resultsCount.textContent = `Showing ${count} of ${total} event${total > 1 ? "s" : ""}`;
    }

    if (count === 0) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    const fragment = document.createDocumentFragment();

    filteredEvents.forEach((eventItem) => {
      fragment.appendChild(createEventCard(eventItem));
    });

    eventsGrid.appendChild(fragment);
  }

  // Active visuellement un bouton de catégorie et relance le filtrage
  function setActiveCategory(category) {
    activeCategory = category;

    filterButtons.forEach((button) => {
      const isSelected = button.dataset.category === category;
      button.classList.toggle("active", isSelected);
      button.setAttribute("aria-pressed", String(isSelected));
    });

    renderEvents();
  }

  // ------------------------------------------------------------------------
  // 4. GESTION DE LA FENÊTRE MODALE (DÉTAILS)
  // ------------------------------------------------------------------------
  function updateRegisterButtonState(eventId) {
    const isSaved = savedEventIds.includes(eventId);
    if (isSaved) {
      modalRegisterBtn.textContent = "✓ Seat Saved";
      registerFeedback.textContent =
        "Your interest is saved on this browser! See you on campus.";
      registerFeedback.hidden = false;
    } else {
      modalRegisterBtn.textContent = "Save My Seat";
      registerFeedback.hidden = true;
    }
  }

  function openEventModal(eventItem) {
    currentModalEventId = eventItem.id;

    modalImage.dataset.fallbackApplied = "false";
    modalImage.src = eventItem.image;
    modalImage.alt = eventItem.imageAlt;

    modalCategory.className = `category-badge modal-badge ${getCategoryBadgeClass(
      eventItem.category
    )}`;
    modalCategory.textContent = eventItem.category;

    modalFormat.textContent = eventItem.format;
    modalSeats.textContent = eventItem.seats;
    modalTitle.textContent = eventItem.title;
    modalDate.textContent = eventItem.date;
    modalLocation.textContent = eventItem.location;
    modalOrganizer.textContent = eventItem.organizer;
    modalLevel.textContent = eventItem.level;
    modalDescription.textContent = eventItem.fullDescription;

    // Affiche les mots-clés (tags)
    modalTags.innerHTML = "";
    eventItem.tags.forEach((tag) => {
      const tagEl = document.createElement("span");
      tagEl.className = "topic-tag";
      tagEl.textContent = `#${tag}`;
      modalTags.appendChild(tagEl);
    });

    updateRegisterButtonState(eventItem.id);

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalCloseBtn.focus();
  }

  function closeEventModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    currentModalEventId = null;
  }

  attachImageFallback(modalImage);

  modalCloseBtn.addEventListener("click", closeEventModal);
  modalCloseSecondary.addEventListener("click", closeEventModal);

  // Ferme la modale si on clique sur le fond sombre à l'extérieur
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeEventModal();
    }
  });

  // Ferme la modale avec la touche Échap (Escape)
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeEventModal();
    }
  });

  // Bouton "Save My Seat" dans la modale
  modalRegisterBtn.addEventListener("click", () => {
    if (currentModalEventId === null) return;

    if (savedEventIds.includes(currentModalEventId)) {
      savedEventIds = savedEventIds.filter((id) => id !== currentModalEventId);
    } else {
      savedEventIds.push(currentModalEventId);
    }

    persistSavedEvents();
    updateRegisterButtonState(currentModalEventId);
  });

  // ------------------------------------------------------------------------
  // 5. ÉCOUTEURS D'ÉVÉNEMENTS (RECHERCHE, FILTRES, FOOTER, MENU MOBILE)
  // ------------------------------------------------------------------------
  searchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    clearSearchBtn.hidden = searchQuery.length === 0;
    renderEvents();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    searchInput.focus();
    renderEvents();
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setActiveCategory(button.dataset.category);
    });
  });

  resetFiltersBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    setActiveCategory("All");
  });

  // Liens rapides de catégories dans le pied de page
  footerCategoryLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetCategory = link.dataset.footerCategory;
      if (targetCategory) {
        setActiveCategory(targetCategory);
      }
    });
  });

  // Menu mobile (hamburger)
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // ------------------------------------------------------------------------
  // 6. INITIALISATION AU CHARGEMENT DE LA PAGE
  // ------------------------------------------------------------------------
  if (statTotalEvents) {
    statTotalEvents.textContent = String(UNIVERSITY_EVENTS.length);
  }
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  renderEvents();
});
