/**
 * TMDB to Infuse Content Script
 * Injects theme-adaptive Infuse deep link icons into TMDB pages.
 */

// Pure transparent Infuse brand mark (white plate removed)
const INFUSE_ICON_URL = chrome.runtime.getURL('icons/infuse-mark.png');

/**
 * Robust check if an Infuse icon is already injected in a container
 */
function isAlreadyInjected(container) {
  if (!container) return false;
  return container.querySelector('.infuse-icon-injected') !== null || container.classList.contains('infuse-icon-injected');
}

/**
 * Builds a descriptive tooltip for a given Infuse deep link
 */
function getInfuseTooltip(deepLink) {
  if (!deepLink) return '在 Infuse 中打开';
  const epMatch = deepLink.match(/^infuse:\/\/series\/\d+-(\d+)-(\d+)$/);
  if (epMatch) {
    const s = String(epMatch[1]).padStart(2, '0');
    const e = String(epMatch[2]).padStart(2, '0');
    return `在 Infuse 中打开 (S${s}E${e})`;
  }
  const seasonMatch = deepLink.match(/^infuse:\/\/series\/\d+-(\d+)$/);
  if (seasonMatch) {
    return `在 Infuse 中打开 (第 ${seasonMatch[1]} 季)`;
  }
  if (deepLink.startsWith('infuse://series/')) {
    return '在 Infuse 中打开 (剧集)';
  }
  if (deepLink.startsWith('infuse://movie/')) {
    return '在 Infuse 中打开 (电影)';
  }
  return '在 Infuse 中打开';
}

/**
 * Creates a clean pure-icon Infuse button
 */
function createInfuseIcon(deepLink, className, size = '18px') {
  const a = document.createElement('a');
  const label = getInfuseTooltip(deepLink);
  a.className = `${className} infuse-icon-injected infuse-btn-common`;
  a.href = deepLink;
  a.title = label;
  a.setAttribute('aria-label', label);

  a.innerHTML = `<img src="${INFUSE_ICON_URL}" alt="Infuse" style="width:${size}; height:${size};" />`;
  return a;
}

// Observe the DOM for dynamic sections or pages
const observer = new MutationObserver(() => {
  injectInfuseUI();
});

observer.observe(document.body, { childList: true, subtree: true });

// Initial injection
injectInfuseUI();

function injectInfuseUI() {
  injectWhereToWatch();
  injectMovieHeader();
  injectEpisodeItems();
  injectTVSeasonSections();
  injectSearchResults();
  injectGridCards();
  injectRecommendations();
  injectPersonCredits();
}

/**
 * Injects Infuse icon into "Where to Watch" (OTT) section
 */
function injectWhereToWatch() {
  const providersLists = document.querySelectorAll('ul.ott_filter, ul.providers');
  providersLists.forEach(list => {
    if (isAlreadyInjected(list)) return;

    const deepLink = getDeepLinkForCurrentPage();
    if (!deepLink) return;

    const li = document.createElement('li');
    li.className = 'infuse-list-item infuse-icon-injected';
    const a = createInfuseIcon(deepLink, 'infuse-provider-btn', '24px');
    li.appendChild(a);
    list.prepend(li);
  });
}

/**
 * Injects a circular Infuse icon button in the movie/TV header actions bar
 */
function injectMovieHeader() {
  const actions = document.querySelector('ul.actions');
  if (actions && !isAlreadyInjected(actions)) {
    const deepLink = getDeepLinkForCurrentPage();
    if (!deepLink) return;

    const label = getInfuseTooltip(deepLink);
    const li = document.createElement('li');
    li.className = 'infuse-icon-injected';
    const a = document.createElement('a');
    a.className = 'infuse-inject-btn infuse-btn-common infuse-icon-injected';
    a.href = deepLink;
    a.title = label;
    a.setAttribute('aria-label', label);
    a.innerHTML = `<img src="${INFUSE_ICON_URL}" alt="Infuse" class="infuse-inject-icon" />`;
    li.appendChild(a);
    actions.appendChild(li);
  }
}

/**
 * Injects Infuse icons into episode lists
 */
