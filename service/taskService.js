const { tasks, completedTasks, children } = require('../model/db');
const { v4: uuidv4 } = require('uuid');

exports.create = (data) => {
  if (!data.title) return { error: 'Missing title' };
  const task = { id: uuidv4(), ...data };
  tasks.push(task);
  return task;
};

exports.list = () => tasks;

exports.complete = (data) => {
  if (!data.childId || !data.taskId) return { error: 'Missing fields' };
  if (!children.find(c => c.id === data.childId)) return { error: 'Child not found' };
  if (!tasks.find(t => t.id === data.taskId)) return { error: 'Task not found' };
  if (completedTasks.find(t => t.childId === data.childId && t.taskId === data.taskId)) return { error: 'Task already completed' };
  completedTasks.push({ childId: data.childId, taskId: data.taskId });
  return { success: true };
};
