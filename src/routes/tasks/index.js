import { createTaskController, getAllTasksController,getTaskByIdController,getColumnTaskController,updateTaskController, deleteTaskController } from "./controllers/index.js";

import express from "express";

import {createTaskBodyValidator,
     updateTaskBodyValidator,
      updateTaskParamValidator,
    taskParamValidator,
    columnParamValidator} from "./validators.js"

import { validate } from "../../middlewares/index.js";

import { adminGuard,taskGuard,columnGuard } from "../../middlewares/index.js";

const router = express.Router();

router.get("/get-all-tasks",adminGuard(),getAllTasksController);

router.get("/get-column-task/:columnId",validate(columnParamValidator),columnGuard("columnId"),getColumnTaskController);

router.get("/get-task/:taskId",validate(taskParamValidator),taskGuard("taskId"),getTaskByIdController);

router.post("/create-task/:columnId",validate(columnParamValidator,createTaskBodyValidator),
columnGuard("columnId"),createTaskController);

router.patch("/update-task/:taskId",validate(updateTaskParamValidator,updateTaskBodyValidator),taskGuard("taskId"),updateTaskController);

router.delete("/delete-task/:taskId",validate(taskParamValidator),
taskGuard("taskId"),deleteTaskController);

export default router;