<script setup>
import HeaderUser from "../components/HeaderUser.vue";
import FooterComp from "../components/Footer.vue";
import { ref, onMounted } from "vue";

const bookBorrows = ref([]);

onMounted(() => {
  bookBorrows.value = JSON.parse(localStorage.getItem("BookBorrowList") || "[]");
});
</script>

<template>
  <HeaderUser />
  <div class="borrow-list">
    <h2>Sách đã mượn</h2>
    <div v-if="bookBorrows.length">
      <div v-for="book in bookBorrows" :key="book._id" class="borrow-item">
        <img :src="book.image" alt="" />
        <div>
          <p>{{ book.TenSach }}</p>
          <p>{{ book.TacGia }} • {{ book.nxb_info?.TenNXB }}</p>
        </div>
      </div>
    </div>
    <p v-else>Chưa mượn sách nào</p>
  </div>
  <FooterComp />
</template>
