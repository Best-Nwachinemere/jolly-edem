/**
 * JOLLY EDEM — PREMIER MASTER OF CEREMONIES
 * Interactive Landing Page Functionality
 */

// Comprehensive Dataset of all 38 Notable Events (2021 - 2026)
const notableEvents = [
  // 2026
  {
    year: "2026",
    title: "The African Natural Resources & Energy Investment Summit",
    venue: "Banquet Hall, Aso Rock Presidential Villa, Abuja",
    sector: "energy",
    sectorLabel: "Energy & Mining",
    role: "Official Moderator"
  },
  {
    year: "2026",
    title: "Standard Chartered Bank VCC – Signature Select",
    venue: "Abuja, Nigeria",
    sector: "corporate",
    sectorLabel: "Corporate & Finance",
    role: "Lead Master of Ceremonies"
  },
  {
    year: "2026",
    title: "Nigerian Air Force Gala Night & 100 Days in Office Commemoration",
    venue: "NAF Conference Centre & Suites, Kado, Abuja",
    sector: "government",
    sectorLabel: "Government & Defense",
    role: "Official Gala Host"
  },
  {
    year: "2026",
    title: "JPI National Youth Leadership Convention",
    venue: "Abuja, Nigeria",
    sector: "leadership",
    sectorLabel: "Leadership & Youth",
    role: "Keynote Convention Host"
  },
  {
    year: "2026",
    title: "Akwa Ibom State Public Service Dinner and Awards Night",
    venue: "Uyo, Akwa Ibom State",
    sector: "government",
    sectorLabel: "Government & State",
    role: "Master of Ceremonies"
  },
  {
    year: "2026",
    title: "National Private Security Conference",
    venue: "Abuja, Nigeria",
    sector: "government",
    sectorLabel: "Defense & Security",
    role: "Summit Host"
  },
  {
    year: "2026",
    title: "GEOSCAN: Mining Technology and Innovations",
    venue: "ESOTERRA, Abuja",
    sector: "energy",
    sectorLabel: "Energy & Mining",
    role: "Conference Host"
  },
  {
    year: "2026",
    title: "Nigerian Mining & Geosciences Society Annual Convention & Exhibition",
    venue: "Uyo, Akwa Ibom State",
    sector: "energy",
    sectorLabel: "Energy & Geosciences",
    role: "Convention Host"
  },
  {
    year: "2026",
    title: "NDDC Arts and Culture Expo",
    venue: "Uyo, Akwa Ibom State",
    sector: "impact",
    sectorLabel: "Arts & Culture",
    role: "Expo Host"
  },

  // 2025
  {
    year: "2025",
    title: "Standard Chartered Bank Global Opportunities Dinner",
    venue: "Abuja, Nigeria",
    sector: "corporate",
    sectorLabel: "Corporate & Finance",
    role: "Affluent Banking Host"
  },
  {
    year: "2025",
    title: "Commissioning of UBTH Oncology Centre, Federal Ministry of Health",
    venue: "Benin-City, Edo State",
    sector: "government",
    sectorLabel: "Government & Health",
    role: "Official State Host"
  },
  {
    year: "2025",
    title: "NMGS 60th Annual International Conference and Exhibition",
    venue: "Abuja, Nigeria",
    sector: "energy",
    sectorLabel: "Energy & Mining",
    role: "Conference Host"
  },
  {
    year: "2025",
    title: "CEOs Network Africa Awards and Dinner Night",
    venue: "Abuja, Nigeria",
    sector: "corporate",
    sectorLabel: "Corporate Leadership",
    role: "Awards Gala Host"
  },
  {
    year: "2025",
    title: "Nigerian Military School Reunion",
    venue: "Abuja, Nigeria",
    sector: "government",
    sectorLabel: "Defense & Alumni",
    role: "Master of Ceremonies"
  },
  {
    year: "2025",
    title: "5th Anniversary, Prudent Women Organization",
    venue: "Ladi Kwali Conference Centre, Abuja Continental Hotel",
    sector: "leadership",
    sectorLabel: "Women Leadership",
    role: "Anniversary Host"
  },
  {
    year: "2025",
    title: "Harnessing Heritage: Empowering the Future, AKYA Symposium",
    venue: "Abuja, Nigeria",
    sector: "leadership",
    sectorLabel: "Youth & Heritage",
    role: "Symposium Host"
  },
  {
    year: "2025",
    title: "Pan-African Fashion Tourism Expo",
    venue: "Uyo, Akwa Ibom State",
    sector: "impact",
    sectorLabel: "Tourism & Fashion",
    role: "Expo Host"
  },
  {
    year: "2025",
    title: "Launch of 'Edge of the Sun' and 'WE ARE US' Campaign",
    venue: "Abuja, Nigeria",
    sector: "impact",
    sectorLabel: "Social Impact",
    role: "Campaign Launch Host"
  },
  {
    year: "2025",
    title: "FEMLEAD AFRICA Girl Child Conference",
    venue: "Uyo, Akwa Ibom State",
    sector: "impact",
    sectorLabel: "Gender & Advocacy",
    role: "Conference Host"
  },
  {
    year: "2025",
    title: "International Youth Leadership Convention, Jamie Pajoel International",
    venue: "Lekki, Lagos State",
    sector: "leadership",
    sectorLabel: "International Youth",
    role: "Convention Host"
  },
  {
    year: "2025",
    title: "Ijeawele Investment App Launch",
    venue: "Lagos Chamber of Commerce & Industry (LCCI), Victoria Island, Lagos",
    sector: "corporate",
    sectorLabel: "Fintech & Corporate",
    role: "Product Launch Host"
  },

  // 2024
  {
    year: "2024",
    title: "End of the Year Cocktail and Awards, Abuja World Trade Center",
    venue: "Abuja, Nigeria",
    sector: "corporate",
    sectorLabel: "Corporate & Trade",
    role: "Gala Host"
  },
  {
    year: "2024",
    title: "NNPC Retail End of the Year Awards",
    venue: "Abuja, Nigeria",
    sector: "corporate",
    sectorLabel: "Corporate & Energy",
    role: "Awards Host"
  },
  {
    year: "2024",
    title: "A Decade of Gas: An LPG Penetration Initiative",
    venue: "Federal Ministry of Petroleum Resources (Gas), Nigeria",
    sector: "energy",
    sectorLabel: "Energy & Gas",
    role: "Summit Host"
  },
  {
    year: "2024",
    title: "Jamie Pajoel International's Youth Leadership Conference",
    venue: "Port Harcourt, Rivers State",
    sector: "leadership",
    sectorLabel: "Youth Leadership",
    role: "Conference Host"
  },
  {
    year: "2024",
    title: "Etiquette Africa Conference and Awards",
    venue: "Transcorp Hilton, Abuja",
    sector: "impact",
    sectorLabel: "Culture & Etiquette",
    role: "Awards Host"
  },
  {
    year: "2024",
    title: "Commissioning of the Sunrise Waterpark",
    venue: "Asokoro, Abuja",
    sector: "impact",
    sectorLabel: "Lifestyle & Infrastructure",
    role: "Official Commissioning Host"
  },
  {
    year: "2024",
    title: "Official Launch of Metrodigital's SLTV",
    venue: "Shehu Musa Yar'adua Centre, Abuja",
    sector: "impact",
    sectorLabel: "Media & Tech",
    role: "Launch Event Host"
  },
  {
    year: "2024",
    title: "Nigerian Oil and Gas Forum and Awards",
    venue: "International Conference Centre (ICC), Abuja",
    sector: "corporate",
    sectorLabel: "Oil & Gas",
    role: "Forum & Awards Host"
  },

  // 2023
  {
    year: "2023",
    title: "Inaugural Reception of the Senate President, H.E Senator Dr. Godswill Akpabio, GCON",
    venue: "Abuja, Nigeria",
    sector: "government",
    sectorLabel: "Diplomatic & State",
    role: "Inaugural Reception Host"
  },
  {
    year: "2023",
    title: "NNPC Retail End of the Year Awards",
    venue: "Abuja, Nigeria",
    sector: "corporate",
    sectorLabel: "Corporate & Energy",
    role: "Awards Gala Host"
  },
  {
    year: "2023",
    title: "Polish-Nigeria Business Network Cocktail",
    venue: "Embassy of Poland, Abuja",
    sector: "corporate",
    sectorLabel: "International Trade",
    role: "Diplomatic Host"
  },
  {
    year: "2023",
    title: "Nigerian Electricity Regulatory Commission Retreat",
    venue: "Ibom Icon Hotel and Golf Resort, Uyo",
    sector: "government",
    sectorLabel: "Regulatory & Power",
    role: "Retreat Moderator"
  },
  {
    year: "2023",
    title: "Ogoni Oil Spill Remediation Committee End of Year Dinner",
    venue: "Abuja Continental Hotel, Abuja",
    sector: "energy",
    sectorLabel: "Environment & Energy",
    role: "Dinner Host"
  },

  // 2022
  {
    year: "2022",
    title: "GOTNI Emerging Leaders Conference",
    venue: "Abuja, Nigeria",
    sector: "leadership",
    sectorLabel: "Leadership Development",
    role: "Conference Host"
  },
  {
    year: "2022",
    title: "Petroleum Industry Bill (PIB) Sensitization Summit",
    venue: "Ibom Le Meridien Hotels and Golf Resort, Uyo",
    sector: "energy",
    sectorLabel: "Energy Legislation",
    role: "Summit Moderator"
  },

  // 2021
  {
    year: "2021",
    title: "AXM Tech Summit",
    venue: "Eko Hotels and Suites, Victoria Island, Lagos",
    sector: "impact",
    sectorLabel: "Technology & Innovation",
    role: "Tech Summit Host"
  },
  {
    year: "2021",
    title: "Oil/Gas Communities Synergy Workshop",
    venue: "Uyo, Akwa Ibom State",
    sector: "energy",
    sectorLabel: "Energy Communities",
    role: "Workshop Moderator"
  }
];

// DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  renderEvents(notableEvents);
  setupFilterTabs();
  setupSearch();
  setupMobileNav();
  setupGalleryLightbox();
  setupNavbarScroll();
});

// Flagship Year Switcher (2026 vs 2025)
function switchFlagshipYear(year) {
  const btn2026 = document.getElementById("btnFlagship2026");
  const btn2025 = document.getElementById("btnFlagship2025");
  const content2026 = document.getElementById("flagship2026Content");
  const content2025 = document.getElementById("flagship2025Content");

  if (year === '2026') {
    btn2026.classList.add("active");
    btn2025.classList.remove("active");
    content2026.classList.add("active");
    content2025.classList.remove("active");
  } else {
    btn2025.classList.add("active");
    btn2026.classList.remove("active");
    content2025.classList.add("active");
    content2026.classList.remove("active");
  }
}

// Render Event Cards
function renderEvents(events) {
  const grid = document.getElementById("eventsGrid");
  if (!grid) return;

  if (events.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px; color: var(--text-muted);">
        <p style="font-size: 1.1rem; margin-bottom: 8px;">No events matched your search.</p>
        <p style="font-size: 0.9rem;">Try searching for another keyword or select "All Events".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = events.map(ev => `
    <div class="event-card" data-sector="${ev.sector}">
      <div>
        <div class="event-header">
          <span class="event-year-badge">${ev.year}</span>
          <span class="event-sector-badge">${ev.sectorLabel}</span>
        </div>
        <h3 class="event-card-title">${ev.title}</h3>
      </div>
      <div>
        <p class="event-card-venue">📍 ${ev.venue}</p>
        <div style="margin-top: 8px; font-size: 0.78rem; font-weight: 600; color: var(--color-rust);">
          ${ev.role}
        </div>
      </div>
    </div>
  `).join("");
}

// Filter Tabs Logic
function setupFilterTabs() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      const searchInput = document.getElementById("eventSearch");
      if (searchInput) searchInput.value = "";

      if (filter === "all") {
        renderEvents(notableEvents);
      } else {
        const filtered = notableEvents.filter(ev => ev.sector === filter);
        renderEvents(filtered);
      }
    });
  });
}