function injectEpisodeItems() {
  const episodes = document.querySelectorAll('div.episode_list .item, .info .title');
  episodes.forEach(episode => {
    if (isAlreadyInjected(episode)) return;

    const link = episode.querySelector('a[href*="/episode/"]');
    if (link) {
      const match = link.getAttribute('href').match(/\/tv\/(\d+)[^/]*\/season\/(\d+)\/episode\/(\d+)/);
      if (match) {
        const deepLink = `infuse://series/${match[1]}-${match[2]}-${match[3]}`;
        const infuseLink = createInfuseIcon(deepLink, 'infuse-episode-link', '18px');
        link.parentNode.insertBefore(infuseLink, link.nextSibling);
      }
    }
  });
}

/**
 * Injects Infuse icons for Season-related sections
 */
function injectTVSeasonSections() {
  const seasonLabels = document.querySelectorAll(`
    section.panel.season.card div.content h2 a,
    .season div.content h2 a,
    div.season div.content h2 a
  `);

  seasonLabels.forEach(labelLink => {
    const parent = labelLink.parentNode;
    if (isAlreadyInjected(parent)) return;

    const href = labelLink.getAttribute('href');
    if (!href) return;

    const match = href.match(/\/tv\/(\d+)[^/]*\/season\/(\d+)/);
    if (match) {
      const deepLink = `infuse://series/${match[1]}-${match[2]}`;
      const infuseLink = createInfuseIcon(deepLink, 'infuse-season-inline-link', '20px');
      parent.appendChild(infuseLink);
    }
  });
}

/**
 * Injects Infuse icons into Search Results
 */
function injectSearchResults() {
  const searchCards = document.querySelectorAll(`
    div.comp\\:media-card,
    .search_results div.flex.flex-nowrap,
    article.card.v4,
    div.card.v4.search_results,
    div.card.v4.tight
  `);
  searchCards.forEach(card => {
    if (isAlreadyInjected(card)) return;

    const titleContainer = card.querySelector('.details .wrapper .title, div.flex.flex-wrap.w-full, div.flex-wrap.w-full') || card;
    const resultLink = card.querySelector('a.result, a.font-normal, h2 a, h3 a') || card.querySelector('a[href*="/movie/"], a[href*="/tv/"]');

    if (resultLink) {
      const deepLink = parseTmdbToInfuse(resultLink.getAttribute('href'));
      if (deepLink) {
        const container = document.createElement('div');
        container.className = 'infuse-search-btn-container infuse-icon-injected';
        const infuseLink = createInfuseIcon(deepLink, 'infuse-search-result-btn', '18px');
        container.appendChild(infuseLink);
        titleContainer.appendChild(container);
      }
    }
  });
}

/**
 * Injects Infuse icons into Grid Cards, Discover / Movie / TV lists & Homepage Scrollers
 */
function injectGridCards() {
  const gridCards = document.querySelectorAll(`
    div.card.style_1,
    div.comp\\:poster-card,
    div.comp\\:poster-item,
    .media-list-results > div,
    .media-card-list > div[data-object-id],
    #known_for_scroller li
  `);
  gridCards.forEach(card => {
    if (isAlreadyInjected(card)) return;

    // Find the TEXT container: Tailwind pt-2/px-3, .content (legacy), mt-2 (scrollers), or card itself
    const content = card.querySelector('.content, div[class*="px-"], div.mt-2, p, .w-full.pt-2') || card;
    const titleLink = card.querySelector('h3 a, h2 a, a.font-normal, a.title, p a') || card.querySelector('a[href*="/movie/"], a[href*="/tv/"]');

    if (titleLink) {
      const deepLink = parseTmdbToInfuse(titleLink.getAttribute('href'));
      if (deepLink) {
        const container = document.createElement('div');
        container.className = 'infuse-grid-btn-container infuse-icon-injected';
        const infuseLink = createInfuseIcon(deepLink, 'infuse-grid-btn', '18px');
        container.appendChild(infuseLink);

        // Person page Known For scroller: align icon with the left edge of the centered title
        if (card.closest('#known_for_scroller') && content.tagName === 'P' && titleLink.parentNode === content) {
          content.classList.add('infuse-known-for-p');
          const stack = document.createElement('span');
          stack.className = 'infuse-known-for-stack';
          content.insertBefore(stack, titleLink);
          stack.appendChild(titleLink);
          stack.appendChild(container);
          return;
        }

        // Find date element
        const dateElement = content.querySelector('.release_date, span.release_date, span.subheader, p');
        if (dateElement && dateElement.parentNode) {
          dateElement.parentNode.insertBefore(container, dateElement.nextSibling);
        } else if (content.tagName === 'P' && content.parentNode) {
          content.parentNode.insertBefore(container, content.nextSibling);
        } else {
          content.appendChild(container);
        }
      }
    }
  });
}

