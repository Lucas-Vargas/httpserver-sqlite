const express = require('express');
const app = express();
const port = 3000;
const usuarioRoutes = require('./routes/usuarioRoutes')


app.use(express.json())
app.use('/usuarios', usuarioRoutes)

app.listen(port, () => {
    console.log(`Server running on ${port}`)
})