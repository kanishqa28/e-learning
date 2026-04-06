const express = require('express');
const multer = require('multer');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('.')); // Serve static files from root for now

// Storage setup for PDF uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const dir = 'notes';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }
        cb(null, dir);
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname); // Keep original name
    }
});
const upload = multer({ storage: storage });

// Data File Path
const DATA_FILE = path.join(__dirname, 'data', 'courses.json');

// Helper to read data
const readData = () => {
    if (!fs.existsSync(DATA_FILE)) return {};
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
};

// Helper to write data
const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// --- APIs ---

// Get all course data
app.get('/api/data', (req, res) => {
    try {
        const data = readData();
        res.json(data);
    } catch (error) {
        console.error("Error reading data:", error);
        res.status(500).json({ error: "Failed to read data" });
    }
});

// Update entire data object (simplified for prototype)
app.post('/api/data', (req, res) => {
    writeData(req.body);
    res.json({ success: true, message: "Data updated successfully" });
});

// Upload PDF
app.post('/api/upload', upload.single('pdfFile'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }
    // Return the relative path to the file
    res.json({ filePath: `notes/${req.file.filename}` });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
