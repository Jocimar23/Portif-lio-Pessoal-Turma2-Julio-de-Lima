const jwt = require('jsonwebtoken');
const { parents, children } = require('../model/db');
const SECRET = 'supersecret';

exports.loginParent = ({ email, password }) => {
  const parent = parents.find(p => p.email === email && p.password === password);
  if (!parent) return { error: 'Invalid credentials' };
  const token = jwt.sign({ id: parent.id, role: 'parent' }, SECRET, { expiresIn: '1h' });
  return { token };
};

exports.loginChild = ({ name, parentId, password }) => {
  const child = children.find(c => c.name === name && c.parentId === parentId && c.password === password);
  if (!child) return { error: 'Invalid credentials' };
  const token = jwt.sign({ id: child.id, role: 'child' }, SECRET, { expiresIn: '1h' });
  return { token };
};

exports.authenticateParent = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    const decoded = jwt.verify(token, SECRET);
    if (decoded.role !== 'parent') return res.status(403).json({ error: 'Forbidden' });
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};

exports.authenticateChild = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    const decoded = jwt.verify(token, SECRET);
    if (decoded.role !== 'child') return res.status(403).json({ error: 'Forbidden' });
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};
