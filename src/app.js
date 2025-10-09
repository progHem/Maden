import "./index.css";
import "swiper/css/bundle";
import "photoswipe/style.css";
import Alpine from "alpinejs";
import collapse from "@alpinejs/collapse";

import Swiper from "swiper/bundle";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import PhotoSwipe from "photoswipe";
import { formatRelativeTime, testDateFormatter } from "./js/dateFormatter";
import "./js/components/custom-slider.js";
import { productPage } from "./js/product-customization.js";

window.Alpine = Alpine;
Alpine.plugin(collapse);

const template = document.body.dataset.template;
if (template === "product") {
  Alpine.data("productPage", productPage);
}

window.Swiper = Swiper;
window.PhotoSwipeLightbox = PhotoSwipeLightbox;
window.PhotoSwipe = PhotoSwipe;

// Make date formatter globally available
window.formatRelativeTime = formatRelativeTime;

document.addEventListener("alpine:init", () => {
  const dateCache = new Map();
  const CACHE_DURATION = 60000; // Cache for 1 minute

  Alpine.magic("relativeTime", () => {
    return (dateString) => {
      if (!dateString) return "";

      const now = Date.now();
      const cached = dateCache.get(dateString);

      // Return cached value if still valid
      if (cached && now - cached.timestamp < CACHE_DURATION) {
        return cached.value;
      }

      // Format and cache the result
      const formatted = formatRelativeTime(
        dateString,
        document.documentElement.lang || "ar"
      );

      dateCache.set(dateString, {
        value: formatted,
        timestamp: now,
      });

      // Clean old cache entries (keep max 100)
      if (dateCache.size > 100) {
        const firstKey = dateCache.keys().next().value;
        dateCache.delete(firstKey);
      }

      return formatted;
    };
  });

  Alpine.store("cart", {
    count: 0,
    products: [],
    subtotal: 0,
    currency: "",
    isLoading: false,

    init() {
      this.fetchCart();
    },

    async fetchCart() {
      try {
        const response = await zid.store.cart.fetch();
        if (response?.data?.cart) {
          const cart = response.data.cart;
          this.count = cart.products_count || 0;
          this.products = cart.products || [];
          this.subtotal = cart.products_subtotal || 0;
          this.currency = cart.currency?.cart_currency?.code || "";
        }
      } catch (error) {
        console.error("Failed to fetch cart:", error);
      }
    },

    async add(productId, quantity = 1, message = "") {
      if (!productId || this.isLoading) return false;

      this.isLoading = true;

      try {
        const response = await zid.store.cart.addProduct({
          productId,
          quantity,
        });

        if (response?.status === "success") {
          Alpine.store("toasts").createToast(
            message || "تم إضافة المنتج للسلة",
            "success"
          );
          await this.fetchCart();
          return true;
        } else {
          Alpine.store("toasts").createToast(
            response?.data?.message || "حدث خطأ",
            "warning"
          );
          return false;
        }
      } catch (error) {
        console.error("Failed to add product:", error);
        Alpine.store("toasts").createToast("فشل إضافة المنتج", "error");
        return false;
      } finally {
        this.isLoading = false;
      }
    },
  });

  Alpine.store("toasts", {
    counter: 0,
    list: [],

    createToast(message, type = "info", duration = 3000) {
      const id = this.counter++;
      const toast = {
        id,
        message,
        type,
        visible: true,
      };

      this.list.push(toast);

      setTimeout(() => {
        this.removeToast(id);
      }, duration);
    },

    removeToast(id) {
      const index = this.list.findIndex((t) => t.id === id);
      if (index !== -1) {
        this.list[index].visible = false;
        setTimeout(() => {
          this.list.splice(index, 1);
        }, 300);
      }
    },
  });
});
Alpine.start();
