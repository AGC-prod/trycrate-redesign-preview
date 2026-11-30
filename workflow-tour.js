/* ==========================================================================
   Crate Contrasting Scroll-Driven 16-Card Feature Rail + Micro-Interactions
   - Working controls across all 16 standout Crate feature cards
   - Sticky scroll-driven horizontal rail with accelerating velocity curve:
     Cards 1–3 start aligned, file out right-to-left, and accelerate smoothly
     across Cards 4–16 until scroll returns cleanly to the page
   ========================================================================== */
(function () {
  function checkSvg() {
    return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  }

  document.addEventListener("DOMContentLoaded", () => {
    /* Card 1: Public Shop & Cart */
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

    /* Card 2: Clients Edit Estimates */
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

    /* Card 3: Document Signing */
    const signBtn = document.getElementById("cb-sign-btn");
    const signPill = document.getElementById("cb-sign-pill");
    let signed = false;

    if (signBtn) {
      signBtn.addEventListener("click", () => {
        signed = !signed;
        signBtn.classList.toggle("done", signed);
        signBtn.innerHTML = signed
          ? `<span style="display:inline-flex;align-items:center;gap:6px;">${checkSvg()} Signed</span><span style="font-size:11px;opacity:0.8;">Filed</span>`
          : `<span>Sign Agreement</span><span style="font-size:11px;opacity:0.85;">One tap</span>`;
        if (signPill) {
          signPill.className = `cb-status-pill ${signed ? "green" : "amber"}`;
          signPill.innerHTML = signed ? `${checkSvg()} Signed` : "Awaiting signature";
        }
      });
    }

    /* Card 4: Online Pay (Stripe · ACH · Tracked Zelle + Quick Copy) */
    const payBtn = document.getElementById("cb-pay-btn");
    const payPill = document.getElementById("cb-pay-pill");
    const payBal = document.getElementById("cb-pay-bal");
    const payCopy = document.getElementById("cb-pay-copy");
    let paid = false;

    if (payBtn) {
      payBtn.addEventListener("click", () => {
        paid = !paid;
        payBtn.classList.toggle("done", paid);
        payBtn.innerHTML = paid ? `${checkSvg()} Paid in Full` : "Pay $2,200";
        if (payPill) {
          payPill.className = `cb-status-pill ${paid ? "green" : "amber"}`;
          payPill.innerHTML = paid ? `${checkSvg()} Paid` : "Balance due";
        }
        if (payBal) {
          payBal.textContent = paid ? "$0 due" : "$2,200 due";
        }
      });
    }

    if (payCopy) {
      let copyTimer = 0;
      payCopy.addEventListener("click", () => {
        payCopy.classList.add("copied");
        payCopy.textContent = "Copied";
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          payCopy.classList.remove("copied");
          payCopy.textContent = "Copy link";
        }, 1500);
      });
    }

    /* Card 5: Conflict-Free Availability Matrix */
    const availBtn = document.getElementById("cb-avail-btn");
    const availPill = document.getElementById("cb-avail-pill");
    const availDay3 = document.getElementById("cb-avail-day3");
    const availDay3Txt = document.getElementById("cb-avail-day3-txt");
    let subRentQueued = false;

    if (availBtn) {
      availBtn.addEventListener("click", () => {
        subRentQueued = !subRentQueued;
        availBtn.classList.toggle("done", subRentQueued);
        availBtn.innerHTML = subRentQueued ? `${checkSvg()} Sub-rental queued` : "Flag sub-rental";
        if (availPill) {
          availPill.className = `cb-status-pill ${subRentQueued ? "green" : "red"}`;
          availPill.innerHTML = subRentQueued ? `${checkSvg()} Covered · Sub-rent` : "Conflict · Dec 3";
        }
        if (availDay3) {
          availDay3.classList.toggle("conflict", !subRentQueued);
          availDay3.classList.toggle("resolved", subRentQueued);
        }
        if (availDay3Txt) {
          availDay3Txt.textContent = subRentQueued ? "+1 sub-rent" : "2 / 1 req";
        }
      });
    }

    /* Card 6: ShareGrid Desk Sync */
    const sgBtn = document.getElementById("cb-sg-btn");
    const sgPill = document.getElementById("cb-sg-pill");
    const sgMeta = document.getElementById("cb-sg-meta");
    let sgSynced = false;

    if (sgBtn) {
      sgBtn.addEventListener("click", () => {
        sgSynced = !sgSynced;
        sgBtn.classList.toggle("done", sgSynced);
        sgBtn.innerHTML = sgSynced ? `${checkSvg()} Calendar blocked · Pack sheet ready` : "Sync to Prep";
        if (sgPill) {
          sgPill.className = `cb-status-pill ${sgSynced ? "green" : "blue"}`;
          sgPill.innerHTML = sgSynced ? `${checkSvg()} Synced to Prep` : "New booking";
        }
        if (sgMeta) {
          sgMeta.textContent = sgSynced ? "Synced · Pack sheet #4918" : "ShareGrid Desk";
        }
      });
    }

    /* Card 7: Kit & Sub-Item Barcode Scanning */
    const kitBtn = document.getElementById("cb-kit-btn");
    const kitPill = document.getElementById("cb-kit-pill");
    const kitLast = document.getElementById("cb-kit-last");
    const kitLastMark = document.getElementById("cb-kit-last-mark");
    let kitComplete = false;

    if (kitBtn) {
      kitBtn.addEventListener("click", () => {
        kitComplete = !kitComplete;
        kitBtn.classList.toggle("done", kitComplete);
        kitBtn.innerHTML = kitComplete ? `${checkSvg()} Ready to release` : "Scan last item";
        if (kitPill) {
          kitPill.className = `cb-status-pill ${kitComplete ? "green" : "amber"}`;
          kitPill.innerHTML = kitComplete ? `${checkSvg()} 4 / 4 ready` : "3 / 4 packed";
        }
        if (kitLast) kitLast.classList.toggle("done", kitComplete);
        if (kitLastMark) {
          kitLastMark.className = kitComplete ? "cb-check-mark" : "cb-check-pending";
          kitLastMark.textContent = kitComplete ? "✓" : "Scan";
        }
      });
    }

    /* Card 8: Built-in L&D and Sub-Rentals */
    const ldBtn = document.getElementById("cb-ld-btn");
    const ldPill = document.getElementById("cb-ld-pill");
    const ldMeta = document.getElementById("cb-ld-meta");
    let ldBilled = false;

    if (ldBtn) {
      ldBtn.addEventListener("click", () => {
        ldBilled = !ldBilled;
        ldBtn.classList.toggle("done", ldBilled);
        ldBtn.innerHTML = ldBilled ? `${checkSvg()} Added to INV-26-760` : "Add to invoice";
        if (ldPill) {
          ldPill.className = `cb-status-pill ${ldBilled ? "green" : "red"}`;
          ldPill.innerHTML = ldBilled ? `${checkSvg()} Billed · +$85` : "Open claim";
        }
        if (ldMeta) {
          ldMeta.textContent = ldBilled ? "Line added to INV-26-760" : "Attached to customer";
        }
      });
    }

    /* Card 9: Consignor Payouts */
    const conBtn = document.getElementById("cb-con-btn");
    const conPill = document.getElementById("cb-con-pill");
    let conPaid = false;

    if (conBtn) {
      conBtn.addEventListener("click", () => {
        conPaid = !conPaid;
        conBtn.classList.toggle("done", conPaid);
        conBtn.innerHTML = conPaid ? `${checkSvg()} Settled · $630` : "Mark paid";
        if (conPill) {
          conPill.className = `cb-status-pill ${conPaid ? "green" : "amber"}`;
          conPill.innerHTML = conPaid ? `${checkSvg()} Settled` : "Unpaid";
        }
      });
    }

    /* Card 10: Equipment Rental Health */
    const healthBtn = document.getElementById("cb-health-btn");
    const healthPill = document.getElementById("cb-health-pill");
    let healthDone = false;

    if (healthBtn) {
      healthBtn.addEventListener("click", () => {
        healthDone = !healthDone;
        healthBtn.classList.toggle("done", healthDone);
        healthBtn.innerHTML = healthDone ? `${checkSvg()} Service cleared` : "Log service";
        if (healthPill) {
          healthPill.className = `cb-status-pill ${healthDone ? "green" : "amber"}`;
          healthPill.innerHTML = healthDone ? `${checkSvg()} Healthy` : "Service due";
        }
      });
    }

    /* Card 11: Igloohome Smart Access */
    const iglooBtn = document.getElementById("cb-igloo-btn");
    const iglooPill = document.getElementById("cb-igloo-pill");
    const iglooCode = document.getElementById("cb-igloo-code");
    let iglooActive = false;

    if (iglooBtn) {
      iglooBtn.addEventListener("click", () => {
        iglooActive = !iglooActive;
        iglooBtn.classList.toggle("done", iglooActive);
        iglooBtn.innerHTML = iglooActive ? `${checkSvg()} PIN 482910# · Sent` : "Generate PIN";
        if (iglooPill) {
          iglooPill.className = `cb-status-pill ${iglooActive ? "green" : "amber"}`;
          iglooPill.innerHTML = iglooActive ? `${checkSvg()} Active PIN` : "PIN pending";
        }
        if (iglooCode) {
          iglooCode.textContent = iglooActive ? "482910#" : "••••••";
        }
      });
    }

    /* Card 12: Job Budgets & Margins */
    const budBtn = document.getElementById("cb-bud-btn");
    const budPill = document.getElementById("cb-bud-pill");
    let budLocked = false;

    if (budBtn) {
      budBtn.addEventListener("click", () => {
        budLocked = !budLocked;
        budBtn.classList.toggle("done", budLocked);
        budBtn.innerHTML = budLocked ? `${checkSvg()} Budget locked` : "Lock budget";
        if (budPill) {
          budPill.className = `cb-status-pill ${budLocked ? "green" : "blue"}`;
          budPill.innerHTML = budLocked ? `${checkSvg()} Approved` : "In review";
        }
      });
    }

    /* Card 13: Contractor Payouts */
    const crewBtn = document.getElementById("cb-crew-btn");
    const crewPill = document.getElementById("cb-crew-pill");
    let crewQueued = false;

    if (crewBtn) {
      crewBtn.addEventListener("click", () => {
        crewQueued = !crewQueued;
        crewBtn.classList.toggle("done", crewQueued);
        crewBtn.innerHTML = crewQueued ? `${checkSvg()} Payout queued` : "Approve payout";
        if (crewPill) {
          crewPill.className = `cb-status-pill ${crewQueued ? "green" : "amber"}`;
          crewPill.innerHTML = crewQueued ? `${checkSvg()} Queued` : "Pending";
        }
      });
    }

    /* Card 14: Tasks & Floor Handoffs */
    const taskBtn = document.getElementById("cb-task-btn");
    const taskPill = document.getElementById("cb-task-pill");
    let taskDone = false;

    if (taskBtn) {
      taskBtn.addEventListener("click", () => {
        taskDone = !taskDone;
        taskBtn.classList.toggle("done", taskDone);
        taskBtn.innerHTML = taskDone ? `${checkSvg()} Completed` : "Mark complete";
        if (taskPill) {
          taskPill.className = `cb-status-pill ${taskDone ? "green" : "amber"}`;
          taskPill.innerHTML = taskDone ? `${checkSvg()} Done` : "Open";
        }
      });
    }

    /* Card 15: Unified Client Messages */
    const msgBtn = document.getElementById("cb-msg-btn");
    const msgPill = document.getElementById("cb-msg-pill");
    let msgSent = false;

    if (msgBtn) {
      msgBtn.addEventListener("click", () => {
        msgSent = !msgSent;
        msgBtn.classList.toggle("done", msgSent);
        msgBtn.innerHTML = msgSent ? `${checkSvg()} Sent · Logged on order` : "Send quick reply";
        if (msgPill) {
          msgPill.className = `cb-status-pill ${msgSent ? "green" : "blue"}`;
          msgPill.innerHTML = msgSent ? `${checkSvg()} Replied` : "1 unread";
        }
      });
    }

    /* Card 16: Custom Themes & Branding (live preset switcher) */
    const themePill = document.getElementById("cb-theme-pill");
    const themeBtns = document.querySelectorAll("[data-cb-theme]");
    themeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = btn.getAttribute("data-cb-theme");
        const label = btn.getAttribute("data-cb-theme-label") || preset;
        if (window.CrateProto && typeof window.CrateProto.applyPreset === "function") {
          window.CrateProto.applyPreset(preset);
        }
        themeBtns.forEach((b) => b.classList.toggle("active", b === btn));
        if (themePill) themePill.textContent = label;
      });
    });

    /* ======================================================================
       Scroll-Driven Horizontal Card Rail with Progressive Velocity Curve
       ====================================================================== */
    const runway = document.getElementById("workflow");
    const track = document.getElementById("cb-track");
    const progFill = document.getElementById("cb-rail-prog");
    const countEl = document.getElementById("cb-rail-count");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (runway && track) {
      const totalCards = track.querySelectorAll(".cb-card").length || 16;
      let maxShift = 0;
      let targetX = 0;
      let currentX = 0;
      let rafId = 0;
      let active = false;

      function isDesktopRail() {
        return window.innerWidth > 960 && !reduceMotion.matches;
      }

      function measure() {
        active = isDesktopRail();
        if (!active) {
          runway.style.height = "";
          track.style.transform = "";
          maxShift = 0;
          targetX = 0;
          currentX = 0;
          return;
        }
        maxShift = Math.max(0, track.scrollWidth - window.innerWidth);
        const runwayHeight = window.innerHeight + Math.min(Math.max(maxShift * 0.58, 1400), 2600);
        runway.style.height = `${Math.round(runwayHeight)}px`;
        updateTarget();
      }

      function updateTarget() {
        if (!active) return;
        const rect = runway.getBoundingClientRect();
        const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
        const raw = Math.max(0, Math.min(1, -rect.top / scrollable));

        // Accelerating velocity curve: gentle pickup as Cards 1–3 file out,
        // then ramps velocity briskly across Cards 4–16 until scroll returns.
        const eased = 0.18 * raw + 0.82 * Math.pow(raw, 2.05);
        targetX = eased * maxShift;

        if (progFill) {
          progFill.style.width = `${(eased * 100).toFixed(1)}%`;
        }
        if (countEl) {
          const idx = Math.min(totalCards, Math.max(1, Math.round(1 + eased * (totalCards - 1))));
          countEl.textContent = `${String(idx).padStart(2, "0")} / ${String(totalCards).padStart(2, "0")}`;
        }
        if (!rafId) {
          rafId = requestAnimationFrame(tick);
        }
      }

      function tick() {
        rafId = 0;
        if (!active) return;
        const diff = targetX - currentX;
        if (Math.abs(diff) < 0.2) {
          currentX = targetX;
        } else {
          currentX += diff * 0.14;
          rafId = requestAnimationFrame(tick);
        }
        track.style.transform = `translate3d(${(-currentX).toFixed(2)}px, 0, 0)`;
      }

      measure();
      window.addEventListener("scroll", updateTarget, { passive: true });
      window.addEventListener("resize", measure, { passive: true });
      reduceMotion.addEventListener("change", measure);
    }
  });
})();
