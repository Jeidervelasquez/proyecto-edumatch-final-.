const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Base de datos extendida
let db = {
    usuarios: [],
    materias: [],
    inscripciones: [] // Guarda { email_alumno, materia, notas: [0,0,0,0] }
};

// 1. Inscribir alumno (Administrador)
app.post('/api/admin/inscribir', (req, res) => {
    const { email_alumno, materia } = req.body;
    const existe = db.inscripciones.find(i => i.email_alumno === email_alumno && i.materia === materia);
    
    if (existe) {
        return res.status(400).json({ error: "El alumno ya está inscrito en esa materia." });
    }

    const nuevaInscripcion = { email_alumno, materia, notas: [0, 0, 0, 0] };
    db.inscripciones.push(nuevaInscripcion);
    res.status(201).json({ mensaje: "Alumno inscrito con 4 cortes vacíos", data: nuevaInscripcion });
});

// 2. Cargar Notas (Tutor)
app.put('/api/tutor/notas', (req, res) => {
    const { email_alumno, materia, cortes } = req.body; // cortes debe ser un array [15, 20, 14, 18]
    
    let inscripcion = db.inscripciones.find(i => i.email_alumno === email_alumno && i.materia === materia);
    
    if (!inscripcion) {
        return res.status(404).json({ error: "Inscripción no encontrada." });
    }

    inscripcion.notas = cortes;
    res.json({ mensaje: "Notas de los 4 cortes actualizadas", data: inscripcion });
});

// 3. Ver Notas (Estudiante)
app.get('/api/estudiante/notas/:email', (req, res) => {
    const misMaterias = db.inscripciones.filter(i => i.email_alumno === req.params.email);
    res.json({ email: req.params.email, calificaciones: misMaterias });
});

app.listen(PORT, () => console.log(`Sistema Universitario corriendo con módulo de Notas en puerto ${PORT}`));