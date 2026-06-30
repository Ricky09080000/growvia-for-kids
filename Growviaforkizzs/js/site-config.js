'use strict';
/* =====================================================
   SITE CONFIG — Growvia for 子どもたち
   =====================================================
   このファイルを編集すると、以下のすべてのページに
   変更が自動反映されます:
     - index.html（料金プラン）
     - terms.html / privacy.html / refund.html / tokusho.html

   【変更手順】
   1. 下記の値を書き換えて保存
   2. すべてのページをリロード → 反映完了
   ===================================================== */

var SITE = {

  /* ─── 事業者情報 ───────────────────────────────
     ⚠ 住所・電話番号・メールは公開前に必ず実際の情報を入力してください
     ─────────────────────────────────────────────── */
  businessName : 'Growvia for 子どもたち',
  ownerName    : '湯田 理記也',
  address      : '[要入力：事業所の住所（都道府県・市区町村・番地まで正確に）]',
  phone        : '[要入力：電話番号]',
  email        : '[要入力：メールアドレス（お問い合わせ受付用）]',

  /* ─── 外部リンク ─────────────────────────────── */
  lineUrl      : 'https://lin.ee/o4N95GI',
  demoUrl      : 'https://udify.app/chatbot/uLRzsv72qvWlhZpP',
  instagramUrl : 'https://www.instagram.com/',

  /* ─── 料金プラン ─────────────────────────────────
     price: 表示用の数字文字列（カンマ区切り）
     unit : 単位文字列
     desc : 短い説明（料金表に表示）
     ─────────────────────────────────────────────── */
  plans: [
    {
      id        : 'light',
      label     : 'LIGHT',
      price     : '8,800',
      unit      : '円/月（税込）',
      desc      : '小規模施設向けのエントリープラン。AIボット基本機能＋月1回の調整サポート付き。',
      highlight : false
    },
    {
      id        : 'standard',
      label     : 'STANDARD',
      price     : '16,500',
      unit      : '円/月（税込）',
      desc      : '最も選ばれているプラン。多機能AIボット＋ホームページ連携＋月2回サポート。',
      highlight : true
    },
    {
      id        : 'event',
      label     : 'EVENT',
      price     : '27,500',
      unit      : '円（2ヶ月固定）',
      desc      : '入園説明会・体験会などのイベント特化プラン。短期集中でサポートします。',
      highlight : false
    }
  ],

  /* ─── 返金ポリシー ───────────────────────────── */
  refundPolicy: [
    { phase: '着手前（ヒアリング後・制作開始前）', rate: 100 },
    { phase: '制作中（着手後・納品前）',           rate: 50  },
    { phase: '納品後',                             rate: 0   }
  ],

  /* ─── 契約条件 ───────────────────────────────── */
  minContractMonths : 3,   // 月額プランの最低契約期間（ヶ月）
  cancelNoticeDays  : 30,  // 解約通知の締め切り（翌月末日の何日前か）

  /* ─── ポリシー最終更新日 ──────────────────────── */
  termsUpdated   : '2026年6月29日',
  privacyUpdated : '2026年6月29日',
  refundUpdated  : '2026年6月29日',
  tokushoUpdated : '2026年6月29日'
};

/* =====================================================
   描画ユーティリティ
   ===================================================== */

/* index.html の plans-table-mount に料金行を描画 */
function renderPlansTable() {
  var mount = document.getElementById('plans-table-mount');
  if (!mount) return;
  var html = '';
  SITE.plans.forEach(function (p) {
    var cls = 'plan-row' + (p.highlight ? ' plan-highlight' : '');
    html += '<div class="' + cls + '">';
    html +=   '<div class="plan-row-left">';
    html +=     '<p class="plan-name">' + p.label + '</p>';
    html +=     '<p class="plan-price">' + p.price +
                  '<span class="plan-price-unit">' + p.unit + '</span></p>';
    html +=   '</div>';
    html +=   '<p class="plan-desc">' + p.desc + '</p>';
    html += '</div>';
  });
  mount.innerHTML = html;
}

/* refund.html の refund-table-mount に返金表を描画 */
function renderRefundTable() {
  var mount = document.getElementById('refund-table-mount');
  if (!mount) return;
  var html = '<table class="legal-table">';
  html += '<thead><tr><th>フェーズ</th><th>返金割合</th></tr></thead><tbody>';
  SITE.refundPolicy.forEach(function (r) {
    html += '<tr>';
    html +=   '<td>' + r.phase + '</td>';
    html +=   '<td><strong>' + r.rate + '%</strong></td>';
    html += '</tr>';
  });
  html += '</tbody></table>';
  mount.innerHTML = html;
}

/* tokusho.html の plans-legal-mount に料金一覧を描画 */
function renderPlansLegal() {
  var mount = document.getElementById('plans-legal-mount');
  if (!mount) return;
  var html = '<table class="legal-table">';
  html += '<thead><tr><th>プラン名</th><th>料金</th><th>概要</th></tr></thead><tbody>';
  SITE.plans.forEach(function (p) {
    html += '<tr>';
    html +=   '<td>' + p.label + '</td>';
    html +=   '<td>' + p.price + '&nbsp;' + p.unit + '</td>';
    html +=   '<td>' + p.desc + '</td>';
    html += '</tr>';
  });
  html += '</tbody></table>';
  mount.innerHTML = html;
}

/* [data-site="key"] 要素にSITEデータを注入 */
function renderSiteData() {
  document.querySelectorAll('[data-site]').forEach(function (el) {
    var key = el.getAttribute('data-site');
    if (Object.prototype.hasOwnProperty.call(SITE, key)) {
      el.textContent = String(SITE[key]);
    }
  });
  document.querySelectorAll('[data-site-href]').forEach(function (el) {
    var key = el.getAttribute('data-site-href');
    if (SITE[key]) { el.href = SITE[key]; }
  });
}

/* 外部スクリプトはbody末尾でロードするためDOMは確実に利用可能 */
renderSiteData();
renderPlansTable();
renderRefundTable();
renderPlansLegal();
