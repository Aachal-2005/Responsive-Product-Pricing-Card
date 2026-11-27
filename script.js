const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");
const priceElements = document.querySelectorAll(".price");

function updatePricing(billingPeriod) {
  priceElements.forEach((priceElement) => {
    const amount = priceElement.dataset[billingPeriod];
    const period = billingPeriod === "monthly" ? "month" : "year";

    priceElement.innerHTML = `₹${amount} <small>/${period}</small>`;
  });

  monthlyBtn.classList.toggle("active", billingPeriod === "monthly");
  yearlyBtn.classList.toggle("active", billingPeriod === "yearly");
}

monthlyBtn.addEventListener("click", () => updatePricing("monthly"));
yearlyBtn.addEventListener("click", () => updatePricing("yearly"));

function selectPlan(planName) {
  alert(`Thank you for choosing the ${planName} plan!`);
}
