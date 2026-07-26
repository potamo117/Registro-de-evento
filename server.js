const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const csvFilePath = path.join(__dirname, 'registros.csv');

// Create Headers with BOM for proper Excel encoding
if (!fs.existsSync(csvFilePath)) {
    fs.writeFileSync(csvFilePath, '\uFEFFFcacha,Nombre,Correo,Telefono,Grado\n', 'utf8');
}

app.post('/api/registrar', (req, res) => {
    const { fullName, email, phone, grade } = req.body;

    if (!fullName || !email || !phone || !grade) {
        return res.status(400).json({ error: 'Faltan datos requeridos' });
    }

    const date = new Date().toLocaleString('es-MX');

    const escapeCsv = (str) => `"${String(str).replace(/"/g, '""')}"`;
    const row = `${escapeCsv(date)},${escapeCsv(fullName)},${escapeCsv(email)},${escapeCsv(phone)},${escapeCsv(grade)}\n`;

    fs.appendFile(csvFilePath, row, 'utf8', (err) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Error al guardar archivo' });
        }
        res.json({ message: 'Registro exitoso' });
    });
});

app.listen(PORT, () => {
    console.log(`===========================================`);
    console.log(`Servidor guardián activo y escuchando en:`);
    console.log(`http://localhost:${PORT}`);
    console.log(`===========================================`);
});
