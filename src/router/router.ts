import { createRouter, createWebHistory } from "vue-router";
import MapView from "../views/MapView.vue";
import ZoneView from "../views/ZoneView.vue";
import MissionsView from "../views/MissionsView.vue";
import PvpView from "../views/PvpView.vue";

const routes = [
  { path: "/map", component: MapView },
  { path: "/zone/:id", component: ZoneView },
  { path: "/missions", component: MissionsView },
  { path: "/pvp", component: PvpView }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;