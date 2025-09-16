import { ColumnService } from "../../../services/index.js";

const getAllColumnsController = async (req, res) => {
    try{
            const columnService = new ColumnService();
            
                    const columns = await columnService.getAllColumns();
            
                    res.status(201).json({
                        message : "Columns fetched successfully!!",
                        data: columns,
                    })
        } catch(error){
            res.status(500).json({
                message: "Something went wrong while fetching the columns!!",
            });
        }
        return;
};

export {getAllColumnsController}