<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

// State untuk Timer
const timeLeft = ref({
  days: '00',
  hours: '00',
  minutes: '00',
  seconds: '00'
});

let timerInterval = null;

// Tentukan target waktu (Misalnya: 5 hari dari sekarang)
// Anda bisa mengganti ini dengan tanggal spesifik: new Date("2023-12-31T23:59:59")
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 5); 

const updateTimer = () => {
  const now = new Date().getTime();
  const distance = targetDate.getTime() - now;

  if (distance < 0) {
    // Jika waktu habis, hentikan timer
    clearInterval(timerInterval);
    return;
  }

  // Rumus konversi waktu
  const d = Math.floor(distance / (1000 * 60 * 60 * 24));
  const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((distance % (1000 * 60)) / 1000);

  // Format menjadi 2 digit (misal: 5 -> 05)
  timeLeft.value = {
    days: d < 10 ? `0${d}` : d,
    hours: h < 10 ? `0${h}` : h,
    minutes: m < 10 ? `0${m}` : m,
    seconds: s < 10 ? `0${s}` : s
  };
};

onMounted(() => {
  updateTimer(); // Jalankan langsung agar tidak ada delay 1 detik saat load
  timerInterval = setInterval(updateTimer, 1000);
});

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval);
});
</script>

<template>
  <section class="container mx-auto px-4 mb-20">
    <div class="bg-black rounded-lg p-10 md:p-14 flex flex-col md:flex-row items-center justify-between overflow-hidden relative">
      
      <div class="z-10 md:w-1/2 space-y-8">
        <span class="text-[#00FF66] font-semibold text-sm">Categories</span>
        <h2 class="text-white text-4xl md:text-5xl font-bold font-inter leading-tight">
          Enhance Your <br> Music Experience
        </h2>
        
        <div class="flex gap-4 flex-wrap">
          
          <div class="bg-white rounded-full w-16 h-16 flex flex-col items-center justify-center text-black">
            <span class="font-bold text-sm leading-none">{{ timeLeft.days }}</span>
            <span class="text-[10px] font-medium">Days</span>
          </div>

          <div class="bg-white rounded-full w-16 h-16 flex flex-col items-center justify-center text-black">
            <span class="font-bold text-sm leading-none">{{ timeLeft.hours }}</span>
            <span class="text-[10px] font-medium">Hours</span>
          </div>

          <div class="bg-white rounded-full w-16 h-16 flex flex-col items-center justify-center text-black">
            <span class="font-bold text-sm leading-none">{{ timeLeft.minutes }}</span>
            <span class="text-[10px] font-medium">Minutes</span>
          </div>

          <div class="bg-white rounded-full w-16 h-16 flex flex-col items-center justify-center text-black">
            <span class="font-bold text-sm leading-none">{{ timeLeft.seconds }}</span>
            <span class="text-[10px] font-medium">Seconds</span>
          </div>

        </div>

        <button class="bg-[#00FF66] text-white px-10 py-3 rounded text-sm font-bold hover:bg-green-500 transition shadow-[0_0_15px_rgba(0,255,102,0.5)]">
          Buy Now!
        </button>
      </div>

      <div class="md:w-1/2 mt-10 md:mt-0 relative flex justify-center">
        <div class="absolute inset-0 bg-white/30 blur-[100px] rounded-full scale-75"></div>
        
        <img src="https://placehold.co/600x400/black/FFF?text=JBL+Speaker" 
             alt="JBL Speaker" 
             class="relative z-10 max-w-full drop-shadow-2xl hover:scale-105 transition-transform duration-500 object-contain h-80">
      </div>

    </div>
  </section>
</template>