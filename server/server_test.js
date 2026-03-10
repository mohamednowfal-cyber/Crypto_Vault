const express = require('express');
const app = express();
app.use(express.json());
require('dotenv').config({ path: '../.env' });

const aiRoutes = require('./routes/aiRoutes');
app.use('/api/ai', aiRoutes);

app.listen(5001, () => {
    console.log('Test server on 5001');
});
