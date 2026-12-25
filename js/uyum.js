(function() {
  if (typeof globalThis === "undefined") window.globalThis = window;
  if (!Array.prototype.at) Object.defineProperty(Array.prototype, "at", { value: function(i) {
    return this[i < 0 ? this.length + i : i];
  } });
  if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function() {
    while (this.firstChild) this.removeChild(this.firstChild);
    this.append.apply(this, arguments);
  };
  if (!window.PointerEvent) {
    var ad = { touchstart: "pointerdown", touchmove: "pointermove", touchend: "pointerup", touchcancel: "pointercancel" };
    Object.keys(ad).forEach(function(t) {
      document.addEventListener(t, function(e) {
        if (!e.target || e.target.id !== "c") return;
        var p = e.changedTouches[0], o = new Event(ad[t], { bubbles: true });
        o.clientX = p.clientX;
        o.clientY = p.clientY;
        o.pointerId = p.identifier;
        e.preventDefault();
        e.target.dispatchEvent(o);
      }, { passive: false });
    });
    document.getElementById("c").setPointerCapture = function() {
    };
  }
})();
