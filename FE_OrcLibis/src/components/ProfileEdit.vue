<template>
  <div class="profile-edit">
    <h3>Chỉnh sửa thông tin</h3>

    <form @submit.prevent="submit">
      <div class="profile-edit__group profile-edit__avatar-group">
        <img class="profile-edit__avatar-preview" :src="avatarPreview" alt="Ảnh đại diện" />
        <input ref="avatarInput" type="file" accept="image/jpeg,image/png" style="display: none" @change="handleAvatarChange" />
        <button type="button" class="profile-edit__btn" @click="$refs.avatarInput.click()">Đổi ảnh đại diện</button>
      </div>

      <div class="profile-edit__group">
        <input class="profile-edit__input" v-model="localForm.HoTen" placeholder="Họ tên" />
      </div>

      <div class="profile-edit__group">
        <input class="profile-edit__input" v-model="localForm.Email" placeholder="Email" />
      </div>

      <div class="profile-edit__group">
        <input class="profile-edit__input" v-model="localForm.DiaChi" placeholder="Địa chỉ" />
      </div>

      <div class="profile-edit__group">
        <input class="profile-edit__input" v-model="localForm.SoDienThoai" placeholder="SĐT" />
      </div>

      <button type="submit" class="profile-edit__btn">Lưu</button>
    </form>
  </div>
</template>

<script>
import ReaderService from "../services/reader.service";
import defaultAvatar from "../assets/image/avt.jpg";

export default {
  props: ["form"],

  data() {
    return {
      localForm: {},
      isSubmitting: false,
      isUploadingAvatar: false,
    };
  },

  computed: {
    avatarPreview() {
      if (!this.localForm.Avatar) return defaultAvatar;
      return `http://localhost:3000/api/upload/${this.localForm.Avatar}`;
    },
  },

  watch: {
    form: {
      immediate: true,
      handler(val) {
        this.localForm = { ...val };
      },
    },
  },

  methods: {
    async handleAvatarChange(e) {
      const file = e.target.files[0];
      if (!file) return;

      if (!["image/jpeg", "image/png"].includes(file.type)) {
        alert("Chỉ chấp nhận ảnh JPG hoặc PNG");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("Ảnh không được vượt quá 5MB");
        return;
      }

      this.isUploadingAvatar = true;
      try {
        const formData = new FormData();
        formData.append("avatar", file);
        const result = await ReaderService.uploadAvatar(formData);
        this.localForm.Avatar = result.filename;
      } catch (error) {
        alert("Tải ảnh lên thất bại");
      } finally {
        this.isUploadingAvatar = false;
      }
    },

    submit(e) {
      if (e) e.preventDefault();

      if (this.isSubmitting) return;

      this.isSubmitting = true;

      console.log("SUBMIT 1 LẦN:", this.localForm);

      this.$emit("submit", this.localForm);

      setTimeout(() => {
        this.isSubmitting = false;
      }, 500);
    },
  },
};
</script>
