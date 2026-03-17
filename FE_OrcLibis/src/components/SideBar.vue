<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const logout = () => {
  localStorage.removeItem("user");
  router.push("/login");
};
</script>

<template>
  <aside class="sidebar">
    <!-- Menu -->
    <nav class="sidebar-menu">
      <router-link to="/" class="menu-item" active-class="menu-active">
        <font-awesome-icon icon="compass" />
        <span>Discover</span>
      </router-link>

      <router-link to="/books" class="menu-item" active-class="menu-active">
        <font-awesome-icon icon="book-open" />
        <span>Books</span>
      </router-link>

      <router-link to="/borrow" class="menu-item" active-class="menu-active">
        <font-awesome-icon icon="hand-holding" />
        <span>Borrow Books</span>
      </router-link>

      <router-link to="/publishers" class="menu-item" active-class="menu-active">
        <font-awesome-icon icon="building" />
        <span>Publishers</span>
      </router-link>
    </nav>

    <!-- Logout -->
    <div class="sidebar-footer">
      <button @click="logout" class="logout-btn">
        <font-awesome-icon icon="right-from-bracket" />
        <span>Logout</span>
      </button>
    </div>
  </aside>
</template>

<style>
@import "../assets/css/home.css";
</style>
