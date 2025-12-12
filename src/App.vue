<template>
  <div class="app-container">
    <h1>Targetas Pokémon</h1>
    <div class="card-container">
      <PokemonCard 
        nombre="Pikachu" 
        sprite="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png" 
        tipo="Eléctrico" 
      />
      <PokemonCard 
        nombre="Charmander" 
        sprite="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png" 
        tipo="Fuego" 
      />
      <PokemonCard 
        nombre="Bulbasaur" 
        sprite="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png" 
        tipo="Planta/Veneno" 
      />
    </div>
    <router-view />
  </div>
</template>

<script setup lang="ts">
import PokemonCard from "./components/PokemonCard.vue";
</script>

<style>
body {
  margin: 0;
  padding: 0;
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  background: linear-gradient(to bottom right, #41bdce, #cf7694);
  min-height: 100vh;
}

.app-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  text-align: center;
}

.card-container {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
  margin-top: 30px;
}
</style>
