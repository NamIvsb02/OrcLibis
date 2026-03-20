<script setup>
import { ref, computed } from "vue";
import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";
import { getUserData } from "../utils/auth.utils";

// Lấy book từ props
const { book } = defineProps({
  book: { type: Object, required: true },
});

const emit = defineEmits(["close", "confirm"]);

const currentUser = getUserData();

// Ngày mượn
const borrowData = ref({
  NgayMuon: new Date().toISOString().slice(0, 10),
});

// Số ngày mượn
const borrowDuration = ref(7);

// Schema validation
const schema = yup.object({
  borrowDuration: yup.number().required("Vui lòng nhập số ngày mượn").min(1, "Mượn ít nhất 1 ngày").max(30, "Mượn nhiều nhất 30 ngày").integer("Phải là số nguyên"),
});

// Tính ngày trả
const calculatedReturnDate = computed(() => {
  if (!borrowDuration.value) return "...";
  const date = new Date(borrowData.value.NgayMuon);
  date.setDate(date.getDate() + parseInt(borrowDuration.value));
  return date.toLocaleDateString("vi-VN");
});

// Submit form
const submitBorrow = (values) => {
  if (!book) return; // phòng trường hợp chưa load

  const muonDate = new Date();

  const payload = {
    MaSach: book._id,
    MaDocGia: currentUser._id,
    NgayMuon: muonDate,
    SoNgayMuon: values.borrowDuration,
    TrangThai: "Đang mượn",
  };

  emit("confirm", payload);
  emit("close");
};
</script>

<template>
  <div class="borrow-form-backdrop">
    <div class="borrow-form-content">
      <h3>Mượn sách: {{ book.TenSach }}</h3>

      <Form @submit="submitBorrow" :validation-schema="schema">
        <div class="form-group">
          <label>Ngày mượn</label>
          <Field name="NgayMuon" type="date" class="form-control" v-model="borrowData.NgayMuon" readonly />
        </div>

        <div class="form-group">
          <label>Số ngày mượn</label>
          <Field name="borrowDuration" type="number" class="form-control" v-model="borrowDuration" />
          <ErrorMessage name="borrowDuration" class="text-danger mt-1" />
          <div class="text-success mt-1">Hạn trả: {{ calculatedReturnDate }}</div>
        </div>

        <div class="form-actions">
          <button type="button" class="btn btn-light" @click="$emit('close')">Hủy</button>
          <button type="submit" class="btn btn-primary">Xác nhận</button>
        </div>
      </Form>
    </div>
  </div>
</template>

<style>
@import "../assets/css/book.css";
</style>
