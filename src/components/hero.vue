<script setup>
const categories = [
  "Woman's Fashion", "Men's Fashion", "Electronics", 
  "Home & Lifestyle", "Medicine", "Sports & Outdoor", 
  "Baby's & Toy", "Groceries & Pets", "Health & Beauty"
];
</script>

<template>
  <section class="container mx-auto px-4 mb-14">
    <div class="flex flex-col md:flex-row">
      
      <aside class="w-full md:w-1/5 border-r border-gray-200 pt-10 hidden md:block pr-6">
        <ul class="space-y-4 text-sm text-black font-medium">
          <li v-for="cat in categories" :key="cat" class="cursor-pointer hover:text-primary flex justify-between items-center group">
            {{ cat }}
            <span v-if="['Woman\'s Fashion', 'Men\'s Fashion'].includes(cat)">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-3 h-3 group-hover:text-primary">
                <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </span>
          </li>
        </ul>
      </aside>

      <div class="w-full md:w-4/5 md:pl-10 pt-10">
        <div class="bg-black text-white h-[344px] w-full flex items-center relative overflow-hidden px-12">
          <div class="z-10 space-y-5">
            <div class="flex items-center gap-4">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill="currentColor" class="w-10 h-10">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-11.4 69.5-34.3z"/>
              </svg>
              <span class="text-sm font-light tracking-wide">iPhone 14 Series</span>
            </div>
            <h2 class="text-4xl md:text-5xl font-semibold leading-tight font-inter">
              Up to 10% <br> off Voucher
            </h2>
            <button class="flex items-center gap-2 border-b border-white pb-1 w-fit text-sm font-medium hover:text-gray-300 transition group">
              Shop Now 
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 group-hover:translate-x-1 transition-transform">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
          
          <div class="absolute right-0 bottom-0 opacity-100">
             <img src="https://placehold.co/400x350/black/FFF?text=iPhone+14" alt="iPhone Banner" class="object-cover h-full">
          </div>
          
          <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3">
            <div class="w-3 h-3 rounded-full bg-gray-500 cursor-pointer"></div>
            <div class="w-3 h-3 rounded-full bg-red-600 border-2 border-white cursor-pointer"></div>
            <div class="w-3 h-3 rounded-full bg-gray-500 cursor-pointer"></div>
            <div class="w-3 h-3 rounded-full bg-gray-500 cursor-pointer"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>