<script setup lang="ts">
import { ref, onMounted } from 'vue'

const vote = ref<string | null>(null)
const key = () => 'laravel-v-docs-feedback:' + location.pathname

onMounted(() => {
  try {
    vote.value = localStorage.getItem(key())
  } catch {
    vote.value = null
  }
})

function choose(v: string) {
  vote.value = v
  try {
    localStorage.setItem(key(), v)
  } catch {
    /* private mode: keep in-memory only */
  }
}
</script>

<template>
  <div class="page-feedback">
    <p class="page-feedback-title">Was this page helpful?</p>
    <div v-if="!vote" class="page-feedback-actions">
      <button class="page-feedback-btn" @click="choose('yes')">Yes</button>
      <button class="page-feedback-btn" @click="choose('no')">No</button>
    </div>
    <p v-else class="page-feedback-thanks">Thanks for your feedback!</p>
  </div>
</template>

<style scoped>
.page-feedback {
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--vp-c-divider);
}
.page-feedback-title {
  font-weight: 600;
  margin: 0 0 0.75rem 0;
}
.page-feedback-actions {
  display: flex;
  gap: 0.5rem;
}
.page-feedback-btn {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 0.4rem 1.1rem;
  background: var(--vp-c-bg-soft);
  cursor: pointer;
  font-size: 0.9rem;
}
.page-feedback-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.page-feedback-thanks {
  color: var(--vp-c-text-2);
  margin: 0;
}
</style>
