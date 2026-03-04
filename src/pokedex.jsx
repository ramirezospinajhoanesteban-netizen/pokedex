import { useState } from "react";

function Pokedex() {

    const [pokemon, setPokemon] = useState(null);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [nombrePokemon, setNombrePokemon] = useState("");

    const buscarPokemon = (e) => {
        e.preventDefault();

        if (nombrePokemon.trim() === "") return;

        setCargando(true);
        setError(null);

        fetch(`https://pokeapi.co/api/v2/pokemon/${nombrePokemon.toLowerCase()}`)
            .then(res => {
                if (!res.ok) throw new Error("¡Ese Pokémon no existe!");
                return res.json();
            })
            .then(data => {
                setPokemon(data);
                setCargando(false);
            })
            .catch(err => {
                setError(err.message);
                setPokemon(null);
                setCargando(false);
            });
    };

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(to bottom, #ff0000, #990000)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontFamily: "Arial"
        }}>

            <div style={{
                backgroundColor: "white",
                padding: "30px",
                borderRadius: "20px",
                width: "320px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
                textAlign: "center"
            }}>

                <h1 style={{ marginBottom: "20px", color: "#cc0000" }}>
                    🔴 Mini Pokédex
                </h1>

                <form onSubmit={buscarPokemon} style={{ marginBottom: "20px" }}>
                    <input
                        type="text"
                        placeholder="Ej: pikachu"
                        value={nombrePokemon}
                        onChange={(e) => setNombrePokemon(e.target.value)}
                        style={{
                            padding: "10px",
                            width: "70%",
                            borderRadius: "10px",
                            border: "1px solid #ccc",
                            outline: "none"
                        }}
                    />
                    <button
                        type="submit"
                        style={{
                            padding: "10px",
                            marginLeft: "5px",
                            borderRadius: "10px",
                            border: "none",
                            backgroundColor: "#cc0000",
                            color: "white",
                            cursor: "pointer"
                        }}
                    >
                        Buscar
                    </button>
                </form>

                {cargando && <p>🔎 Buscando en la hierba alta...</p>}

                {error && <p style={{ color: "red" }}>{error}</p>}

                {pokemon && !cargando && (
                    <div style={{
                        marginTop: "15px",
                        padding: "15px",
                        borderRadius: "15px",
                        backgroundColor: "#f2f2f2"
                    }}>
                        <h2 style={{ textTransform: "uppercase" }}>
                            {pokemon.name}
                        </h2>

                        <img
                            src={pokemon.sprites.front_default}
                            alt={pokemon.name}
                            style={{
                                width: "150px",
                                height: "150px"
                            }}
                        />

                        <p><strong>#</strong> {pokemon.id}</p>
                        <p><strong>Peso:</strong> {pokemon.weight / 10} kg</p>
                    </div>
                )}

            </div>
        </div>
    );
}

export default Pokedex;