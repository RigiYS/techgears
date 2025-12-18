<script setup>
const categories = [
  { 
    name: 'Phones', 
    path: 'M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3' 
  },
  { 
    name: 'Laptops', 
    path: 'M3.75 6A2.25 2.25 0 0 1 6 3.75h12A2.25 2.25 0 0 1 20.25 6v7.5A2.25 2.25 0 0 1 18 15.75H6a2.25 2.25 0 0 1-2.25-2.25V6ZM2.25 18a2.25 2.25 0 0 1 2.25-2.25h15A2.25 2.25 0 0 1 21.75 18v.75a.75.75 0 0 1-.75.75H3a.75.75 0 0 1-.75-.75V18Z' 
  },
  { 
    name: 'Smart Watch', 
    path: 'M8.25 6V4.5a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 .75.75V6M8.25 18v1.5a.75.75 0 0 0 .75.75h6a.75.75 0 0 0 .75-.75V18M6 8.25a2.25 2.25 0 0 1 2.25-2.25h7.5a2.25 2.25 0 0 1 2.25 2.25v7.5a2.25 2.25 0 0 1-2.25 2.25h-7.5a2.25 2.25 0 0 1-2.25-2.25v-7.5Z'
  },
  { 
    name: 'Camera', 
    path: 'M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z' 
  },
  { 
    name: 'HeadPhones', 
    path: 'M12 3a9 9 0 0 0-9 9v4.5a2.25 2.25 0 0 0 2.25 2.25h2.25a.75.75 0 0 0 .75-.75v-6a.75.75 0 0 0-.75-.75H5.25v-1.5a6.75 6.75 0 0 1 13.5 0v1.5h-2.25a.75.75 0 0 0-.75.75v6c0 .414.336.75.75.75h2.25a2.25 2.25 0 0 0 2.25-2.25V12a9 9 0 0 0-9-9Z' 
  },
  { 
    name: 'Gaming', 
    path: 'M2 12c0-3.3 2.7-6 6-6h8c3.3 0 6 2.7 6 6s-2.7 6-6 6H8c-3.3 0-6-2.7-6-6z M6 12h4 M8 10v4 M15 13h.01 M18 11h.01 M16.5 14.5h.01 M16.5 9.5h.01',
  },
];
</script>

<template>
  <section class="container mx-auto px-4 mb-20 border-b border-gray-200 pb-16">
    <div class="flex items-center gap-4 mb-6">
       <div class="w-5 h-10 bg-primary rounded-sm"></div>
       <h2 class="text-primary font-bold">Categories</h2>
    </div>

    <div class="flex justify-between items-end mb-10">
      <h3 class="text-3xl font-bold font-inter text-black tracking-wide">Browse By Category</h3>
      
      <div class="flex gap-2">
        <button class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-black">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
        </button>
        <button class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-black">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </div>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
      <div v-for="cat in categories" :key="cat.name" 
           class="border border-gray-300 rounded h-36 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-300 group hover:bg-primary hover:border-primary hover:shadow-lg">
        
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" 
             class="w-12 h-12 text-black group-hover:text-white transition-colors duration-300">
          <path stroke-linecap="round" stroke-linejoin="round" :d="cat.path" />
        </svg>
        
        <span class="font-medium text-black group-hover:text-white transition-colors duration-300">
          {{ cat.name }}
        </span>
      </div>
    </div>
  </section>
</template>