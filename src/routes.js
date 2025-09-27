import { Router } from "express";
import multer from "multer";
import { join } from "path";
import { existsSync } from "fs";
import { convertVideo } from './utils/ffmpeg.js'

const router = Router();


const upload = multer({
    dest: "uploads/",
    limits: { fileSize: 200 * 1024 * 1024 }, // 200MB
});

router.get("/health", (req, res) => res.json({ ok: true }));


router.post('/convert', upload.single('file'), async (req, res, next) => {
    try {
        if (!req.file) return res.status(400).json({ message: "No file uploaded" });
        const format = (req.body.format || "mp4").toLowerCase();

        const result = await convertVideo(req.file.path, format);

        return res.status(201).json({
            message: "Converted successfully",
            file: result.filename,
            downloadUrl: `/files/${result.filename}`,
        });
    } catch (error) {
        next(error);
    }
})


router.get("/files/:name", (req, res) => {
    const filePath = join("outputs", req.params.name);
    if (!existsSync(filePath)) return res.status(404).json({ message: "Not found" });
    return res.download(filePath);
});


export default router;