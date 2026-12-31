<template>
  <div class="site-shell">
    <header class="site-header">
      <router-link to="/" class="brand">
        <img src="/logosmall.svg" alt="Officers Club logo" class="brand-logo" />
        <div class="brand-copy">
          <div class="brand-name">OFFICERS CLUB</div>
          <div class="brand-tagline">LUXURY AND EXCLUSIVITY</div>
        </div>
      </router-link>

      <button class="menu-button" @click="menuOpen = !menuOpen" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>

      <nav :class="{ open: menuOpen }" class="main-nav">
        <router-link to="/" @click="menuOpen = false">Home</router-link>
        <router-link to="/vision" @click="menuOpen = false">Our Vision</router-link>
        <router-link to="/products" @click="menuOpen = false">Our Products</router-link>
        <router-link to="/contact" @click="menuOpen = false">Contact</router-link>
      </nav>
    </header>

    <main>
      <router-view />
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <div>
          <div class="footer-brand">OFFICERS CLUB</div>
          <p>Luxury • Quality • Service</p>
        </div>
        <div class="footer-links">
          <router-link to="/vision">Our Vision</router-link>
          <router-link to="/products">Products</router-link>
          <router-link to="/contact">Contact</router-link>
        </div>
        <div class="footer-address">
          Head Office<br />
          Parraypora, Srinagar 190005<br />
          Jammu & Kashmir, India
        </div>
      </div>
      <div class="copyright">© {{ new Date().getFullYear() }} Officers Club. All Rights Reserved.</div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const menuOpen = ref(false)
</script>