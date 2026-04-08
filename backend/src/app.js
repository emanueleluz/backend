const app = require("./src/app.js");


import express from "express";
import cors from "cors";

import taskRoutes from "../routes/tasks.routes.js";

import { errorMiddleware } from "../middlewares/error.middleware.js";

app.use("/users", userRoutes);

app.use("/tasks", taskRoutes);


app.use(errorMiddleware);

const app = express();



app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);

export default app;