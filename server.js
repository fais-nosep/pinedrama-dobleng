const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// API Endpoint (Masukkan logika scraping Anda di sini)
app.get('/api/search', async (req, res) => {
    try {
        const query = req.query.q;
        // Contoh response
        res.json({ status: "success", query: query, data: [] });
    } catch (error) {
        res.status(500).json({ error: "Gagal memproses" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server PINEDRAMA LITE DOB berjalan di port ${PORT}`));
