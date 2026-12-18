import app from "./app.js";
import { env } from "./config/env.js";

app.listen(env.port, () => {
  console.log(`API TaskFlow Pro escuchando en http://localhost:${env.port}`);
});
