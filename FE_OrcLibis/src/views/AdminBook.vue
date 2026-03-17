<script setup>
import HeaderAdmin from "../components/HeaderAdmin.vue";
import FooterComp from "../components/Footer.vue";
import AdminBookList from "../components/AdminBookList.vue";
</script>

<template>
  <HeaderAdmin />
  <div class="m-auto" style="max-width: 1200px">
    <AdminBookList />
  </div>
  <FooterComp />
</template>
