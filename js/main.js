const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const scrollToTopBtn = document.getElementById("scrollToTop");

function scrollToSection(event) {
  event.preventDefault();
  const targetId = event.currentTarget.getAttribute("href").substring(1);
  const targetSection = document.getElementById(targetId);
  targetSection.scrollIntoView({ behavior: "smooth" });
}

const headerHeight = document.querySelector("header")?.offsetHeight || 80;

const intersectionRatioMap = new Map();

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      intersectionRatioMap.set(entry.target.id, entry.intersectionRatio);
    });

    let maxRatio = 0;
    let activeId = "";

    intersectionRatioMap.forEach((ratio, id) => {
      if (ratio > maxRatio) {
        maxRatio = ratio;
        activeId = id;
      }
    });

    if (activeId) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${activeId}`) {
          link.classList.add("active");
        }
      });
    }
  },
  {
    rootMargin: `-${headerHeight}px 0px -20% 0px`,
    threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
  },
);

sections.forEach((section) => {
  intersectionRatioMap.set(section.id, 0);
  navObserver.observe(section);
});

navLinks.forEach((link) => {
  link.addEventListener("click", scrollToSection);
});

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

document.addEventListener("click", (event) => {
  const isClickInsideNav = navMenu.contains(event.target);
  const isClickOnHamburger = hamburger.contains(event.target);

  if (
    !isClickInsideNav &&
    !isClickOnHamburger &&
    navMenu.classList.contains("active")
  ) {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  }
});

function toggleScrollToTopButton() {
  if (window.scrollY > 300) {
    scrollToTopBtn.classList.add("show");
  } else {
    scrollToTopBtn.classList.remove("show");
  }
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

window.addEventListener("scroll", toggleScrollToTopButton);
scrollToTopBtn.addEventListener("click", scrollToTop);

toggleScrollToTopButton();

const albumTabs = document.querySelectorAll(".album-tab");
const albumItems = document.querySelectorAll(".album-item");

albumTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    albumTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const filter = tab.dataset.filter;
    albumItems.forEach((item) => {
      if (filter === "all" || item.dataset.type === filter) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });
  });
});

const lightbox = document.getElementById("lightbox");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxContent = document.getElementById("lightboxContent");
const lightboxCaption = document.getElementById("lightboxCaption");

let currentIndex = 0;
let visibleItems = [];

function openLightbox(index) {
  visibleItems = [...albumItems].filter(
    (item) => !item.classList.contains("hidden"),
  );
  currentIndex = index;
  renderLightbox();
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
  lightboxContent.innerHTML = "";
}

function renderLightbox() {
  const item = visibleItems[currentIndex];
  const caption = item.querySelector(".album-overlay p")?.textContent || "";
  lightboxCaption.textContent = caption;
  lightboxContent.innerHTML = "";

  if (item.classList.contains("video-item")) {
    const video = item.querySelector("video").cloneNode(true);
    video.controls = true;
    video.autoplay = true;
    video.muted = false;
    lightboxContent.appendChild(video);
  } else {
    const img = item.querySelector("img").cloneNode(true);
    lightboxContent.appendChild(img);
  }
}

albumItems.forEach((item, idx) => {
  item.addEventListener("click", () => openLightbox(idx));
});

lightboxClose.addEventListener("click", closeLightbox);

lightboxPrev.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  renderLightbox();
});

lightboxNext.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  renderLightbox();
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") {
    currentIndex =
      (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    renderLightbox();
  }
  if (e.key === "ArrowRight") {
    currentIndex = (currentIndex + 1) % visibleItems.length;
    renderLightbox();
  }
});

const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector(".submit-btn");

    submitBtn.disabled = true;
    submitBtn.innerHTML = "<span>Đang gửi...</span>";

    setTimeout(() => {
      formSuccess.style.display = "block";
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Gửi thông tin</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>`;

      setTimeout(() => {
        formSuccess.style.display = "none";
      }, 5000);
    }, 1500);
  });
}
