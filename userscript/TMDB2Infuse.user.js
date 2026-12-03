// ==UserScript==
// @name         TMDB to Infuse
// @namespace    http://tampermonkey.net/
// @version      1.0.9
// @description  Seamlessly open TMDB movies and shows in Infuse.
// @author       xSequip
// @match        https://www.themoviedb.org/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=themoviedb.org
// @updateURL    https://github.com/lunanfo/TMDB2Infuse/raw/master/userscript/TMDB2Infuse.user.js
// @downloadURL  https://github.com/lunanfo/TMDB2Infuse/raw/master/userscript/TMDB2Infuse.user.js
// @grant        GM_addStyle
// @grant        GM_registerMenuCommand
// @run-at       document-end
// ==/UserScript==

(function () {
    'use strict';

    // Pure transparent Infuse brand mark (white plate removed, Base64 PNG)
    const INFUSE_ICON_URL = 'data:image/png;base64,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';

    // Theme-adaptive pure-icon styling for Infuse injection on TMDB
    const css = `
/* Base bare icon button (cards, search, recommendations, episodes, seasons) */
.infuse-btn-common {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    white-space: nowrap !important;
    box-sizing: border-box !important;
    width: 26px !important;
    height: 26px !important;
    min-width: 0 !important;
    min-height: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
    border-radius: 6px !important;
    background: transparent !important;
    border: 1px solid transparent !important;
    box-shadow: none !important;
    color: inherit !important;
    cursor: pointer !important;
    text-decoration: none !important;
    vertical-align: middle !important;
    line-height: 1 !important;
    flex-shrink: 0 !important;
    -webkit-tap-highlight-color: transparent !important;
    transition: background-color 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

.infuse-btn-common:hover,
.infuse-btn-common:focus-visible {
    background: rgba(127, 127, 127, 0.14) !important;
    background: light-dark(rgba(0, 0, 0, 0.055), rgba(255, 255, 255, 0.1)) !important;
    border-color: rgba(255, 85, 0, 0.7) !important;
    box-shadow: 0 0 8px rgba(255, 85, 0, 0.28) !important;
    box-shadow: 0 0 8px light-dark(rgba(255, 85, 0, 0.22), rgba(255, 85, 0, 0.38)) !important;
    transform: scale(1.06);
    outline: none !important;
}

.infuse-btn-common:active {
    transform: scale(0.95);
}

.infuse-btn-common img {
    display: block !important;
    margin: 0 !important;
    padding: 0 !important;
    border-radius: 0 !important;
    object-fit: contain !important;
    flex-shrink: 0 !important;
    max-width: unset !important;
    max-height: unset !important;
    pointer-events: none !important;
    opacity: 0.94;
    transition: opacity 0.15s ease;
}

.infuse-btn-common:hover img,
.infuse-btn-common:focus-visible img {
    opacity: 1;
}

/* Detail page header action button (matches TMDB 46x46 circular ul.actions buttons) */
.infuse-inject-btn {
    width: 46px !important;
    height: 46px !important;
    border-radius: 50% !important;
    margin: 0 !important;
    background: rgba(3, 37, 65, 0.92) !important;
    background: light-dark(rgba(3, 37, 65, 0.92), rgba(18, 31, 46, 0.9)) !important;
    border: 1.5px solid rgba(255, 255, 255, 0.16) !important;
    backdrop-filter: blur(6px) !important;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.28) !important;
}

.infuse-inject-btn:hover,
.infuse-inject-btn:focus-visible {
    background: rgba(3, 37, 65, 0.96) !important;
    background: light-dark(rgba(3, 37, 65, 0.96), rgba(30, 46, 66, 0.96)) !important;
    border-color: #ff5500 !important;
    box-shadow: 0 0 12px rgba(255, 85, 0, 0.5) !important;
    transform: scale(1.06);
}

.infuse-inject-icon {
    width: 22px !important;
    height: 22px !important;
    object-fit: contain !important;
    opacity: 1 !important;
}

/* Where to Watch / OTT provider tile (matches native square provider icons) */
.ott_filter li.infuse-list-item {
    display: inline-flex;
    align-items: center;
    margin-right: 12px;
    height: 48px;
}

.infuse-provider-btn {
    width: 44px !important;
    height: 44px !important;
    border-radius: 8px !important;
    margin-left: 0 !important;
    background: rgba(127, 127, 127, 0.1) !important;
    background: light-dark(rgba(0, 0, 0, 0.04), rgba(255, 255, 255, 0.08)) !important;
    border: 1px solid rgba(127, 127, 127, 0.22) !important;
    border-color: light-dark(rgba(0, 0, 0, 0.12), rgba(255, 255, 255, 0.16)) !important;
}

.infuse-provider-btn img {
    width: 24px !important;
    height: 24px !important;
}

/* Episode and Season inline icons */
.infuse-episode-link,
.infuse-season-inline-link {
    margin-left: 8px !important;
    vertical-align: middle !important;
    transform: translateY(-1px);
}

.infuse-episode-link {
    width: 26px !important;
    height: 26px !important;
}

.infuse-episode-link img {
    width: 18px !important;
    height: 18px !important;
}

.infuse-season-inline-link {
    width: 28px !important;
    height: 28px !important;
}

.infuse-season-inline-link img {
    width: 20px !important;
    height: 20px !important;
}

.infuse-season-inline-link:hover,
.infuse-season-inline-link:focus-visible {
    transform: translateY(-1px) scale(1.08);
}

/* Search Result Card */
.infuse-search-btn-container {
    width: 100% !important;
    display: block !important;
    clear: both;
    margin-top: 2px !important;
    line-height: 1;
}

.infuse-search-result-btn {
    width: 24px !important;
    height: 24px !important;
    margin-left: 0 !important;
}

.infuse-search-result-btn img {
    width: 18px !important;
    height: 18px !important;
}

/* Ensure search card title area flows naturally */
.card.v4.tight .details .wrapper .title {
    position: relative !important;
    padding-right: 0 !important;
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center;
}

/* Grid Card (Homepage, Popular, Discover, etc.) */
.infuse-grid-btn-container {
    width: 100% !important;
    display: block !important;
    margin: 4px 0 0 0 !important;
    padding: 0 !important;
    line-height: 1;
}

.infuse-grid-btn {
    width: 24px !important;
    height: 24px !important;
    margin: 0 !important;
}

.infuse-grid-btn img {
    width: 18px !important;
    height: 18px !important;
}

/* Known For scroller (Person page) specific tweaks:
   Center the title+icon stack under the poster while aligning the icon
   flush with the left edge of the title text itself. */
ul.horizontal_media_list li p.infuse-known-for-p {
    text-align: center !important;
}

ul.horizontal_media_list li .infuse-known-for-stack {
    display: inline-flex !important;
    flex-direction: column !important;
    align-items: flex-start !important;
    max-width: 100% !important;
}

ul.horizontal_media_list li .infuse-known-for-stack > a.title {
    width: auto !important;
    min-width: 0 !important;
    height: auto !important;
    text-align: left !important;
}

ul.horizontal_media_list li .infuse-grid-btn-container {
    width: auto !important;
    display: inline-flex !important;
    justify-content: flex-start !important;
    margin-top: 2px !important;
    text-align: left !important;
}

ul.horizontal_media_list li a.infuse-grid-btn {
    display: inline-flex !important;
    width: 22px !important;
    height: 22px !important;
    min-width: 0 !important;
    max-height: unset !important;
    justify-content: center !important;
    margin: 0 !important;
}

ul.horizontal_media_list li a.infuse-grid-btn img {
    display: block !important;
    width: 18px !important;
    height: 18px !important;
    flex-shrink: 0 !important;
}

/* Person page credits list inline icon */
.infuse-credit-link {
    width: 22px !important;
    height: 22px !important;
    margin-left: 6px !important;
    vertical-align: middle !important;
    transform: translateY(-1px);
}

.infuse-credit-link img {
    width: 15px !important;
    height: 15px !important;
}

.infuse-credit-link:hover,
.infuse-credit-link:focus-visible {
    transform: translateY(-1px) scale(1.08);
}

/* Fix: Force TMDB recommendation card p-container to allow flex wrapping */
#recommendation_scroller .item.mini_card p.tv.flex,
#recommendation_waypoint .item.mini_card p.tv.flex,
.item.mini_card p.movie.flex,
.item.mini_card p.tv.flex,
p.movie.flex,
p.tv.flex {
    flex-wrap: wrap !important;
}

/* Recommendation Card */
.infuse-recommendation-btn-container {
    width: 100% !important;
    display: block !important;
    margin-top: 2px;
    line-height: 1;
}

.infuse-recommendation-btn {
    width: 24px !important;
    height: 24px !important;
    margin-left: 0 !important;
}

.infuse-recommendation-btn img {
    width: 17px !important;
    height: 17px !important;
}

@media (prefers-reduced-motion: reduce) {
    .infuse-btn-common,
    .infuse-btn-common img {
        transition: none !important;
        transform: none !important;
    }
}
    `;

    GM_addStyle(css);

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

    function injectWhereToWatch() {
        const providersLists = document.querySelectorAll('ul.ott_filter, ul.providers');
        providersLists.forEach(list => {
            if (isAlreadyInjected(list)) return;
            const deepLink = parseTmdbToInfuse(window.location.pathname);
            if (!deepLink) return;
            const li = document.createElement('li');
            li.className = 'infuse-list-item infuse-icon-injected';
            const a = createInfuseIcon(deepLink, 'infuse-provider-btn', '24px');
            li.appendChild(a);
            list.prepend(li);
        });
    }

    function injectMovieHeader() {
        const actions = document.querySelector('ul.actions');
        if (actions && !isAlreadyInjected(actions)) {
            const deepLink = parseTmdbToInfuse(window.location.pathname);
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

    // Mutation observer for single page application navigation and dynamic loading
    const observer = new MutationObserver(() => injectInfuseUI());
    observer.observe(document.body, { childList: true, subtree: true });

    // Initial run
    injectInfuseUI();

    // Context menu command for Tampermonkey menu
    GM_registerMenuCommand("Open current page in Infuse", () => {
        const deepLink = parseTmdbToInfuse(window.location.pathname);
        if (deepLink) {
            window.location.href = deepLink;
        } else {
            alert("This page doesn't seem to be a TMDB movie or TV show page.");
        }
    });

})();
