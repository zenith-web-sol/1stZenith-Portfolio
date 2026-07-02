/* =====================
   CALCULATOR.JS
   SolarVolt — Savings Calculator
   ===================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const billSlider  = document.getElementById('monthly-bill');
  const sunSlider   = document.getElementById('sun-hours');
  const roofSlider  = document.getElementById('roof-size');

  const billDisplay   = document.getElementById('bill-display');
  const sunDisplay    = document.getElementById('sun-display');
  const roofDisplay   = document.getElementById('roof-display');

  const systemSizeEl   = document.getElementById('system-size');
  const annualSavingsEl = document.getElementById('annual-savings');
  const lifetimeSavingsEl = document.getElementById('lifetime-savings');
  const paybackEl      = document.getElementById('payback');

  if (!billSlider) return;

  // Update range track fill using CSS custom property
  function updateTrackFill(slider) {
    const min = parseFloat(slider.min);
    const max = parseFloat(slider.max);
    const val = parseFloat(slider.value);
    const pct = ((val - min) / (max - min)) * 100;
    slider.style.setProperty('--range-progress', pct + '%');
  }

  function calculate() {
    const monthlyBill = parseFloat(billSlider.value);
    const sunHours    = parseFloat(sunSlider.value);
    const roofSqFt    = parseFloat(roofSlider.value);

    // Display raw values
    billDisplay.textContent = monthlyBill;
    sunDisplay.textContent  = sunHours;
    roofDisplay.textContent = roofSqFt;

    updateTrackFill(billSlider);
    updateTrackFill(sunSlider);
    updateTrackFill(roofSlider);

    // ── Calculation logic ──
    // kWh consumed per month ≈ bill / utility rate
    const utilityRate = 0.14; // $/kWh (avg US residential)
    const monthlyKwh  = monthlyBill / utilityRate;

    // System size needed in kW
    // kW = monthly kWh / (sun hours/day * 30 days * derate factor)
    const derate = 0.80;
    const systemKw = monthlyKwh / (sunHours * 30 * derate);

    // Max system size from roof (approx 15 sqft per panel, 400W per panel)
    const maxPanels     = Math.floor(roofSqFt / 20);
    const maxSystemKw   = maxPanels * 0.40;

    // Actual system size (capped by roof)
    const actualKw = Math.min(systemKw, maxSystemKw);

    // Solar coverage ratio (what % of usage can solar provide)
    const solarCoverage = Math.min(actualKw / systemKw, 1);

    // Annual savings (70% solar offset * bill * 12 * coverage)
    const solarOffset   = 0.70; // production vs consumption offset
    const annualSavings = monthlyBill * 12 * solarOffset * solarCoverage;

    // Lifetime savings (25 years, 2% annual rate escalation)
    let lifetimeSavings = 0;
    let currentSavings  = annualSavings;
    const escalationRate = 0.02;
    for (let y = 0; y < 25; y++) {
      lifetimeSavings += currentSavings;
      currentSavings  *= (1 + escalationRate);
    }

    // Payback period
    // Rough system cost before incentives: $3.50/W
    const systemCostGross = actualKw * 1000 * 3.50;
    const taxCredit        = systemCostGross * 0.30;
    const netCost          = systemCostGross - taxCredit;
    const paybackYearsLow  = Math.round(netCost / (annualSavings * 1.05));
    const paybackYearsHigh = Math.round(netCost / (annualSavings * 0.90));

    // ── Update DOM ──
    animateValue(systemSizeEl,    `${actualKw.toFixed(1)} kW`);
    animateValue(annualSavingsEl, `$${Math.round(annualSavings).toLocaleString()}`);
    animateValue(lifetimeSavingsEl, `$${Math.round(lifetimeSavings).toLocaleString()}`);
    animateValue(paybackEl,       `${Math.max(paybackYearsLow, 5)}–${Math.max(paybackYearsHigh, 6)} Years`);
  }

  // Quick flash animation on value change
  function animateValue(el, newVal) {
    if (!el) return;
    if (el.textContent === newVal) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(4px)';
    setTimeout(() => {
      el.textContent = newVal;
      el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 100);
    setTimeout(() => {
      el.style.transition = '';
    }, 400);
  }

  // Init track fills
  [billSlider, sunSlider, roofSlider].forEach(sl => {
    updateTrackFill(sl);
    sl.addEventListener('input', calculate);
  });

  // Initial calculation
  calculate();

});
