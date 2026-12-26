(function () {
  "use strict";

  var cases = {
    trigger: document.getElementById("trigger"),
    typebot: document.getElementById("typebot")
  };
  if (!cases.trigger || !cases.typebot) return;

  function openHashTarget() {
    var id = window.location.hash.slice(1);
    if (Object.prototype.hasOwnProperty.call(cases, id)) {
      cases[id].open = true;
    }
  }

  function clearMatchingFragment(id) {
    if (window.location.hash !== "#" + id) return;
    var base = window.location.pathname + window.location.search;
    try {
      window.history.replaceState(null, "", base);
    } catch (err) {
      window.location.hash = "";
    }
  }

  var printing = false;
  var printState = null;

  Object.keys(cases).forEach(function (id) {
    cases[id].addEventListener("toggle", function () {
      var details = cases[id];
      if (printing) return;
      if (details.open) {
        if (window.location.hash !== "#" + id) {
          try {
            window.history.pushState(null, "", "#" + id);
          } catch (err) {
            window.location.hash = id;
          }
        }
      } else {
        clearMatchingFragment(id);
      }
    });
  });

  window.addEventListener("hashchange", openHashTarget);
  window.addEventListener("popstate", openHashTarget);

  window.addEventListener("beforeprint", function () {
    if (!printState) {
      printState = {
        trigger: cases.trigger.open,
        typebot: cases.typebot.open
      };
    }
    printing = true;
    cases.trigger.open = true;
    cases.typebot.open = true;
  });

  window.addEventListener("afterprint", function () {
    if (printState) {
      cases.trigger.open = printState.trigger;
      cases.typebot.open = printState.typebot;
      printState = null;
    }
    window.setTimeout(function () {
      printing = false;
    }, 0);
  });

  openHashTarget();
})();
