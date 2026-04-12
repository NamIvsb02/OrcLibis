<template>
  <div>
    <h2>Thêm NXB</h2>

    <PublisherEditForm :publisher="publisher" @save-changes="save" @cancel-edit="$router.push('/staff/publisher')" />
  </div>
</template>

<script>
import PublisherEditForm from "../components/PublisherEditForm.vue";
import PublisherService from "../services/publisher.service";

export default {
  components: { PublisherEditForm },

  data() {
    return {
      publisher: {
        TenNXB: "",
        DiaChi: "",
        SDT: "",
      },
    };
  },

  methods: {
    save(data) {
      this.$emit("save-changes", data);
    },
  },
};
</script>
