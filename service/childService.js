const { children, tasks, completedTasks } = require('../model/db');
const { v4: uuidv4 } = require('uuid');

exports.register = (data) => {
  if (!data.name || !data.parentId || !data.password) return { error: 'Missing fields' };
  if (children.find(c => c.name === data.name && c.parentId === data.parentId)) return { error: 'Child already registered' };
  const child = { id: uuidv4(), ...data };
  children.push(child);
  return child;
};

exports.list = () => children;

exports.get = (id) => children.find(c => c.id === id);

exports.progress = (id) => {
  const child = children.find(c => c.id === id);
  if (!child) return null;
  const totalTasks = tasks.length;
  const completed = completedTasks.filter(t => t.childId === id).length;
  return { totalTasks, completed, progress: totalTasks ? completed / totalTasks : 0 };
};
