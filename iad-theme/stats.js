/* Statistiques de la visite (GoatCounter) : temps passé et pièces vues.
   Fichier générique, identique pour toutes les visites. Aucun cookie. */
(function () {
  var tag = document.querySelector('script[data-goatcounter]');
  if (!tag) return;
  var bien = 'visite';
  try { bien = JSON.parse(tag.getAttribute('data-goatcounter-settings')).path.replace(/^\//, ''); } catch (e) {}

  var PALIERS = [[30, '30 s'], [60, '1 min'], [180, '3 min'], [300, '5 min'], [600, '10 min']];
  var PIECE_MIN = 2;   // secondes : ignore les pièces seulement traversées
  var INACTIF = 120;   // secondes sans aucun geste : le temps n'est plus compté

  var file = [], envoyes = {};
  function envoyer(nom, titre) {
    if (envoyes[nom]) return;
    envoyes[nom] = true;
    file.push({ path: bien + ' - ' + nom, title: titre, event: true });
  }

  var dernierGeste = Date.now();
  ['pointerdown', 'pointermove', 'wheel', 'keydown', 'touchstart', 'touchmove'].forEach(function (t) {
    window.addEventListener(t, function () { dernierGeste = Date.now(); }, { passive: true, capture: true });
  });

  var total = 0, piece = null, dansPiece = 0, avant = Date.now();
  setInterval(function () {
    var t = Date.now(), dt = Math.min((t - avant) / 1000, 2);
    avant = t;
    if (document.visibilityState === 'visible' && t - dernierGeste < INACTIF * 1000) {
      total += dt;
      PALIERS.forEach(function (p) {
        if (total >= p[0]) envoyer('temps : ' + p[1] + ' ou plus', 'Resté ' + p[1] + ' ou plus');
      });
      var el = document.querySelector('#sceneList .scene.current');
      if (el) {
        var id = el.getAttribute('data-id');
        if (id !== piece) { piece = id; dansPiece = 0; } else { dansPiece += dt; }
        if (dansPiece >= PIECE_MIN) {
          var nom = el.textContent.replace(/\s+/g, ' ').trim();
          envoyer('pièce : ' + nom, nom);
        }
      }
    }
    // un seul envoi par passage : reste sous la limite de GoatCounter
    if (file.length && window.goatcounter && window.goatcounter.count) window.goatcounter.count(file.shift());
  }, 500);
})();
