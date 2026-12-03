import express from "express";
import NotesRoutes from "./routes/NotesRoutes.js";
import {connectDB} from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendPath = path.join(__dirname, "../../frontend/dist");

// Middleware
if (process.env.NODE_ENV !== "production") {
    app.use(
    cors({
        origin: "http://localhost:5173",
    })
)
}
app.use(express.json())
app.use(rateLimiter)



app.use("/api/notes", rateLimiter, NotesRoutes);

if (process.env.NODE_ENV === "production") {
    app.use(express.static(frontendPath));
    app.get("/{*splat}", (req, res) => {
        res.sendFile(path.resolve(frontendPath, "index.html"));
    });
}

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server is On.. Port : ", PORT);
    });
});