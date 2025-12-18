<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router'; // 1. Import Router

const router = useRouter();
const isMenuOpen = ref(false);

// Fungsi Cerdas: Cek Login dulu sebelum buka menu
const handleProfileClick = () => {
  // Anggap kita menyimpan token di localStorage dengan nama 'token' atau 'auth_token'
  // Ubah 'token' sesuai dengan key yang nanti Anda pakai saat integrasi login
  const isLoggedIn = localStorage.getItem('token'); 

  if (!isLoggedIn) {
    // KONDISI 1: Belum Login -> Lempar ke halaman Login
    // Pastikan Anda sudah mendaftarkan route '/login' di router/index.js
    router.push('/login');
    // Opsional: Tutup menu jika terbuka (untuk safety)
    isMenuOpen.value = false;
  } else {
    // KONDISI 2: Sudah Login -> Toggle Dropdown Menu
    isMenuOpen.value = !isMenuOpen.value;
  }
};
</script>

<template>
  <header>
    <div class="bg-black text-white text-xs py-3 text-center">
      <div class="container mx-auto px-4 flex justify-between items-center">
        <div class="flex-1 text-center flex justify-center items-center gap-2">
          <span>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! </span>
          <a href="#" class="font-bold underline">ShopNow</a>
        </div>
        <div class="hidden md:flex items-center gap-1 cursor-pointer">
          <span>English</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>
    </div>

    <nav class="border-b py-4 bg-white sticky top-0 z-50">
      <div class="container mx-auto px-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold font-inter tracking-wide text-black">Exclusive</h1>

        <div class="hidden md:flex space-x-8 text-sm font-medium text-black">
          <a href="#" class="border-b-2 border-gray-300">Home</a>
          <a href="#">Contact</a>
          <a href="#">About</a>
          <a href="#">Sign in</a>
        </div>

        <div class="flex items-center gap-4">
          <div class="relative hidden md:block">
            <input type="text" placeholder="What are you looking for?" 
                   class="bg-gray-100 text-xs py-2 px-4 pr-10 rounded w-60 outline-none focus:ring-1 focus:ring-gray-300 placeholder-gray-500">
            <button class="absolute right-3 top-2 text-black">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </button>
          </div>

          <div class="flex gap-4 items-center">
            
            <button class="hover:text-primary transition group">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-7 h-7 group-hover:fill-primary group-hover:text-primary transition-colors">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
              </svg>
            </button>
            
            <button class="hover:text-primary transition group relative">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-7 h-7 group-hover:text-primary transition-colors">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
              </svg>
              <span class="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">2</span>
            </button>

            <div class="relative">
              <button @click="handleProfileClick" 
                      :class="['hover:text-primary transition rounded-full p-1', isMenuOpen ? 'bg-primary text-white' : '']">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-7 h-7">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                </svg>
              </button>

              <div v-if="isMenuOpen" class="absolute right-0 top-full mt-2 w-56 bg-black/40 backdrop-blur-md rounded border border-white/20 shadow-xl z-50 p-4 flex flex-col gap-3 text-sm text-white">
                
                <a href="#" class="flex items-center gap-3 hover:text-primary transition">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                  </svg>
                  Manage My Account
                </a>

                <a href="#" class="flex items-center gap-3 hover:text-primary transition">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12c.04-.379.36-.669.743-.669h13.078c.383 0 .703.29.743.669Z" />
                  </svg>
                  My Order
                </a>

                <a href="#" class="flex items-center gap-3 hover:text-primary transition">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                  My Cancellations
                </a>

                <a href="#" class="flex items-center gap-3 hover:text-primary transition">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                  </svg>
                  My Reviews
                </a>

                <a href="#" class="flex items-center gap-3 hover:text-primary transition pt-2 border-t border-white/20">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
                  </svg>
                  Logout
                </a>

              </div>
            </div>

          </div>
        </div>
      </div>
    </nav>
  </header>
</template>