// Search Logic
function setupSearch() {
  const searchInput = document.getElementById("eventSearch");
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    const activeFilterBtn = document.querySelector(".filter-btn.active");
    const activeFilter = activeFilterBtn ? activeFilterBtn.getAttribute("data-filter") : "all";

    const filtered = notableEvents.filter(ev => {
      const matchesFilter = (activeFilter === "all" || ev.sector === activeFilter);
      const matchesQuery = !query || 
        ev.title.toLowerCase().includes(query) ||
        ev.venue.toLowerCase().includes(query) ||
        ev.sectorLabel.toLowerCase().includes(query) ||
        ev.year.includes(query);
      return matchesFilter && matchesQuery;
    });

    renderEvents(filtered);
  });
}

// Mobile Nav Toggle
function setupMobileNav() {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("active");
      navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navToggle.classList.remove("active");
        navLinks.classList.remove("active");
      });
    });
  }
}

// Navbar Scroll Effect
function setupNavbarScroll() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.padding = "14px 0";
      navbar.style.background = "rgba(11, 11, 9, 0.95)";
    } else {
      navbar.style.padding = "18px 0";
      navbar.style.background = "rgba(11, 11, 9, 0.85)";
    }
  });
}

// Gallery Lightbox Modal with Caption
function setupGalleryLightbox() {
  const modal = document.getElementById("lightboxModal");
  const modalImg = document.getElementById("lightboxImg");
  const modalCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  const items = document.querySelectorAll(".gallery-item");

  if (!modal || !modalImg) return;

  items.forEach(item => {
    item.addEventListener("click", () => {
      const src = item.getAttribute("data-src");
      const caption = item.getAttribute("data-caption") || item.querySelector("img")?.alt || "";
      modalImg.src = src;
      if (modalCaption) {
        modalCaption.textContent = caption;
      }
      modal.classList.add("active");
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("active");
    });
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });

  // ESC key to close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      modal.classList.remove("active");
    }
  });
}

