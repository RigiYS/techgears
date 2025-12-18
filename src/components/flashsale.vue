<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import api from '../services/api';

// --- STATE PRODUK ---
const products = ref([]);
const loading = ref(true);

// --- STATE TIMER ---
const timeLeft = ref({
  days: '03',
  hours: '23',
  minutes: '19',
  seconds: '56'
});
let timerInterval = null;

// Set Target Waktu Flash Sale (Misal: 3 hari dari sekarang agar sesuai PDF)
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 3); 
targetDate.setHours(targetDate.getHours() + 23); // Tambah jam biar variatif

const updateTimer = () => {
  const now = new Date().getTime();
  const distance = targetDate.getTime() - now;

  if (distance < 0) {
    clearInterval(timerInterval);
    return;
  }

  const d = Math.floor(distance / (1000 * 60 * 60 * 24));
  const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((distance % (1000 * 60)) / 1000);

  timeLeft.value = {
    days: d < 10 ? `0${d}` : d,
    hours: h < 10 ? `0${h}` : h,
    minutes: m < 10 ? `0${m}` : m,
    seconds: s < 10 ? `0${s}` : s
  };
};

// --- LIFECYCLE ---
onMounted(async () => {
  // 1. Jalankan Timer
  updateTimer();
  timerInterval = setInterval(updateTimer, 1000);

  // 2. Ambil Data Produk
  try {
    const response = await api.getProducts();
    products.value = response.data;
  } catch (error) {
    console.error("Gagal ambil data:", error);
  } finally {
    loading.value = false;
  }
});

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval);
});

// Filter Produk Flash Sale
const flashSaleProducts = computed(() => {
  return products.value.filter(p => p.is_flash_sale === 1);
});
</script>

<template>
  <section class="container mx-auto px-4 mb-24 border-b border-gray-200 pb-16">
    <div class="flex items-center gap-4 mb-6">
      <div class="w-5 h-10 bg-primary rounded-sm"></div>
      <h2 class="text-primary font-bold">Today's</h2>
    </div>
    
    <div class="flex flex-col md:flex-row md:items-end gap-10 mb-10">
      <h3 class="text-3xl font-bold font-inter text-black tracking-wide">Flash Sales</h3>
      
      <div class="flex items-center gap-4 text-black pb-1">
        <div class="text-center">
          <span class="text-[10px] font-medium block text-left">Days</span>
          <div class="text-3xl font-bold tracking-wider leading-none">{{ timeLeft.days }}</div>
        </div>
        <span class="text-primary text-xl font-bold pt-4">:</span>
        <div class="text-center">
          <span class="text-[10px] font-medium block text-left">Hours</span>
          <div class="text-3xl font-bold tracking-wider leading-none">{{ timeLeft.hours }}</div>
        </div>
        <span class="text-primary text-xl font-bold pt-4">:</span>
        <div class="text-center">
          <span class="text-[10px] font-medium block text-left">Minutes</span>
          <div class="text-3xl font-bold tracking-wider leading-none">{{ timeLeft.minutes }}</div>
        </div>
        <span class="text-primary text-xl font-bold pt-4">:</span>
        <div class="text-center">
          <span class="text-[10px] font-medium block text-left">Seconds</span>
          <div class="text-3xl font-bold tracking-wider leading-none">{{ timeLeft.seconds }}</div>
        </div>
      </div>
    </div>

    <div v-if="loading" class="text-center py-10">Loading Products...</div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
      <div v-for="product in flashSaleProducts" :key="product.id" class="group relative bg-white">
        <div class="bg-[#F5F5F5] rounded p-4 mb-3 relative h-[250px] flex items-center justify-center overflow-hidden cursor-pointer">
          <span v-if="product.discount_price" class="absolute top-3 left-3 bg-primary text-white text-xs px-3 py-1 rounded">
            -{{ Math.round(((product.discount_price - product.price) / product.discount_price) * 100) }}%
          </span>
          <div class="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button class="bg-white p-1.5 rounded-full hover:bg-primary hover:text-white transition shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
              </svg>
            </button>
            <button class="bg-white p-1.5 rounded-full hover:bg-primary hover:text-white transition shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
            </button>
          </div>
          
          <img :src="product.image_url" :alt="product.name" class="max-h-40 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-110">
          
          <button class="absolute bottom-0 left-0 w-full bg-black text-white py-2 font-medium translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-inter">
            Add To Cart
          </button>
        </div>
        
        <h4 class="font-medium truncate text-black mb-1 cursor-pointer hover:text-primary transition">{{ product.name }}</h4>
        <div class="flex gap-3 text-sm font-medium">
          <span class="text-primary">Rp {{ product.price }}</span>
          <span v-if="product.discount_price" class="text-gray-400 line-through">${{ product.discount_price }}</span>
        </div>
        <div class="flex items-center gap-1 text-sm mt-1">
          <div class="flex text-[#FFAD33]">
             <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
              <path fill-rule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.17c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clip-rule="evenodd" />
            </svg>
          </div>
          <span class="text-gray-400 font-semibold text-xs ml-1">({{ product.review_count }})</span>
        </div>
      </div>
    </div>
    
    <div class="text-center mt-12">
      <button class="bg-primary text-white px-10 py-3 rounded text-sm font-medium hover:bg-red-600 transition">
        View All Products
      </button>
    </div>
  </section>
</template>