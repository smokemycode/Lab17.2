// Task model: each task has a title and a done checkbox
import mongoose from '../db.js';

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  done: { type: Boolean, default: false },
});

const Task = mongoose.model('Task', taskSchema);

export default Task;
