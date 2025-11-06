const taskService = require('../service/taskService');

exports.create = (req, res) => {
  const result = taskService.create(req.body);
  if (result.error) return res.status(400).json(result);
  res.status(201).json(result);
};

exports.list = (req, res) => {
  res.json(taskService.list());
};

exports.complete = (req, res) => {
  const result = taskService.complete(req.body);
  if (result.error) return res.status(400).json(result);
  res.status(200).json(result);
};
