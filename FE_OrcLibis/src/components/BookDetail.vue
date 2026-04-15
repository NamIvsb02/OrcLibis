<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import BookService from "../services/book.service";
import BorrowService from "../services/borrow.service";
import BorrowForm from "../components/BorrowForm.vue";
import erImg from "../assets/image/soldier.jpg";
import img1 from "../assets/image/soldier.jpg";
import img2 from "../assets/image/soldier.jpg";
import img3 from "../assets/image/soldier.jpg";
import img4 from "../assets/image/soldier.jpg";

const router = useRouter();
const route = useRoute();
const emit = defineEmits(["borrow"]);

const user = ref(JSON.parse(localStorage.getItem("user")));

const isStaff = computed(() => {
  return user.value?.role === "staff";
});

const relatedBooks = [
  {
    _id: 1,
    TenSach: "Sách 1",
    TacGia: "Tác giả A",
    nxb_info: { TenNXB: "NXB Trẻ" },
    image: img1,
    rate: 4,
  },
  {
    _id: 2,
    TenSach: "Sách 2",
    TacGia: "Tác giả B",
    nxb_info: { TenNXB: "NXB Kim Đồng" },
    image: img2,
    rate: 5,
  },
  {
    _id: 3,
    TenSach: "Sách 3",
    TacGia: "Tác giả C",
    nxb_info: { TenNXB: "NXB Giáo Dục" },
    image: img3,
    rate: 3,
  },
  {
    _id: 4,
    TenSach: "Sách 4",
    TacGia: "Tác giả D",
    nxb_info: { TenNXB: "NXB Văn Học" },
    image: img4,
    rate: 4,
  },
];

const showBorrowForm = ref(false);

const visitsCount = ref(0);
const target = Math.floor(Math.random() * 50) + 10;

const animateCount = () => {
  const duration = 3500;
  const start = performance.now();

  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);

    visitsCount.value = Math.floor(progress * target);

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  };

  requestAnimationFrame(update);
};

const book = ref({});

const getBook = async () => {
  try {
    const data = await BookService.get(route.params.id);

    book.value = {
      ...data,
      image: data.image ? `http://localhost:3000/api/upload/${data.image}` : erImg,
      rate: data.rate ?? 0,
    };
  } catch (err) {
    console.error(err);
  }
};

const handleEdit = () => {
  // chuyển sang trang edit
  console.log("edit");
};

const handleDelete = async () => {
  if (!confirm("Are you sure?")) return;

  try {
    await BookService.delete(book.value._id);
    alert("Delete success!");

    // quay về list
    router.push("/staff/book");
  } catch (error) {
    console.error(error);
    alert("Delete failed!");
  }
};

onMounted(() => {
  getBook();
  animateCount();
});

const handleBorrow = () => {
  showBorrowForm.value = true;
};

const confirmBorrow = async (payload) => {
  try {
    await BorrowService.create(payload); // gọi API
    alert("Đã gửi yêu cầu mượn sách!");
  } catch (err) {
    console.error(err);
    alert("Lỗi khi mượn sách!");
  }
};

const handleAddCart = () => {
  console.log("Thêm vào giỏ:");
};
</script>

