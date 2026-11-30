const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// GET : afficher tous les produits
router.get('/', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM products ORDER BY id ASC'
        );
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET : afficher un produit par ID
router.get('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM products WHERE id = $1',
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Produit introuvable' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST : ajouter un produit
router.post('/', async (req, res) => {
    try {
        const { name, description, price, quantity } = req.body;

        const result = await pool.query(
            `INSERT INTO products (name, description, price, quantity)
             VALUES ($1, $2, $3, $4) RETURNING *`,
            [name, description, price, quantity]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT : modifier un produit
router.put('/:id', async (req, res) => {
    try {
        const { name, description, price, quantity } = req.body;

        const result = await pool.query(
            `UPDATE products
             SET name=$1, description=$2, price=$3, quantity=$4
             WHERE id=$5 RETURNING *`,
            [name, description, price, quantity, req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Produit introuvable' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE : supprimer un produit
router.delete('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM products WHERE id=$1 RETURNING *',
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Produit introuvable' });
        }

        res.json({ message: 'Produit supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
