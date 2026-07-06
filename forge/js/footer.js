/* ============================================================
   FORGE — Shared footer, injected into #footer on every page.
============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("footer");
  if(!el) return;
  el.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <a href="index.html" class="brand"><span class="dot"></span>FORGE</a>
          <p class="mt-16" style="max-width:280px">Strength equipment, tested supplements, and real coaching — built for people who train seriously.</p>
        </div>
        <div>
          <h5>Shop</h5>
          <a href="equipment.html">Equipment</a>
          <a href="supplements.html">Supplements</a>
          <a href="nutritionists.html">Nutritionists</a>
        </div>
        <div>
          <h5>Learn</h5>
          <a href="articles.html">Articles &amp; Tips</a>
          <a href="articles.html">Training Guides</a>
          <a href="articles.html">Nutrition Papers</a>
        </div>
        <div>
          <h5>Account</h5>
          <a href="signup.html">Create Account</a>
          <a href="login.html">Log In</a>
          <a href="account.html">My Dashboard</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} FORGE. Demo storefront — no real payments are processed.</span>
        <span>Built with HTML · CSS · JS</span>
      </div>
    </div>
  `;
});