/**
 * Injects Infuse icons into Recommendations scroller
 */
function injectRecommendations() {
  const recommendationCards = document.querySelectorAll('#recommendation_scroller .item.mini_card, #recommendation_waypoint .item.mini_card');
  recommendationCards.forEach(card => {
    if (isAlreadyInjected(card)) return;

    const info = card.querySelector('.info, p.movie, p.flex') || card;
    const titleLink = card.querySelector('a.title') || card.querySelector('a[href*="/movie/"], a[href*="/tv/"]');

    if (titleLink) {
      const deepLink = parseTmdbToInfuse(titleLink.getAttribute('href'));
      if (deepLink) {
        const btnContainer = document.createElement('div');
        btnContainer.className = 'infuse-recommendation-btn-container infuse-icon-injected';
        const infuseLink = createInfuseIcon(deepLink, 'infuse-recommendation-btn', '17px');
        btnContainer.appendChild(infuseLink);
        info.appendChild(btnContainer);
      }
    }
  });
}

/**
 * Injects Infuse icons into Person page credits table (Acting, Production, etc.)
 */
function injectPersonCredits() {
  const roleCells = document.querySelectorAll('table.credit_group td.role');
  roleCells.forEach(cell => {
    if (isAlreadyInjected(cell)) return;

    const titleLink = cell.querySelector(':scope > a[href*="/movie/"], :scope > a[href*="/tv/"]');
    if (!titleLink) return;

    const deepLink = parseTmdbToInfuse(titleLink.getAttribute('href'));
    if (deepLink) {
      const infuseLink = createInfuseIcon(deepLink, 'infuse-credit-link', '15px');
      titleLink.parentNode.insertBefore(infuseLink, titleLink.nextSibling);
    }
  });
}

/**
 * Helper to get Infuse deep link based on current page URL
 */
function getDeepLinkForCurrentPage() {
  return parseTmdbToInfuse(window.location.pathname);
}

/**
 * Parses a TMDB URL to extract the ID and construct an Infuse deep link.
 */
function parseTmdbToInfuse(urlOrPath) {
  if (!urlOrPath) return null;
  try {
    const path = urlOrPath.startsWith('http') ? new URL(urlOrPath).pathname : urlOrPath.split('?')[0].split('#')[0];

    // Movie: /movie/123-title
    const movieMatch = path.match(/^\/movie\/(\d+)/);
    if (movieMatch) return `infuse://movie/${movieMatch[1]}`;

    // TV Episode: /tv/123-title/season/1/episode/1
    const episodeMatch = path.match(/^\/tv\/(\d+)[^/]*\/season\/(\d+)\/episode\/(\d+)/);
    if (episodeMatch) return `infuse://series/${episodeMatch[1]}-${episodeMatch[2]}-${episodeMatch[3]}`;

    // TV Season: /tv/123-title/season/1
    const seasonMatch = path.match(/^\/tv\/(\d+)[^/]*\/season\/(\d+)/);
    if (seasonMatch) return `infuse://series/${seasonMatch[1]}-${seasonMatch[2]}`;

    // TV Series: /tv/123-title
    const seriesMatch = path.match(/^\/tv\/(\d+)/);
    if (seriesMatch) return `infuse://series/${seriesMatch[1]}`;

    return null;
  } catch (e) {
    return null;
  }
}
