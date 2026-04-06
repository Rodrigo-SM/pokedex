"use client"
import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"


export default function PokemonPage() {
  const [searchPokemon, setSearchPokemon] = useState(1)
  const [pokemon, setPokemon] = useState(null)

  // ✅ Lê o ?q= da URL
  const searchParams = useSearchParams()
  const query = searchParams.get("q")

  const fetchPokemon = async (idOrName) => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${idOrName}`)
    if (res.status === 200) return res.json()
    return null
  }

  const renderPokemon = async (idOrName) => {
    const data = await fetchPokemon(idOrName)
    if (data) {
      setPokemon(data)
      setSearchPokemon(data.id) // sincroniza o ID para os botões prev/next funcionarem
    }
  }

  // ✅ Roda quando a página carrega OU quando o ?q= muda
  useEffect(() => {
    if (query) {
      renderPokemon(query)  // buscou pelo header
    } else {
      renderPokemon(searchPokemon) // carrega inicial
    }
  }, [query])

  const handlePrev = () => {
    if (searchPokemon > 1) {
      const prev = searchPokemon - 1
      setSearchPokemon(prev)
      renderPokemon(prev)
    }
  }

  const handleNext = () => {
    const next = searchPokemon + 1
    setSearchPokemon(next)
    renderPokemon(next)
  }

  return (
    <div className="Card1">
      <img src="pokedex.png" id="img2" alt="pokedex" />

      {/* ✅ Sprite do Pokémon via PokéAPI */}
      <img
        id="imgpoke"
        src={pokemon?.sprites?.front_default ?? ""}
        alt={pokemon?.name ?? "pokemon"}
        className="pokemon__image"
      />

      {/* ✅ className em JSX, não class */}
      <h1 className="pokemon__data" id="sub">
        <span className="pokemon__number">
          {pokemon ? `#${String(pokemon.id).padStart(3, "0")}` : ""}
        </span>{" "}
        -{" "}
        <span className="pokemon__name">
          {pokemon?.name ?? ""}
        </span>
      </h1>

      <div className="buttons">
        <button className="button btn-prev" onClick={handlePrev}>Prev &lt;</button>
        {/* ✅ Corrigido: handleNext em vez de handlePrev */}
        <button className="button btn-next" onClick={handleNext}>Next &gt;</button>
      </div>
    </div>
  )
}