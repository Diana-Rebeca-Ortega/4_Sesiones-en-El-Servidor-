const express = require('express');
const session = require('express-session');
const app = express();

app.use(express.static('public'));
app.use(express.json());


app.use(session({
    secret: 'clave-secreta-segura', 
    resave: false,
    saveUninitialized: false,
    name: 'mi_sesion_app', 
    cookie: { 
        maxAge: 1000 * 60 * 30, 
        httpOnly: true, 
        secure: false   
    }
}));

app.post('/login', (req, res) => {
    const { usuario, password } = req.body;
    if (usuario === 'diana' && password === '1234') {
        req.session.usuario = usuario;
        res.json({ mensaje: 'Sesión iniciada, bienvenido ' + usuario });
    } else {
        res.status(401).json({ mensaje: 'Usuario o contraseña incorrectos' });
    }
});

app.post('/logout', (req, res) => {
    
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ mensaje: 'No se pudo cerrar la sesión' });
        }
        res.clearCookie('mi_sesion_app', { path: '/' }); 
        res.json({ mensaje: 'Sesión cerrada correctamente' });
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor activo en: http://localhost:${PORT}`);
});