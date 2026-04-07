const express = require('express');
const app = express();
const employeeRoutes = require('./employeeRoutes');

app.use(express.json());

// Middleware log with current date
app.use((req, res, next) => {
    console.log("Request Time:", new Date().toLocaleString());
    next();
});

app.use('/employees', employeeRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});