import { UserService } from "../../../services/index.js";

const getUserByIdController = async (req, res) => {
    try {
        const params = req.params;
        const userId = params.userId;

        const userService = new UserService();


        const user = await userService.getUserById(userId);

        if(!user){
            res.status(404).json({
                message: "User not found!!",
            });
            return;
        }

        res.status(200).json({
                    message : "User fetched successfully!!",
                    data: user,
                })
    }


    catch(error){
        res.status(500).json({
            message: "Something went wrong while fetching the user!",
        });
    }

    return;
};


export {getUserByIdController};