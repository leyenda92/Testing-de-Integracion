module.exports = (req, res, next) => {
  if (!req.headers.authorization) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // Simulación de usuario autenticado (válido para integration tests)
  req.user = {
    id: 1,
    role: 'USER'
  };

  next();
};
