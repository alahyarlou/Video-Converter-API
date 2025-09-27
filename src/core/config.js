import 'dotenv/config.js'

const required = ["PORT", "NODE_ENV"];

for (const key of required) {
    if (!process.env[key]) {
        throw new Error(`❌ Missing required environment variable: ${key}`);
    }
}


export const config = {
    env: process.env.NODE_ENV || "development",
    port: process.env.PORT || 8000,
};