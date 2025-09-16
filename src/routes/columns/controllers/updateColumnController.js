import { ColumnService } from "../../../services/index.js";

const updateColumnController= async (req,res) => {
    try {
            const params = req.params;

            const body = req.body;
            const columnId = params.columnId;
    
            const columnService = new ColumnService();
    
            const column = await columnService.updateColumn(columnId, body);
    
            res.status(200).json({
                        message : "Column updated successfully!!",
                        data: column,
                    })
        }
    catch(err){
        res.status(500).json({
            message: `Something went wrong while updating the column with column Id : ${columnId}!!`
        });
    }
    return;
};

export {updateColumnController}