
// routes/usuarioRoutes.js
const express = require('express');
const router = express.Router();
const db = require('../db/connection');

// Listar todos os usuários (GET)
router.get('/', async (req, res) => {
    try {
        const usuarios = await db('usuarios').select('*');
        res.json(usuarios);
    } catch (err) {
        res.status(500).json({ mensagem: "Erro ao buscar usuários.", erro: err});
    }
});

// Obter um usuário por ID (GET)
router.get('/:id', async (req, res) => {
    try {
        const usuario = await db('usuarios').where({ id: req.params.id }).first();
        if (usuario) {
            res.json(usuario);
        } else {
            res.status(404).json({ mensagem: "Usuário não encontrado." });
        }
    } catch (err) {
        res.status(500).json({ mensagem: "Erro ao buscar usuário." });
    }
});
// Criar um novo usuário (POST)
router.post('/create', async (req, res) => {
    try {
        const{nome,email} = req.body;
        const newUserID = await db('usuarios').insert({nome,email})

        const addedUser = await db('usuarios').select('*').where({id:newUserID}).first() 
        res.status(200).json({message: "Criado com sucesso", user: addedUser})
    } catch (err) {
        res.status(400).json({ mensagem: "Dados inválidos: " + err.message });
    }
});

// Atualizar um usuário (PUT)
router.put('/update/:id', async (req, res) => {
    try {
        const updated = await db('usuarios').where({ id: req.params.id }).update(req.body);
        if (updated) {
            const usuario = await db('usuarios').where({ id: req.params.id }).first();
            res.json(usuario);
        } else {
            res.status(404).json({ mensagem: "Usuário não encontrado." });
        }
    } catch (err) {
        res.status(500).json({ mensagem: "Erro ao atualizar usuário." });
    }
});

// Deletar um usuário (DELETE)
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await db('usuarios').where({ id: req.params.id }).del();
        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ mensagem: "Usuário não encontrado." });
        }
    } catch (err) {
        res.status(500).json({ mensagem: "Erro ao deletar usuário." });
    }
});

module.exports = router;