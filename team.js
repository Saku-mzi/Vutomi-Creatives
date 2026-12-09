const teamCards = document.querySelectorAll(".karata");

teamCards.forEach((card) => {
  card.addEventListener("click", () => {
    const dialogId = card.getAttribute("aria-controls");
    const detailsDialog = document.getElementById(dialogId);

    if (detailsDialog === null) {
      throw new Error("The team member dialog was not found.");
    }

    detailsDialog.showModal();
  });
});