<template>
  <div>
    <BorrowForm v-if="showBorrowForm && book._id" :book="book" @close="showBorrowForm = false" @confirm="confirmBorrow" />

    <!-- BOOK DETAIL -->
    <div v-if="book._id" class="book-detail">
      <div class="book-image_detail">
        <img :src="book.image" alt="book" />
      </div>

      <div class="book-info">
        <h2 class="title">{{ book.TenSach }}</h2>

        <div class="meta">
          <p><font-awesome-icon icon="user" /> Author: {{ book.TacGia }}</p>
          <p><font-awesome-icon icon="user" /> Publisher: {{ book.nxb_info?.TenNXB }}</p>
          <p><font-awesome-icon icon="book" /> Còn: {{ book.SoQuyen }}</p>
          <p><font-awesome-icon icon="eye" /> People are viewing this right now: {{ visitsCount }}</p>
          <p>Publication year: {{ book.NamXuatBan }}</p>
        </div>

        <div class="rating">
          <font-awesome-icon icon="star" class="star" />
          {{ book.rate || 0 }} / 5
        </div>

        <div class="actions">
          <template v-if="!isStaff">
            <button class="btn" @click="handleBorrow">
              <font-awesome-icon icon="book-open" />
              Mượn
            </button>

            <button class="btn" @click="handleAddCart">
              <font-awesome-icon icon="cart-shopping" />
              Thêm vào giỏ hàng
            </button>
          </template>

          <!-- STAFF -->
          <template v-else>
            <button class="btn" @click="handleEdit">
              <font-awesome-icon icon="pen" />
              Chỉnh sửa
            </button>

            <button class="btn" @click="handleDelete">
              <font-awesome-icon icon="trash" />
              Xóa
            </button>
          </template>
        </div>
      </div>
    </div>

    <!-- REVIEW -->
    <div class="review-section">
      <div class="review-tabs">
        <button class="tab">Reviews</button>
      </div>

      <div class="review-box">
        <h3 class="review-title">Customer Reviews</h3>

        <div class="review-summary">
          <div class="summary-left">
            <div class="stars">
              <font-awesome-icon v-for="n in 5" :key="n" icon="star" />
            </div>
            <p>4.33 out of 5</p>
            <span>Based on 3 reviews</span>
          </div>

          <div class="summary-middle">
            <div v-for="i in 5" :key="i" class="progress-row">
              <span>{{ 6 - i }} ★</span>
              <div class="bar">
                <div class="fill" :style="{ width: (6 - i) * 10 + '%' }"></div>
              </div>
            </div>
          </div>

          <div class="summary-right">
            <button class="btn-review">Write a review</button>
          </div>
        </div>

        <div class="review-list">
          <div class="review-item">
            <div class="review-header">
              <div class="stars">
                <font-awesome-icon v-for="n in 5" :key="n" icon="star" />
              </div>
              <span class="date">01/14/2023</span>
            </div>

            <div class="review-user">Jonny</div>
            <div class="review-title-item">Good Book</div>
            <p class="review-content">Thit meo rat ngon!</p>
          </div>

          <div class="review-item">
            <div class="review-header">
              <div class="stars">
                <font-awesome-icon v-for="n in 5" :key="n" icon="star" />
              </div>
              <span class="date">10/28/2027</span>
            </div>

            <div class="review-user">Lệ Phi Vũ</div>
            <div class="review-title-item">Very nice</div>
            <p class="review-content">Tôi thích cuốn này lắm, nó khiến tôi nhận ra cuộc đời này tươi đẹp thế nào!!!</p>
          </div>
        </div>
      </div>
    </div>

    <!-- RELATED -->
    <div class="related-section">
      <h2 class="related-title">You may also like</h2>

      <div class="related-list">
        <div v-for="item in relatedBooks" :key="item._id" class="book-card">
          <div class="book-image-box">
            <img :src="item.image" class="book-image" />

            <div class="book-actions">
              <button class="action-btn" @click.stop>
                <font-awesome-icon icon="link" />
              </button>
              <button class="action-btn" @click.stop>
                <font-awesome-icon icon="magnifying-glass" />
              </button>
              <button class="action-btn" @click.stop>
                <font-awesome-icon icon="cart-shopping" />
              </button>
              <button class="action-btn" @click.stop>
                <font-awesome-icon icon="heart" />
              </button>
            </div>
          </div>

          <div class="book-title-box">
            <h3 class="book-title">{{ item.TenSach }}</h3>

            <p class="book-price">{{ item.TacGia }} • {{ item.nxb_info?.TenNXB }}</p>

            <div class="book-rating">
              <font-awesome-icon v-for="n in 5" :key="n" :icon="n <= item.rate ? ['fas', 'star'] : ['far', 'star']" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
@import "../assets/css/book.css";
</style>
