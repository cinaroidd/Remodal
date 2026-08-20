!(function() {

  // Only these libraries may be loaded through the lib=___ query string param
  var ALLOWED_LIBRARIES = [
    'jquery/dist/jquery.js',
    'jquery2/dist/jquery.js',
    'zepto/zepto.js'
  ];

  var DEFAULT_LIBRARY = 'jquery/dist/jquery.js';

  // Get any lib=___ param from the query string.
  var match = location.search.match(/[?&]lib=([^&]*)/);
  var library = match ? decodeURIComponent(match[1]) : DEFAULT_LIBRARY;

  if (ALLOWED_LIBRARIES.indexOf(library) === -1) {
    library = DEFAULT_LIBRARY;
  }

  /* jshint -W060 */
  document.write('<script src="../libs/' + library + '"><\/script>');
}());
