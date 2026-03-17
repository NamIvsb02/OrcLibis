<template>
  <!-- HEADER TOP -->
  <section class="header__top">
    <div class="container">
      <div class="header__top-left">
        <a href="mailto:thanhnamvo1230@gmail.com">
          <font-awesome-icon icon="envelope" />
          <span>thanhnamvo1230@gmail.com</span>
        </a>

        <a href="#"> <font-awesome-icon icon="phone" /> <span>0123456789</span> </a>
      </div>

      <div class="header__top-right">
        <a href="#">
          <font-awesome-icon :icon="['fab', 'twitter']" />
        </a>

        <a href="#">
          <font-awesome-icon :icon="['fab', 'facebook']" />
        </a>

        <a href="#">
          <font-awesome-icon :icon="['fab', 'youtube']" />
        </a>
      </div>
    </div>
  </section>

  <!-- HEADER -->
  <header class="header headerUser">
    <div class="container">
      <a href="#" class="header__logo">
        <img class="header__logo-img" src="@/assets/image/logo.png" />
      </a>

      <div class="header__search">
        <input v-model="search" class="search__bar" type="text" placeholder="Search" />
        <button class="search__button" @click="handleSearch">
          <font-awesome-icon icon="magnifying-glass" class="text-white" />
        </button>
      </div>

      <div class="header__action">
        <!-- USER PROFILE -->
        <div class="user-profile">
          <div class="user_padding">
            <div class="avatar">
              <img v-if="isLogin" :src="avatar" alt="avatar" />
              <font-awesome-icon v-else icon="user" class="text-white" />
            </div>

            <span class="username">Admin</span>
            <font-awesome-icon icon="chevron-down" class="arrow-down text-white" :class="{ rotate: showMenu }" @click="toggleMenu" />
          </div>
          <!-- DROPDOWN -->
          <transition name="dropdown">
            <div v-if="showMenu" class="user-dropdown">
              <!-- LOGIN -->
              <button v-if="!isLogin" class="dropdown-item" @click="goLogin">
                <font-awesome-icon icon="right-to-bracket" />
                Login
              </button>

              <!-- LOGOUT -->
              <button v-else class="dropdown-item" @click="logout">
                <font-awesome-icon icon="right-from-bracket" />
                Logout
              </button>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </header>
</template>

<style>
@import "@/assets/css/home.css";
</style>

<script>
import avatarImg from "../assets/image/soldier.jpg";
export default {
  name: "HeaderAdmin",

  data() {
    return {
      search: "",
      avatar: avatarImg,
      isLogin: false,
      showMenu: false,
    };
  },

  mounted() {
    const staff = localStorage.getItem("token");

    if (staff) {
      this.isLogin = true;
    }
  },

  methods: {
    handleSearch() {
      console.log("Search:", this.search);
    },

    logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("staff");
      location.reload();
      // this.$router.push("/login");
    },

    toggleMenu() {
      this.showMenu = !this.showMenu;
    },

    goLogin() {
      this.$router.push("/staff/login");
    },
  },
};
</script>
