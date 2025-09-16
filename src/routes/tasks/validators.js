import { body , param} from "express-validator";


const createTaskBodyValidator = [
    body("title")
  .trim()
  .notEmpty()
  .isString()
  .withMessage("Title should be a valid string!!"),
];

const updateTaskParamValidator=[
    param("taskId").notEmpty().isUUID().withMessage("Task id should be provided as a param : TaskId and must be a uuid!!")
]
const updateTaskBodyValidator = [
    body("title")
    .trim()
    .notEmpty()
    .isString()
    .withMessage("Title should be a valid string!!")
    .optional(),
];


const taskParamValidator=[
    param("taskId")
    .notEmpty()
    .isUUID()
    .withMessage(
        "Task id should be provided as a param :TaskId"
    ),
]

const columnParamValidator=[
    param("columnId")
    .notEmpty()
    .isUUID()
    .withMessage(
        "Column id should be provided as a param :ColumnId"
    ),
]


export {createTaskBodyValidator,
     updateTaskBodyValidator,
      updateTaskParamValidator,
    taskParamValidator,
    columnParamValidator}