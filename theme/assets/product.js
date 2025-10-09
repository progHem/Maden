function waitForAlpine(callback) {
  if (typeof window.Alpine !== "undefined") {
    callback();
  } else {
    setTimeout(() => waitForAlpine(callback), 50);
  }
}
function initProductComponents() {
  const Alpine = window.Alpine;
  Alpine.magic("randomInt", () => {
    return (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  });
  Alpine.data("productPage", () => {
    var _a;
    return {
      selectedProduct: ((_a = window.productData) == null ? void 0 : _a.selected_product) || null,
      isOutOfStock: false,
      cartLoading: false,
      notifyLoading: false,
      notifyEmail: "",
      lightbox: null,
      viewCount: 0,
      viewCountInterval: null,
      init() {
        this.initPhotoSwipe();
        this.checkStock();
        this.startViewCounter();
        this.listenForProductChanges();
      },
      destroy() {
        var _a2;
        this.stopViewCounter();
        (_a2 = this.lightbox) == null ? void 0 : _a2.destroy();
      },
      initPhotoSwipe() {
        if (typeof PhotoSwipeLightbox === "undefined") {
          console.warn("PhotoSwipe not loaded");
          return;
        }
        this.lightbox = new PhotoSwipeLightbox({
          gallery: "#product-images",
          children: "a",
          initialZoomLevel: "fit",
          secondaryZoomLevel: 2,
          maxZoomLevel: 3,
          pswpModule: PhotoSwipe
        });
        this.lightbox.init();
      },
      startViewCounter() {
        this.viewCount = this.$randomInt(20, 60);
        this.viewCountInterval = setInterval(() => {
          this.viewCount = this.$randomInt(10, 200);
        }, 5e3);
      },
      stopViewCounter() {
        if (this.viewCountInterval) {
          clearInterval(this.viewCountInterval);
          this.viewCountInterval = null;
        }
      },
      checkStock() {
        if (!this.selectedProduct)
          return;
        this.isOutOfStock = this.selectedProduct.unavailable || !this.selectedProduct.is_infinite && this.selectedProduct.quantity <= 0;
      },
      listenForProductChanges() {
        window.addEventListener("product:option-changed", (e) => {
          this.handleProductChange(e.detail);
        });
      },
      handleProductChange(selectedProduct) {
        if (!selectedProduct)
          return;
        this.selectedProduct = selectedProduct;
        this.checkStock();
        this.updatePrice();
        this.updateProductId();
      },
      updatePrice() {
        const priceEl = document.getElementById("price");
        const oldPriceEl = document.getElementById("old-price");
        if (!priceEl)
          return;
        if (this.selectedProduct.formatted_sale_price) {
          priceEl.textContent = this.selectedProduct.formatted_sale_price;
          if (oldPriceEl) {
            oldPriceEl.textContent = this.selectedProduct.formatted_price;
            oldPriceEl.classList.remove("hidden");
          }
        } else {
          priceEl.textContent = this.selectedProduct.formatted_price;
          oldPriceEl == null ? void 0 : oldPriceEl.classList.add("hidden");
        }
      },
      updateProductId() {
        const productIdInput = document.getElementById("product-id");
        if (productIdInput) {
          productIdInput.value = this.selectedProduct.id;
        }
      },
      async addToCart() {
        var _a2, _b, _c, _d;
        if (!this.validateProductOptions())
          return;
        this.cartLoading = true;
        try {
          const response = await zid.store.cart.addProduct({
            formId: "product-form"
          });
          if (response.status === "success") {
            this.showToast(
              ((_a2 = window.locales) == null ? void 0 : _a2.product_added) || "Product added to cart",
              "success"
            );
            (_b = Alpine.store("cart")) == null ? void 0 : _b.fetchCart();
            setTimeout(() => {
              var _a3;
              (_a3 = document.getElementById("openCart")) == null ? void 0 : _a3.click();
            }, 500);
          } else {
            this.showToast(
              ((_c = response.data) == null ? void 0 : _c.message) || "Error adding product",
              "error"
            );
          }
        } catch (error) {
          console.error("Add to cart error:", error);
          this.showToast(
            ((_d = window.locales) == null ? void 0 : _d.product_added_error) || "Error adding product",
            "error"
          );
        } finally {
          this.cartLoading = false;
        }
      },
      validateProductOptions() {
        var _a2;
        const choices = document.querySelectorAll(".product .choice");
        if (choices.length > 0) {
          const hasActive = Array.from(choices).some(
            (choice) => choice.classList.contains("active")
          );
          if (!hasActive) {
            this.showToast(
              ((_a2 = window.locales) == null ? void 0 : _a2.select_choice) || "Please select an option",
              "error"
            );
            return false;
          }
        }
        return true;
      },
      async sendNotification() {
        var _a2, _b, _c;
        if (!this.validateNotificationEmail())
          return;
        this.notifyLoading = true;
        try {
          const response = await zid.store.product.setAvailabilityNotificationEmail(
            this.selectedProduct.id,
            this.notifyEmail
          );
          if (response.status === "success") {
            this.showToast(
              ((_a2 = window.locales) == null ? void 0 : _a2.notify_success) || "You will be notified when available",
              "success"
            );
            this.notifyEmail = "";
          } else {
            this.showToast(
              ((_b = window.locales) == null ? void 0 : _b.notify_error) || "Error sending notification",
              "error"
            );
          }
        } catch (error) {
          console.error("Notification error:", error);
          this.showToast(
            ((_c = window.locales) == null ? void 0 : _c.notify_error) || "Error sending notification",
            "error"
          );
        } finally {
          this.notifyLoading = false;
        }
      },
      validateNotificationEmail() {
        var _a2;
        if (!this.notifyEmail || !((_a2 = this.selectedProduct) == null ? void 0 : _a2.id)) {
          this.showToast("Please enter a valid email", "error");
          return false;
        }
        return true;
      },
      showToast(message, type = "info") {
        var _a2;
        (_a2 = Alpine.store("toasts")) == null ? void 0 : _a2.createToast(message, type);
      },
      handleFormSubmit(e) {
        e.preventDefault();
        this.addToCart();
      }
    };
  });
  Alpine.data("quantitySelector", (max = 100) => ({
    quantity: 1,
    maxQuantity: max,
    increment() {
      if (this.quantity < this.maxQuantity) {
        this.quantity++;
      }
    },
    decrement() {
      if (this.quantity > 1) {
        this.quantity--;
      }
    },
    validateQuantity() {
      let val = parseInt(this.quantity) || 1;
      val = Math.max(1, Math.min(val, this.maxQuantity));
      this.quantity = val;
    }
  }));
}
window.productOptionsChanged = function(selectedProduct) {
  window.dispatchEvent(
    new CustomEvent("product:option-changed", {
      detail: selectedProduct
    })
  );
};
waitForAlpine(() => {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initProductComponents);
  } else {
    initProductComponents();
  }
});
