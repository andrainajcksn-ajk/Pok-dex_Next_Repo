import Image from 'next/image';

function CartesPokemon(props) {
    const {pokemon} = props;
    return (
        <div className='cartePoké'>
            <p>{pokemon.id}</p>
            <Image src={pokemon.image} alt={pokemon.name} width={100} height={100}></Image>
            <h3>{pokemon.name}</h3>
            <h5>{pokemon.types.join(' and ')}</h5>
        </div>
    )
}

export default CartesPokemon;