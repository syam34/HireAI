import app from "./app";
import { env } from "./config";

const PORT = env.PORT;

app.listen(PORT, () => {
  console.log(`🚀 HireAI Server running on http://localhost:${PORT}`);
});