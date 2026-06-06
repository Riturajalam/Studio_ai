const ctaButtons = document.querySelectorAll(".scroll-cta");
const priceCards = document.querySelectorAll(".price-card");
const choices = document.querySelectorAll(".choice");
const leadForm = document.querySelector("#leadForm");
const formNote = document.querySelector("#formNote");

ctaButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.target);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

priceCards.forEach((card) => {
  card.addEventListener("click", () => {
    priceCards.forEach((item) => item.classList.remove("is-selected"));
    card.classList.add("is-selected");
  });
});

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    choices.forEach((item) => item.classList.remove("is-selected"));
    choice.classList.add("is-selected");
  });
});

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedPlan = document.querySelector(".price-card.is-selected")?.dataset.plan || "Starter";
  const selectedTest = document.querySelector(".choice.is-selected")?.textContent || "Studio background";
  formNote.textContent = `You're on the list for the ${selectedPlan} plan and ${selectedTest} sample.`;
  formNote.classList.add("is-success");
  leadForm.reset();
});
