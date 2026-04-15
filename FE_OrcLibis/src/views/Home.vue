<template>
  <!-- HEADER -->
  <HeaderUser />
  <div class="headerUser">
    <!-- MAIN -->
    <main class="main">
      <!-- SLIDER -->
      <section class="slider">
        <img class="slider-img" src="../assets/image/chat.png" />

        <div class="slider__dra">
          <div class="slider__content">
            <h4 class="tittle">Chúng tôi chuyên về tri thức</h4>
            <h3 class="slider__content-slo">Chia sẻ sách & Truyền cảm hứng</h3>
          </div>

          <button class="button">Bắt đầu ngay</button>
        </div>
      </section>

      <!-- SUCCESS -->
      <section class="success">
        <div class="container">
          <div class="success__tittle-box">
            <h2 class="tittle success__tittle">Nhà xuất bản nổi bật trong tháng</h2>
          </div>

          <div class="success-list">
            <div class="success__card" v-for="publisher in publishers" :key="publisher.name">
              <img :src="publisher.img" class="card-img" />

              <div class="card-content">
                <h5 class="card-name">{{ publisher.name }}</h5>
                <p class="card-sub">{{ publisher.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- REVEAL -->
      <section class="reveal_home">
        <div class="container">
          <div class="reveal__content">
            <h1 class="tittle">Chúng tôi yêu sách</h1>
            <p class="reveal__sub">Nơi dành cho mọi độc giả</p>
            <p class="reveal__desc">Cuốn sách yêu thích tiếp theo của bạn đang chờ bạn.</p>
            <button class="button reveal__button">Khám phá sách</button>
          </div>
        </div>
      </section>

      <!-- CAREPACK -->
      <section class="carepack">
        <div class="container">
          <div class="carepack__item" v-for="pack in packs" :key="pack.title">
            <div class="carepack__card">
              <div class="carepack__content">
                <h3 class="tittle carepack-tittle">{{ pack.title }}</h3>

                <ul class="carepack__list">
                  <li class="carepack__content-item" v-for="item in pack.items" :key="item">
                    {{ item }}
                  </li>
                </ul>

                <h3 class="carepack__cost">{{ pack.price }}</h3>
              </div>
            </div>

            <div class="carepack__circle">
              <div class="circle__avt">
                <img :src="pack.img" class="circle__img" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section class="faq">
        <div class="container">
          <div class="faq__content">
            <h1 class="faq__tittle">Câu hỏi thường gặp</h1>

            <ul class="faq__list">
              <li class="faq__item" v-for="(faq, index) in faqs" :key="faq.q">
                <p class="faqqus" @click="toggleFaq(index)">
                  {{ faq.q }}
                </p>

                <span class="faqans" v-show="faq.open">
                  {{ faq.a }}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  </div>
  <FooterComp />
</template>

<script>
import HeaderUser from "@/components/HeaderUser.vue";
import FooterComp from "@/components/Footer.vue";

export default {
  name: "HomePage",

  components: {
    HeaderUser,
    FooterComp,
  },

  data() {
    return {
      search: "",

      publishers: [
        {
          name: "Jensen Ackles",
          img: new URL("../assets/image/soldier.jpg", import.meta.url).href,
          desc: "Một trong những nhà xuất bản lớn nhất thế giới, nổi tiếng với sách bán chạy.",
        },
        {
          name: "Antony Starr",
          img: new URL("../assets/image/antony.jpg", import.meta.url).href,
          desc: "Nổi tiếng với các tác phẩm đạt giải thưởng và bán chạy toàn cầu.",
        },
        {
          name: "J.K Rowling",
          img: new URL("../assets/image/rowling.jpg", import.meta.url).href,
          desc: "Nhà xuất bản hàng đầu cung cấp sách chất lượng cao nhiều thể loại.",
        },
      ],

      packs: [
        {
          title: "Atomic Habits",
          price: "Sách mới",
          img: new URL("../assets/image/phonghy.jpg", import.meta.url).href,
          items: ["Tác giả: James Clear", "Thể loại: Fantasy", "Đánh giá: 5 / 5", "Số trang: 320"],
        },
        {
          title: "The Psychology of Money",
          price: "Sách phổ biến",
          img: new URL("../assets/image/psychomonney.jpg", import.meta.url).href,
          items: ["Tác giả: Morgan Housel", "Thể loại: Finance", "Đánh giá: 4 / 5", "Số trang: 256"],
        },
        {
          title: "Mộ Lan Chi Ảnh",
          price: "Đề xuất",
          img: new URL("../assets/image/pntt3.jpg", import.meta.url).href,
          items: ["Tác giả: Robert C. Martin", "Thể loại: Cultivation", "Đánh giá: 4 / 5", "Số trang: 464"],
        },
      ],

      faqs: [
        {
          q: "Làm thế nào để mượn sách?",
          a: "Bạn có thể duyệt sách và gửi yêu cầu mượn.",
          open: false,
        },
        {
          q: "Tôi có thể giữ sách bao lâu?",
          a: "Thông thường là 2 tuần.",
          open: false,
        },
        {
          q: "Tôi có thể đặt trước sách không?",
          a: "Có, bạn sẽ được thông báo khi sách có sẵn.",
          open: false,
        },
        {
          q: "Nếu trả sách trễ thì sao?",
          a: "Có thể bị phạt một khoản phí nhỏ.",
          open: false,
        },
      ],
    };
  },

  methods: {
    handleSearch() {
      console.log("Search:", this.search);
    },

    toggleFaq(index) {
      this.faqs[index].open = !this.faqs[index].open;
    },
  },
};
</script>

<style>
@import "../assets/css/home.css";
</style>
