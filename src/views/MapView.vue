<template>
  <div class="map-container">
    <h1>🌍 Mapa Pokémon</h1>
    <div class="zone-list">
      <router-link
        v-for="zona in zonas"
        :key="zona.id"
        :to="`/zone/${zona.id}`"
        custom
        v-slot="{ navigate }"
      >
        <div
          class="zone-card"
          :class="{ locked: !zona.desbloqueado }"
          @click="navigate"
        >
          <img :src="zona.sprite" alt="pokemon" class="zone-sprite" />
          <h2>{{ zona.nombre }}</h2>
          <p v-if="zona.desbloqueado">✅ Desbloqueado</p>
          <p v-else>🔒 Bloqueado</p>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Zone {
  id: number;
  nombre: string;
  desbloqueado: boolean;
  sprite: string;
}

const zonas: Zone[] = [
  { id: 1, nombre: "Bosque Verdoso", desbloqueado: true, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png" },
  { id: 2, nombre: "Cueva Ígnea", desbloqueado: false, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png" },
  { id: 3, nombre: "Costa Tormentosa", desbloqueado: false, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png" }
];
</script>

<style scoped>
.map-container {
  margin: 80px;
  padding: 70px 70px;
  text-align: center;
  min-height: 100vh;
  width: 1000px;
}

.zone-list {
  display: flex;
  flex-direction: row;
  gap: 30px;
  margin-top: 40px;
  align-items: center;
}

.zone-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  width: 260px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
  cursor: pointer;
  transition: transform 0.2s ease;
}

.zone-card:hover {
  transform: scale(1.05);
}

.zone-card.locked {
  background-color: #eee;
  cursor: not-allowed;
}

.zone-sprite {
  width: 80px;
  height: 80px;
  margin-bottom: 10px;
}
</style>
