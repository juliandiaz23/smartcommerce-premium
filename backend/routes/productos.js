const express = require("express");

const router = express.Router();

const db = require("../db");


// ==========================
// OBTENER PRODUCTOS
// ==========================

router.get("/", (req, res) => {

    const sql =
    "SELECT * FROM productos";

    db.all(sql, [], (error, rows) => {

        if(error){

            res.status(500).json(error);

        } else {

            res.json(rows);

        }

    });

});


// ==========================
// AGREGAR PRODUCTO
// ==========================

router.post("/", (req, res) => {

    const {
        nombre,
        precio,
        stock,
        imagen
    } = req.body;

    const sql = `
    
        INSERT INTO productos
        (nombre, precio, stock, imagen)
        
        VALUES (?, ?, ?, ?)
    
    `;

    db.run(
        sql,
        [nombre, precio, stock, imagen],

        function(error){

            if(error){

                res.status(500).json(error);

            } else {

                res.json({
                    mensaje:"Producto agregado"
                });

            }

        }
    );

});


// ==========================
// ELIMINAR PRODUCTO
// ==========================

router.delete("/:id", (req, res) => {

    const id = req.params.id;

    const sql =
    "DELETE FROM productos WHERE id = ?";

    db.run(sql, [id], function(error){

        if(error){

            res.status(500).json(error);

        } else {

            res.json({
                mensaje:"Producto eliminado"
            });

        }

    });

});


// ==========================
// ACTUALIZAR PRODUCTO
// ==========================

router.put("/:id", (req, res) => {

    const id = req.params.id;

    const {
        nombre,
        precio,
        stock,
        imagen
    } = req.body;

    const sql = `
    
        UPDATE productos
        
        SET
        
        nombre = ?,
        precio = ?,
        stock = ?,
        imagen = ?
        
        WHERE id = ?
    
    `;

    db.run(

        sql,

        [
            nombre,
            precio,
            stock,
            imagen,
            id
        ],

        function(error){

            if(error){

                res.status(500).json(error);

            } else {

                res.json({
                    mensaje:"Producto actualizado"
                });

            }

        }

    );

});

module.exports = router;