import express from 'express'
import cors from 'cors'
import routes from "./routes.js";
import { config } from './core/config.js'
import { ensureDirs } from './utils/ffmpeg.js'

const app = express();
app.use(cors());
app.use(morgan('dev'))
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

ensureDirs();

// routes
app.use("/api", routes);


// NotFound
app.use((req, res, next) => {
    return res.status(404).json({ message: `❌ Not Found: ${req.originalUrl}` })
})

// Error Handler
app.use((err, req, res, next) => {
    console.error("❌ Error:", err.message);
    res.status(500).json({
        message: "Internal Server Error",
        error: process.env.NODE_ENV === "development" ? err.message : undefined,
    });
});


// Start server
app.listen(config.port, () => {
    console.log(`✅ Server running at http://localhost:${config.port}`);
})