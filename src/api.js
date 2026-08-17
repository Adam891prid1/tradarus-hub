// Имитация API-слоя (JSON-сервер): небольшая задержка, как у реального бэкенда.
// Данные приходят из захардкоженного файла ./data.js

import { RESOURCES, ONLINE_USERS, BOTS, STATS } from './data.js';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchResources() {
  await delay(500);
  return RESOURCES;
}

export async function fetchOnline() {
  await delay(250);
  return ONLINE_USERS;
}

export async function fetchBots() {
  await delay(300);
  return BOTS;
}

export function getStats() {
  return STATS;
}
