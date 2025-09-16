export const healthCheckController = (req, res) => {
  res.status(200).json(
        {
            status:"ok",
            message: "server is healthy",
            timeStamp: new Date().toISOString(),
        });
};
