// nodeJs_authenticator\auth-backend\server.js
const express = require('express');
const mysqlpool = require('./db');
const dotenv = require('dotenv');
const cors = require('cors');
const colors = require('colors');
const morgan = require('morgan');
const authRoutes = require('./routes/auth');

// dotenv configuration 
dotenv.config(); 

// Create express app
const app = express();

// port
const PORT = process.env.PORT || 8000;

//middlewares
app.use(morgan("dev"));
app.use(express.json());
app.use(cors()); 

// Mount routes
app.use('/api/auth', authRoutes);

// contidionally Listen
mysqlpool
    .query('SELECT 1')  
    .then(() => {
    console.log('MySQ DB Connected'.bgCyan.white); 
})
.catch((error) => {
    console.log(error);
});

// listen
 app.listen(PORT, () => {
        console.log(`Server Running on port ${PORT}`.bgMagenta.white);
});   




