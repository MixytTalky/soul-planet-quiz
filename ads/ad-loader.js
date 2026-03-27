/**
 * ads/ad-loader.js
 *
 * 廣告載入腳本 — 自建廣告卡片（模式 A）
 * 包含 4 則贊助夥伴廣告 + UTM 追蹤 + GAS 點擊追蹤（佔位）
 */

(function () {
  'use strict';

  // ── 廣告設定（每個工具需修改這兩個值）──
  var TOOL_SLUG = 'soul-planet-quiz';
  var PROJECT_SLUG = 'soul-planet-quiz';

  // UTM 參數產生
  var ORDINALS = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'];
  function utm(url, adIndex) {
    var sep = url.indexOf('?') === -1 ? '?' : '&';
    var ord = ORDINALS[adIndex] || (adIndex + 1) + 'th';
    return url + sep +
      'utm_source=' + PROJECT_SLUG +
      '&utm_medium=display' +
      '&utm_campaign=mega_traffic_2026' +
      '&utm_content=' + ord + '_banner';
  }

  // GAS 點擊追蹤（佔位）
  var GAS_URL = '';
  function trackClick(adId) {
    if (!GAS_URL) return;
    try {
      navigator.sendBeacon(GAS_URL, JSON.stringify({
        action: 'ad_click',
        tool: TOOL_SLUG,
        ad: adId,
        ts: new Date().toISOString()
      }));
    } catch (e) { /* silent */ }
  }

  // ── 廣告資料（CDN URL 版本）──
  var ads = [
    {
      id: '廣告1_明星3缺1',
      title: '明星3缺1',
      source: 'gametower',
      url: 'https://www.gametower.com.tw/Games/FreePlay/Mj/star31',
      image: 'https://scontent.ftpe7-1.fna.fbcdn.net/v/t39.30808-6/648706321_1448981057013542_9064894674256098713_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=MH0HC92vLg8Q7kNvwFaQvRb&_nc_oc=AdrhM4bh7Sha--Wghetp5OWif1IgqSsYjMt9Ga7gxDTZ5a_HAsVCTnU-LxFQnGJCkQk&_nc_zt=23&_nc_ht=scontent.ftpe7-1.fna&_nc_gid=hrmRiiO0Kj1yUskP1_Q4XA&_nc_ss=7a32e&oh=00_AfzOv7XrGzIsnGs15eC4KubMhglBlbmHqLIN7iozTmrkKw&oe=69C952CA',
      alt: '明星3缺1廣告'
    },
    {
      id: '廣告2_滿貫大亨',
      title: '滿貫大亨',
      source: 'gametower',
      url: 'https://www.gametower.com.tw/Games/TMD/',
      image: 'https://scontent.ftpe7-3.fna.fbcdn.net/v/t39.30808-6/539616014_1089253463330462_7513008573003625713_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=7o_VZfypDjgQ7kNvwG4RrF6&_nc_oc=Adqq14JN3dNzKRxEandE-L7i2N-Yuz8HRrTlHL6QC_msLCbLZQxjmcRbu2z2gVnDnEg&_nc_zt=23&_nc_ht=scontent.ftpe7-3.fna&_nc_gid=K6tCugfHTAYFeFBOsKuPJA&_nc_ss=7a32e&oh=00_AfzB9tUtq9FRC8f1a_u0L7NrkxSwh8sL4h-9VXHnWFgrrg&oe=69C93DBB',
      alt: '滿貫大亨廣告'
    },
    {
      id: '廣告3_競技麻將2',
      title: '競技麻將2',
      source: 'cmj2',
      url: 'https://cmj2.com.tw',
      image: 'https://scontent.ftpe7-3.fna.fbcdn.net/v/t39.30808-6/629195011_1463303279138868_7447318853304926633_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=GQc1CEAK1oIQ7kNvwH9-aYq&_nc_oc=AdoI9uoJ-Mh5M4aKIQOLHX1oZuYuDKVqfuFI2t5jDwuHNlrG8y7qoyuQeitIHRnxdxE&_nc_zt=23&_nc_ht=scontent.ftpe7-3.fna&_nc_gid=z3mBXk_jWVBH7CJGcz9I4Q&_nc_ss=7a32e&oh=00_Afy-5peyzc6vN0x_cBMXhadMVcWyvw2pBY0YmW9oLKztfw&oe=69C93183',
      alt: '競技麻將2廣告'
    },
    {
      id: '廣告4_Mythrune',
      title: 'Mythrune',
      source: 'mythrune.net',
      url: 'https://mythrune.net/',
      image: 'https://i.pinimg.com/originals/63/ba/29/63ba2995f8893cfcf5cf46c274626a0c.jpg',
      alt: 'Mythrune廣告'
    }
  ];

  // ── 渲染函式 ──
  var VISIBLE_COUNT = 3;
  var ROTATE_MS = 12000;

  // Sidebar：圖文卡片 + 輪播
  function renderSidebar(el) {
    var html = '<div class="ad-sponsor-label">// 贊助夥伴</div><div class="ad-grid">';
    for (var i = 0; i < ads.length; i++) {
      var a = ads[i];
      var adUrl = utm(a.url, i);
      var hidden = i >= VISIBLE_COUNT ? ' style="display:none;opacity:0"' : '';
      html +=
        '<a href="' + adUrl + '" target="_blank" rel="noopener noreferrer" ' +
        '   data-ad-id="' + a.id + '" data-index="' + i + '" class="ad-link ad-card"' + hidden + ' ' +
        '   onclick="window.__trackAdClick && window.__trackAdClick(\'' + a.id + '\')">' +
        '  <img src="' + a.image + '" alt="' + a.alt + '" class="ad-img" loading="lazy" />' +
        '  <div class="ad-label">' +
        '    <span class="ad-title">' + a.title + '</span>' +
        '    <span class="ad-source">' + a.source + '</span>' +
        '  </div>' +
        '</a>';
    }
    html += '</div>';
    el.innerHTML = html;
    el.style.cssText = 'background:transparent;border:none;';

    if (ads.length > VISIBLE_COUNT) {
      var offset = 0;
      setInterval(function () {
        var cards = el.querySelectorAll('.ad-card');
        cards.forEach(function (c) {
          c.style.transition = 'opacity 0.4s ease';
          c.style.opacity = '0';
        });
        setTimeout(function () {
          offset = (offset + 1) % ads.length;
          cards.forEach(function (c) { c.style.display = 'none'; });
          for (var j = 0; j < VISIBLE_COUNT; j++) {
            var idx = (offset + j) % ads.length;
            cards[idx].style.display = '';
            void cards[idx].offsetWidth;
            cards[idx].style.opacity = '1';
          }
        }, 400);
      }, ROTATE_MS);
    }
  }

  // Header：橫幅推薦
  function renderHeader(el) {
    var a = ads[0];
    var adUrl = utm(a.url, 0);
    el.innerHTML =
      '<a href="' + adUrl + '" target="_blank" rel="noopener noreferrer" ' +
      '   data-ad-id="' + a.id + '" class="ad-link ad-banner-link" ' +
      '   onclick="window.__trackAdClick && window.__trackAdClick(\'' + a.id + '\')">' +
      '  <span class="ad-banner-badge">AD</span>' +
      '  <img src="' + a.image + '" alt="' + a.alt + '" class="ad-banner-thumb" />' +
      '  <span class="ad-banner-text">' + a.title + ' — 立即體驗 →</span>' +
      '</a>';
    el.style.cssText = 'background:rgba(15,21,40,0.6);border:1px solid #1e2a4a;border-radius:12px;';
  }

  // Footer：橫幅推薦
  function renderFooter(el) {
    var a = ads[3];
    var adUrl = utm(a.url, 3);
    el.innerHTML =
      '<a href="' + adUrl + '" target="_blank" rel="noopener noreferrer" ' +
      '   data-ad-id="' + a.id + '" class="ad-link ad-banner-link" ' +
      '   onclick="window.__trackAdClick && window.__trackAdClick(\'' + a.id + '\')">' +
      '  <span class="ad-banner-badge">AD</span>' +
      '  <img src="' + a.image + '" alt="' + a.alt + '" class="ad-banner-thumb" />' +
      '  <span class="ad-banner-text">' + a.title + ' — 免費開始 →</span>' +
      '</a>';
    el.style.cssText = 'background:rgba(15,21,40,0.6);border:1px solid #1e2a4a;border-radius:12px;';
  }

  // ── 初始化 ──
  function init() {
    var slots = document.querySelectorAll('[data-ad-slot]');
    slots.forEach(function (el) {
      var name = el.getAttribute('data-ad-slot');
      if (name === 'sidebar') renderSidebar(el);
      else if (name === 'header') renderHeader(el);
      else if (name === 'footer') renderFooter(el);
    });
  }

  window.__trackAdClick = trackClick;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
