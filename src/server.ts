///<reference path="./types/index.d.ts" />
import express from "express";
import authRoutes from "./routes/auth.routes.ts";
import personRoutes from "./routes/person.routes.ts";

//initialize app
const app = express();

//middleware
app.use(express.json());

// connect routes
app.use("/api/auth", authRoutes);
app.use("/api/persons", personRoutes);

//checking server is running or not
app.get("/", (req, res) => {
    res.send("Server is working");
});

//listen to port
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
