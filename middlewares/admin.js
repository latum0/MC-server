// middlewares/admin.js
module.exports = (req, res, next) => {
    // Vérifiez si l'utilisateur est admin
    // Cela dépend de votre système d'authentification
    if (req.user && req.user.role === 'admin') {
      return next();
    }
    return res.status(403).json({ msg: 'Accès refusé. Administrateur requis.' });
  };