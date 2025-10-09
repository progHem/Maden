import "./components/gift-service.js";

export const productPage = () => ({
  selectedProduct: null,
  isOutOfStock: false,
  isLoading: false,
  notifyLoading: false,
  notifyEmail: "",
  lightbox: null,
  viewCount: 0,
  viewCountInterval: null,
  quantity: 1,
  maxQuantity: 1,
  productId: null,
  hasGiftSelected: false,
  requiresGift: false,

  async init() {
    this.productId = this.getProductId();

    if (!this.productId) {
      return;
    }
    await this.fetchProductData();

    this.initPhotoSwipe();
    this.startViewCounter();
    this.listenForProductChanges();
    this.listenForCartUpdates();
    this.listenForGiftChanges();

    this.requiresGift = !!document.querySelector("gift-service");
  },

  destroy() {
    this.stopViewCounter();
    this.lightbox?.destroy();
  },

  getProductId() {
    const productContainer = document.querySelector("[data-product-id]");
    if (productContainer?.dataset.productId) {
      return productContainer.dataset.productId;
    }
    return null;
  },

  async fetchProductData() {
    try {
      const response = await zid.store.product.fetch(this.productId);

      if (response?.data?.product) {
        this.selectedProduct = response.data.product.selected_product;
        this.setMaxQuantity();
      }
    } catch (error) {
      console.error("Failed to fetch product data:", error);
    }
  },

  initPhotoSwipe() {
    if (typeof PhotoSwipeLightbox === "undefined") {
      return;
    }

    this.lightbox = new PhotoSwipeLightbox({
      gallery: "#product-images",
      children: "a",
      initialZoomLevel: "fit",
      secondaryZoomLevel: 2,
      maxZoomLevel: 3,
      pswpModule: PhotoSwipe,
    });

    this.lightbox.init();
  },

  startViewCounter() {
    this.viewCount = this.randomInt(20, 200);
    this.viewCountInterval = setInterval(() => {
      this.viewCount;
    }, 5000);
  },

  stopViewCounter() {
    if (this.viewCountInterval) {
      clearInterval(this.viewCountInterval);
      this.viewCountInterval = null;
    }
  },

  listenForProductChanges() {
    window.addEventListener("product:option-changed", (e) => {
      this.handleProductChange(e.detail);
    });
  },

  listenForGiftChanges() {
    window.addEventListener("gift:added", (e) => {
      this.hasGiftSelected = e.detail.hasGift;
    });
  },

  listenForCartUpdates() {
    window.addEventListener("cart:updated", () => {
      Alpine.store("cart")?.fetchCart();
    });
  },

  handleProductChange(selectedProduct) {
    if (!selectedProduct) return;

    console.log("🔄 Product variant changed:");

    this.selectedProduct = selectedProduct;
    this.updatePrice();
    this.updateProductId();
    this.updateImages();
    this.setMaxQuantity();
    this.quantity = 1;
  },

  updatePrice() {
    const priceEl = document.getElementById("price");
    const oldPriceEl = document.getElementById("old-price");
    if (!priceEl) return;

    if (this.selectedProduct.formatted_sale_price) {
      priceEl.innerText = this.selectedProduct.formatted_sale_price;
      if (oldPriceEl) {
        oldPriceEl.innerText = this.selectedProduct.formatted_price;
      }
    } else {
      priceEl.innerText = this.selectedProduct.formatted_price;
    }
  },

  updateProductId() {
    const productIdInput = document.getElementById("product-id");
    if (productIdInput) {
      productIdInput.value = this.selectedProduct.id;
    }
  },

  updateImages() {
    if (
      !this.selectedProduct?.images ||
      this.selectedProduct.images.length === 0
    ) {
    }
    this.updateMainSlider();
    this.updateThumbsSlider();
    this.reinitPhotoSwipe();
  },

  updateMainSlider() {
    const mainSlider = document.querySelector(
      'custom-slider[data-type="product-main"]'
    );
    if (!mainSlider) return;

    const swiperWrapper = mainSlider.querySelector(".swiper-wrapper");
    if (!swiperWrapper) return;

    swiperWrapper.innerHTML = "";

    this.selectedProduct.images.forEach((imageData) => {
      const slide = document.createElement("div");
      slide.className = "swiper-slide";
      slide.innerHTML = `
        <a 
          href="${imageData.image.large}" 
          data-pswp-width="1000" 
          data-pswp-height="1000"
          class="block w-full aspect-square bg-gray-50 border border-gray-100 rounded-lg overflow-hidden">
          <img 
            src="${imageData.image.large}" 
            alt="Product image"
            class="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
            loading="lazy"
          >
        </a>
      `;
      swiperWrapper.appendChild(slide);
    });

    const swiperInstance = mainSlider.swiperInstance;
    if (swiperInstance) {
      swiperInstance.update();
      swiperInstance.slideTo(0);
    }
  },

  updateThumbsSlider() {
    const thumbsSlider = document.querySelector(
      'custom-slider[data-type="product-thumbs"]'
    );
    if (!thumbsSlider) return;

    const swiperWrapper = thumbsSlider.querySelector(".swiper-wrapper");
    if (!swiperWrapper) return;

    swiperWrapper.innerHTML = "";

    this.selectedProduct.images.forEach((imageData) => {
      const slide = document.createElement("div");
      slide.className = "swiper-slide";
      slide.innerHTML = `
        <div class="border-2 rounded-lg overflow-hidden transition-all duration-200 cursor-pointer hover:border-primary">
          <img 
            src="${imageData.image.thumbnail}" 
            alt="Product thumbnail"
            class="w-full h-full object-cover bg-gray-50"
            loading="lazy"
          >
        </div>
      `;
      swiperWrapper.appendChild(slide);
    });

    const swiperInstance = thumbsSlider.swiperInstance;
    if (swiperInstance) {
      swiperInstance.update();
      swiperInstance.slideTo(0);
    }
  },

  reinitPhotoSwipe() {
    if (this.lightbox) {
      this.lightbox.destroy();
    }

    this.initPhotoSwipe();
  },

  setMaxQuantity() {
    if (!this.selectedProduct) return;

    if (this.selectedProduct.is_infinite) {
      this.maxQuantity = 100;
    } else {
      this.maxQuantity =
        this.selectedProduct.quantity > 100
          ? 100
          : this.selectedProduct.quantity;
    }

    if (this.quantity > this.maxQuantity) {
      this.quantity = this.maxQuantity;
    }
  },

  canAddToCart() {
    if (this.requiresGift && !this.hasGiftSelected) {
      return false;
    }
    if (this.isOutOfStock) {
      return false;
    }
    if (this.isLoading) {
      return false;
    }
    return true;
  },

  async addToCart() {
    if (!this.canAddToCart()) {
      if (this.requiresGift && !this.hasGiftSelected) {
        this.showToast("يرجى اختيار هدية أولاً", "warning");
      }
      return;
    }
    if (!this.validateProductOptions()) return;

    this.isLoading = true;

    try {
      const response = await zid.store.cart.addProduct({
        formId: "product-form",
      });

      if (response.status === "success") {
        this.showToast("تم إضافة المنتج إلى السلة", "success");
        Alpine.store("cart")?.fetchCart();
      }
    } catch (error) {
      this.showToast("خطأ في إضافة المنتج", "error");
    } finally {
      this.isLoading = false;
    }
  },

  validateProductOptions() {
    const choices = document.querySelectorAll(".product .choice");

    if (choices.length > 0) {
      const hasActive = Array.from(choices).some((choice) =>
        choice.classList.contains("active")
      );

      if (!hasActive) {
        this.showToast("يرجى اختيار احد الخيارات ", "error");
        return false;
      }
    }

    return true;
  },

  async sendNotification() {
    this.notifyLoading = true;

    try {
      const response = await zid.store.product.setAvailabilityNotificationEmail(
        this.selectedProduct.id,
        this.notifyEmail
      );

      if (response.status === "success") {
        this.showToast("تم ارسال الاشعار بنجاح", "success");
        this.notifyEmail = "";
      }
    } catch (error) {
      this.showToast("خطأ في ارسال الاشعار", "error");
    } finally {
      this.notifyLoading = false;
    }
  },

  randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  showToast(message, type = "info") {
    Alpine.store("toasts")?.createToast(message, type);
  },

  handleFormSubmit(e) {
    e.preventDefault();
    this.addToCart();
  },
});
window.productOptionsChanged = function (selectedProduct) {
  window.dispatchEvent(
    new CustomEvent("product:option-changed", {
      detail: selectedProduct,
    })
  );
};
