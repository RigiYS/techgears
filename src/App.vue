<script setup>
import Navbar from './components/navbar.vue';
import Hero from './components/hero.vue';
import FlashSales from './components/flashsale.vue';
import Categories from './components/categories.vue';
import BestSelling from './components/bestSelling.vue';
import Footer from './components/footer.vue';
import PromoBanner from './components/promoBanner.vue';
import exploreProducts from './components/exploreProducts.vue';
import newArrival from './components/newArrival.vue';
</script>

<template>
  <div class="bg-white min-h-screen font-sans">
    <Navbar />
    <main>
      <Hero />
      <FlashSales />
      <Categories />
      <BestSelling />
      <PromoBanner />
      <exploreProducts />
      <newArrival />
      </main>
      <Footer />
  </div>
</template>