'Use client'

import { Suspense } from "react"
import PokemonContent from "./pokemonContent"

export default function Page() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <PokemonContent />
    </Suspense>
  )
}