import api from "../services/api";

function GameTable({ games, loadGames, setEditingGame }) {

    const deleteGame = async (id) => {

        if (!confirm("¿Eliminar este juego?")) return;

        await api.delete(`/games/${id}`);

        loadGames();

    };

    return (

        <table className="table table-striped">

            <thead className="table-dark">

                <tr>
                    <th>ID</th>
                    <th>Título</th>
                    <th>Género</th>
                    <th>Estado</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                </tr>

            </thead>

            <tbody>

                {games.map((game) => (

                    <tr key={game.id}>

                        <td>{game.id}</td>

                        <td>{game.titulo}</td>

                        <td>{game.genero}</td>

                        <td>{game.estado}</td>

                        <td>${game.precio}</td>

                        <td>

                            <button
                                className="btn btn-warning btn-sm me-2"
                                onClick={() => setEditingGame(game)}
                            >
                                Editar
                            </button>

                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => deleteGame(game.id)}
                            >
                                Eliminar
                            </button>

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>

    );

}

export default GameTable;