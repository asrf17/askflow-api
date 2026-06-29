const express = require("express");
const router = express.Router();
const db = require("./db");

// 1. LEER TAREAS (con filtros opcionales)
router.get("/tasks", (req, res) => {
    let { assigned_user, status, priority } = req.query;
    let query = "SELECT * FROM tasks WHERE 1=1";
    let params = [];

    if (assigned_user) { query += " AND assigned_user = ?"; params.push(assigned_user); }
    if (status) { query += " AND status = ?"; params.push(status); }
    if (priority) { query += " AND priority = ?"; params.push(priority); }

    db.query(query, params, (err, results) => {
        if (err) return res.status(500).json({ error: "Error en la consulta" });
        res.json(results);
    });
});

// 2. CREAR TAREA (POST)
router.post("/tasks", (req, res) => {
    const { title, description, priority, status, assigned_user } = req.body;
    const query = "INSERT INTO tasks (title, description, priority, status, assigned_user) VALUES (?, ?, ?, ?, ?)";
    
    db.query(query, [title, description, priority, status, assigned_user], (err, results) => {
        if (err) return res.status(500).json({ error: "Error al insertar la tarea" });
        res.status(201).json({ message: "Tarea creada con éxito", id: results.insertId });
    });
});

// 3. ACTUALIZAR TAREA (PUT)
router.put("/tasks/:id", (req, res) => {
    const { title, description, priority, status, assigned_user } = req.body;
    const query = "UPDATE tasks SET title=?, description=?, priority=?, status=?, assigned_user=? WHERE id=?";
    
    db.query(query, [title, description, priority, status, assigned_user, req.params.id], (err, results) => {
        if (err) return res.status(500).json({ error: "Error al actualizar" });
        res.json({ message: "Tarea actualizada" });
    });
});

// 4. ELIMINAR TAREA (DELETE)
router.delete("/tasks/:id", (req, res) => {
    db.query("DELETE FROM tasks WHERE id=?", [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ error: "Error al eliminar" });
        res.json({ message: "Tarea eliminada" });
    });
});

module.exports = router;