/* ============================================================
   Dave the Diver Strategy Guide — Shared Scripts
   Navigation, search, FAQ accordion, back-to-top, filters
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ==================== Mobile Hamburger Menu ====================
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('show');
      }
    });

    // Close menu after clicking a nav link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('show');
      });
    });
  }

  // ==================== Nav Current Page Highlight ====================
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ==================== Search Functionality ====================
  const searchInput = document.getElementById('searchInput');
  const searchDropdown = document.getElementById('searchDropdown');

  if (searchInput && searchDropdown && typeof SEARCH_INDEX !== 'undefined') {
    searchInput.addEventListener('input', function() {
      const query = this.value.trim().toLowerCase();
      if (query.length < 1) {
        searchDropdown.classList.remove('show');
        searchDropdown.innerHTML = '';
        return;
      }

      const results = SEARCH_INDEX.filter(item => {
        const searchText = item._searchText ||
          [item.name, item.location, item.type, item.zone, item.depth,
           item.use, item.source, item.fish, item.chapter, item.trigger,
           item.keywords, item.title].filter(Boolean).join(' ');
        return searchText.toLowerCase().includes(query);
      }).slice(0, 8);

      if (results.length === 0) {
        searchDropdown.innerHTML = '<div class="search-result-item" style="color:#94a3b8;">No matching results found</div>';
      } else {
        searchDropdown.innerHTML = results.map(r => {
          return `<a href="${r._url || r.url}" class="search-result-item">
            <span class="result-type">${r._type || r.type}</span>
            <span>${r.name || r.title}</span>
            ${r.depth ? `<span style="color:#94a3b8;font-size:11px;"> - ${r.depth}, ${r.location||''}</span>` : ''}
          </a>`;
        }).join('');
      }

      searchDropdown.classList.add('show');
    });

    // Close search dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
        searchDropdown.classList.remove('show');
      }
    });

    // Enter key jumps to first search result
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        const firstResult = searchDropdown.querySelector('a');
        if (firstResult) {
          window.location.href = firstResult.getAttribute('href');
        }
      }
    });
  }

  // ==================== Back to Top Button ====================
  const backBtn = document.getElementById('backToTop');
  if (backBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backBtn.classList.add('visible');
      } else {
        backBtn.classList.remove('visible');
      }
    });

    backBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ==================== FAQ Accordion ====================
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');

      // Close all open items
      document.querySelectorAll('.faq-item.open').forEach(open => {
        open.classList.remove('open');
      });

      // If it wasn't open before, open it now
      if (!wasOpen) {
        item.classList.add('open');
      }
    });
  });

  // ==================== TOC Highlight (Scroll Spy) ====================
  const tocLinks = document.querySelectorAll('.toc-sidebar a');
  if (tocLinks.length > 0) {
    const headings = [];
    tocLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const el = document.getElementById(href.substring(1));
        if (el) headings.push({ el, link });
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          tocLinks.forEach(l => l.classList.remove('active'));
          const match = headings.find(h => h.el === entry.target);
          if (match) match.link.classList.add('active');
        }
      });
    }, { rootMargin: '-80px 0px -70% 0px' });

    headings.forEach(h => observer.observe(h.el));
  }

  // ==================== Fish Guide Filter (fish-guide.html) ====================
  const fishContainer = document.getElementById('fishContainer');
  if (fishContainer && typeof FISH_DATA !== 'undefined') {

    function renderFishCards(data) {
      if (data.length === 0) {
        fishContainer.innerHTML = '<div class="no-results">No matching fish found</div>';
        return;
      }
      fishContainer.innerHTML = data.map(f => `
        <div class="guide-card">
          <div class="card-header">
            <h4>${f.name}</h4>
            <span class="price">💰 ${f.price}G</span>
          </div>
          <div class="meta">
            <span>📍 ${f.location}</span>
            <span>🌊 ${f.depth}</span>
            <span>🕐 ${f.time}</span>
            <span>📏 ${f.type}</span>
          </div>
          <div class="catch-tip">💡 ${f.catchTip || f.tip}</div>
        </div>
      `).join('');
    }

    window.filterFish = function() {
      const zone = document.getElementById('filterZone')?.value || '';
      const time = document.getElementById('filterTime')?.value || '';
      const search = (document.getElementById('filterSearch')?.value || '').toLowerCase();

      let filtered = FISH_DATA;
      if (zone) filtered = filtered.filter(f => f.zone === zone);
      if (time) filtered = filtered.filter(f => f.time === time || f.time === 'All Day');
      if (search) filtered = filtered.filter(f => f.name.toLowerCase().includes(search));

      renderFishCards(filtered);
    };

    // Initial render
    renderFishCards(FISH_DATA);
  }

  // ==================== Item Guide Filter (items-guide.html) ====================
  const itemContainer = document.getElementById('itemContainer');
  if (itemContainer && typeof ITEM_DATA !== 'undefined') {

    function renderItemCards(data) {
      if (data.length === 0) {
        itemContainer.innerHTML = '<div class="no-results">No matching items found</div>';
        return;
      }
      itemContainer.innerHTML = data.map(i => `
        <div class="guide-card">
          <div class="card-header">
            <h4>${i.name}</h4>
            <span class="price">📦 ${i.type}</span>
          </div>
          <div class="meta">
            <span>📥 ${i.source}</span>
            ${i.level ? `<span>⭐ Lv.${i.level}</span>` : ''}
          </div>
          <div class="catch-tip">💡 ${i.use}</div>
        </div>
      `).join('');
    }

    window.filterItems = function() {
      const type = document.getElementById('filterItemType')?.value || '';
      const search = (document.getElementById('filterItemSearch')?.value || '').toLowerCase();

      let filtered = ITEM_DATA;
      if (type) filtered = filtered.filter(i => i.type === type);
      if (search) filtered = filtered.filter(i => i.name.toLowerCase().includes(search));

      renderItemCards(filtered);
    };

    renderItemCards(ITEM_DATA);
  }

  // ==================== Recipe Rendering ====================
  const recipeContainer = document.getElementById('recipeContainer');
  if (recipeContainer && typeof RECIPE_DATA !== 'undefined') {
    recipeContainer.innerHTML = RECIPE_DATA.map(r => `
      <tr>
        <td>${r.name}</td>
        <td>${r.fish}</td>
        <td>💰 ${r.price}G</td>
        <td>${'⭐'.repeat(r.popularity)}</td>
        <td><span class="notice-tag ${r.diff==='Easy'?'new':r.diff==='Hard'||r.diff==='Extreme'?'hot':'guide'}">${r.diff}</span></td>
      </tr>
    `).join('');
  }

  // ==================== Side Quest Rendering ====================
  const sideQuestContainer = document.getElementById('sideQuestContainer');
  if (sideQuestContainer && typeof SIDE_QUEST_DATA !== 'undefined') {
    sideQuestContainer.innerHTML = SIDE_QUEST_DATA.map(q => `
      <tr>
        <td><strong>${q.name}</strong></td>
        <td>${q.chapter}</td>
        <td>${q.trigger}</td>
        <td>${q.reward}</td>
        <td>${q.location}</td>
      </tr>
    `).join('');
  }

}); // DOMContentLoaded
