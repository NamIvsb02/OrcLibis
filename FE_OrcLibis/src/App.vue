<style>
@import "@/assets/css/index.css";
</style>

<template>
  <div style="background-color: #f5f7fa">
    <router-view class="mt-3" v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<script></script>
