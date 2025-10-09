class GiftService extends HTMLElement {
  constructor() {
    super();
    this.products = [];
    this.addedProducts = new Set();
    this.isLoading = false;
    this.isRendered = false;
  }

  connectedCallback() {
    this.init();
  }

  async init() {
    console.log("🎁 Gift Service component initialized");
    await this.loadCategoryProducts();
  }

  async loadCategoryProducts() {
    try {
      const response = await zid.store.product.fetchAll("1296612");

      if (response?.data?.products) {
        this.products = response.data.products.data;

        if (this.products.length > 0) {
          this.renderGiftService();
          this.updateParentComponent();
        }
      }
    } catch (error) {
      console.error("❌ Failed to load gift products:", error);
    }
  }

  updateParentComponent() {
    const parentEl = document.querySelector("[x-data*='productPage']");
    if (parentEl) {
      const parent = Alpine?.$data(parentEl);
      if (parent) {
        parent.hasRelatedProducts = true;
      }
    }
  }

  renderGiftService() {
    if (this.isRendered) return;

    this.innerHTML = `<div class="bg-custom-800 rounded-2xl p-4 mt-6">
      <div class="flex gap-1 mb-3 border-b border-custom-100 pb-2.5">
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M14.2186 17.4688C14.2186 17.1455 14.0902 16.8355 13.8617 16.607C13.6331 16.3784 13.3231 16.25 12.9999 16.25C12.6766 16.25 12.3666 16.3784 12.1381 16.607C11.9095 16.8355 11.7811 17.1455 11.7811 17.4688C11.7811 17.792 11.9095 18.102 12.1381 18.3305C12.3666 18.5591 12.6766 18.6875 12.9999 18.6875C13.3231 18.6875 13.6331 18.5591 13.8617 18.3305C14.0902 18.102 14.2186 17.792 14.2186 17.4688ZM13.7994 7.97875C13.7632 7.77896 13.6535 7.59996 13.492 7.47698C13.3304 7.35401 13.1287 7.29598 12.9264 7.31433C12.7242 7.33267 12.5362 7.42606 12.3994 7.5761C12.2626 7.72614 12.187 7.92196 12.1874 8.125V13.8125L12.2004 13.9588C12.2365 14.1585 12.3462 14.3375 12.5078 14.4605C12.6693 14.5835 12.8711 14.6415 13.0733 14.6232C13.2755 14.6048 13.4635 14.5114 13.6003 14.3614C13.7371 14.2114 13.8127 14.0155 13.8124 13.8125V8.125L13.7994 7.97875ZM12.9999 3.25C11.3083 3.24943 9.64573 3.68895 8.17545 4.52538C6.70518 5.3618 5.4778 6.56636 4.61393 8.02068C3.75006 9.475 3.27941 11.129 3.24824 12.8203C3.21706 14.5116 3.62643 16.1818 4.43611 17.667L3.28236 21.7133C3.24177 21.8553 3.24069 22.0058 3.27924 22.1484C3.31779 22.2911 3.39451 22.4205 3.50115 22.5228C3.60778 22.6251 3.7403 22.6964 3.88443 22.729C4.02856 22.7616 4.17884 22.7542 4.31911 22.7078L8.11836 21.4419C9.41326 22.1901 10.8629 22.6305 12.3553 22.7289C13.8476 22.8273 15.3425 22.581 16.7244 22.0092C18.1063 21.4374 19.3382 20.5554 20.3247 19.4313C21.3112 18.3072 22.0259 16.9713 22.4135 15.5269C22.8011 14.0824 22.8512 12.5682 22.5599 11.1012C22.2687 9.63433 21.6439 8.25407 20.7339 7.06726C19.8238 5.88044 18.653 4.91888 17.3119 4.25696C15.9708 3.59504 14.4954 3.2505 12.9999 3.25ZM4.87486 13C4.87513 11.1972 5.47495 9.44575 6.57989 8.02129C7.68483 6.59683 9.23214 5.5803 10.9782 5.13173C12.7243 4.68317 14.5699 4.82805 16.2246 5.54356C17.8793 6.25907 19.2491 7.50458 20.1182 9.084C20.9874 10.6634 21.3066 12.487 21.0255 14.2678C20.7445 16.0485 19.8792 17.6852 18.5659 18.9202C17.2526 20.1552 15.5659 20.9183 13.7713 21.0895C11.9766 21.2607 10.1761 20.8301 8.65299 19.8656C8.55111 19.801 8.43613 19.7599 8.31639 19.7453C8.19665 19.7307 8.07516 19.7429 7.96074 19.7811L5.26649 20.6798L6.09524 17.7856C6.12544 17.679 6.13352 17.5674 6.11899 17.4576C6.10445 17.3478 6.06762 17.2421 6.01074 17.147C5.26658 15.8918 4.87422 14.4593 4.87486 13Z" fill="#3D0B17"/>
        </svg>
        <p class="text-sm font-normal text-primary">لتتمكن من اضافة هذا المنتج للسلة ... اضف احدى العناصر التالية اولا</p>
      </div>

      <custom-slider 
        section-id="gift-service-slider"
        config='{"slidesPerView": 2, "spaceBetween": 10, "breakpoints": {"640": {"slidesPerView": 4}}}'
        class="gift-service-slider">
        ${this.products
          .map((product) => this.renderProductCard(product))
          .join("")}
      </custom-slider></div>
    `;

    requestAnimationFrame(() => {
      this.attachEventListeners();
    });

    this.isRendered = true;
  }

  renderProductCard(product) {
    const imageUrl =
      product.images?.[0]?.image?.thumbnail || product.product_img;
    const price = product.formatted_price || "";
    const salePrice = product.formatted_sale_price || "";

    return `
      <div class="gift-product-card  text-center" data-product-id="${
        product.id
      }">
        
        <div class="aspect-auto relative">
          <img src="${imageUrl}" 
               alt="${product.name}"
               class="w-full h-full object-cover rounded-2xl">
        </div>
        
        <div class="py-3">
          <h4 class="text-sm font-normal line-clamp-2 mb-2">${product.name}</h4>
          
          <div class="flex items-center justify-center gap-1 mb-3">
            <span class="text-primary font-semibold text-sm">${
              salePrice || price
            }</span>
            ${
              salePrice
                ? `<span class="text-xs text-gray-400 line-through">${price}</span>`
                : ""
            }
          </div>
          
          <button type="button"
            class="product-toggle-btn w-full flex items-center justify-center gap-2 py-2 px-3 rounded-2xl text-sm font-medium text-primary border border-primary transition-colors"
            data-product='${JSON.stringify(product).replace(/'/g, "&#39;")}'>
            <svg class="hidden product-check" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M7.5 12.75L3.75 9L4.8075 7.935L7.5 10.6275L13.1925 4.935L14.25 6M9 1.5C8.01509 1.5 7.03982 1.69399 6.12987 2.0709C5.21993 2.44781 4.39314 3.00026 3.6967 3.6967C2.29018 5.10322 1.5 7.01088 1.5 9C1.5 10.9891 2.29018 12.8968 3.6967 14.3033C4.39314 14.9997 5.21993 15.5522 6.12987 15.9291C7.03982 16.306 8.01509 16.5 9 16.5C10.9891 16.5 12.8968 15.7098 14.3033 14.3033C15.7098 12.8968 16.5 10.9891 16.5 9C16.5 8.01509 16.306 7.03982 15.9291 6.12987C15.5522 5.21993 14.9997 4.39314 14.3033 3.6967C13.6069 3.00026 12.7801 2.44781 11.8701 2.0709C10.9602 1.69399 9.98491 1.5 9 1.5Z" fill="white"/>
            </svg>
            <svg class="hidden loading-spinner animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span class="button-text">اضافة</span>
          </button>
        </div>
      </div>
    `;
  }

  attachEventListeners() {
    const buttons = this.querySelectorAll(".product-toggle-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();

        // Get the button element (might be clicked on child element)
        const button = e.target.closest(".product-toggle-btn");
        if (!button) return;

        const productData = button.getAttribute("data-product");
        if (!productData) {
          console.error("No product data found on button");
          return;
        }

        try {
          const product = JSON.parse(productData);
          if (!product || !product.id) {
            console.error("Invalid product data:", product);
            return;
          }
          this.toggleProduct(product);
        } catch (error) {
          console.error("Failed to parse product data:", error);
        }
      });
    });
  }

  isAdded(productId) {
    return this.addedProducts.has(productId);
  }

  hasAnyAdded() {
    return this.addedProducts.size > 0;
  }

  updateProductCard(productId, isAdded) {
    const card = this.querySelector(`[data-product-id="${productId}"]`);
    if (!card) return;

    const checkIcon = card.querySelector(".product-check");
    const spinner = card.querySelector(".loading-spinner");
    const button = card.querySelector(".product-toggle-btn");
    const buttonText = button.querySelector(".button-text");

    if (spinner) {
      spinner.classList.add("hidden");
    }

    if (isAdded) {
      checkIcon.classList.remove("hidden");
      button.classList.add("bg-primary", "text-white", "border-primary");
      button.classList.remove("text-primary");
      button.disabled = true;
      buttonText.textContent = "تمت الإضافة";
    }
  }

  async toggleProduct(product) {
    if (!product || !product.id) {
      console.error("Invalid product passed to toggleProduct:", product);
      return;
    }

    if (this.isLoading || this.isAdded(product.id)) return;

    await this.addToCart(product);
  }

  async addToCart(product) {
    if (this.isLoading || !product || !product.id) return;

    this.isLoading = true;

    const card = this.querySelector(`[data-product-id="${product.id}"]`);
    const spinner = card?.querySelector(".loading-spinner");

    if (spinner) {
      spinner.classList.remove("hidden");
    }

    try {
      const response = await zid.store.cart.addProduct({
        productId: product.id,
        quantity: 1,
      });

      if (response?.status === "success") {
        this.addedProducts.add(product.id);
        this.updateProductCard(product.id, true);

        // Notify that gift requirement is met
        window.dispatchEvent(
          new CustomEvent("gift:added", {
            detail: {
              count: this.addedProducts.size,
              hasGift: this.addedProducts.size > 0,
            },
          })
        );
      } else {
        this.showToast("خطأ في الإضافة", "error");
        if (spinner) spinner.classList.add("hidden");
      }
    } catch (error) {
      console.error("Gift service add error:", error);
      this.showToast("خطأ في الإضافة", "error");
      if (spinner) spinner.classList.add("hidden");
    } finally {
      this.isLoading = false;
    }
  }

  showToast(message, type = "info") {
    if (typeof Alpine !== "undefined" && Alpine.store("toasts")) {
      Alpine.store("toasts").createToast(message, type);
    } else {
      console.log(`Toast [${type}]: ${message}`);
    }
  }
}

customElements.define("gift-service", GiftService);
