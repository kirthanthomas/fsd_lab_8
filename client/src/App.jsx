import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [players, setPlayers] = useState([]);

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [club, setClub] = useState("");
    const [position, setPosition] = useState("");

    const [editingId, setEditingId] = useState(null);

    const getPlayers = () => {
        fetch("http://localhost:5000/players")
            .then((response) => response.json())
            .then((data) => {
                setPlayers(data);
            })
            .catch((error) => {
                console.log("Error:", error);
            });
    };

    useEffect(() => {
        getPlayers();
    }, []);

    const addPlayer = (event) => {
        event.preventDefault();

        const newPlayer = {
            name: name,
            age: Number(age),
            club: club,
            position: position
        };

        fetch("http://localhost:5000/players", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPlayer)
        })
            .then((response) => response.json())
            .then(() => {
                clearForm();
                getPlayers();
            })
            .catch((error) => {
                console.log("Error:", error);
            });
    };

    const deletePlayer = (id) => {
        fetch(`http://localhost:5000/players/${id}`, {
            method: "DELETE"
        })
            .then((response) => response.json())
            .then(() => {
                getPlayers();
            })
            .catch((error) => {
                console.log("Error:", error);
            });
    };

    const editPlayer = (player) => {
        setEditingId(player._id);
        setName(player.name);
        setAge(player.age);
        setClub(player.club);
        setPosition(player.position);
    };

    const updatePlayer = (event) => {
        event.preventDefault();

        const updatedPlayer = {
            name: name,
            age: Number(age),
            club: club,
            position: position
        };

        fetch(`http://localhost:5000/players/${editingId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedPlayer)
        })
            .then((response) => response.json())
            .then(() => {
                clearForm();
                getPlayers();
            })
            .catch((error) => {
                console.log("Error:", error);
            });
    };

    const clearForm = () => {
        setName("");
        setAge("");
        setClub("");
        setPosition("");
        setEditingId(null);
    };

    return (
        <div className="container">
            <h1>Football Player Management</h1>

            <h2>{editingId ? "Edit Player" : "Add Player"}</h2>

            <form
    className="form-box"
    onSubmit={editingId ? updatePlayer : addPlayer}
>

                <input
                    type="text"
                    placeholder="Player Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Club"
                    value={club}
                    onChange={(e) => setClub(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Position"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                />

                <button type="submit">
                    {editingId ? "Update Player" : "Add Player"}
                </button>

                {editingId && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}
            </form>

            <h2>Players</h2>

            {players.map((player) => (
                <div className="player-card" key={player._id}>

                    <h3>{player.name}</h3>

                    <p>Age: {player.age}</p>

                    <p>Club: {player.club}</p>

                    <p>Position: {player.position}</p>

                    <button onClick={() => editPlayer(player)}>
                        Edit
                    </button>

                    <button onClick={() => deletePlayer(player._id)}>
                        Delete
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default App;