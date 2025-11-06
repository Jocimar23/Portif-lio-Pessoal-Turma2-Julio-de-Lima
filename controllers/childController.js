const childService = require('../service/childService');

exports.register = (req, res) => {
  const result = childService.register(req.body);
  if (result.error) return res.status(400).json(result);
  res.status(201).json(result);
};

exports.list = (req, res) => {
  res.json(childService.list());
};

exports.get = (req, res) => {
  const child = childService.get(req.params.id);
  if (!child) return res.status(404).json({ error: 'Child not found' });
  res.json(child);
};

exports.progress = (req, res) => {
  const progress = childService.progress(req.params.id);
  if (!progress) return res.status(404).json({ error: 'Child not found' });
  res.json(progress);
};
