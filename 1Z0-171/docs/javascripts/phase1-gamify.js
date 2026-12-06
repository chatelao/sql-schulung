(function () {
  "use strict";

  var STORAGE_PREFIX = "sqlSchulungPhase1:";

  function safeLoad(key) {
    try {
      var raw = window.localStorage.getItem(STORAGE_PREFIX + key);
      return raw ? JSON.parse(raw) : {};
    } catch (_err) {
      return {};
    }
  }

  function safeSave(key, state) {
    try {
      window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(state));
    } catch (_err) {
      // Ignorieren, falls localStorage deaktiviert ist (z. B. Privacy-Modus)
    }
  }

  function getRank(mode, count, xp, total) {
    var denom = Math.max(1, total || 20);
    var ratio = count / denom;
    if (mode === "rpg") {
      var xpRatio = xp / Math.max(1, denom * 50);
      if (xpRatio >= 1) return "Phase-1-Champion 🏆";
      if (xpRatio >= 0.75) return "NULL-Bändiger:in 🛡️";
      if (xpRatio >= 0.5) return "Query-Knappe ⚔️";
      if (xpRatio >= 0.25) return "Tabellen-Späher:in 🧭";
      return "Daten-Lehrling 🌱";
    }
    if (mode === "cases") {
      if (ratio >= 1) return "Meister-Detektiv:in 🕵️";
      if (ratio >= 0.75) return "Chef-Inspektor:in 🏅";
      if (ratio >= 0.5) return "Fall-Ermittler:in 🔎";
      if (ratio >= 0.2) return "Juniordetektiv:in 📋";
      return "Praktikant:in ☕";
    }
    if (mode === "tools") {
      if (ratio >= 1) return "Werkstatt-Meister:in 🛠️";
      if (ratio >= 0.6) return "SQL-Handwerker:in ⚙️";
      if (ratio >= 0.25) return "Lehrling mit Werkzeug 🧰";
      return "Werkbank bereit ✨";
    }
    if (mode === "aha") {
      if (ratio >= 1) return "Aha-Meister:in 🌟";
      if (ratio >= 0.6) return "Neugier-Profi 🧠";
      if (ratio >= 0.25) return "Mutige:r Tipper:in 🎯";
      return "Bereit fürs Kopfkino 💭";
    }
    // stamps (1a)
    if (ratio >= 1) return "Goldener Kaffeebecher ☕🏆";
    if (ratio >= 0.6) return "Stammgast am Kaffeetisch 🥐";
    if (ratio >= 0.25) return "Wach & neugierig 📝";
    return "Erster Schluck Kaffee ☕";
  }

  function updateBadges(root, doneMap, count, bonusCount) {
    var badges = root.querySelectorAll(".p1-badge[data-requires]");
    badges.forEach(function (badge) {
      var req = badge.getAttribute("data-requires") || "";
      var unlocked = false;
      if (req.indexOf("count:") === 0) {
        var needed = parseInt(req.slice(6), 10);
        unlocked = count >= needed;
      } else if (req.indexOf("bonus:") === 0) {
        var neededBonus = parseInt(req.slice(6), 10);
        unlocked = bonusCount >= neededBonus;
      } else {
        var ids = req.split(",").map(function (s) {
          return s.trim();
        }).filter(Boolean);
        unlocked = ids.length > 0 && ids.every(function (id) {
          return Boolean(doneMap[id]);
        });
      }
      badge.classList.toggle("is-unlocked", unlocked);
    });
  }

  function initGamifyRoot(root) {
    if (!root || root.dataset.p1Init === "1") return;
    root.dataset.p1Init = "1";

    var variant = root.getAttribute("data-variant") || "1a";
    var mode = root.getAttribute("data-mode") || "stamps";
    var total = parseInt(root.getAttribute("data-total") || "20", 10);
    var state = safeLoad(variant);
    if (!state.done || typeof state.done !== "object") state.done = {};
    if (!state.bonus || typeof state.bonus !== "object") state.bonus = {};
    if (!state.predict || typeof state.predict !== "object") state.predict = {};

    var progressEl = root.querySelector(".p1-progress-fill");
    var trackEl = root.querySelector(".p1-progress-track");
    var counterEl = root.querySelector("[data-p1-counter]");
    var rankEl = root.querySelector("[data-p1-rank]");
    var feedbackEl = root.querySelector("[data-p1-feedback]");
    var resetBtn = root.querySelector("[data-p1-reset]");

    var checkButtons = Array.prototype.slice.call(
      document.querySelectorAll(".p1-check-btn[data-lesson]")
    );
    var bonusButtons = Array.prototype.slice.call(
      document.querySelectorAll(".p1-bonus-btn[data-lesson]")
    );
    var predictGroups = Array.prototype.slice.call(
      document.querySelectorAll(".p1-predict-group[data-lesson]")
    );

    function render(lastMessage) {
      var doneCount = 0;
      var xpTotal = 0;
      var hitCount = 0;
      var ahaCount = 0;
      var bonusCount = 0;

      if (mode === "aha") {
        predictGroups.forEach(function (group) {
          var lid = group.getAttribute("data-lesson");
          var chosen = state.predict[lid] || "";
          if (chosen === "hit") {
            hitCount += 1;
            doneCount += 1;
          } else if (chosen === "aha") {
            ahaCount += 1;
            doneCount += 1;
          }
          var btns = group.querySelectorAll(".p1-predict-btn");
          btns.forEach(function (btn) {
            var outcome = btn.getAttribute("data-outcome");
            var active = chosen === outcome;
            btn.classList.toggle("is-selected", active);
            btn.setAttribute("aria-pressed", active ? "true" : "false");
          });
        });
      } else {
        checkButtons.forEach(function (btn) {
          var lid = btn.getAttribute("data-lesson");
          var isDone = Boolean(state.done[lid]);
          if (isDone) {
            doneCount += 1;
            xpTotal += parseInt(btn.getAttribute("data-xp") || "50", 10);
          }
          btn.classList.toggle("is-done", isDone);
          btn.setAttribute("aria-pressed", isDone ? "true" : "false");
          var doneLabel = btn.getAttribute("data-label-done");
          var todoLabel = btn.getAttribute("data-label-todo");
          if (doneLabel && todoLabel) {
            btn.textContent = isDone ? doneLabel : todoLabel;
          }
        });

        bonusButtons.forEach(function (btn) {
          var lid = btn.getAttribute("data-lesson");
          var isBonus = Boolean(state.bonus[lid]);
          if (isBonus) {
            bonusCount += 1;
            xpTotal += parseInt(btn.getAttribute("data-bonus") || "10", 10);
          }
          btn.classList.toggle("is-done", isBonus);
          btn.setAttribute("aria-pressed", isBonus ? "true" : "false");
          var doneLabel = btn.getAttribute("data-label-done");
          var todoLabel = btn.getAttribute("data-label-todo");
          if (doneLabel && todoLabel) {
            btn.textContent = isBonus ? doneLabel : todoLabel;
          }
        });
      }

      var pct = Math.min(100, Math.round((doneCount / Math.max(1, total)) * 100));
      if (progressEl) {
        progressEl.style.width = pct + "%";
      }
      if (trackEl) {
        trackEl.setAttribute("aria-valuenow", String(doneCount));
      }

      if (counterEl) {
        if (mode === "rpg") {
          counterEl.textContent = doneCount + " / " + total + " Quests · " + xpTotal + " XP";
        } else if (mode === "aha") {
          counterEl.textContent =
            doneCount + " / " + total + " Aha-Karten (🎯 " + hitCount + " · 💡 " + ahaCount + ")";
        } else if (mode === "cases") {
          counterEl.textContent = doneCount + " / " + total + " Fälle gelöst";
        } else if (mode === "tools") {
          counterEl.textContent = doneCount + " / " + total + " Werkzeuge geprüft";
        } else {
          counterEl.textContent = doneCount + " / " + total + " Stempel";
        }
      }

      if (rankEl) {
        rankEl.textContent = getRank(mode, doneCount, xpTotal, total);
      }

      var badgeSource = mode === "aha" ? state.predict : state.done;
      updateBadges(root, badgeSource, doneCount, bonusCount);

      if (feedbackEl && lastMessage !== undefined) {
        feedbackEl.textContent = lastMessage;
      }
    }

    checkButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lid = btn.getAttribute("data-lesson");
        var next = !state.done[lid];
        if (next) {
          state.done[lid] = true;
        } else {
          delete state.done[lid];
        }
        safeSave(variant, state);
        render(
          next
            ? "Stark! " + lid + " erledigt — weiter im eigenen Tempo."
            : lid + " wieder offen markiert."
        );
      });
    });

    bonusButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lid = btn.getAttribute("data-lesson");
        var next = !state.bonus[lid];
        if (next) {
          state.bonus[lid] = true;
        } else {
          delete state.bonus[lid];
        }
        safeSave(variant, state);
        render(
          next
            ? "Bonus-Stern für " + lid + " eingesammelt! ✨"
            : "Bonus-Stern für " + lid + " entfernt."
        );
      });
    });

    predictGroups.forEach(function (group) {
      var lid = group.getAttribute("data-lesson");
      var btns = group.querySelectorAll(".p1-predict-btn");
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var outcome = btn.getAttribute("data-outcome");
          if (state.predict[lid] === outcome) {
            delete state.predict[lid];
            safeSave(variant, state);
            render(lid + " zurückgesetzt.");
          } else {
            state.predict[lid] = outcome;
            safeSave(variant, state);
            render(
              outcome === "hit"
                ? "🎯 Stark getippt bei " + lid + "! Dein SQL-Bauchgefühl wächst."
                : "💡 Super bei " + lid + "! Überraschungen bleiben am längsten hängen."
            );
          }
        });
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state = { done: {}, bonus: {}, predict: {} };
        safeSave(variant, state);
        render("Fortschritt für diese Variante zurückgesetzt.");
      });
    }

    render();
  }

  function boot() {
    var roots = document.querySelectorAll(".p1-gamify-root");
    roots.forEach(initGamifyRoot);
  }

  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(boot);
  } else {
    document.addEventListener("DOMContentLoaded", boot);
  }
})();
