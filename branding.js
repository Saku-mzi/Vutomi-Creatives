const brandingCategories = document.querySelectorAll(".brandingCategory");
const brandingSections = document.querySelectorAll(
  ".brandingCategorySection"
);
const brandingArrows = document.querySelectorAll(".brandingArrow");

function updateProductCarousel(section) {
  const products = section.querySelectorAll(".brandingPanel");
  const currentIndex = Number(section.dataset.currentIndex);
  const previousIndex =
    (currentIndex + products.length - 1) % products.length;
  const nextIndex = (currentIndex + 1) % products.length;

  products.forEach((product, productIndex) => {
    product.classList.remove(
      "brandingPreviousPanel",
      "brandingCurrentPanel",
      "brandingNextPanel"
    );
    product.setAttribute("aria-hidden", "true");

    if (productIndex === previousIndex) {
      product.classList.add("brandingPreviousPanel");
    } else if (productIndex === currentIndex) {
      product.classList.add("brandingCurrentPanel");
      product.setAttribute("aria-hidden", "false");
    } else if (productIndex === nextIndex) {
      product.classList.add("brandingNextPanel");
    }
  });
}

function showBrandingSection(category) {
  const sectionId = category.getAttribute("aria-controls");
  const selectedSection = document.getElementById(sectionId);

  if (selectedSection === null) {
    throw new Error("The selected branding section was not found.");
  }

  brandingCategories.forEach((categoryButton) => {
    const isSelected = categoryButton === category;
    categoryButton.classList.toggle("selectedCategory", isSelected);
    categoryButton.setAttribute("aria-pressed", String(isSelected));
  });

  brandingSections.forEach((section) => {
    section.hidden = section !== selectedSection;
  });
}

brandingSections.forEach((section) => {
  updateProductCarousel(section);
});

brandingCategories.forEach((category) => {
  category.addEventListener("click", () => {
    showBrandingSection(category);
  });
});

brandingArrows.forEach((arrow) => {
  arrow.addEventListener("click", () => {
    const section = arrow.closest(".brandingCategorySection");

    if (section === null) {
      throw new Error("The product carousel section was not found.");
    }

    const products = section.querySelectorAll(".brandingPanel");
    const direction = arrow.dataset.direction === "next" ? 1 : -1;
    const currentIndex = Number(section.dataset.currentIndex);

    section.dataset.currentIndex = String(
      (currentIndex + direction + products.length) % products.length
    );

    updateProductCarousel(section);
  });
});
