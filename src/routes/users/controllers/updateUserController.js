import { UserService } from "../../../services/index.js";


const updateUserController= async (req,res) => {

    try {


    const body = req.body;

            const params = req.params;

            const userId = params.userId;
    
            const userService = new UserService();
    
            const user = await userService.updateUser(userId, body);
    
            res.status(200).json({
                        message : "User updated successfully!!",
                        data: user,
                    })
        }
    catch(err){
        res.status(500).json({
            message: "Something went wrong while updating the user"
        });
    }
    return;
};

export {updateUserController}