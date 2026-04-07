'use client'

import Link from "next/link"
import { FaSearch } from "react-icons/fa";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function Header() {
  const [search, setSearch] = useState("")
  const router = useRouter()

  const handleSearch = (e) => {
    e.preventDefault()
    if (!search.trim()) return
    // Navega para /pokemon?q=pikachu ou /pokemon?q=25
    router.push(`/pokemon?q=${search.trim().toLowerCase()}`)
    setSearch("")
  }

  return (
    <header>
      <div style={{ backgroundColor: "#d71919", height: "25%", width: "100%", margin: '0' }}>
        <nav>
          <ul id="navbar">
            <li>
              <img src="pokemon.png" id="img1" alt="pokemon logo" />
            </li>

            <div id="menu">
              <li className="searchBox">
                <FaSearch className="icon" id="lupa" />
                {/* ✅ Removemos o <form> separado e usamos onSubmit no form */}
                <form onSubmit={handleSearch}>
                  <input
                    type="search"
                    placeholder="Buscar Pokémon..."
                    className="searchInput"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    required
                  />
                </form>
              </li>

              <li>
                <Link href="/" className="itensTopo" id="um" style={{ backgroundColor: 'transparent' }}>
                  HOME
                </Link>
              </li>
              <li>
                <Link href="/pokemon" className="itensTopo" id="dos">
                  POKEMONS
                </Link>
              </li>
              <li>
                <Link href="/news" className="itensTopo" id="tres">
                  NEWS
                </Link>
              </li>
            </div>
          </ul>
        </nav>
      </div>
    </header>
  );
}