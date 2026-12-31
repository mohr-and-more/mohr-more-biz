/* Zeronomy.tech — fortschrittliche Bedienung, ohne Abhängigkeiten.
   Alle Funktionen sind Zusatz: Ohne JavaScript bleiben Inhalte, Links,
   FAQ (details), Formular (POST an /api/kontakt) und der Sprachwechsel nutzbar. */
(function () {
  "use strict";

  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };
  var reduceMotion = !!(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // -------------------------------------------------------------------------
  // Mobiles Menü
  // -------------------------------------------------------------------------
  var menuToggle = $("[data-menu-toggle]");
  var menu = $("#z-mobile-nav");
  if (menuToggle && menu) {
    var setMenu = function (open) {
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute(
        "aria-label",
        open ? menuToggle.getAttribute("data-label-close") : menuToggle.getAttribute("data-label-open")
      );
      menu.hidden = !open;
    };
    menuToggle.addEventListener("click", function () {
      setMenu(menu.hidden);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !menu.hidden) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    $$("a", menu).forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });
    // Beim Wechsel auf Desktopbreite schließen, damit kein versteckter Fokus bleibt.
    if (window.matchMedia) {
      var desktop = window.matchMedia("(min-width: 1080px)");
      var onChange = function (event) {
        if (event.matches) setMenu(false);
      };
      if (desktop.addEventListener) desktop.addEventListener("change", onChange);
      else if (desktop.addListener) desktop.addListener(onChange);
    }
  }

  // -------------------------------------------------------------------------
  // Beispielkonsole: Tabs + Freigabe-Demo
  // -------------------------------------------------------------------------
  var consoleEl = $("[data-console]");
  if (consoleEl) {
    var tabsWrap = $("[data-console-tabs]", consoleEl);
    var tabs = $$("[data-console-tab]", consoleEl);
    var panels = $$("[data-console-panel]", consoleEl);

    if (tabsWrap && tabs.length && panels.length) {
      tabsWrap.hidden = false;
      var selectTab = function (id, focus) {
        tabs.forEach(function (tab) {
          var on = tab.getAttribute("data-console-tab") === id;
          tab.setAttribute("aria-selected", String(on));
          tab.tabIndex = on ? 0 : -1;
          if (on && focus) tab.focus();
        });
        panels.forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-console-panel") !== id;
        });
      };
      selectTab(tabs[0].getAttribute("data-console-tab"), false);

      tabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
          selectTab(tab.getAttribute("data-console-tab"), false);
        });
        tab.addEventListener("keydown", function (event) {
          var next = null;
          if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
          else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = tabs.length - 1;
          if (next !== null) {
            event.preventDefault();
            selectTab(tabs[next].getAttribute("data-console-tab"), true);
          }
        });
      });
    }

    var approval = $("[data-approval]", consoleEl);
    if (approval) {
      var approveBtn = $("[data-approval-approve]", approval);
      var rejectBtn = $("[data-approval-reject]", approval);
      var resetBtn = $("[data-approval-reset]", approval);
      var actions = $("[data-approval-actions]", approval);
      var approvalMsg = $("[data-approval-msg]", approval);
      var approvalChip = $("[data-approval-chip]", approval);
      var approvalState = function (mode) {
        var approved = mode === "approved";
        var rejected = mode === "rejected";
        var decided = approved || rejected;
        approval.setAttribute("data-state", mode);
        if (actions) actions.hidden = false;
        if (approveBtn) approveBtn.hidden = decided;
        if (rejectBtn) rejectBtn.hidden = decided;
        if (resetBtn) resetBtn.hidden = !decided;
        if (approvalMsg) {
          approvalMsg.hidden = !decided;
          approvalMsg.textContent = approved
            ? approval.getAttribute("data-msg-approved") || ""
            : rejected
              ? approval.getAttribute("data-msg-rejected") || ""
              : "";
        }
        if (approvalChip) {
          approvalChip.textContent = approved
            ? approval.getAttribute("data-chip-approved") || ""
            : rejected
              ? approval.getAttribute("data-chip-rejected") || ""
              : approval.getAttribute("data-chip-open") || "";
        }
      };
      if (approval.getAttribute("data-msg-approved")) approvalState("open");
      if (approveBtn) {
        approveBtn.addEventListener("click", function () {
          approvalState("approved");
          if (resetBtn) resetBtn.focus();
        });
      }
      if (rejectBtn) {
        rejectBtn.addEventListener("click", function () {
          approvalState("rejected");
          if (resetBtn) resetBtn.focus();
        });
      }
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          approvalState("open");
          if (approveBtn) approveBtn.focus();
        });
      }
    }
  }

  // -------------------------------------------------------------------------
  // Ablauf-Demo auf der Paperclip-Seite
  // -------------------------------------------------------------------------
  var flow = $("[data-flow]");
  if (flow) {
    var flowSteps = $$("[data-flow-step]", flow);
    var flowPlay = $("[data-flow-play]", flow);
    var flowStatus = $("[data-flow-status]", flow);
    if (flowPlay && flowSteps.length) {
      var idleText = flowStatus ? flowStatus.textContent : "";
      var flowRunning = false;
      var flowTimer = null;
      flowPlay.hidden = false;

      var paintFlow = function (activeIndex) {
        flowSteps.forEach(function (step, i) {
          step.classList.toggle("is-active", i === activeIndex);
          step.classList.toggle("is-done", i < activeIndex);
        });
        if (flowStatus) {
          flowStatus.textContent =
            activeIndex >= 0 && activeIndex < flowSteps.length
              ? flowSteps[activeIndex].getAttribute("data-text") || ""
              : idleText;
        }
      };

      var finishFlow = function () {
        flowSteps.forEach(function (step) {
          step.classList.remove("is-active");
          step.classList.add("is-done");
        });
        if (flowStatus) {
          flowStatus.textContent =
            flowSteps[flowSteps.length - 1].getAttribute("data-text") || "";
        }
        flowPlay.textContent = flowPlay.getAttribute("data-label-again") || flowPlay.textContent;
        flowPlay.disabled = false;
        flowRunning = false;
        flowTimer = null;
      };

      var startFlow = function () {
        if (flowRunning) return;
        if (flowTimer) window.clearTimeout(flowTimer);
        flowRunning = true;
        flowPlay.disabled = true;
        if (reduceMotion) {
          finishFlow();
          return;
        }
        var index = 0;
        var tick = function () {
          paintFlow(index);
          index += 1;
          if (index < flowSteps.length) {
            flowTimer = window.setTimeout(tick, 1000);
          } else {
            flowTimer = window.setTimeout(finishFlow, 1000);
          }
        };
        tick();
      };

      flowPlay.addEventListener("click", startFlow);
    }
  }

  // -------------------------------------------------------------------------
  // Agentenverzeichnis: Suche und Filter (nur im Browser)
  // -------------------------------------------------------------------------
  var filters = $("[data-agent-filters]");
  var agentWrap = $("[data-agents]");
  if (filters && agentWrap) {
    var searchInput = $("[data-agent-search]", filters);
    var deptSelect = $("[data-agent-dept]", filters);
    var levelSelect = $("[data-agent-level]", filters);
    var countEl = $("[data-agent-count]");
    var emptyEl = $("[data-agents-empty]");
    var agentCards = $$("[data-agent]", agentWrap);
    var countTemplate = countEl
      ? countEl.getAttribute("data-count-template") || countEl.textContent
      : "";
    var totalAgents = agentCards.length;

    var normalize = function (value) {
      return String(value || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, " ")
        .trim();
    };

    var applyFilters = function () {
      var query = normalize(searchInput ? searchInput.value : "");
      var dept = deptSelect ? deptSelect.value : "";
      var level = levelSelect ? levelSelect.value : "";
      var shown = 0;
      agentCards.forEach(function (card) {
        var haystack = normalize(card.getAttribute("data-search") || card.textContent);
        var matches =
          (!query || haystack.indexOf(query) !== -1) &&
          (!dept || card.getAttribute("data-dept") === dept) &&
          (!level || card.getAttribute("data-level") === level);
        card.hidden = !matches;
        if (matches) shown += 1;
      });
      if (countEl) {
        countEl.textContent = countTemplate
          .replace("{shown}", String(shown))
          .replace("{total}", String(totalAgents));
      }
      if (emptyEl) emptyEl.hidden = shown !== 0;
      agentWrap.hidden = shown === 0;
    };

    var resetFilters = function () {
      if (searchInput) searchInput.value = "";
      if (deptSelect) deptSelect.value = "";
      if (levelSelect) levelSelect.value = "";
      applyFilters();
      if (searchInput) searchInput.focus();
    };

    filters.hidden = false;
    filters.addEventListener("submit", function (event) {
      event.preventDefault();
    });
    [searchInput, deptSelect, levelSelect].forEach(function (el) {
      if (!el) return;
      var eventName = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(eventName, applyFilters);
    });
    $$("[data-agent-reset]").forEach(function (button) {
      button.addEventListener("click", resetFilters);
    });
    applyFilters();
  }

  // -------------------------------------------------------------------------
  // Kontaktformular
  // -------------------------------------------------------------------------
  var form = $("[data-contact-form]");
  if (form) {
    // Mit JavaScript übernimmt die lokalisierte Inline-Prüfung; ohne JavaScript
    // greifen die nativen HTML-Attribute (required, type=email, minlength).
    form.noValidate = true;
    var i18n = {};
    var paketSubjects = {};
    try {
      i18n = JSON.parse(form.getAttribute("data-contact-i18n") || "{}");
    } catch (error) {
      i18n = {};
    }
    try {
      paketSubjects = JSON.parse(form.getAttribute("data-paket-subjects") || "{}");
    } catch (error) {
      paketSubjects = {};
    }

    var submitBtn = $("[data-submit]", form);
    var statusEl = $("[data-contact-status]", form);
    var fallbackEl = $("[data-contact-fallback]", form);
    var successEl = $("[data-contact-success]", document);
    var againBtn = $("[data-contact-again]", document);
    var betreffInput = form.querySelector('input[name="betreff"]');
    var submitLabel = submitBtn ? submitBtn.textContent : "";
    var sending = false;
    var pageField = form.querySelector('input[name="page"]');
    if (pageField) pageField.value = window.location.pathname;

    var field = function (name) {
      return form.elements ? form.elements.namedItem(name) : null;
    };

    var setSubjectFromQuery = function () {
      var key = "";
      try {
        key = new URLSearchParams(window.location.search).get("paket") || "";
      } catch (error) {
        key = "";
      }
      var subject = paketSubjects[key];
      if (subject && betreffInput) betreffInput.value = subject;
    };
    setSubjectFromQuery();

    var showStatus = function (text) {
      if (!statusEl) return;
      statusEl.textContent = text || "";
      statusEl.hidden = !text;
    };

    var hideMessages = function () {
      showStatus("");
      if (fallbackEl) {
        fallbackEl.hidden = true;
        fallbackEl.textContent = "";
      }
    };

    var mailtoHref = function () {
      var name = String((field("name") && field("name").value) || "").trim();
      var email = String((field("email") && field("email").value) || "").trim();
      var company = String((field("company") && field("company").value) || "").trim();
      var message = String((field("message") && field("message").value) || "").trim();
      var subject = (betreffInput && betreffInput.value) || i18n.mailSubject || "";
      var lines = [message, "", name + (company ? " · " + company : ""), email];
      return (
        "mailto:info@mohr-more.biz?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(lines.join("\n"))
      );
    };

    var showFallback = function () {
      if (!fallbackEl) return;
      fallbackEl.textContent = "";
      var link = document.createElement("a");
      link.href = mailtoHref();
      link.textContent = i18n.fallbackCta || "E-Mail";
      fallbackEl.appendChild(link);
      fallbackEl.hidden = false;
    };

    var clearInvalid = function () {
      $$("[aria-invalid]", form).forEach(function (el) {
        el.removeAttribute("aria-invalid");
      });
    };

    var invalidate = function (el, message) {
      if (el) {
        el.setAttribute("aria-invalid", "true");
        if (typeof el.focus === "function") el.focus();
      }
      showStatus(message);
    };

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (sending) return;
      hideMessages();
      clearInvalid();

      var nameEl = field("name");
      var emailEl = field("email");
      var messageEl = field("message");
      var consentEl = field("consent");
      var nameVal = nameEl ? nameEl.value.trim() : "";
      var emailVal = emailEl ? emailEl.value.trim() : "";
      var messageVal = messageEl ? messageEl.value.trim() : "";

      if (nameVal.length < 2) {
        invalidate(nameEl, i18n.errorName || i18n.errorRequired);
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
        invalidate(emailEl, i18n.errorEmail || i18n.errorRequired);
        return;
      }
      if (messageVal.length < 20) {
        invalidate(messageEl, i18n.errorMinLen || i18n.errorRequired);
        return;
      }
      if (!consentEl || !consentEl.checked) {
        invalidate(consentEl, i18n.errorConsent || i18n.errorRequired);
        return;
      }

      sending = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = i18n.submitting || submitLabel;
      }

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        credentials: "same-origin",
      })
        .then(function (response) {
          return response
            .json()
            .catch(function () {
              return null;
            })
            .then(function (data) {
              return { response: response, data: data };
            });
        })
        .then(function (result) {
          var response = result.response;
          var data = result.data;
          var ok = response.ok && (!data || data.ok !== false);
          if (ok) {
            form.hidden = true;
            if (successEl) successEl.hidden = false;
            return;
          }
          var code = (data && data.error) || "";
          if (code === "rate_limit" || response.status === 429) {
            var retrySeconds = Number(response.headers.get("retry-after") || 0);
            if (!retrySeconds && data && data.retryAfter) retrySeconds = Number(data.retryAfter);
            if (!retrySeconds || isNaN(retrySeconds)) retrySeconds = 60;
            var minutes = Math.max(1, Math.ceil(retrySeconds / 60));
            showStatus((i18n.errorRateLimit || "").replace("{minutes}", String(minutes)));
            showFallback();
          } else if (
            code === "mail_failed" ||
            code === "mail_not_configured" ||
            response.status >= 500
          ) {
            showStatus(i18n.errorDelivery || i18n.errorGeneric);
            showFallback();
          } else if (code === "validation" || response.status === 400) {
            showStatus(i18n.errorRequired || i18n.errorGeneric);
          } else {
            showStatus(i18n.errorGeneric);
          }
        })
        .catch(function () {
          showStatus(i18n.errorNetwork || i18n.errorGeneric);
          showFallback();
        })
        .then(function () {
          sending = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = submitLabel;
          }
        });
    });

    if (againBtn && successEl) {
      againBtn.addEventListener("click", function () {
        successEl.hidden = true;
        form.hidden = false;
        form.reset();
        setSubjectFromQuery();
        hideMessages();
        clearInvalid();
        var nameEl = field("name");
        if (nameEl) nameEl.focus();
      });
    }

  }
})();
