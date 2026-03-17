<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import logo from "@/assets/image/logo.png";

const route = useRoute();
const router = useRouter();

const currentUser = ref(null);
const isMobileMenuOpen = ref(false);
const isCatalogOpen = ref(false);
const isUserManageOpen = ref(false);

const isAdminRoute = computed(() => {
  return route.path.startsWith("/admin");
});

const checkLogin = () => {
  const userStr = localStorage.getItem("user");
  if (userStr) {
    try {
      currentUser.value = JSON.parse(userStr);
    } catch {
      currentUser.value = null;
    }
  } else {
    currentUser.value = null;
  }
};

const logout = () => {
  localStorage.removeItem("user");
  currentUser.value = null;
  router.push("/login");
};

watch(route, () => {
  checkLogin();
  isMobileMenuOpen.value = false;
});

onMounted(() => {
  checkLogin();
});
</script>

<template>
  <header class="sticky top-0 z-50 bg-white shadow-md">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <router-link :to="isAdminRoute ? '/admin' : '/'" class="flex items-center space-x-2">
          <img :src="logo" alt="logo" class="h-10 w-auto" />
        </router-link>

        <!-- Desktop Menu -->
        <nav class="hidden lg:flex items-center space-x-6">
          <!-- USER MENU -->
          <template v-if="!isAdminRoute">
            <router-link to="/" class="font-semibold text-gray-700 hover:text-blue-600 transition"> Home </router-link>

            <router-link :to="{ name: 'Book' }" class="font-semibold text-gray-700 hover:text-blue-600 transition"> Search Books </router-link>

            <router-link :to="{ name: 'Publisher' }" class="font-semibold text-gray-700 hover:text-blue-600 transition"> Publishers </router-link>

            <router-link :to="{ name: 'BookBorrow' }" class="font-semibold text-gray-700 hover:text-blue-600 transition"> Borrow Books </router-link>
          </template>

          <!-- ADMIN MENU -->
          <template v-else>
            <router-link to="/admin" class="font-semibold text-gray-700 hover:text-blue-600 transition"> Dashboard </router-link>

            <!-- Catalog Dropdown -->
            <div class="relative">
              <button @click="isCatalogOpen = !isCatalogOpen" class="font-semibold text-gray-700 hover:text-blue-600 transition">Catalog Management</button>

              <div v-if="isCatalogOpen" class="absolute mt-2 w-48 bg-white shadow-lg rounded-lg py-2 border">
                <router-link :to="{ name: 'ManageBook' }" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"> Manage Books </router-link>

                <router-link :to="{ name: 'ManagePublisher' }" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"> Manage Publishers </router-link>
              </div>
            </div>

            <!-- User Manage Dropdown -->
            <div class="relative">
              <button @click="isUserManageOpen = !isUserManageOpen" class="font-semibold text-gray-700 hover:text-blue-600 transition">User Management</button>

              <div v-if="isUserManageOpen" class="absolute mt-2 w-48 bg-white shadow-lg rounded-lg py-2 border">
                <router-link :to="{ name: 'ManageReader' }" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"> Readers </router-link>

                <router-link :to="{ name: 'ManageStaff' }" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"> Staff Members </router-link>
              </div>
            </div>

            <router-link to="/admin/borrow" class="font-semibold text-gray-700 hover:text-blue-600 transition"> Borrow Management </router-link>
          </template>

          <!-- AUTH SECTION -->
          <div v-if="!currentUser" class="flex items-center space-x-3">
            <router-link :to="isAdminRoute ? '/admin/login' : '/login'">
              <button class="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition">Login</button>
            </router-link>

            <router-link v-if="!isAdminRoute" to="/register">
              <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Register</button>
            </router-link>
          </div>

          <div v-else class="flex items-center space-x-3">
            <span class="font-medium text-gray-700"> Hello, {{ currentUser.username }} </span>

            <button @click="logout" class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">Logout</button>
          </div>
        </nav>

        <!-- Mobile Button -->
        <button class="lg:hidden text-2xl text-gray-700" @click="isMobileMenuOpen = !isMobileMenuOpen">☰</button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isMobileMenuOpen" class="lg:hidden px-4 pb-4 space-y-2 bg-white shadow-md">
      <router-link to="/" class="block py-2 text-gray-700 font-medium"> Home </router-link>

      <router-link v-if="!currentUser" to="/login" class="block py-2 text-gray-700 font-medium"> Login </router-link>
    </div>
  </header>
</template>
