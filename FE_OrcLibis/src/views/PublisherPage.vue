<template>
  <HeaderAdmin />
  <section class="reveal reveal-section">
    <div class="container">
      <div class="reveal__content reveal-content">
        <h1 class="tittle">Publisher</h1>
      </div>
    </div>
  </section>
  <div class="publisher-wrapper">
    <div class="publisher-card">
      <!-- LEFT -->
      <div class="publisher-left">
        <div class="publisher-header">
          <h4 class="title">Danh sách NXB</h4>
          <button class="btn-add" @click="showAddForm = true">+ Thêm</button>
        </div>

        <PublisherList :publishers="publishers" @select-publisher="selected = $event" />
      </div>

      <!-- RIGHT -->
      <div class="publisher-right">
        <div v-if="showAddForm">
          <PublisherEditForm :publisher="newPublisher" @save-changes="handleSave" @cancel-edit="handleCancel" />
        </div>

        <div v-else-if="selected">
          <PublisherDetails :publisher="selected" @save="updatePublisher" @delete="deletePublisher" />
        </div>

        <div v-else class="empty-state">
          <p>👉 Chọn một NXB để xem chi tiết</p>
        </div>
      </div>
    </div>
  </div>
  <FooterComp />
</template>

<style>
@import "../assets/css/book.css";
@import "../assets/css/publisher.css";
</style>

<script>
import HeaderAdmin from "../components/HeaderAdmin.vue";
import FooterComp from "../components/Footer.vue";
import PublisherList from "../components/PublisherList.vue";
import PublisherDetails from "../components/PublisherDetails.vue";
import PublisherEditForm from "../components/PublisherEditForm.vue";
import PublisherService from "../services/publisher.service";

export default {
  components: { PublisherList, PublisherDetails, HeaderAdmin, FooterComp, PublisherEditForm },

  data() {
    return {
      publishers: [],
      selected: null,
      showAddForm: false,
      newPublisher: {
        TenNXB: "",
        DiaChi: "",
        SDT: "",
      },
    };
  },

  async mounted() {
    this.publishers = await PublisherService.getAll();
  },

  methods: {
    async updatePublisher(data) {
      await PublisherService.update(data._id, data);

      const index = this.publishers.findIndex((p) => p._id === data._id);
      if (index !== -1) {
        this.publishers[index] = data;
      }

      this.publishers = [...this.publishers]; // trigger reactivity
      this.selected = data;
    },

    async createPublisher(data) {
      await PublisherService.create(data);

      alert("Thêm thành công!");

      this.showAddForm = false;

      this.newPublisher = {
        TenNXB: "",
        DiaChi: "",
        SDT: "",
      };

      this.selected = null;

      this.publishers = await PublisherService.getAll();
    },
    async handleSave(data) {
      if (this.showAddForm) {
        await this.createPublisher(data);
      } else {
        await this.updatePublisher(data);
      }
    },

    handleCancel() {
      this.showAddForm = false;
      this.selected = null;
    },

    async deletePublisher(id) {
      await PublisherService.delete(id);

      // xóa khỏi list (cách nhanh)
      this.publishers = this.publishers.filter((p) => p._id !== id);

      // reset UI
      this.selected = null;
    },
  },
};
</script>
