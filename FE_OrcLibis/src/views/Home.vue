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
            <h4 class="tittle">We specialize in Knowledge</h4>
            <h3 class="slider__content-slo">Sharing Books & Inspiring Minds</h3>
          </div>

          <button class="button">Let's start</button>
        </div>
      </section>

      <!-- SUCCESS -->
      <section class="success">
        <div class="container">
          <div class="success__tittle-box">
            <h2 class="tittle success__tittle">Featured Publishers of the Month</h2>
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
            <h1 class="tittle">We Love Books</h1>
            <p class="reveal__sub">A Place For Every Reader</p>
            <p class="reveal__desc">Your next favorite book is waiting for you.</p>
            <button class="button reveal__button">Explore Books</button>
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
            <h1 class="faq__tittle">Frequently Asked Questions</h1>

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
    <!-- FOOTER -->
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
          desc: "One of the world’s largest publishers, known for best-selling fiction and non-fiction.",
        },
        {
          name: "Antony Starr",
          img: new URL("../assets/image/antony.jpg", import.meta.url).href,
          desc: "Famous for publishing award-winning literature and global bestsellers.",
        },
        {
          name: "J.K Rowling",
          img: new URL("../assets/image/rowling.jpg", import.meta.url).href,
          desc: "A leading publisher delivering high-quality books across many genres.",
        },
      ],

      packs: [
        {
          title: "Atomic Habits",
          price: "New Arrival",
          img: new URL("../assets/image/bg.png", import.meta.url).href,
          items: ["Author: James Clear", "Category: Self Development", "Rating: 4.8 / 5", "Pages: 320"],
        },
        {
          title: "The Psychology of Money",
          price: "Popular Book",
          img: new URL("../assets/image/bg.png", import.meta.url).href,
          items: ["Author: Morgan Housel", "Category: Finance", "Rating: 4.7 / 5", "Pages: 256"],
        },
        {
          title: "Clean Code",
          price: "Recommended",
          img: new URL("../assets/image/bg.png", import.meta.url).href,
          items: ["Author: Robert C. Martin", "Category: Programming", "Rating: 4.9 / 5", "Pages: 464"],
        },
      ],

      faqs: [
        {
          q: "How can I borrow a book from the library?",
          a: "You can browse books and request to borrow them.",
          open: false,
        },
        {
          q: "How long can I keep a borrowed book?",
          a: "Most books can be borrowed for 2 weeks.",
          open: false,
        },
        {
          q: "Can I reserve a book?",
          a: "Yes, you will be notified when it becomes available.",
          open: false,
        },
        {
          q: "What happens if I return a book late?",
          a: "Late returns may result in a small fine.",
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
