<template>
  <div class="pokemon-card">
    <img :src="sprite" :alt="nombre" class="pokemon-sprite" />
    <h2 class="pokemon-name">{{ nombre }}</h2>
    <p class="pokemon-type">TIPO: {{ tipo.toUpperCase() }}</p>

    <!-- Aquí va tu botón -->
    <router-link to="/map">
      <button class="map-button">Ir al Mapa</button>
    </router-link>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  nombre: string
  sprite: string
  tipo: string
}>()
</script>

<style scoped>
.pokemon-card {
  background: linear-gradient(135deg, #f0f0f0, #ffffff);
  border: 2px solid #ddd;
  border-radius: 12px;
  padding: 16px;
  width: 180px;
  text-align: center;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  transition: transform 0.2s ease;
}

.pokemon-card:hover {
  transform: scale(1.05);
}

.pokemon-sprite {
  width: 100px;
  height: 100px;
  margin-bottom: 10px;
}

.pokemon-name {
  font-size: 20px;
  font-weight: bold;
  margin: 8px 0;
  color: #333;
}

.pokemon-type {
  font-size: 14px;
  color: #666;
  font-style: italic;
}

.map-button {
  margin-top: 12px;
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background-color: #4caf50;
  color: white;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.map-button:hover {
  background-color: #388e3c;
}
</style>
