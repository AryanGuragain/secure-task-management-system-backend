import {createUserController,getAllUsersController,getUserByIdController, updateUserController,deleteUserController} from "./controllers/index.js"

import express from "express";
const router = express.Router();

import {createUserBodyValidator, updateUserParamValidator, updateUserBodyValidator, userParamValidator} from "./validators.js"

import { adminGuard, userGuard, tokenValidator, validate } from "../../middlewares/index.js";

router.post("/create-user",validate(createUserBodyValidator),adminGuard(),createUserController);
router.get("/get-all-users", tokenValidator(),adminGuard(),getAllUsersController);
router.get("/get-user/:userId",validate(userParamValidator),userGuard("userId"),getUserByIdController);
router.patch("/update-user/:userId",validate(updateUserParamValidator, updateUserBodyValidator),userGuard("userId"),updateUserController);
router.delete("/delete-user/:userId",validate(userParamValidator),adminGuard(), deleteUserController);

export default router;