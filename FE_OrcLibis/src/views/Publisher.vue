<script setup lang="ts">
import HeaderUser from "../components/HeaderUser.vue";
import FooterComp from "../components/Footer.vue";
</script>

<template>
  <HeaderUser />
  <section class="reveal reveal-section">
    <div class="container">
      <div class="reveal__content reveal-content">
        <h1 class="tittle">Publisher</h1>
      </div>
    </div>
  </section>
  <FooterComp />
</template>

<style>
@import "../assets/css/book.css";
</style>
