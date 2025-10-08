let button = document.getElementById('search-button')
let container0 = document.createElement('div')
container0.className = "container";
document.getElementById('container').appendChild(container0);
let pokemons = []
let offset = 0
let limit = 128
let container = document.createElement('div')
container.style.display = 'flex'
container.style.justifyContent = 'space-around'
container.style.gap = '50px'
container.style.flexWrap = 'wrap'
container0.appendChild(container);
let sortedPokemons = []
let order = 1;
let sort;
let url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
let filteredPokemons = []
let types = []
showPokemonInfo(url)





async function showPokemonInfo(url){
    await fetch(url)
    .then(async function (response) {
        if(response.status > 400){
            container.innerHTML = 'There is some error';
        }
        let data = await response.json()
        console.log(data)
        for(let i = 0; i < 128; i++){
            await fetch(data.results[i].url)
            .then(async function (response) {   
                if(response.status > 400){
                    container.innerHTML = 'There is some error';
                }
                
                pokemons.push(await response.json())
                
            })
            
        }
        sortPokemons()
    })
    .catch(function(error){
        alert(error)
    })
    
}

function createCards(array){
    container.innerHTML=""
    console.log(array)
    for(let i = 0; i < array.length; i++){
        container.innerHTML += `
            <div id='container2'>
                <div class='pokemon'>
                    <h1>${array[i].name}</h1>
                    <p>Id: ${array[i].id}</p>
                    <img src='${array[i].sprites.front_default}' width='100%'></img>
                    <div id='stats'>
                        <p id='height'>Height:${array[i].height}</p>
                        <p id='weight'>Weight:${array[i].weight}</p>
                    </div>
                    <div id='stats'>
                        <p id='hp'>HP:${array[i].stats[0].base_stat}</p>
                        <p id='attack'>ATTACK:${array[i].stats[1].base_stat}</p>
                        <p id='defence'>DEFENCE:${array[i].stats[2].base_stat}</p>
                    </div>
                    <p><b>Types:</b></p>
                    <ul id='type-ul${i}'>

                    </ul>
                </div>
            </div>
        `
        let typeUl = document.getElementById('type-ul' + i)
        for(let j = 0; j < array[i].types.length; j++){
            typeUl.innerHTML += `<li>${array[i].types[j].type.name}</li>`
        }
    }
    document.getElementById('container').appendChild(container)
}



document.querySelectorAll('.sortInput').forEach(input =>{
    input.addEventListener('change', function(event){
        sort = input.value
        sortPokemons()
    })
})


document.querySelectorAll('.orderInput').forEach(input =>{
    input.addEventListener('change', function(event){
        let orderValue = input.value
        if(orderValue == 'fromSmallest'){
            order = 1
        }else{
            order = -1
        }
        sortPokemons()
    })
})



function sortPokemons(){
    console.log(order)
    sortedPokemons = pokemons.sort(function(a, b){
        if(sort == 'name'){
            if (a.name < b.name){
                return -order;
            }
            if (a.name > b.name){
                return order;
            }
            return 0;
        } else if(sort == 'id'){
            if (a.id < b.id){
                return -order;
            }
            if (a.id > b.id){
                return order;
            }
            return 0;
        } else if(sort == 'hp'){
            if (a.stats[0].base_stat < b.stats[0].base_stat){
                return -order;
            }
            if (a.stats[0].base_stat > b.stats[0].base_stat){
                return order;
            }
            return 0;
        } else if(sort == 'attack'){
            if (a.stats[1].base_stat < b.stats[1].base_stat){
                return -order;
            }
            if (a.stats[1].base_stat > b.stats[1].base_stat){
                return order;
            }
            return 0;
        } else if(sort == 'defence'){
            if (a.stats[2].base_stat < b.stats[2].base_stat){
                return -order;
            }
            if (a.stats[2].base_stat > b.stats[2].base_stat){
                return order;
            }
            return 0;
        }
    })
    createCards(sortedPokemons)
}



document.getElementById('acceptFilter').addEventListener('click', function(event){
    filteredPokemons = sortedPokemons
    let filter = document.getElementById('filter').value
    filteredPokemons = filteredPokemons.filter(function(pokemon){
        if(pokemon.name.indexOf(filter) > -1){
            return pokemon
        }
    })
    filteredPokemons = filteredPokemons.filter(function(pokemon){
        if(pokemon.stats[0].base_stat >= document.getElementById('hp-from').value &&
            pokemon.stats[0].base_stat <= document.getElementById('hp-to').value &&
            pokemon.stats[1].base_stat >= document.getElementById('attack-from').value &&
            pokemon.stats[1].base_stat <= document.getElementById('attack-to').value &&
            pokemon.stats[2].base_stat >= document.getElementById('defence-from').value &&
            pokemon.stats[2].base_stat <= document.getElementById('hp-to').value
        ){
            return pokemon
        }
    })
    document.getElementsByName('filter-type').forEach(type =>{
        
        if(type.checked == true){
            types.push(type.value)
        }
         
    })
    filteredPokemons = filteredPokemons.filter(function(pokemon){
        for(let i = 0; i < types.length; i++){
            for(let j = 0; j < pokemon.types.length; j++){
                if(pokemon.types[j].type.name == types[i]){
                    return pokemon
                }
            }
        }
    }) 
    types = []
    filteredPokemons = filteredPokemons.filter(function(pokemon){
        if(pokemon.height >= document.getElementById("min-height").value &&
        pokemon.height <= document.getElementById("max-height").value &&
        pokemon.weight >= document.getElementById("min-weight").value &&
        pokemon.weight <= document.getElementById("max-weight").value){
            return pokemon
        }
    }) 
    createCards(filteredPokemons)
})