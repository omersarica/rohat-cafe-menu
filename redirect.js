// The menu has moved to Rohat's own site. Send every old link (and printed QR code) there.
(function () {
  var base = 'https://rohatscafe.ie/';
  var path = location.pathname.replace(/^\/rohat-cafe-menu\/?/, '');
  location.replace(base + path + location.search + location.hash);
})();
