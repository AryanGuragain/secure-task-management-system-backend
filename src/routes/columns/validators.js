import {body, param} from "express-validator";


const createColumnBodyValidator = [
    body("title")
    .notEmpty()
    .isString()
    .withMessage("Title should be a valid string!"),
];

const userParamValidator = [
    param("userId").notEmpty().isUUID().withMessage("User id should be provided as a param  :userId and must be valid"),
];



const updateColumnBodyValidator = [
  body("title")
    .trim()
    .notEmpty()
    .isLength({ min: 2 })
    .withMessage("Title must be at least 2 characters long"),
];
const columnParamValidator = [
    param("columnId").notEmpty().isUUID().withMessage("Column Id should be provided as a param : column id and must be a uuid"),
]

export {
    createColumnBodyValidator,
    updateColumnBodyValidator,
    userParamValidator,
    columnParamValidator
}


