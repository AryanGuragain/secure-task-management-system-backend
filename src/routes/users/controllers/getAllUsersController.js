import { UserService } from "./../../../services/index.js";

const getAllUsersController = async (req, res) => {
    try{
        const userService = new UserService();
        
                const users = await userService.getAllUsers();
        
                res.status(200).json({
                    message : "Users fetched successfully!!",
                    data: users,
                })
    }
    catch(error){
        res.status(500).json({
            message: "Something went wrong while fetching the users!!",
        });
    }
    return
}

export {getAllUsersController};