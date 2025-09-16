import { body , param} from "express-validator";


const createUserBodyValidator = [
    body("email")
        .notEmpty()
        .isEmail()
        .withMessage("Email should be a valid email string!!"),
    body("fullName")
        .notEmpty().isString().withMessage("fullName should be a valid string!!"),
    body("password")
        .notEmpty().isString().withMessage("Password should be a valid string"),
];

const updateUserParamValidator=[
    param("userId").notEmpty().isUUID().withMessage("User id should be provided as a param : userId and must be a uuid!!")
]

const updateUserBodyValidator=[
    body("email")
    .optional()
    .isEmail()
    .withMessage("Email should be a valid email"),
    body("fullName")
    .optional()
    .isString()
    .withMessage("fullName should be a valid string!!"),
    body("password")
    .optional()
    .isString()
    .withMessage("Password should be a valid string")

]

const userParamValidator=[
    param("userId")
    .notEmpty()
    .isUUID()
    .withMessage(
        "user id should be provided as a param :userId"
    ),
]


export {createUserBodyValidator,
     updateUserBodyValidator,
      updateUserParamValidator,
    userParamValidator}