// Booking Form Submit Handlers (WhatsApp & Email)
function submitInquiry(channel) {
  const name = document.getElementById("clientName").value.trim();
  const email = document.getElementById("clientEmail").value.trim();
  const phone = document.getElementById("clientPhone").value.trim();
  const eventType = document.getElementById("eventType").value;
  const eventDate = document.getElementById("eventDate").value;
  const location = document.getElementById("eventLocation").value.trim();
  const notes = document.getElementById("eventNotes").value.trim();

  if (!name || !email || !phone || !eventType || !eventDate || !location) {
    alert("Please fill in all required fields marked with * before submitting.");
    return;
  }

  if (channel === 'whatsapp') {
    let message = `*EVENT INQUIRY FOR JOLLY EDEM*\n\n`;
    message += `👤 *Client/Org:* ${name}\n`;
    message += `📧 *Email:* ${email}\n`;
    message += `📞 *Phone:* ${phone}\n`;
    message += `🎯 *Event Type:* ${eventType}\n`;
    message += `📅 *Date:* ${eventDate}\n`;
    message += `📍 *Venue & City:* ${location}\n`;
    if (notes) {
      message += `📝 *Requirements:* ${notes}\n`;
    }
    message += `\n_Sent via Jolly Edem Official Portfolio Website_`;

    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/2348079627138?text=${encoded}`;
    window.open(waUrl, "_blank");
  } else if (channel === 'email') {
    const subject = encodeURIComponent(`Event Booking Inquiry: ${eventType} - ${name}`);
    let body = `Hello Jolly,\n\nI would like to inquire about your availability to host our upcoming event.\n\n`;
    body += `Client/Organization: ${name}\n`;
    body += `Email: ${email}\n`;
    body += `Phone: ${phone}\n`;
    body += `Event Type: ${eventType}\n`;
    body += `Date: ${eventDate}\n`;
    body += `Venue/City: ${location}\n`;
    if (notes) {
      body += `Requirements/Notes: ${notes}\n`;
    }
    body += `\nBest regards,\n${name}`;

    const mailUrl = `mailto:edemjolly@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
    window.location.href = mailUrl;
  }
}
