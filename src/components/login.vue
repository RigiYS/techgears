<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Navbar from './navbar.vue';
import Footer from './footer.vue';

const router = useRouter();
const email = ref('');
const password = ref('');

const handleLogin = () => {
  // SIMULASI LOGIN BERHASIL
  // 1. Simpan token dummy ke localStorage
  localStorage.setItem('token', 'ini-token-rahasia-dummy');
  
  // 2. Redirect kembali ke Home atau halaman sebelumnya
  alert("Login Berhasil! Selamat datang.");
  router.push('/');
};
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <Navbar />
    
    <div class="flex flex-col md:flex-row flex-grow my-14">
      
      <div class="hidden md:flex w-1/2 bg-[#CBE4E8] items-center justify-center relative overflow-hidden mr-10 lg:mr-24">
        <img src="https://placehold.co/600x600/CBE4E8/000?text=Side+Image" 
             alt="Login Illustration" 
             class="object-cover h-full w-full opacity-80 mix-blend-multiply">
      </div>

      <div class="w-full md:w-1/3 flex flex-col justify-center px-8 md:px-0 py-10">
        <div class="max-w-md w-full">
          <h2 class="text-3xl font-inter font-bold mb-2">Log in to Exclusive</h2>
          <p class="text-sm text-black mb-10">Enter your details below</p>
          
          <form @submit.prevent="handleLogin" class="space-y-8">
            <div>
              <input v-model="email" type="text" placeholder="Email or Phone Number" 
                     class="w-full border-b border-gray-300 py-2 outline-none focus:border-primary transition placeholder-gray-400">
            </div>

            <div>
              <input v-model="password" type="password" placeholder="Password" 
                     class="w-full border-b border-gray-300 py-2 outline-none focus:border-primary transition placeholder-gray-400">
            </div>

            <div class="flex items-center justify-between mt-4">
              <button type="submit" class="bg-primary text-white px-10 py-3 rounded text-sm font-medium hover:bg-red-600 transition shadow-md">
                Log In
              </button>
              <a href="#" class="text-primary text-sm hover:underline">Forget Password?</a>
            </div>
          </form>
        </div>
      </div>

    </div>

    <Footer />
  </div>
</template>