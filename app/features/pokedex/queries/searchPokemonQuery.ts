import {gql, type TypedDocumentNode} from '@apollo/client';
import PokemonApiResponse from "@/app/features/pokedex/types/Pokemon.types";

export const SEARCH_POKEMON: TypedDocumentNode<PokemonApiResponse['data'], { name: string }> = gql`
  query SearchPokemon($name: String!) {
    pokemon(name: $name) {
      name
      sprites {
        front_default
      }
      types {
        type {
          name
        }
      }
    }
  }
`;
