<script setup>
import Navbar from './navbar.vue';
import Footer from './footer.vue';
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <Navbar />
    
    <div class="flex flex-col md:flex-row flex-grow my-14">
      
      <div class="hidden md:flex w-1/2 bg-[#CBE4E8] items-center justify-center relative overflow-hidden mr-10 lg:mr-24">
        <img src="https://placehold.co/600x600/CBE4E8/000?text=Side+Image" 
             class="object-cover h-full w-full opacity-80 mix-blend-multiply">
      </div>

      <div class="w-full md:w-1/3 flex flex-col justify-center px-8 md:px-0 py-10">
        <div class="max-w-md w-full">
          <h2 class="text-3xl font-inter font-bold mb-2">Create an account</h2>
          <p class="text-sm text-black mb-10">Enter your details below</p>
          
          <form class="space-y-8">
            <input type="text" placeholder="Name" class="w-full border-b border-gray-300 py-2 outline-none focus:border-primary placeholder-gray-400">
            <input type="text" placeholder="Email or Phone Number" class="w-full border-b border-gray-300 py-2 outline-none focus:border-primary placeholder-gray-400">
            <input type="password" placeholder="Password" class="w-full border-b border-gray-300 py-2 outline-none focus:border-primary placeholder-gray-400">

            <button class="w-full bg-primary text-white py-3 rounded text-sm font-medium hover:bg-red-600 transition shadow-md">
              Create Account
            </button>
            
            <button class="w-full border border-gray-300 py-3 rounded text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-50 transition">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" class="w-5 h-5" alt="Google">
              Sign up with Google
            </button>

            <div class="text-center text-sm text-gray-500 mt-4">
              Already have account? <a href="/login" class="text-black font-medium border-b border-gray-400 ml-1 pb-0.5 hover:border-black">Log in</a>
            </div>
          </form>
        </div>
      </div>

    </div>

    <Footer />
  </div>
</template>