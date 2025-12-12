<template>
  <div class="zone-lobby">
    <h1>Lobby de Zona {{ id }}</h1>

    <!-- Sección: NPCs -->
    <section class="panel npc-panel">
      <h2>Hablar con NPCs</h2>
      <div class="card-row">
        <div class="character-card">
          <span class="icon">👨‍🔬</span>
          <p>PROF. PINO</p>
        </div>
        <div class="character-card">
          <span class="icon">🧑‍🎓</span>
          <p>ENTRENADOR</p>
        </div>
      </div>
    </section>

    <!-- Sección: Entrenadores Online -->
    <section class="panel online-panel">
      <h2>Entrenadores Online</h2>
      <div class="card-row">
        <div class="character-card">
          <span class="icon">👩‍🎤</span>
          <p>CASSIE</p>
        </div>
        <div class="character-card">
          <span class="icon">🧑‍🚀</span>
          <p>MAXIMILIAN</p>
        </div>
      </div>
    </section>

    <!-- Sección: Acciones Rápidas -->
    <section class="panel action-panel">
      <h2>Acciones Rápidas</h2>
      <div class="card-row">
        <button class="action-button">🎯 Iniciar Captura</button>
        <button class="action-button">📜 Ver Misiones</button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
const route = useRoute()
const id = route.params.id
</script>

<style scoped>
.zone-lobby {
  padding: 30px;
  background: linear-gradient(to bottom, #e3f2fd, #fff);
  min-height: 100vh;
  text-align: center;
  margin-top: 300px;
}

.panel {
  margin-bottom: 40px;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.npc-panel {
  background-color: #90caf9;
}

.online-panel {
  background-color: #ffcc80;
}

.action-panel {
  background-color: #a5d6a7;
}

.card-row {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
  flex-wrap: wrap;
}

.character-card {
  background: white;
  border-radius: 10px;
  padding: 10px;
  width: 120px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.icon {
  font-size: 40px;
}

.character-card p {
  margin-top: 8px;
  font-weight: bold;
}

.action-button {
  padding: 12px 20px;
  font-size: 16px;
  border: none;
  border-radius: 8px;
  background-color: #4caf50;
  color: white;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.action-button:hover {
  background-color: #388e3c;
}
</style>
