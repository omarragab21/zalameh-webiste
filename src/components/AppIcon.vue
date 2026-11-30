<script setup>
import { computed } from 'vue'
import { siApple, siGoogleplay, siFacebook, siInstagram, siYoutube, siWhatsapp } from 'simple-icons'

const props = defineProps({ name: String, size: { type: [Number, String], default: 20 } })

const brand = { apple: siApple, play: siGoogleplay, facebook: siFacebook, instagram: siInstagram, youtube: siYoutube, whatsapp: siWhatsapp }
const linkedin = 'M4 9h4v12H4zM6 3.2a2.3 2.3 0 110 4.6 2.3 2.3 0 010-4.6zM10 9h3.8v1.7c.6-1 1.9-2 3.9-2 4 0 4.3 2.6 4.3 5.6V21h-4v-6c0-1.4 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z'
const d = computed(() => (props.name === 'linkedin' ? linkedin : brand[props.name]?.path))
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path :d="d" /></svg>
</template>
