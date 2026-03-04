import { useState } from "react";
import "./pokedex.css";

function Pokedex() {

    const [pokemon, setPokemon] = useState(null);
    const [evoluciones, setEvoluciones] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [nombrePokemon, setNombrePokemon] = useState("");

    const buscarPokemon = async (e) => {
        e.preventDefault();
        if (!nombrePokemon.trim()) return;

        try {
            setCargando(true);
            setError(null);

            const res = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${nombrePokemon.toLowerCase()}`
            );
            if (!res.ok) throw new Error("¡Ese Pokémon no existe!");
            const data = await res.json();
            setPokemon(data);

            // 🔊 Sonido
            const audio = new Audio(
                `https://play.pokemonshowdown.com/audio/cries/${data.name}.mp3`
            );
            audio.play();

            const speciesRes = await fetch(data.species.url);
            const speciesData = await speciesRes.json();

            const evoRes = await fetch(speciesData.evolution_chain.url);
            const evoData = await evoRes.json();

            const listaEvoluciones = [];
            let evo = evoData.chain;

            while (evo) {
                listaEvoluciones.push(evo.species.name);
                evo = evo.evolves_to[0];
            }

            setEvoluciones(listaEvoluciones);
            setCargando(false);

        } catch (err) {
            setError(err.message);
            setPokemon(null);
            setEvoluciones([]);
            setCargando(false);
        }
    };

    return (
        <div className="gameboy-container">
            <div className="gameboy-screen scanlines">

                <h1>MINI POKEDEX</h1>

                <form onSubmit={buscarPokemon}>
                    <input
                        className="gb-input"
                        value={nombrePokemon}
                        onChange={(e) => setNombrePokemon(e.target.value)}
                        placeholder="ej: pikachu"
                    />
                    <button className="gb-button">
                        BUSCAR
                    </button>
                </form>

                {cargando && <p>Buscando...</p>}
                {error && <p style={{ color: "darkred" }}>{error}</p>}

                {pokemon && !cargando && (
                    <>
                        <h2 style={{ textTransform: "uppercase" }}>
                            {pokemon.name}
                        </h2>

                        <img
                            className="pixel-appear"
                            src={pokemon.sprites.front_default}
                            alt={pokemon.name}
                            width="150"
                        />

                        <p>#{pokemon.id}</p>
                        <p>Peso: {pokemon.weight / 10} kg</p>

                        <h3>STATS</h3>

                        {pokemon.stats.map((stat, index) => {
                            const porcentaje = (stat.base_stat / 255) * 100;

                            return (
                                <div key={index}>
                                    <small>{stat.stat.name}</small>
                                    <div style={{
                                        background: "#306230",
                                        height: "8px"
                                    }}>
                                        <div style={{
                                            width: `${porcentaje}%`,
                                            height: "8px",
                                            background: "#0f380f",
                                            transition: "width 1s"
                                        }} />
                                    </div>
                                </div>
                            );
                        })}

                        <h4>
                            Total: {
                                pokemon.stats.reduce(
                                    (acc, stat) => acc + stat.base_stat,
                                    0
                                )
                            }
                        </h4>

                        <h3>EVOLUCIONES</h3>
                        {evoluciones.map((evo, index) => (
                            <p key={index} style={{ textTransform: "capitalize" }}>
                                {evo}
                            </p>
                        ))}
                    </>
                )}

            </div>
        </div>
    );
}

export default Pokedex;