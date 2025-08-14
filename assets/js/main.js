/**
 * Optimized MyResume JS
 * Keeps Swiper, Isotope, Glightbox
 */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {

    /* Header toggle */
    const header = document.querySelector("#header");
    const headerToggleBtn = document.querySelector(".header-toggle");
    headerToggleBtn?.addEventListener("click", () => {
      header.classList.toggle("header-show");
      headerToggleBtn.classList.toggle("bi-list");
      headerToggleBtn.classList.toggle("bi-x");
    });

    /* Hide mobile nav on same-page/hash links */
    document.querySelectorAll("#navmenu a").forEach(link =>
      link.addEventListener("click", () => {
        if (header.classList.contains("header-show")) {
          headerToggleBtn.click();
        }
      })
    );

    /* Toggle dropdowns in mobile nav */
    document.querySelectorAll(".navmenu .toggle-dropdown").forEach(toggle =>
      toggle.addEventListener("click", e => {
        e.preventDefault();
        toggle.parentNode.classList.toggle("active");
        toggle.parentNode.nextElementSibling?.classList.toggle("dropdown-active");
      })
    );

    /* Scroll top button */
    const scrollTopBtn = document.querySelector(".scroll-top");
    const toggleScrollTop = () => {
      scrollTopBtn?.classList.toggle("active", window.scrollY > 100);
    };
    scrollTopBtn?.addEventListener("click", e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.addEventListener("scroll", toggleScrollTop);

    /* Init AOS animations */
    AOS.init({ duration: 600, easing: "ease-in-out", once: true });

    /* Typed.js init */
    const typedEl = document.querySelector(".typed");
    if (typedEl) {
      new Typed(".typed", {
        strings: typedEl.getAttribute("data-typed-items").split(","),
        loop: true,
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000
      });
    }

    /* Pure Counter init */
    new PureCounter();

    /* Skills animation */
    document.querySelectorAll(".skills-animation").forEach(item => {
      new Waypoint({
        element: item,
        offset: "80%",
        handler: () => {
          item.querySelectorAll(".progress .progress-bar").forEach(el => {
            el.style.width = el.getAttribute("aria-valuenow") + "%";
          });
        }
      });
    });

    /* Glightbox init */
    GLightbox({ selector: ".glightbox" });

    /* Isotope init */
    document.querySelectorAll(".isotope-layout").forEach(isotopeItem => {
      const layout = isotopeItem.getAttribute("data-layout") || "masonry";
      const filter = isotopeItem.getAttribute("data-default-filter") || "*";
      const sort = isotopeItem.getAttribute("data-sort") || "original-order";
      let initIsotope;

      imagesLoaded(isotopeItem.querySelector(".isotope-container"), () => {
        initIsotope = new Isotope(isotopeItem.querySelector(".isotope-container"), {
          itemSelector: ".isotope-item",
          layoutMode: layout,
          filter: filter,
          sortBy: sort
        });
      });

      isotopeItem.querySelectorAll(".isotope-filters li").forEach(filterBtn => {
        filterBtn.addEventListener("click", function () {
          isotopeItem.querySelector(".filter-active")?.classList.remove("filter-active");
          this.classList.add("filter-active");
          initIsotope.arrange({ filter: this.getAttribute("data-filter") });
          AOS.refresh();
        });
      });
    });

    /* Swiper init */
    document.querySelectorAll(".init-swiper").forEach(swiperElement => {
      const config = JSON.parse(swiperElement.querySelector(".swiper-config").innerHTML.trim());
      new Swiper(swiperElement, config);
    });

    /* Scrollspy */
    const navLinks = document.querySelectorAll(".navmenu a");
    const scrollSpy = () => {
      const position = window.scrollY + 200;
      navLinks.forEach(link => {
        if (!link.hash) return;
        const section = document.querySelector(link.hash);
        if (!section) return;
        link.classList.toggle(
          "active",
          position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)
        );
      });
    };
    document.addEventListener("scroll", scrollSpy);

    /* Preloader removal */
    document.querySelector("#preloader")?.remove();

  });

})();


//form validation and mailjs 

document.addEventListener("DOMContentLoaded", function () {
  emailjs.init("HRM3LojkIjz2CGW8V"); // Your Public Key

  document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("Name").value.trim();
    const email = document.getElementById("Email").value.trim();
    const errormessage = document.getElementById("error-msg");

    errormessage.textContent = "";
    errormessage.style.display = "none";

    // Name validation
    if (name.length < 3) {
      errormessage.textContent = "Name must at least contain 3 characters.";
      errormessage.style.display = "block";
      return; //  Stop here if invalid
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      errormessage.textContent = "Please enter a valid email address.";
      errormessage.style.display = "block";
      return; //  Stop here if invalid
    }

    // ✅ If validation passes → send email
    emailjs.sendForm("service_zx7nkz4", "template_r78tzwb", this).then(
      function () {
        alert("✅ Message sent successfully!");
        document.getElementById("contact-form").reset();
      },
      function (error) {
        alert(" Failed to send message. Error: " + JSON.stringify(error));
        console.error("EmailJS Error:", error);
      }
    );
  });
});
