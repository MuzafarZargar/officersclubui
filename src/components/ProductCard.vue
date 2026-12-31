<template>
  <article class="product-card">
    <div class="product-image">
      <img :src="product.image" :alt="product.name" />
    </div>
    <div class="product-card-body">
      <div class="product-icon">{{ product.icon }}</div>
      <h3>{{ product.name }}</h3>
      <p>{{ product.description }}</p>
      <router-link to="/contact" class="text-link">Enquire →</router-link>
    </div>
  </article>
</template>

<script setup>
defineProps({
  product: { type: Object, required: true }
})
</script>