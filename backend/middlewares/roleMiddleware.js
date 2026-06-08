const authorizeRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(403).json({ message: 'Akses ditolak: Anda tidak memiliki role.' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: `Akses ditolak: Hanya ${allowedRoles.join(', ')} yang diizinkan.` });
    }

    next();
  };
};

module.exports = { authorizeRole };
