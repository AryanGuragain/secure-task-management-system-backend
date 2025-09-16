import { ColumnService, UserService } from "../../../services/index.js";

const getUserColumnController = async (req, res) => {
    try {
        const params = req.params;
        const userId = params.userId;

        const columnService = new ColumnService();


        const columns = await columnService.getUserColumns(userId);


        res.status(200).json({
                    message : "Columns fetched successfully!!",
                    data: columns,
                })
    }

    catch(error){
        res.status(500).json({
            message: "Something went wrong while fetching the user!",
        });
    }
    return;
};


export {getUserColumnController};