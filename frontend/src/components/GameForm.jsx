import { useEffect, useState } from "react";
import api from "../services/api";

function GameForm({ loadGames, editingGame, setEditingGame }) {
    const [game, setGame] = useState({
        titulo: "",
        genero: "",
        plataforma: "PC",
        desarrollador: "",
        anio: "",
        estado: "Pendiente",
        precio: ""
    });

    useEffect(() => {
        if (editingGame) {
            setGame(editingGame);
        }
    }, [editingGame]);

    const handleChange = (e) => {
        setGame({
            ...game,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (editingGame) {
            await api.put(`/games/${editingGame.id}`, game);
        } else {
            await api.post("/games", game);
        }

        setGame({
            titulo: "",
            genero: "",
            plataforma: "PC",
            desarrollador: "",
            anio: "",
            estado: "Pendiente",
            precio: ""
        });

        setEditingGame(null);
        loadGames();
    };

    return (
        <div className="card mb-4">
            <div className="card-header">
                <h4>{editingGame ? "Editar Juego" : "Agregar Juego"}</h4>
            </div>

            <div className="card-body">

                <form onSubmit={handleSubmit}>

                    <input
                        className="form-control mb-2"
                        placeholder="Título"
                        name="titulo"
                        value={game.titulo}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="form-control mb-2"
                        placeholder="Género"
                        name="genero"
                        value={game.genero}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="form-control mb-2"
                        placeholder="Plataforma"
                        name="plataforma"
                        value={game.plataforma}
                        onChange={handleChange}
                    />

                    <input
                        className="form-control mb-2"
                        placeholder="Desarrollador"
                        name="desarrollador"
                        value={game.desarrollador}
                        onChange={handleChange}
                    />

                    <input
                        className="form-control mb-2"
                        type="number"
                        placeholder="Año"
                        name="anio"
                        value={game.anio}
                        onChange={handleChange}
                    />

                    <select
                        className="form-select mb-2"
                        name="estado"
                        value={game.estado}
                        onChange={handleChange}
                    >
                        <option>Jugando</option>
                        <option>Pendiente</option>
                        <option>Completado</option>
                    </select>

                    <input
                        className="form-control mb-3"
                        type="number"
                        step="0.01"
                        placeholder="Precio"
                        name="precio"
                        value={game.precio}
                        onChange={handleChange}
                    />

                    <button className="btn btn-primary w-100">
                        {editingGame ? "Actualizar" : "Guardar juego"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default GameForm;