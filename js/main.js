/* Unique Vision, main.js (single script, vanilla JS, no jQuery/Cufon).
   Menu toggle, gallery lightbox, gentle 3D hero tilt (desktop + mouse only),
   and a small form helper. Respects prefers-reduced-motion. */
(function(){
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Mobile menu */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function(){
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function(e){ if(e.target.tagName==="A") nav.classList.remove("open"); });
  }
  /* 3D hero tilt, desktop with a fine pointer only */
  var card = document.querySelector("[data-tilt]");
  if (card && !reduce && window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 1024) {
    var wrap = card.closest(".hero-visual");
    wrap.addEventListener("mousemove", function(e){
      var r = wrap.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 6) + "deg)";
    });
    wrap.addEventListener("mouseleave", function(){ card.style.transform = ""; });
  }
  /* Gallery lightbox */
  var btns = Array.prototype.slice.call(document.querySelectorAll(".g-btn"));
  var lb = document.getElementById("lightbox");
  if (btns.length && lb) {
    var img = lb.querySelector("img"), cap = lb.querySelector("figcaption"), idx = 0;
    function show(i){
      idx = (i + btns.length) % btns.length;
      var b = btns[idx];
      img.src = b.getAttribute("data-full"); img.alt = b.getAttribute("data-cap");
      cap.textContent = b.getAttribute("data-cap");
      lb.classList.add("open"); document.body.style.overflow = "hidden";
    }
    function close(){ lb.classList.remove("open"); document.body.style.overflow = ""; }
    btns.forEach(function(b, i){ b.addEventListener("click", function(){ show(i); }); });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function(e){ e.stopPropagation(); show(idx - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function(e){ e.stopPropagation(); show(idx + 1); });
    lb.addEventListener("click", function(e){ if (e.target === lb) close(); });
    document.addEventListener("keydown", function(e){
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(idx + 1);
      if (e.key === "ArrowLeft") show(idx - 1);
    });
    var sx = 0;
    lb.addEventListener("touchstart", function(e){ sx = e.changedTouches[0].clientX; }, {passive:true});
    lb.addEventListener("touchend", function(e){
      var dx = e.changedTouches[0].clientX - sx;
      if (dx < -40) show(idx + 1); else if (dx > 40) show(idx - 1);
    }, {passive:true});
  }
  /* Enquiry form: build a mailto to the school and open the parent's email app */
  var form = document.querySelector("[data-mailto]");
  if (form) {
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var g = function(id){ var el = document.getElementById(id); return el ? el.value.trim() : ""; };
      var subject = "Admission enquiry: " + g("f-student") + " - " + g("f-class");
      var body = "Parent name: " + g("f-parent") + "\nStudent name: " + g("f-student") + "\nClass applying for: " + g("f-class") + "\nPhone: " + g("f-phone") + "\nEmail: " + g("f-email") + "\n\nMessage:\n" + g("f-msg");
      window.location.href = "mailto:uniquevisionems@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  /* Enquiry form: Send on WhatsApp, enquiry prefilled to the school number */
  var waBtn = document.getElementById("wa-send");
  if (waBtn && form) {
    waBtn.addEventListener("click", function(){
      var g = function(id){ var el = document.getElementById(id); return el ? el.value.trim() : ""; };
      var msg = "Admission enquiry\nParent name: " + g("f-parent") + "\nStudent name: " + g("f-student") + "\nClass applying for: " + g("f-class") + "\nPhone: " + g("f-phone") + "\nEmail: " + g("f-email") + "\n\nMessage:\n" + g("f-msg");
      window.open("https://wa.me/917741862929?text=" + encodeURIComponent(msg), "_blank");
    });
  }
})();
