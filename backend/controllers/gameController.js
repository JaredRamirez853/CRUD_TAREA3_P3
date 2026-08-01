const db = require("../config/db");

// Obtener todos los juegos
exports.getGames = (req, res) => {
    db.query("SELECT * FROM videojuegos", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
};

// Obtener un juego por ID
exports.getGameById = (req, res) => {
    const { id } = req.params;

    db.query(
        "SELECT * FROM videojuegos WHERE id = ?",
        [id],
        (err, results) => {
            if (err) return res.status(500).json(err);

            if (results.length === 0) {
                return res.status(404).json({
                    mensaje: "Juego no encontrado"
                });
            }

            res.json(results[0]);
        }
    );
};

// Crear juego
exports.createGame = (req, res) => {

    const {
        titulo,
        genero,
        plataforma,
        desarrollador,
        anio,
        estado,
        precio
    } = req.body;

    const sql = `
        INSERT INTO videojuegos
        (titulo,genero,plataforma,desarrollador,anio,estado,precio)
        VALUES (?,?,?,?,?,?,?)
    `;

    db.query(
        sql,
        [
            titulo,
            genero,
            plataforma,
            desarrollador,
            anio,
            estado,
            precio
        ],
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.status(201).json({
                mensaje: "Juego agregado correctamente",
                id: result.insertId
            });

        }
    );

};

// Actualizar juego
exports.updateGame = (req, res) => {

    const { id } = req.params;

    const {
        titulo,
        genero,
        plataforma,
        desarrollador,
        anio,
        estado,
        precio
    } = req.body;

    const sql = `
        UPDATE videojuegos
        SET
        titulo=?,
        genero=?,
        plataforma=?,
        desarrollador=?,
        anio=?,
        estado=?,
        precio=?
        WHERE id=?
    `;

    db.query(
        sql,
        [
            titulo,
            genero,
            plataforma,
            desarrollador,
            anio,
            estado,
            precio,
            id
        ],
        (err) => {

            if (err) return res.status(500).json(err);

            res.json({
                mensaje: "Juego actualizado correctamente"
            });

        }
    );

};

// Eliminar juego
exports.deleteGame = (req, res) => {

    const { id } = req.params;

    db.query(
        "DELETE FROM videojuegos WHERE id=?",
        [id],
        (err) => {

            if (err) return res.status(500).json(err);

            res.json({
                mensaje: "Juego eliminado correctamente"
            });

        }
    );

};