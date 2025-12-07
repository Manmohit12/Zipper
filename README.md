# Zipper

## Summary
Zipper is a simple Node.js application that demonstrates file compression and serving capabilities. It compresses a text file into a ZIP format and provides an HTTP endpoint to stream the original file content.

## Features
- File compression: Automatically compresses "Random.txt" into "Random.zip" using GZIP.
- HTTP server: Runs an Express server on port 8000.
- File streaming: Serves the content of "Random.txt" via a GET request to the root endpoint.

## Use Cases
- **File Compression Demonstration**: Useful for learning how to compress files using Node.js and the zlib module.
- **Efficient File Serving**: Ideal for serving large text files over HTTP without loading the entire file into memory, demonstrating streaming techniques.
- **Basic API Development**: Serves as a starting point for building simple REST APIs or file-serving applications with Express.js.
- **Educational Tool**: Can be used in tutorials or workshops to teach Node.js file operations, compression, and HTTP server setup.

## Technology Used
- **Node.js**: Runtime environment for executing JavaScript server-side.
- **Express.js**: Web framework for building the HTTP server.
- **Zlib**: Built-in Node.js module for compression (GZIP).
- **File System (fs)**: Built-in Node.js module for file operations.

## Important Key Points
- The application uses ES modules (type: "module" in package.json).
- Compression happens on startup, creating "Random.zip" from "Random.txt".
- The server streams file content in chunks for efficiency.
- Run the application with `npm start` or `node index.js`.
- Ensure "Random.txt" exists in the project directory before running.
