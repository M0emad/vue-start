<script setup>
defineProps({
  name: String,
  email: String,
  status: String,
})
</script>

<template>
  <tr class="bg-gray-100 px-12">
    <td>
      <img
        :src="`https://i.pravatar.cc/50?u=${email}`"
        :alt="`Member ${name} Photo`"
        class="rounded-xl"
      />
      <br />
      {{ name }}
    </td>

    <td class="text-gray-500 px-6 py-4">{{ email }}</td>
    <td class="buttonTd px-6 py-4">
      <button class="text-green-400 text-xl">{{ status }}</button>
    </td>
  </tr>
</template>

<style>
table {
  display: grid;
  grid-template-columns: 2fr 2fr 1fr;
  align-items: stretch;
  width: 100%;
  margin-top: 24px;
  background-color: #181818;
  border: 1px solid #2e2e2e;
  border-radius: 8px;
  overflow: hidden;
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
}

thead,
tbody,
tr {
  display: contents;
}

th {
  background-color: #202020;
  color: #f4f4f5;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  text-align: left;
  padding: 14px 16px;
  border-bottom: 1px solid #2e2e2e;
}

td {
  color: #a1a1aa;
  font-size: 0.92rem;
  padding: 12px 16px;
  border-bottom: 1px solid #242424;
  border-right: 1px solid #242424;
  display: flex;
  align-items: center;
  gap: 12px;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

td:last-child {
  border-right: none;
}

tbody tr:last-child td {
  border-bottom: none;
}

tbody tr:hover td {
  background-color: #1f1f1f;
  color: #e4e4e7;
}

/* Circular, uniform avatars */
td img {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  border: 1px solid #333;
}

/* Status badge */
button {
  background-color: rgba(16, 185, 129, 0.12);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.35);
  padding: 5px 14px;
  border-radius: 9999px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

button:hover {
  background-color: rgba(16, 185, 129, 0.22);
  border-color: #34d399;
}
header {
  margin: 30px 0;
  display: flex;
  justify-content: space-between;
}
button:disabled {
  background-color: rgba(255, 255, 255, 0.22);
  border-color: #a1a1aa;
  color: #a1a1aa;
}

footer {
  display: flex;
  margin: 30px 0;
  justify-content: center;
  font-size: x-large;
  background-color: #1f1f1f;
  color: #e4e4e7;
}
</style>
