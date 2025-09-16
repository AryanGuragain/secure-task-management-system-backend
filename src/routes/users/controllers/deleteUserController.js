import { UserService } from "../../../services/index.js";

const deleteUserController = async (req, res) => {
  const { userId } = req.params;
  const userService = new UserService();

  try {
    await userService.deleteUser(userId);

    res.status(200).json({
      message: `User deleted successfully with user id: ${userId}!`,
    });
  } catch (err) {
    res.status(500).json({
      message: `Something went wrong while deleting the user with user Id: ${userId}!!`,
    });
  }
};


export { deleteUserController };