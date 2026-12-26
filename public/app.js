(function () {
  'use strict';

  var STORAGE_LEARNED_KEY = 'matan_learned_tickets_v1';
  var STORAGE_LAST_KEY = 'matan_last_ticket_v1';

  try {
    if (window.history && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  } catch (e) {
    // ignore
  }

  var rawTickets = Array.isArray(window.TICKETS) ? window.TICKETS.slice() : [];
  var tickets = rawTickets.sort(function (a, b) {
    return Number(a.id) - Number(b.id);
  });

  var rawPracticeSem1 = Array.isArray(window.PRACTICE_SEM1) ? window.PRACTICE_SEM1.slice() : [];
  var practiceSem1 = rawPracticeSem1.sort(function (a, b) {
    return Number(a.id) - Number(b.id);
  });

  function stripHtmlForSearch(html) {
    if (!html) return '';
    var withoutSvg = html.replace(/<svg[\s\S]*?<\/svg>/gi, ' ');
    var withoutTags = withoutSvg.replace(/<[^>]+>/g, ' ');
    return withoutTags.replace(/\s+/g, ' ').trim().toLowerCase();
  }

  var searchIndex = {};
  for (var i = 0; i < tickets.length; i++) {
    var t = tickets[i];
    searchIndex[t.id] = [
      String(t.id),
      (t.title || '').toLowerCase(),
      (t.keywords || '').toLowerCase(),
      stripHtmlForSearch(t.html)
    ].join(' ');
  }

  function loadLearnedSet() {
    var set = {};
    try {
      var raw = window.localStorage.getItem(STORAGE_LEARNED_KEY);
      if (raw) {
        var arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          for (var j = 0; j < arr.length; j++) {
            set[Number(arr[j])] = true;
          }
        }
      }
    } catch (e) {
      // localStorage недоступен
    }
    return set;
  }

  function saveLearnedSet(set) {
    try {
      var arr = [];
      for (var key in set) {
        if (Object.prototype.hasOwnProperty.call(set, key) && set[key]) {
          arr.push(Number(key));
        }
      }
      window.localStorage.setItem(STORAGE_LEARNED_KEY, JSON.stringify(arr));
    } catch (e) {
      // localStorage недоступен
    }
  }

  function loadLastTicketId() {
    try {
      var val = window.localStorage.getItem(STORAGE_LAST_KEY);
      if (val !== null && val !== '') {
        var num = Number(val);
        if (!isNaN(num)) return num;
      }
    } catch (e) {
      // localStorage недоступен
    }
    return null;
  }

  function saveLastTicketId(id) {
    try {
      window.localStorage.setItem(STORAGE_LAST_KEY, String(id));
    } catch (e) {
      // localStorage недоступен
    }
  }

  var learnedMap = loadLearnedSet();
  var lastTicketId = loadLastTicketId();
  var currentFilter = 'all';
  var currentQuery = '';
  var currentTicketId = null;
  var currentPracticeSlug = null;
  var currentSem = 'sem1';
  var currentSub = 'theory';
  var SEMESTERS = ['sem1', 'sem2'];
  var SUB_TABS = ['theory', 'practice'];
  var HASH_ROUTES = {
    '': { sem: 'sem1', sub: 'theory' },
    '#sem1': { sem: 'sem1', sub: 'theory' },
    '#sem1-practice': { sem: 'sem1', sub: 'practice' },
    '#practice': { sem: 'sem1', sub: 'practice' },
    '#sem2': { sem: 'sem2', sub: 'theory' },
    '#sem2-practice': { sem: 'sem2', sub: 'practice' }
  };
  var savedListScrollY = 0;
  var isRestoringListScroll = false;
  var isInitialized = false;

  var listScreen = document.getElementById('list-screen');
  var ticketScreen = document.getElementById('ticket-screen');
  var practiceScreen = document.getElementById('practice-screen');
  var progressCounter = document.getElementById('progress-counter');
  var resumeBar = document.getElementById('resume-bar');
  var resumeLink = document.getElementById('resume-link');
  var searchInput = document.getElementById('search-input');
  var filterButtons = document.querySelectorAll('.filter-btn');
  var ticketListEl = document.getElementById('ticket-list');
  var practiceListEl = document.getElementById('practice-list');
  var emptyStateEl = document.getElementById('empty-state');
  var tabLinks = document.querySelectorAll('.section-tab');
  var subTabLinks = document.querySelectorAll('.sub-tab');
  var semPanels = {
    sem1: document.getElementById('panel-sem1'),
    sem2: document.getElementById('panel-sem2')
  };
  var subPanels = {
    'sem1-theory': document.getElementById('sem1-theory'),
    'sem1-practice': document.getElementById('sem1-practice'),
    'sem2-theory': document.getElementById('sem2-theory'),
    'sem2-practice': document.getElementById('sem2-practice')
  };

  var backBtn = document.getElementById('back-btn');
  var ticketLearnedCheckbox = document.getElementById('ticket-learned-checkbox');
  var ticketNumberEl = document.getElementById('ticket-number');
  var ticketTitleEl = document.getElementById('ticket-title');
  var ticketBodyEl = document.getElementById('ticket-body');
  var prevBtn = document.getElementById('prev-btn');
  var nextBtn = document.getElementById('next-btn');

  var practiceNumberEl = document.getElementById('practice-number');
  var practiceTitleEl = document.getElementById('practice-title');
  var practiceBodyEl = document.getElementById('practice-body');
  var practicePrevBtn = document.getElementById('practice-prev-btn');
  var practiceNextBtn = document.getElementById('practice-next-btn');

  function getScrollY() {
    return window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
  }

  function findTicketIndexById(id) {
    for (var k = 0; k < tickets.length; k++) {
      if (Number(tickets[k].id) === Number(id)) return k;
    }
    return -1;
  }

  function findPracticeIndexBySlug(slug) {
    for (var k = 0; k < practiceSem1.length; k++) {
      if (practiceSem1[k].slug === slug) return k;
    }
    return -1;
  }

  function updateProgress() {
    var count = 0;
    for (var k = 0; k < tickets.length; k++) {
      if (learnedMap[tickets[k].id]) count++;
    }
    progressCounter.textContent = count + ' / ' + tickets.length;
  }

  function updateResumeBar() {
    if (lastTicketId !== null && findTicketIndexById(lastTicketId) !== -1) {
      resumeLink.textContent = 'Вернуться к билету №' + lastTicketId;
      resumeLink.setAttribute('href', '#ticket-' + lastTicketId);
      resumeBar.hidden = false;
    } else {
      resumeBar.hidden = true;
    }
  }

  function setLearned(id, value) {
    if (value) {
      learnedMap[id] = true;
    } else {
      delete learnedMap[id];
    }
    saveLearnedSet(learnedMap);
    updateProgress();
  }

  function renderList() {
    ticketListEl.innerHTML = '';
    var q = currentQuery.trim().toLowerCase();
    var visibleCount = 0;

    for (var k = 0; k < tickets.length; k++) {
      var ticket = tickets[k];
      var isLearned = !!learnedMap[ticket.id];

      if (currentFilter === 'unlearned' && isLearned) {
        continue;
      }

      if (q && searchIndex[ticket.id].indexOf(q) === -1) {
        continue;
      }

      visibleCount++;

      var li = document.createElement('li');
      li.className = 'ticket-item' + (isLearned ? ' is-learned' : '');

      var link = document.createElement('a');
      link.className = 'ticket-link';
      link.href = '#ticket-' + ticket.id;

      var numSpan = document.createElement('span');
      numSpan.className = 'ticket-num';
      numSpan.textContent = ticket.id + '.';

      var nameSpan = document.createElement('span');
      nameSpan.className = 'ticket-name';
      nameSpan.textContent = ticket.title;

      link.appendChild(numSpan);
      link.appendChild(nameSpan);

      var checkLabel = document.createElement('label');
      checkLabel.className = 'ticket-check-label';
      checkLabel.title = 'Отметить как выученный';

      var checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = isLearned;
      checkbox.setAttribute('data-ticket-id', String(ticket.id));
      checkbox.setAttribute('aria-label', 'Билет ' + ticket.id + ': выучено');

      var checkText = document.createElement('span');
      checkText.textContent = 'Выучено';

      checkLabel.appendChild(checkbox);
      checkLabel.appendChild(checkText);

      li.appendChild(link);
      li.appendChild(checkLabel);
      ticketListEl.appendChild(li);
    }

    emptyStateEl.hidden = visibleCount > 0;
    updateProgress();
    updateResumeBar();
  }

  function renderPracticeList() {
    if (!practiceListEl) return;
    practiceListEl.innerHTML = '';

    for (var k = 0; k < practiceSem1.length; k++) {
      var section = practiceSem1[k];

      var li = document.createElement('li');
      li.className = 'practice-item';

      var link = document.createElement('a');
      link.className = 'practice-link';
      link.href = '#sem1-practice/' + section.slug;

      var numSpan = document.createElement('span');
      numSpan.className = 'practice-num';
      numSpan.textContent = section.id + '.';

      var nameSpan = document.createElement('span');
      nameSpan.className = 'practice-name';
      nameSpan.textContent = section.title;

      var arrowSpan = document.createElement('span');
      arrowSpan.className = 'practice-arrow';
      arrowSpan.setAttribute('aria-hidden', 'true');
      arrowSpan.textContent = '→';

      link.appendChild(numSpan);
      link.appendChild(nameSpan);
      link.appendChild(arrowSpan);

      li.appendChild(link);
      practiceListEl.appendChild(li);
    }
  }

  function renderMath(element) {
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(element, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false
      });
    }
  }

  function restoreListScroll(targetY) {
    isRestoringListScroll = true;
    window.scrollTo(0, targetY);

    var finish = function () {
      window.scrollTo(0, targetY);
      setTimeout(function () {
        if (!listScreen.hidden) {
          window.scrollTo(0, targetY);
        }
        isRestoringListScroll = false;
      }, 0);
    };

    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(finish);
    } else {
      finish();
    }
  }

  function setActiveView(sem, sub) {
    if (SEMESTERS.indexOf(sem) === -1) sem = 'sem1';
    if (SUB_TABS.indexOf(sub) === -1) sub = 'theory';
    currentSem = sem;
    currentSub = sub;

    for (var semKey in semPanels) {
      if (Object.prototype.hasOwnProperty.call(semPanels, semKey) && semPanels[semKey]) {
        semPanels[semKey].hidden = semKey !== sem;
      }
    }

    var activeSubKey = sem + '-' + sub;
    for (var subKey in subPanels) {
      if (Object.prototype.hasOwnProperty.call(subPanels, subKey) && subPanels[subKey]) {
        subPanels[subKey].hidden = subKey !== activeSubKey;
      }
    }

    for (var n = 0; n < tabLinks.length; n++) {
      var isSemActive = tabLinks[n].getAttribute('data-sem') === sem;
      tabLinks[n].classList.toggle('is-active', isSemActive);
      if (isSemActive) {
        tabLinks[n].setAttribute('aria-current', 'page');
      } else {
        tabLinks[n].removeAttribute('aria-current');
      }
    }

    for (var s = 0; s < subTabLinks.length; s++) {
      var isSubActive =
        subTabLinks[s].getAttribute('data-sem') === sem &&
        subTabLinks[s].getAttribute('data-sub') === sub;
      subTabLinks[s].classList.toggle('is-active', isSubActive);
      if (isSubActive) {
        subTabLinks[s].setAttribute('aria-current', 'page');
      } else {
        subTabLinks[s].removeAttribute('aria-current');
      }
    }

    progressCounter.hidden = !(sem === 'sem1' && sub === 'theory');
  }

  function showListScreen(sem, sub) {
    sem = SEMESTERS.indexOf(sem) !== -1 ? sem : 'sem1';
    sub = SUB_TABS.indexOf(sub) !== -1 ? sub : 'theory';
    var isSem1Theory = sem === 'sem1' && sub === 'theory';
    var isSem1Practice = sem === 'sem1' && sub === 'practice';
    var fromTicket = !isInitialized || !ticketScreen.hidden;
    var fromDetail = fromTicket || !practiceScreen.hidden;
    var restore = fromTicket && isSem1Theory;
    var targetY = savedListScrollY;
    if (restore) isRestoringListScroll = true;
    currentTicketId = null;
    currentPracticeSlug = null;
    ticketScreen.hidden = true;
    practiceScreen.hidden = true;
    listScreen.hidden = false;
    setActiveView(sem, sub);
    if (isSem1Theory) renderList();
    if (isSem1Practice) renderPracticeList();
    isInitialized = true;
    if (restore) {
      restoreListScroll(targetY);
    } else if (fromDetail) {
      window.scrollTo(0, 0);
    }
  }

  function showTicketScreen(id) {
    var idx = findTicketIndexById(id);
    if (idx === -1) {
      showListScreen();
      return;
    }

    if (!listScreen.hidden && currentSem === 'sem1' && currentSub === 'theory' && !isRestoringListScroll) {
      savedListScrollY = getScrollY();
    }

    var ticket = tickets[idx];
    currentTicketId = ticket.id;
    currentPracticeSlug = null;
    lastTicketId = ticket.id;
    saveLastTicketId(ticket.id);

    ticketNumberEl.textContent = '1 семестр · Билет №' + ticket.id;
    ticketTitleEl.textContent = ticket.title;
    ticketLearnedCheckbox.checked = !!learnedMap[ticket.id];
    ticketBodyEl.innerHTML = ticket.html;

    listScreen.hidden = true;
    practiceScreen.hidden = true;
    ticketScreen.hidden = false;
    isInitialized = true;

    renderMath(ticketBodyEl);

    if (idx > 0) {
      prevBtn.disabled = false;
      prevBtn.setAttribute('data-target-id', String(tickets[idx - 1].id));
    } else {
      prevBtn.disabled = true;
      prevBtn.removeAttribute('data-target-id');
    }

    if (idx < tickets.length - 1) {
      nextBtn.disabled = false;
      nextBtn.setAttribute('data-target-id', String(tickets[idx + 1].id));
    } else {
      nextBtn.disabled = true;
      nextBtn.removeAttribute('data-target-id');
    }

    window.scrollTo(0, 0);
  }

  function showPracticeScreen(slug) {
    var idx = findPracticeIndexBySlug(slug);
    if (idx === -1) {
      showListScreen('sem1', 'practice');
      return;
    }

    if (!listScreen.hidden && currentSem === 'sem1' && currentSub === 'theory' && !isRestoringListScroll) {
      savedListScrollY = getScrollY();
    }

    var section = practiceSem1[idx];
    currentTicketId = null;
    currentPracticeSlug = section.slug;

    practiceNumberEl.textContent = '1 семестр · Практика · Раздел ' + section.id;
    practiceTitleEl.textContent = section.title;

    if (section.html && section.html.trim()) {
      practiceBodyEl.innerHTML = section.html;
      renderMath(practiceBodyEl);
    } else {
      practiceBodyEl.innerHTML = '';
      var placeholder = document.createElement('div');
      placeholder.className = 'placeholder';

      var placeholderTitle = document.createElement('div');
      placeholderTitle.className = 'placeholder-title';
      placeholderTitle.textContent = section.title;

      var placeholderText = document.createElement('p');
      placeholderText.textContent = 'Практические задачи и разборы решений по этой теме появятся здесь позже.';

      placeholder.appendChild(placeholderTitle);
      placeholder.appendChild(placeholderText);
      practiceBodyEl.appendChild(placeholder);
    }

    listScreen.hidden = true;
    ticketScreen.hidden = true;
    practiceScreen.hidden = false;
    isInitialized = true;

    if (idx > 0) {
      practicePrevBtn.disabled = false;
      practicePrevBtn.setAttribute('data-target-slug', practiceSem1[idx - 1].slug);
    } else {
      practicePrevBtn.disabled = true;
      practicePrevBtn.removeAttribute('data-target-slug');
    }

    if (idx < practiceSem1.length - 1) {
      practiceNextBtn.disabled = false;
      practiceNextBtn.setAttribute('data-target-slug', practiceSem1[idx + 1].slug);
    } else {
      practiceNextBtn.disabled = true;
      practiceNextBtn.removeAttribute('data-target-slug');
    }

    window.scrollTo(0, 0);
  }

  function parseRoute() {
    var hash = window.location.hash;
    var match = /^#ticket-(\d+)$/.exec(hash);
    if (match) return { type: 'ticket', id: Number(match[1]) };
    var practiceMatch = /^#sem1-practice\/([^/]+)$/.exec(hash);
    if (practiceMatch) {
      var slug = practiceMatch[1];
      try {
        slug = decodeURIComponent(slug);
      } catch (e) {
        // leave as-is
      }
      return { type: 'practice', sem: 'sem1', slug: slug };
    }
    if (Object.prototype.hasOwnProperty.call(HASH_ROUTES, hash)) {
      var target = HASH_ROUTES[hash];
      return { type: 'list', sem: target.sem, sub: target.sub };
    }
    return { type: 'list', sem: 'sem1', sub: 'theory' };
  }

  function handleRoute() {
    var route = parseRoute();
    if (route.type === 'ticket') {
      if (isInitialized && currentTicketId === route.id && !ticketScreen.hidden) return;
      showTicketScreen(route.id);
    } else if (route.type === 'practice') {
      if (isInitialized && currentPracticeSlug === route.slug && !practiceScreen.hidden) return;
      showPracticeScreen(route.slug);
    } else {
      if (
        isInitialized &&
        currentTicketId === null &&
        currentPracticeSlug === null &&
        !listScreen.hidden &&
        currentSem === route.sem &&
        currentSub === route.sub
      ) {
        return;
      }
      showListScreen(route.sem, route.sub);
    }
  }

  window.addEventListener('scroll', function () {
    if (!listScreen.hidden && currentSem === 'sem1' && currentSub === 'theory' && !isRestoringListScroll) {
      savedListScrollY = getScrollY();
    }
  }, { passive: true });

  searchInput.addEventListener('input', function () {
    currentQuery = searchInput.value;
    renderList();
  });

  for (var f = 0; f < filterButtons.length; f++) {
    filterButtons[f].addEventListener('click', function () {
      currentFilter = this.getAttribute('data-filter') || 'all';
      for (var m = 0; m < filterButtons.length; m++) {
        filterButtons[m].classList.toggle('is-active', filterButtons[m] === this);
      }
      renderList();
    });
  }

  ticketListEl.addEventListener('change', function (event) {
    var target = event.target;
    if (target && target.type === 'checkbox' && target.hasAttribute('data-ticket-id')) {
      var id = Number(target.getAttribute('data-ticket-id'));
      setLearned(id, target.checked);
      if (currentFilter === 'unlearned') {
        renderList();
      } else {
        var row = target.closest('.ticket-item');
        if (row) {
          row.classList.toggle('is-learned', target.checked);
        }
      }
    }
  });

  ticketLearnedCheckbox.addEventListener('change', function () {
    if (currentTicketId !== null) {
      setLearned(currentTicketId, ticketLearnedCheckbox.checked);
    }
  });

  backBtn.addEventListener('click', function (event) {
    event.preventDefault();
    if (window.location.hash) {
      var cleaned = false;
      try {
        if (window.location.protocol !== 'file:' && window.history && typeof window.history.pushState === 'function') {
          window.history.pushState(null, '', window.location.pathname + window.location.search);
          cleaned = true;
        }
      } catch (e) {
        cleaned = false;
      }
      if (cleaned) {
        showListScreen();
      } else {
        window.location.hash = '';
      }
    } else {
      showListScreen();
    }
  });

  prevBtn.addEventListener('click', function () {
    var targetId = prevBtn.getAttribute('data-target-id');
    if (targetId) {
      window.location.hash = '#ticket-' + targetId;
    }
  });

  nextBtn.addEventListener('click', function () {
    var targetId = nextBtn.getAttribute('data-target-id');
    if (targetId) {
      window.location.hash = '#ticket-' + targetId;
    }
  });

  practicePrevBtn.addEventListener('click', function () {
    var targetSlug = practicePrevBtn.getAttribute('data-target-slug');
    if (targetSlug) {
      window.location.hash = '#sem1-practice/' + targetSlug;
    }
  });

  practiceNextBtn.addEventListener('click', function () {
    var targetSlug = practiceNextBtn.getAttribute('data-target-slug');
    if (targetSlug) {
      window.location.hash = '#sem1-practice/' + targetSlug;
    }
  });

  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('popstate', handleRoute);

  handleRoute();
})();