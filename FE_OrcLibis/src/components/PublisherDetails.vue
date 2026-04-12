<template>
  <div class="publisher-details">
    <!-- HEADER -->
    <div class="details-header">
      <h3 class="title">Chi tiết NXB</h3>
    </div>

    <!-- CARD INFO -->
    <div class="details-card">
      <h2 class="title">{{ publisher.TenNXB }}</h2>
      <div class="publisher-id">ID: {{ publisher._id }}</div>
    </div>

    <!-- ADDRESS -->
    <div class="details-box">
      <h4>ĐỊA CHỈ LIÊN HỆ</h4>
      <h2 v-if="!isEditing">{{ publisher.TenNXB }}</h2>
      <input v-else v-model="editablePublisher.TenNXB" class="form-control" />
    </div>

    <!-- PHONE -->
    <div class="details-box">
      <h4>SỐ ĐIỆN THOẠI</h4>
      <p v-if="!isEditing">{{ publisher.SDT }}</p>
      <input v-else v-model="editablePublisher.SDT" class="form-control" />
    </div>

    <div class="details-actions">
      <button v-if="!isEditing" class="btn" @click="startEdit">Sửa</button>

      <template v-else>
        <button class="btn btn-primary" @click="saveEdit">Lưu</button>
        <button class="btn btn-secondary" @click="cancelEdit">Hủy</button>
      </template>

      <button class="btn btn-delete">🗑 Xóa</button>
    </div>
  </div>
</template>

<script>
export default {
  props: ["publisher"],

  data() {
    return {
      isEditing: false,
      editablePublisher: {},
    };
  },

  methods: {
    startEdit() {
      this.isEditing = true;
      this.editablePublisher = { ...this.publisher }; // clone tránh sửa trực tiếp
    },

    saveEdit() {
      this.$emit("save", this.editablePublisher);
      this.isEditing = false;
    },

    cancelEdit() {
      this.isEditing = false;
    },
  },
};
</script>

<style scoped>
@import "../assets/css/publisher.css";
@import "../assets/css/book.css";
</style>
