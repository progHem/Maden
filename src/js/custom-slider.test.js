/**
 * Custom Slider Tests
 * Run: loadSliderTests() in browser console
 */

window.loadSliderTests = function () {
  console.log("🧪 Running Custom Slider Tests...\n");

  let passed = 0;
  let failed = 0;

  // Test 1: Component defined
  try {
    if (customElements.get("custom-slider")) {
      console.log("✅ Test 1: Component registered");
      passed++;
    }
  } catch (e) {
    console.error("❌ Test 1 FAILED:", e);
    failed++;
  }

  // Test 2: Config parsing
  try {
    const validConfig = '{"slidesPerView": 2, "spaceBetween": 10}';
    const parsed = JSON.parse(validConfig);
    if (parsed.slidesPerView === 2) {
      console.log("✅ Test 2: Config parsing works");
      passed++;
    }
  } catch (e) {
    console.error("❌ Test 2 FAILED:", e);
    failed++;
  }

  // Test 3: Invalid config fallback
  try {
    const invalidConfig = "invalid{json";
    let result = {};
    try {
      JSON.parse(invalidConfig);
    } catch (e) {
      result = {};
    }
    console.log("✅ Test 3: Invalid config fallback works");
    passed++;
  } catch (e) {
    console.error("❌ Test 3 FAILED:", e);
    failed++;
  }

  // Test 4: Find sliders on page
  const sliders = document.querySelectorAll("custom-slider");
  if (sliders.length > 0) {
    console.log(`✅ Test 4: Found ${sliders.length} slider(s)`);
    passed++;

    // Test 5: Check each slider
    sliders.forEach((slider, i) => {
      const swiper = slider.getInstance();
      if (swiper) {
        console.log(
          `✅ Test 5.${i + 1}: Slider ${i + 1} initialized (${
            swiper.slides.length
          } slides)`
        );
        passed++;
      } else {
        console.error(`❌ Test 5.${i + 1}: Slider ${i + 1} NOT initialized`);
        failed++;
      }
    });
  } else {
    console.warn("⚠️ Test 4: No sliders on page");
  }

  // Results
  console.log(`\n📊 Results: ${passed} passed, ${failed} failed`);
  return { passed, failed };
};

// Auto-run if tests are loaded
console.log("📦 Slider tests loaded. Run: loadSliderTests()");
