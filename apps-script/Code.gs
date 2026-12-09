/**
 * 英語サイト（GitHub Pages）のページを、Apps Script のURLで開くための入り口。
 * 学校のフィルタリングで github.io が開けないときに使う。
 * アプリの中身は GitHub 側だけを直せば、ここにも自動で反映される（最大5分おくれ）。
 *
 * 開き方： 発行したURL のあとに ?page=map を付ける（付けなければ map）
 */
const SITE = 'https://taita-abc.github.io/eigo-site/';

function doGet(e) {
  const page = (e && e.parameter && e.parameter.page) || 'map';
  if (!/^[a-z0-9-]+$/.test(page)) return HtmlService.createHtmlOutput('ページが見つかりません');
  const cache = CacheService.getScriptCache();
  const key = 'page-' + page;
  let html = cache.get(key);
  if (!html) {
    const res = UrlFetchApp.fetch(SITE + page + '/', { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return HtmlService.createHtmlOutput('ページを読みこめませんでした');
    html = res.getContentText('UTF-8');
    if (html.length < 90000) cache.put(key, html, 300); // 5分だけ覚えておく
  }
  return HtmlService.createHtmlOutput(html)
    .setTitle('Town Map')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
