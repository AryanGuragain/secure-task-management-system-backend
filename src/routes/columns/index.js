import express from "express";
import {getAllColumnsController,getColumnByIdController,getUserColumnController,updateColumnController,createColumnController,deleteColumnController} from "./controllers/index.js"

import { validate } from "../../middlewares/index.js";
import { userParamValidator, columnParamValidator,createColumnBodyValidator,updateColumnBodyValidator } from "./validators.js";

import { adminGuard,columnGuard,userGuard } from "../../middlewares/index.js";
const router = express.Router();

router.get("/get-all-columns",adminGuard(),getAllColumnsController);

router.get("/get-user-columns/:userId",validate(userParamValidator),userGuard("userId"),getUserColumnController);

router.get("/get-column/:columnId",validate(columnParamValidator),columnGuard("columnId"),getColumnByIdController)

router.post("/create-column/:userId",validate(userParamValidator,createColumnBodyValidator),userGuard("userId"),createColumnController);

router.patch("/update-column/:columnId",columnGuard("columnId"),validate(columnParamValidator,updateColumnBodyValidator),updateColumnController);

router.delete("/delete-column/:columnId",validate(columnParamValidator),columnGuard("columnId"),deleteColumnController);

export default router;