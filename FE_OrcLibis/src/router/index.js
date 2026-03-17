import { createWebHistory, createRouter } from "vue-router";
import Home from "@/views/Home.vue";

// Template role
const readerMeta = {
  role: "reader",
  requiresAuth: true,
};

const staffMeta = {
  role: "staff",
  requiresAuth: true,
};

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
    meta: { title: "Home" },
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/Login.vue"),
    meta: { title: "Login" },
  },
  {
    path: "/staff/login",
    name: "StaffLogin",
    component: () => import("@/views/StaffLogin.vue"),
    meta: { title: "Staff Login" },
  },
  {
    path: "/register",
    name: "Register",
    component: () => import("@/views/Register.vue"),
    meta: { title: "Register" },
  },
  {
    path: "/borrow",
    name: "Borrow",
    component: () => import("@/views/Borrow.vue"),
    meta: { title: "Borrow" },
  },
  {
    path: "/book",
    name: "Book",
    component: () => import("@/views/Book.vue"),
    meta: { title: "Book" },
  },
  {
    path: "/publisher",
    name: "Publisher",
    component: () => import("@/views/Publisher.vue"),
    meta: { title: "Publisher" },
  },
  {
    path: "/staff/home",
    name: "AdminHome",
    component: () => import("@/views/AdminHome.vue"),
    meta: { title: "Welcome back doctor" },
  },

  {
    path: "/:pathMatch(.*)*",
    component: () => import("../views/NotFound.vue"),
    meta: { title: "Not found" },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// ROUTER GUARD
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || "Website";

  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;

  // Nếu route cần đăng nhập mà chưa login
  if (to.meta.requiresAuth && !user) {
    alert("Vui lòng đăng nhập!");
    const isStaffRoute = to.path.startsWith("/staff");
    return next({ name: isStaffRoute ? "StaffLogin" : "Login" });
  }

  // Nếu đã login mà cố vào login/register
  if (user && (to.path === "/login" || to.path === "/staff/login" || to.path === "/register")) {
    if (user.role === "staff") {
      return next("/");
    }
    return next("/");
  }

  // Nếu route có role mà role không đúng
  if (to.meta.role) {
    if (!user || user.role !== to.meta.role) {
      alert("Bạn không có quyền truy cập!");
      return next("/");
    }
  }

  next();
});

export default router;
