import { TaskService, ColumnService } from "../../../services/index.js";

const getColumnTaskController = async (req, res) => {
    try {
        const params = req.params;
        const columnId = params.columnId;

        const taskService = new TaskService();


        const tasks = await taskService.getColumnTasks(columnId);


        res.status(200).json({
                    message : "Tasks fetched successfully!!",
                    data: tasks,
                })
    }

    catch(error){
        res.status(500).json({
            message: "Something went wrong while fetching the tasks!",
        });
    }
    return;
};


export {getColumnTaskController};