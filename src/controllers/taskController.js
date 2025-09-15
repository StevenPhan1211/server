import Task from "../models/Task.js";

// GET all tasks
export const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 }); // Get all tasks and sort latest task to display on top
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Lỗi không thể getAllTasks: ", error);
    res.status(500).json({
      message: "Lỗi không lấy được danh sách nhiệm vụ",
    });
  }
};

// POST create new task
export const createTask = async (req, res) => {
  try {
    // Destructuring assignment get title property (model Task) from client
    const { title } = req.body;
    const task = new Task({ title });

    const newTask = await task.save(); // save data to database
    res.status(201).json(newTask);
  } catch (error) {
    console.error("Lỗi không thể createTask: ", error); // show error in development
    res.status(500).json({
      message: "Lỗi không thể thêm mới nhiệm vụ",
    });
  }
};

// PUT update task
export const updateTask = async (req, res) => {
  try {
    const { title, status, completedAt } = req.body;
    // Sau khi thao tác với dữ liệu thì mình giữ nó trong 1 biến
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      {
        title,
        status,
        completedAt,
      },
      // Dòng này để trả về dữ liệu mới sau khi update, tránh trả về dữ liệu trước lúc update
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Nhiệm vụ không tồn tại",
      });
    }

    return res.status(200).json(updatedTask);
  } catch (error) {
    console.error("Lỗi khi gọi updateTask: ", error);
    res.status(500).json({ message: "Lỗi không thể cập nhật nhiệm vụ hihi" });
  }
};

// DELETE delete task
export const deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Nhiệm vụ không tồn tại" });
    }

    res.status(200).json(deletedTask);
  } catch (error) {
    console.error("Lỗi khi gọi deletedTask: ", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};
