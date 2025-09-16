import { TaskService } from "../../../services/index.js";

const updateTaskController= async (req,res) => {
    try {
            const params = req.params;
            const body = req.body;
            const taskId = params.taskId;
    
            const taskService = new TaskService();
    
            const task = await taskService.updateTask(taskId, body);
    
            res.status(200).json({
                        message : "Task updated successfully!!",
                        data: task,
                    })
        }
    catch(err){
        res.status(500).json({
            message: `Something went wrong while updating the task with task Id : ${taskId}!!`
        });
    }
    return;
};

export {updateTaskController}