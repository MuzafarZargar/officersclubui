<template>
  <div class="inner-page">
    <section class="page-banner products-banner">
      <div class="container">
        <span class="eyebrow">THE COLLECTION</span>
        <h1>Our Products</h1>
        <p>A growing collection of professional clothing, footwear and accessories.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-heading left">
          <span>COMING TO THE STORE</span>
          <h2>Product Categories</h2>
          <p>
            This first version presents the planned product range. Online
            ordering and detailed product specifications can be added in the
            next development stage.
          </p>
        </div>

        <div class="product-grid">
          <ProductCard v-for="product in products" :key="product.name" :product="product" />
        </div>
      </div>
    </section>

    <section class="shoe-highlight">
      <div class="container shoe-highlight-grid">
        <div>
          <span class="eyebrow">FOOTWEAR</span>
          <h2>Made for Every Occasion</h2>
          <p>
            The footwear collection can eventually include formal officer
            shoes, tactical boots, sports shoes, casual footwear and
            weather-ready boots.
          </p>
          <router-link to="/contact" class="btn btn-gold">Enquire About Products</router-link>
        </div>
        <img src="/products/shoes.webp" alt="Officers Club footwear collection" />
      </div>
    </section>
  </div>
</template>

<script setup>
import ProductCard from '../components/ProductCard.vue'

const products = [
  { name: 'Uniforms', icon: '✦', image: '/products/uniforms.webp', description: 'Formal and professional uniforms for officers.' },
  { name: 'Track Suits', icon: '↗', image: '/products/track-suits.webp', description: 'Premium tracksuits for training and leisure.' },
  { name: 'Sports Wear', icon: '◆', image: '/products/sports-wear.webp', description: 'Performance-oriented sports and activewear.' },
  { name: 'Caps', icon: '⌒', image: '/products/caps.webp', description: 'Officer-inspired caps and functional headwear.' },
  { name: 'Socks', icon: '◌', image: '/products/socks.webp', description: 'Comfort-focused socks for formal and active use.' },
  { name: 'Jackets', icon: '◇', image: '/products/jackets.webp', description: 'Premium jackets for different seasons and occasions.' },
  { name: 'Shoes', icon: '⌁', image: '/products/shoes.webp', description: 'Formal shoes, tactical boots, sports and casual footwear.' },
  { name: 'Accessories', icon: '◆', image: '/products/accessories.webp', description: 'Belts, gloves, bags and other officer essentials.' }
]
</script>