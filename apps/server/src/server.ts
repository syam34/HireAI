import app from "./app";
import { env } from "./config";
import { connectDatabase } from "./database/connect";

const startServer = async (): Promise<void> => {
  await connectDatabase();

  app.listen(env.PORT, () => {
    console.log(`🚀 HireAI Server running on http://localhost:${env.PORT}`);
  });
};

startServer();