<template>
  <article
    :aria-labelledby="'vuln-title-' + props.id"
    class="card bg-base-100 border border-base-300 border-l-4 border-l-error shadow-sm w-full max-w-2xl"
  >
    <div class="card-body gap-3 p-4 sm:p-6">
      <!-- En-tête : identifiant, technologie, sévérité, score -->
      <div class="flex flex-wrap items-center gap-2">
        <span class="badge badge-outline text-base-content">{{ props.id }}</span>
        <span class="badge badge-neutral">{{ props.stack }}</span>
        <span class="badge badge-error">{{ criticité }}</span>

        <p class="ml-auto font-semibold">
          <abbr title="Common Vulnerability Scoring System">CVSS</abbr>
          <span class="sr-only">, score :</span><span aria-hidden="true"> :</span>
          {{ props.cvss }}
        </p>
      </div>

      <!-- Contenu -->
      <h3 :id="'vuln-title-' + props.id" lang="en" class="card-title text-base sm:text-lg">
        {{ props.title }}
      </h3>
      <p lang="en" class="text-base-content/80">
        {{ props.description }}
      </p>

      <!-- Action -->
      <div class="card-actions">
        <button type="button" aria-pressed="true" class="btn btn-outline btn-primary btn-sm">
          <span aria-hidden="true">★</span>
          Épinglée
          <span class="sr-only">: {{ props.id }}</span>
        </button>
      </div>
    </div>
  </article>
</template>

<script setup lang="js">
import { defineProps, computed } from 'vue'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  cvss: {
    type: Number,
    required: true,
  },
  stack: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: false,
  },
  publisheAt: {
    type: String,
    required: false,
  },
})

const criticité = computed(() => {
  if (props.cvss >= 9) {
    return 'critique'
  }
  if (props.cvss >= 6) {
    return 'élevé'
  }
  if (props.cvss >= 4) {
    return 'modéré'
  }
  return 'faible'
})
</script>
