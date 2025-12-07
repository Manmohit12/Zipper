import express from 'express'
import fs from 'fs'
import zlib from 'zlib'

const app = express();
const PORT = 8000;

fs.createReadStream("./Random.txt").pipe(zlib.createGzip().pipe(fs.createWriteStream("./Random.zip")))
app.get("/", (req, res) => {
    const stream = fs.createReadStream("./Random.txt", "utf-8");
    stream.on("data", (chunk) => res.write(chunk));
    stream.on("end", () => res.end());
})

app.listen(PORT, () => 'Server started at PORT:8000')