import { TaskService } from "../../../services/index.js";

const getAllTasksController = async (req, res) => {
    try{
            const taskService = new TaskService();
            
                    const tasks = await taskService.getAllTasks();
            
                    res.status(201).json({
                        message : "Tasks fetched successfully!!",
                        data: tasks,
                    })
        } catch(error){
            res.status(500).json({
                message: "Something went wrong while fetching the tasks!!",
            });
        }
        return;
};

export {getAllTasksController}