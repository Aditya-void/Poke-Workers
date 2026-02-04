import React from 'react';
import Card from './Components/Card';

function App() {
  const pokemonArray = [
  { name: "Pikachu", profession: "Electrician", rating: 9.8, earn: 125000, rate: 450, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/025.png" },
  { name: "Charizard", profession: "Firefighter", rating: 9.2, earn: 98000, rate: 380, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/006.png" },
  { name: "Blastoise", profession: "Plumber", rating: 9.5, earn: 110000, rate: 420, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/009.png" },
  { name: "Venusaur", profession: "Botanist", rating: 8.9, earn: 85000, rate: 320, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/003.png" },
  { name: "Gengar", profession: "Magician", rating: 9.7, earn: 140000, rate: 520, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/094.png" },
  { name: "Lucario", profession: "Martial Arts Instructor", rating: 9.4, earn: 105000, rate: 390, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/448.png" },
  { name: "Mewtwo", profession: "Psychic Consultant", rating: 9.9, earn: 200000, rate: 750, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/150.png" },
  { name: "Gardevoir", profession: "Fashion Designer", rating: 9.6, earn: 135000, rate: 480, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/282.png" },
  { name: "Snorlax", profession: "Professional Sleeper", rating: 8.7, earn: 65000, rate: 250, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/143.png" },
  { name: "Machamp", profession: "Bodybuilder", rating: 9.1, earn: 92000, rate: 350, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/068.png" },
  { name: "Alakazam", profession: "Mathematician", rating: 9.8, earn: 145000, rate: 550, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/065.png" },
  { name: "Dragonite", profession: "Pilot", rating: 9.3, earn: 120000, rate: 440, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/149.png" },
  { name: "Gyarados", profession: "Fisherman", rating: 8.8, earn: 78000, rate: 290, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/130.png" },
  { name: "Arcanine", profession: "Search & Rescue", rating: 9.5, earn: 115000, rate: 410, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/059.png" },
  { name: "Jigglypuff", profession: "Singer", rating: 8.6, earn: 72000, rate: 270, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/039.png" },
  { name: "Scizor", profession: "Blacksmith", rating: 9.2, earn: 88000, rate: 340, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/212.png" },
  { name: "Espeon", profession: "Astrologer", rating: 9.0, earn: 95000, rate: 360, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/196.png" },
  { name: "Tyranitar", profession: "Demolition Expert", rating: 8.9, earn: 83000, rate: 310, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/248.png" },
  { name: "Metagross", profession: "Engineer", rating: 9.7, earn: 155000, rate: 580, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/376.png" },
  { name: "Rayquaza", profession: "Meteorologist", rating: 9.9, earn: 180000, rate: 680, img: "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/384.png" }
];

return (
  <>
    <div className="main">
      {pokemonArray.map(function(el){
        return <Card name={el.name} profession={el.profession} rating={el.rating} earn={el.earn} rate={el.rate} img={el.img}/>
      })}
    </div>
  </>
)


  // return (
  //   <>
  //   <div className="main">
  //     <Card name="Atmaram" profession="Teacher / secretary" rating={4.8} earn={2400} rate={50} />
  //     <Card name="Sodhi" profession="Vechile Mechanic" rating={3.0} earn={3000} rate={40} />
  //     <Card name="Iyer" profession="Scientist" rating={4.9} earn={5000} rate={100} />
  //   </div>
  //   </>
  // )
}

export default App
