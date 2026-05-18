const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
const Task = require("./../models/taskModel");
const APIFeatures = require("./../utils/apiFeatures");

exports.createTask = catchAsync(async (req, res, next) => {
  const task = await Task.create({
    title: req.body.title,
    description: req.body.description,
    status: req.body.status,
    priority: req.body.priority,
    createdBy: req.user.id,
  });
  res.status(201).json({
    status: "success",
    data: {
      task,
    },
  });
});

exports.getAllTasks = catchAsync(async (req, res, next) => {
  const features = new APIFeatures(
    Task.find({ createdBy: req.user.id }),
    req.query,
  )
    .filter()
    .sort()
    .limitFields()
    .paginate();

  const tasks = await features.query;

  res.status(200).json({
    status: "success",
    results: tasks.length,
    data: {
      tasks,
    },
  });
});

exports.getTask = catchAsync(async (req, res, next) => {
  const task = await Task.findOne({
    _id: req.params.id,
    createdBy: req.user.id,
  });

  if (!task) {
    return next(new AppError("Task not found", 404));
  }

  res.status(200).json({
    status: "success",
    data: {
      task,
    },
  });
});

exports.updateTask = catchAsync(async (req, res, next) => {
  const task = await Task.findOneAndUpdate(
    {
      _id: req.params.id,
      createdBy: req.user.id,
    },
    req.body,
    {
      new: true,
      runValidators: true,
    },
  );

  if (!task) {
    return next(new AppError("Task not found", 404));
  }

  res.status(200).json({
    status: "success",
    data: {
      task,
    },
  });
});

exports.deleteTask = catchAsync(async (req, res, next) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    createdBy: req.user.id,
  });

  if (!task) {
    return next(new AppError("Task not found", 404));
  }

  res.status(204).json({
    status: "success",
    data: null,
  });
});
