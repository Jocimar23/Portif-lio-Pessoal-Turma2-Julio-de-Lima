const { parents } = require('../model/db');
const { v4: uuidv4 } = require('uuid');

exports.register = (data) => {
  if (!data.name || !data.email || !data.password) return { error: 'Missing fields' };
  if (parents.find(p => p.email === data.email)) return { error: 'Email already registered' };
  const parent = { id: uuidv4(), ...data };
  parents.push(parent);
  return parent;
};

exports.list = () => parents;

exports.get = (id) => parents.find(p => p.id === id);
