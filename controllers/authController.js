const authService = require('../service/authService');

exports.loginParent = (req, res) => {
  const result = authService.loginParent(req.body);
  if (result.error) return res.status(401).json(result);
  res.json(result);
};

exports.loginChild = (req, res) => {
  const result = authService.loginChild(req.body);
  if (result.error) return res.status(401).json(result);
  res.json(result);
};
