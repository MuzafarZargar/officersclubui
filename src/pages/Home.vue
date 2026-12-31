<template>
  <div>
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-content container">
        <div class="eyebrow">FOR THE DISTINGUISHED PROFESSIONAL</div>
        <h1>OFFICERS<br /><span>CLUB</span></h1>
        <div class="gold-rule"></div>
        <h2>Luxury and Exclusivity</h2>
        <p>
          A premium clothing and footwear brand created for officers in
          Police, Military, Paramilitary and Bureaucracy — combining professional appearance,
          comfort, durability and refined style.
        </p>
        <div class="hero-actions">
          <router-link to="/products" class="btn btn-gold">Explore Products</router-link>
          <router-link to="/vision" class="btn btn-outline">Our Vision</router-link>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-heading">
          <span>CURATED FOR OFFICERS</span>
          <h2>Our Products</h2>
          <p>
            From professional uniforms to footwear and everyday lifestyle
            essentials, Officers Club is being built around the needs of
            distinguished professionals.
          </p>
        </div>

        <div class="product-grid home-products">
          <ProductCard v-for="product in featuredProducts" :key="product.name" :product="product" />
        </div>

        <div class="center-action">
          <router-link to="/products" class="btn btn-dark">View All Products</router-link>
        </div>
      </div>
    </section>

    <section class="story-section">
      <div class="container story-grid">
        <div class="crest-panel">
          <img src="/logo.webp" alt="Officers Club crest" />
        </div>
        <div class="story-copy">
          <span class="eyebrow">ABOUT OFFICERS CLUB</span>
          <h2>Built Around the Officer.</h2>
          <p>
            Officers Club aims to become a trusted destination for premium
            clothing and footwear designed for professional life, formal
            occasions, active duty and leisure.
          </p>
          <p>
            The journey begins with information and a curated product
            catalogue, followed by online ordering, delivery and expanded
            services.
          </p>
          <router-link to="/vision" class="text-link">Discover Our Vision →</router-link>
        </div>
      </div>
    </section>

    <section class="journey section">
      <div class="container">
        <div class="section-heading">
          <span>THE JOURNEY</span>
          <h2>Development Stages</h2>
        </div>
        <div class="stage-grid">
          <div class="stage">
            <b>01</b>
            <h3>Information</h3>
            <p>Introduce the brand, philosophy and product categories.</p>
          </div>
          <div class="stage">
            <b>02</b>
            <h3>Online Store</h3>
            <p>Browse products, select sizes and place orders online.</p>
          </div>
          <div class="stage">
            <b>03</b>
            <h3>Delivery</h3>
            <p>Build reliable ordering, payment and delivery services.</p>
          </div>
          <div class="stage">
            <b>04</b>
            <h3>More Services</h3>
            <p>Introduce customization, exclusive offers and membership services.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="contact-strip">
      <div class="container contact-strip-inner">
        <div>
          <span class="eyebrow">VISIT OR CONTACT US</span>
          <h2>Officers Club Head Office</h2>
          <p>Parraypora, Srinagar 190005, Jammu & Kashmir, India</p>
        </div>
        <router-link to="/contact" class="btn btn-gold">Contact Us →</router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import ProductCard from '../components/ProductCard.vue'

const featuredProducts = [
  { name: 'Uniforms', icon: '✦', image: '/products/uniforms.webp', description: 'Professional uniforms and formal officer wear.' },
  { name: 'Track Suits', icon: '↗', image: '/products/track-suits.webp', description: 'Premium activewear for training and leisure.' },
  { name: 'Sports Wear', icon: '◆', image: '/products/sports-wear.webp', description: 'Comfortable performance clothing for active lifestyles.' },
  { name: 'Caps', icon: '⌒', image: '/products/caps.webp', description: 'Smart and functional officer-inspired headwear.' },
  { name: 'Jackets', icon: '◇', image: '/products/jackets.webp', description: 'Layering for professional, casual and outdoor use.' },
  { name: 'Shoes', icon: '⌁', image: '/products/shoes.webp', description: 'Formal, tactical, sports and casual footwear.' }
]
</script>