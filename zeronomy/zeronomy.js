/**
 * Zeronomy — kleine Verbesserungen für die statische Website.
 *
 * Kein Framework, keine Abhängigkeiten. Alles ist progressiv:
 * - Mobiles Menü (Kopfzeile)
 * - Ablauf-Demo im Hero: Tabs für Beispielanfragen, Schritte zum Abspielen
 * - Kontaktformular: Prüfung, Versand an /api/kontakt, Mail-Fallback
 *
 * Ohne JavaScript bleiben die Inhalte lesbar: alle Panels sichtbar, der
 * Abspiel-Knopf ist dann ausgeblendet, das Formular sendet klassisch per POST.
 */
(function () {
  'use strict';

  var doc = document;

  // ---------------------------------------------------------------------
  // 1) Mobiles Menü
  // ---------------------------------------------------------------------
  function initMenu() {
    var toggle = doc.querySelector('[data-menu-toggle]');
    if (!toggle) return;
    var panel = doc.getElementById(toggle.getAttribute('aria-controls') || '');
    if (!panel) return;

    var labelOpen = toggle.getAttribute('data-label-open') || toggle.getAttribute('aria-label') || '';
    var labelClose = toggle.getAttribute('data-label-close') || labelOpen;
    var desktop = window.matchMedia ? window.matchMedia('(min-width: 960px)') : null;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? labelClose : labelOpen);
      panel.hidden = !open;
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    panel.addEventListener('click', function (event) {
      var node = event.target;
      if (node && node.closest && node.closest('a')) setOpen(false);
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    function onMediaChange() {
      if (desktop && desktop.matches) setOpen(false);
    }

    if (desktop) {
      if (desktop.addEventListener) desktop.addEventListener('change', onMediaChange);
      else if (desktop.addListener) desktop.addListener(onMediaChange);
    }
  }

  // ---------------------------------------------------------------------
  // 2) Ablauf-Demo: Tabs + Schritte
  // ---------------------------------------------------------------------
  function initDemo() {
    var demo = doc.querySelector('[data-demo]');
    if (!demo) return;

    var tabs = Array.prototype.slice.call(demo.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (tab) {
      return doc.getElementById(tab.getAttribute('aria-controls') || '');
    });
    var steps = Array.prototype.slice.call(demo.querySelectorAll('.zn-step'));
    var status = demo.querySelector('[data-status]');
    var replay = demo.querySelector('[data-replay]');
    var idleText = status ? status.textContent : '';
    var playLabel = replay ? replay.textContent : '';
    var againLabel = replay ? replay.getAttribute('data-label-again') || playLabel : '';
    var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var timer = null;

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      steps.forEach(function (step) {
        step.classList.remove('is-active', 'is-done');
      });
      if (status) status.textContent = idleText;
      if (replay) replay.textContent = playLabel;
    }

    function mark(index) {
      steps.forEach(function (step, i) {
        step.classList.toggle('is-done', i < index);
        step.classList.toggle('is-active', i === index);
      });
      if (status && steps[index]) status.textContent = steps[index].getAttribute('data-text') || '';
    }

    function finish() {
      if (!steps.length) return;
      var last = steps.length - 1;
      mark(last);
      if (replay) replay.textContent = againLabel;
    }

    function play() {
      if (!steps.length) return;
      stop();
      if (reduceMotion) {
        finish();
        return;
      }
      var index = 0;
      mark(index);
      if (replay) replay.textContent = againLabel;
      timer = window.setInterval(function () {
        index += 1;
        if (index >= steps.length) {
          window.clearInterval(timer);
          timer = null;
          finish();
          return;
        }
        mark(index);
      }, 1000);
    }

    function selectTab(index) {
      tabs.forEach(function (tab, i) {
        var selected = i === index;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.tabIndex = selected ? 0 : -1;
        if (panels[i]) panels[i].hidden = !selected;
      });
    }

    if (tabs.length) {
      // Ohne JavaScript sind alle Panels sichtbar; mit JavaScript nur das gewählte.
      selectTab(0);
      tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () {
          selectTab(i);
          stop();
          tab.focus();
        });
        tab.addEventListener('keydown', function (event) {
          var next = -1;
          if (event.key === 'ArrowRight') next = (i + 1) % tabs.length;
          else if (event.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') next = 0;
          else if (event.key === 'End') next = tabs.length - 1;
          if (next < 0) return;
          event.preventDefault();
          selectTab(next);
          stop();
          tabs[next].focus();
        });
      });
    }

    if (replay) {
      replay.hidden = false;
      replay.addEventListener('click', play);
    }
  }

  // ---------------------------------------------------------------------
  // 3) Kontaktformular
  // ---------------------------------------------------------------------
  function initContact() {
    var form = doc.querySelector('[data-contact-form]');
    if (!form) return;

    var i18n = {};
    try {
      i18n = JSON.parse(form.getAttribute('data-contact-i18n') || '{}') || {};
    } catch (error) {
      i18n = {};
    }

    var status = doc.querySelector('[data-contact-status]');
    var fallback = doc.querySelector('[data-contact-fallback]');
    var success = doc.querySelector('[data-contact-success]');
    var again = doc.querySelector('[data-contact-again]');
    var submit = form.querySelector('[data-submit]');
    var submitLabel = submit ? submit.textContent : '';
    var lang = form.getAttribute('data-lang') || 'de';
    var busy = false;

    function field(name) {
      return form.querySelector('[name="' + name + '"]');
    }

    function clearMessages() {
      if (status) {
        status.hidden = true;
        status.textContent = '';
      }
      if (fallback) {
        fallback.hidden = true;
        fallback.textContent = '';
      }
      ['name', 'email', 'message', 'consent'].forEach(function (name) {
        var element = field(name);
        if (element) element.removeAttribute('aria-invalid');
      });
    }

    function showError(message, mailtoHref) {
      if (status) {
        status.textContent = message;
        status.hidden = false;
      }
      if (!fallback) return;
      fallback.textContent = '';
      if (mailtoHref) {
        var link = doc.createElement('a');
        link.href = mailtoHref;
        link.textContent = i18n.fallbackCta || 'E-Mail';
        fallback.appendChild(link);
        fallback.hidden = false;
      } else {
        fallback.hidden = true;
      }
    }

    function fail(fieldName, message) {
      var element = field(fieldName);
      if (element) {
        element.setAttribute('aria-invalid', 'true');
        if (element.focus) element.focus();
      }
      showError(message, '');
    }

    function validate(data) {
      var name = String(data.get('name') || '').trim();
      var email = String(data.get('email') || '').trim();
      var message = String(data.get('message') || '').trim();
      var consent = field('consent');

      if (name.length < 2) return { field: 'name', message: i18n.errorName || i18n.errorRequired || '' };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { field: 'email', message: i18n.errorEmail || '' };
      if (message.length < 20) return { field: 'message', message: i18n.errorMinLen || '' };
      if (!consent || !consent.checked) return { field: 'consent', message: i18n.errorConsent || '' };
      return null;
    }

    function buildMailto(data) {
      var who = [
        String(data.get('name') || '').trim(),
        String(data.get('company') || '').trim(),
        String(data.get('email') || '').trim(),
      ]
        .filter(function (part) {
          return part !== '';
        })
        .join(' · ');
      var body = String(data.get('message') || '').trim() + '\n\n' + who;
      return (
        'mailto:info@mohr-more.biz?subject=' +
        encodeURIComponent(i18n.mailSubject || 'Anfrage') +
        '&body=' +
        encodeURIComponent(body)
      );
    }

    function setBusy(value) {
      busy = value;
      if (!submit) return;
      submit.disabled = value;
      submit.textContent = value ? i18n.submitting || submitLabel : submitLabel;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (busy) return;
      clearMessages();

      var data = new FormData(form);
      var problem = validate(data);
      if (problem) {
        fail(problem.field, problem.message);
        return;
      }

      data.set('page', window.location.pathname);
      data.set('lang', lang);
      setBusy(true);

      fetch('/api/kontakt', {
        method: 'POST',
        body: data,
        headers: { accept: 'application/json' },
      })
        .then(function (response) {
          return response
            .json()
            .catch(function () {
              return {};
            })
            .then(function (body) {
              return {
                ok: response.ok,
                retryAfter: response.headers.get('retry-after'),
                body: body || {},
              };
            });
        })
        .then(function (result) {
          setBusy(false);
          if (result.ok) {
            form.reset();
            form.hidden = true;
            if (success) {
              success.hidden = false;
              if (again) again.focus();
            }
            return;
          }
          var code = result.body.error;
          if (code === 'rate_limit') {
            var seconds = Number(result.retryAfter);
            var minutes = isFinite(seconds) && seconds > 0 ? Math.ceil(seconds / 60) : 10;
            showError(String(i18n.errorRateLimit || '').replace('{minutes}', String(minutes)), '');
            return;
          }
          var message =
            code === 'mail_failed' || code === 'mail_not_configured'
              ? i18n.errorDelivery
              : i18n.errorGeneric;
          showError(message || i18n.errorGeneric || '', buildMailto(data));
        })
        .catch(function () {
          setBusy(false);
          showError(i18n.errorNetwork || i18n.errorGeneric || '', buildMailto(data));
        });
    });

    if (again) {
      again.addEventListener('click', function () {
        if (success) success.hidden = true;
        form.hidden = false;
        clearMessages();
        var first = field('name');
        if (first && first.focus) first.focus();
      });
    }
  }

  initMenu();
  initDemo();
  initContact();
})();
