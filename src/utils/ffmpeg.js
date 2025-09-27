import { spawn } from 'child_process'
import { basename, extname, join } from 'path'
import { existsSync, mkdirSync } from 'fs'

export function ensureDirs() {
    for (const dir of ["uploads", "outputs"]) {
        if (!existsSync(dir)) mkdirSync(dir);
    }
}

export function convertVideo(inputPath, format = "mp4") {
    return new Promise((resolve, reject) => {
        const base = basename(inputPath, extname(inputPath));
        const outputPath = join("outputs", `${base}.${format}`)
    })
}