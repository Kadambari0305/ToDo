const Todo = require('../models/Todo');

/**
 * @desc    Get all todos
 * @route   GET /api/todos
 * @access  Public
 */
const getAllTodos = async (req, res, next) => {
  try {
    // Fetch all todos sorted by newest first
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new todo
 * @route   POST /api/todos
 * @access  Public
 */
const createTodo = async (req, res, next) => {
  try {
    const { title } = req.body;

    const todo = await Todo.create({ title });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a todo's title
 * @route   PUT /api/todos/:id
 * @access  Public
 */
const updateTodo = async (req, res, next) => {
  try {
    const { title } = req.body;

    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title },
      { new: true, runValidators: true }
    );

    if (!todo) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle the completed status of a todo
 * @route   PATCH /api/todos/:id/toggle
 * @access  Public
 */
const toggleTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Flip completion status
    todo.completed = !todo.completed;
    await todo.save();

    res.status(200).json({
      success: true,
      message: `Task marked as ${todo.completed ? 'completed' : 'pending'}`,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a todo
 * @route   DELETE /api/todos/:id
 * @access  Public
 */
const deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTodos,
  createTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
};
