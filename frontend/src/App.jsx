import { useEffect, useState } from "react";
import "./App.css";

import api from "./services/api";

import Navbar from "./components/Navbar";
import GameForm from "./components/GameForm";
import GameTable from "./components/GameTable";

function App() {

    const [games, setGames] = useState([]);

    const [editingGame, setEditingGame] = useState(null);

    const loadGames = async () => {

        const response = await api.get("/games");

        console.log(response.data);

        setGames(response.data);

    };

    useEffect(() => {

        loadGames();

    }, []);

    return (

        <>

            <Navbar />

            <div className="container">

                <GameForm
                    loadGames={loadGames}
                    editingGame={editingGame}
                    setEditingGame={setEditingGame}
                />

                <GameTable
                    games={games}
                    loadGames={loadGames}
                    setEditingGame={setEditingGame}
                />

            </div>

        </>

    );

}

export default App;