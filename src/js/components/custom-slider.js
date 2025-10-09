class CustomSlider extends HTMLElement {
  constructor() {
    super();
    this.swiper = null;
    this.swiperInstance = null;
    this.config = {};
    this.initialized = false;
  }

  static get observedAttributes() {
    return ["config", "navigation", "pagination", "section-id"];
  }

  connectedCallback() {
    this.style.visibility = "hidden";

    if (typeof Swiper === "undefined") {
      console.warn("Swiper library not loaded. Waiting...");
      setTimeout(() => this.connectedCallback(), 100);
      return;
    }

    if (this.initialized) return;

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => this.init());
    } else {
      requestAnimationFrame(() => this.init());
    }
  }

  disconnectedCallback() {
    this.destroy();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue && this.initialized) {
      this.reinit();
    }
  }

  init() {
    if (this.initialized) return;

    try {
      this.config = this.getConfig();
      const sectionId = this.getAttribute("section-id") || this.generateId();
      this.setupStructure(sectionId);
      this.initSwiper(sectionId);
      this.initialized = true;
    } catch (error) {
      console.warn("CustomSlider init error:", error);
      this.style.visibility = "visible";
    }
  }

  setupStructure(sectionId) {
    const hasPagination = this.hasAttribute("pagination");

    let swiperContainer = this.querySelector(".swiper");

    if (!swiperContainer) {
      const slideElements = Array.from(this.children).filter(
        (child) =>
          !child.classList.contains("swiper-button-prev") &&
          !child.classList.contains("swiper-button-next") &&
          !child.classList.contains("swiper-pagination")
      );

      if (slideElements.length === 0) {
        return;
      }

      const wrapper = document.createElement("div");
      wrapper.className = "swiper-wrapper";

      slideElements.forEach((child) => {
        if (!child.classList.contains("swiper-slide")) {
          child.classList.add("swiper-slide");
        }
        wrapper.appendChild(child);
      });

      swiperContainer = document.createElement("div");
      swiperContainer.className = "swiper h-full";
      swiperContainer.appendChild(wrapper);

      this.insertBefore(swiperContainer, this.firstChild);
    }

    if (hasPagination) {
      this.addPagination(sectionId);
    }
  }

  addPagination(sectionId) {
    if (this.querySelector(`.swiper-pagination-${sectionId}`)) return;

    const pagination = document.createElement("div");
    pagination.className = `swiper-pagination swiper-pagination-${sectionId}`;
    this.appendChild(pagination);
  }

  getConfig() {
    const defaultConfig = {
      speed: 600,
      grabCursor: true,
      keyboard: { enabled: true },
    };

    const customConfigStr = this.getAttribute("config");
    let customConfig = {};

    if (customConfigStr) {
      try {
        customConfig = JSON.parse(customConfigStr);
      } catch (e) {
        console.warn("Failed to parse config:", customConfigStr, e);
      }
    }

    return { ...defaultConfig, ...customConfig };
  }

  initSwiper(sectionId) {
    const container = this.querySelector(".swiper");
    if (!container) {
      console.error("Swiper container not found in custom-slider");
      return;
    }

    const slides = container.querySelectorAll(".swiper-slide");
    if (slides.length === 0) {
      return;
    }

    const hasNavigation = this.hasAttribute("navigation");
    const hasPagination = this.hasAttribute("pagination");
    const thumbsSelector = this.getAttribute("thumbs");

    const config = { ...this.config };

    if (hasNavigation) {
      config.navigation = {
        nextEl: `.swiper-button-next-${sectionId}`,
        prevEl: `.swiper-button-prev-${sectionId}`,
      };

      config.on = {
        ...config.on,
        init: () => this.updateNavigationState(sectionId),
        slideChange: () => this.updateNavigationState(sectionId),
      };
    }

    if (hasPagination) {
      config.pagination = {
        el: `.swiper-pagination-${sectionId}`,
        clickable: true,
        dynamicBullets: true,
      };
    }

    if (thumbsSelector) {
      const thumbsSlider = document.querySelector(thumbsSelector);
      if (thumbsSlider && thumbsSlider.swiper) {
        config.thumbs = { swiper: thumbsSlider.swiper };
      } else if (thumbsSlider) {
        thumbsSlider.addEventListener(
          "slider-ready",
          (e) => {
            if (this.swiper) {
              this.swiper.params.thumbs = { swiper: e.detail.swiper };
              this.swiper.thumbs.init();
              this.swiper.thumbs.update();
            }
          },
          { once: true }
        );
      }
    }

    try {
      this.swiper = new Swiper(container, config);
      this.swiperInstance = this.swiper; // Expose as public property

      this.classList.add("swiper-initialized");
      this.style.visibility = "visible";

      this.dispatchEvent(
        new CustomEvent("slider-ready", {
          detail: { swiper: this.swiper },
          bubbles: true,
        })
      );

      console.log(`CustomSlider initialized: ${sectionId}`, {
        slides: slides.length,
        config: config,
      });
    } catch (error) {
      console.error("Failed to initialize Swiper:", error);
      this.style.visibility = "visible";
    }
  }
  updateNavigationState(sectionId) {
    if (!this.swiper) return;

    const prevBtn = document.querySelector(`.swiper-button-prev-${sectionId}`);
    const nextBtn = document.querySelector(`.swiper-button-next-${sectionId}`);

    if (!prevBtn || !nextBtn) return;

    if (this.swiper.isBeginning) {
      prevBtn.style.opacity = "0.2";
      prevBtn.style.pointerEvents = "none";
    } else {
      prevBtn.style.opacity = "1";
      prevBtn.style.pointerEvents = "auto";
    }

    if (this.swiper.isEnd) {
      nextBtn.style.opacity = "0.2";
      nextBtn.style.pointerEvents = "none";
    } else {
      nextBtn.style.opacity = "1";
      nextBtn.style.pointerEvents = "auto";
    }
  }

  reinit() {
    this.destroy();
    this.initialized = false;
    this.init();
  }

  destroy() {
    if (this.swiper) {
      this.swiper.destroy(true, true);
      this.swiper = null;
      this.swiperInstance = null;
    }
    this.initialized = false;
    this.classList.remove("swiper-initialized");
  }

  generateId() {
    return `slider-${Math.random().toString(36).substr(2, 9)}`;
  }
}

customElements.define("custom-slider", CustomSlider);
