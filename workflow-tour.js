/* ==========================================================================
   Crate Quiet 3-Column Client-Facing Bento Micro-Interactions
   - 1 tiny working control per card, zero emojis, zero autopilot bloat
   ========================================================================== */
(function () {
  function checkSvg() {
    return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  }

  document.addEventListener("DOMContentLoaded", () => {
    /* Card 1: Public Shop Cart micro-interaction */
    const cartPill = document.getElementById("cb-cart-pill");
    const shopAction = document.getElementById("cb-shop-action");
    let shopQty = 0;

    function renderShopCard() {
      if (!cartPill || !shopAction) return;
      cartPill.textContent = `Cart (${shopQty})`;
      cartPill.classList.add("bump");
      setTimeout(() => cartPill.classList.remove("bump"), 170);

      if (shopQty === 0) {
        shopAction.innerHTML = `<button class="cb-btn-amber" data-cb-shop="add" type="button">Add to Quote</button>`;
      } else {
        shopAction.innerHTML = `
          <div class="cb-in-cart">
            <button class="cb-btn-muted" data-cb-shop="remove" type="button">Remove</button>
            <div class="cb-stepper">
              <button data-cb-shop="dec" type="button">−</button>
              <span>${shopQty}</span>
              <button data-cb-shop="inc" type="button">+</button>
            </div>
          </div>`;
      }
    }

    if (shopAction) {
      shopAction.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cb-shop]");
        if (!btn) return;
        const act = btn.getAttribute("data-cb-shop");
        if (act === "add") shopQty = 1;
        else if (act === "remove") shopQty = 0;
        else if (act === "inc") shopQty = Math.min(9, shopQty + 1);
        else if (act === "dec") shopQty = Math.max(0, shopQty - 1);
        renderShopCard();
      });
    }

    /* Card 2: Client-Editable Estimate micro-interaction */
    const estQtyEl = document.getElementById("cb-est-qty");
    const estLineEl = document.getElementById("cb-est-line");
    const estTotalEl = document.getElementById("cb-est-total");
    const estPillEl = document.getElementById("cb-est-pill");
    const estAcceptBtn = document.getElementById("cb-est-accept");
    let estQty = 1;
    let estAccepted = false;

    function renderEstCard() {
      if (!estQtyEl || !estLineEl || !estTotalEl) return;
      const lineTotal = estQty * 350;
      const grandTotal = 1500 + lineTotal;
      estQtyEl.textContent = String(estQty);
      estLineEl.textContent = `$${lineTotal.toLocaleString()}`;
      estTotalEl.textContent = `$${grandTotal.toLocaleString()}`;
      if (estPillEl) {
        estPillEl.className = `cb-status-pill ${estAccepted ? "green" : "amber"}`;
        estPillEl.innerHTML = estAccepted ? `${checkSvg()} Accepted` : "Awaiting review";
      }
      if (estAcceptBtn) {
        estAcceptBtn.innerHTML = estAccepted ? `${checkSvg()} Accepted` : "Accept";
      }
    }

    document.querySelectorAll("[data-cb-est]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const d = Number(btn.getAttribute("data-cb-est"));
        estQty = Math.max(1, Math.min(9, estQty + d));
        estAccepted = false;
        renderEstCard();
      });
    });

    if (estAcceptBtn) {
      estAcceptBtn.addEventListener("click", () => {
        estAccepted = !estAccepted;
        renderEstCard();
      });
    }

    /* Card 3: E-Sign & Online Pay micro-interaction */
    const payBtn = document.getElementById("cb-sign-pay");
    const payPill = document.getElementById("cb-pay-pill");
    const payBal = document.getElementById("cb-pay-bal");
    let paid = false;

    if (payBtn) {
      payBtn.addEventListener("click", () => {
        paid = !paid;
        payBtn.classList.toggle("done", paid);
        payBtn.innerHTML = paid
          ? `<span style="display:inline-flex;align-items:center;gap:6px;">${checkSvg()} Signed &amp; Paid in Full</span><span style="font-size:11px;opacity:0.8;">Filed</span>`
          : `<span>Sign Agreement &amp; Pay</span><span style="font-size:11px;opacity:0.85;">$2,200</span>`;
        if (payPill) {
          payPill.className = `cb-status-pill ${paid ? "green" : "amber"}`;
          payPill.innerHTML = paid ? `${checkSvg()} Paid` : "Balance due";
        }
        if (payBal) {
          payBal.textContent = paid ? "Balance due: $0" : "Balance due: $2,200";
        }
      });
    }
  });
})();
