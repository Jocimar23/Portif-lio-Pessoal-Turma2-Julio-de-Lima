const parentService = require('../service/parentService');

exports.register = (req, res) => {
  const result = parentService.register(req.body);
  if (result.error) return res.status(400).json(result);
  res.status(201).json(result);
};

exports.list = (req, res) => {
  res.json(parentService.list());
};

exports.get = (req, res) => {
  const parent = parentService.get(req.params.id);
  if (!parent) return res.status(404).json({ error: 'Parent not found' });
  res.json(parent);
};
