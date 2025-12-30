module.exports = (err, req, res, next) => {
  if (err.message === 'Insufficient stock') {
    return res.status(400).json({ error: err.message });
  }

  res.status(500).json({ error: 'Internal Server Error' });
};
