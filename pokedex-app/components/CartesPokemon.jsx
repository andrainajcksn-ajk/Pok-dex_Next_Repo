function CartesPokemon(props) {
    const {pokemon} = props;
    return (
        <div className='cartePoké'>
            <p>{pokemon.id}</p>
            <img src={pokemon.image} alt={pokemon.name} width={100} height={100}></img>
            <h3>{pokemon.name}</h3>
            <h5>{pokemon.types.join(' and ')}</h5>
        </div>
    )
}

export default CartesPokemon;