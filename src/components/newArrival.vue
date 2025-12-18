<script setup>
// Data Statis untuk New Arrival (Sesuai Layout PDF)
const items = [
  {
    id: 1,
    title: 'PlayStation 5',
    description: 'Black and White version of the PS5 coming out on sale.',
    image: 'https://placehold.co/600x600/black/FFF?text=PlayStation+5',
    link: '#',
    class: 'col-span-1 md:col-span-2 row-span-2 bg-black text-white' // Kotak Besar Kiri
  },
  {
    id: 2,
    title: 'Women\'s Collections',
    description: 'Featured woman collections that give you another vibe.',
    image: 'https://placehold.co/600x300/1e1e1e/FFF?text=Women%27s+Collection',
    link: '#',
    class: 'col-span-1 md:col-span-2 bg-[#0D0D0D] text-white' // Kotak Panjang Kanan Atas
  },
  {
    id: 3,
    title: 'Speakers',
    description: 'Amazon wireless speakers.',
    image: 'https://placehold.co/300x300/1e1e1e/FFF?text=Speakers',
    link: '#',
    class: 'col-span-1 bg-[#1e1e1e] text-white' // Kotak Kecil Kanan Bawah
  },
  {
    id: 4,
    title: 'Perfume',
    description: 'GUCCI INTENSE OUD EDP.',
    image: 'https://placehold.co/300x300/1e1e1e/FFF?text=Perfume',
    link: '#',
    class: 'col-span-1 bg-[#1e1e1e] text-white' // Kotak Kecil Kanan Bawah
  }
];
</script>

<template>
  <section class="container mx-auto px-4 mb-24">
    <div class="flex items-center gap-4 mb-6">
      <div class="w-5 h-10 bg-primary rounded-sm"></div>
      <h2 class="text-primary font-bold">Featured</h2>
    </div>
    
    <div class="mb-10">
      <h3 class="text-3xl font-bold font-inter text-black tracking-wide">New Arrival</h3>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-8 h-auto md:h-[600px]">
      
      <div v-for="item in items" :key="item.id" 
           :class="[item.class, 'relative rounded overflow-hidden group']">
        
        <img :src="item.image" :alt="item.title" class="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500">
        
        <div class="absolute bottom-0 left-0 p-8 z-10 w-full bg-gradient-to-t from-black/90 to-transparent">
          <h4 class="text-2xl font-bold font-inter mb-2">{{ item.title }}</h4>
          <p class="text-xs text-gray-300 mb-4 line-clamp-2 w-3/4">{{ item.description }}</p>
          <a :href="item.link" class="text-white font-medium underline underline-offset-4 hover:text-primary transition">
            Shop Now
          </a>
        </div>
      </div>

    </div>

    <div class="flex flex-col md:flex-row justify-center items-center gap-20 mt-24 text-center">
      
      <div class="flex flex-col items-center gap-4">
        <div class="bg-gray-300 w-20 h-20 rounded-full flex items-center justify-center border-[10px] border-gray-200">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8 text-black">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
          </svg>
        </div>
        <div>
          <h5 class="font-bold text-sm uppercase">Free and Fast Delivery</h5>
          <p class="text-xs text-gray-500 mt-1">Free delivery for all orders over $140</p>
        </div>
      </div>

      <div class="flex flex-col items-center gap-4">
        <div class="bg-gray-300 w-20 h-20 rounded-full flex items-center justify-center border-[10px] border-gray-200">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8 text-black">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        </div>
        <div>
          <h5 class="font-bold text-sm uppercase">24/7 Customer Service</h5>
          <p class="text-xs text-gray-500 mt-1">Friendly 24/7 customer support</p>
        </div>
      </div>

      <div class="flex flex-col items-center gap-4">
        <div class="bg-gray-300 w-20 h-20 rounded-full flex items-center justify-center border-[10px] border-gray-200">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8 text-black">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
          </svg>
        </div>
        <div>
          <h5 class="font-bold text-sm uppercase">Money Back Guarantee</h5>
          <p class="text-xs text-gray-500 mt-1">We return money within 30 days</p>
        </div>
      </div>

    </div>

    <div class="fixed bottom-8 right-8 z-50">
        <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})" class="bg-gray-100 p-3 rounded-full shadow-lg hover:bg-gray-200 transition">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5 text-black">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
             </svg>
        </button>
    </div>

  </section>
</template>