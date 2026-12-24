/* Lessons whose time-sensitive facts were checked against official pages. Shown under the lesson. */
(function () {
  var QF = window.QF;
  var aud = ['Google Ads Help: audience segments', 'https://support.google.com/google-ads/answer/2472738'];
  var call = ['Google Ads Help: call ads to call assets', 'https://support.google.com/google-ads/answer/16619010'];
  var badge = ['Local Services Help: Google Verified badge', 'https://support.google.com/localservices/answer/16498018'];
  var faq = ['Search Central: documentation updates', 'https://developers.google.com/search/updates'];
  var ai = ['Search Central: generative AI performance reports', 'https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports'];
  var aimax = ['Google: Dynamic Search Ads upgrade to AI Max', 'https://blog.google/products/ads-commerce/dsa-upgrade-to-ai-max-2026/'];
  var tbid = ['Google Ads Help: target-based bidding changes', 'https://support.google.com/google-ads/answer/17125145'];
  var pmax = ['Google Ads Help: Performance Max controls', 'https://support.google.com/google-ads/answer/16451273'];
  QF.checkedOn = 'December 2026';
  QF.sources = {
    'technical-seo|2|0': [faq],
    'seo-for-ai-search|2|0': [ai, faq],
    'advanced-ppc|0|1': [tbid],
    'advanced-ppc|0|3': [aimax],
    'advanced-ppc|1|0': [pmax],
    'advanced-ppc|1|1': [pmax],
    'microsoft-ads-shopping-remarketing|2|0': [aud],
    'ppc-account-management|2|0': [call],
    'google-ads-specialist-topics|0|1': [badge],
    'google-ads-specialist-topics|1|1': [call]
  };
})();
