// Évite de répéter try/catch dans chaque route pour les erreurs asynchrones imprévues.
module.exports = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
