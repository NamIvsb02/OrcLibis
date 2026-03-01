import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./assets/css/index.css";
// Import core
import { library } from "@fortawesome/fontawesome-svg-core";

// Import icon muốn dùng
import { faUser, faLock, faBook } from "@fortawesome/free-solid-svg-icons";

// Import component Vue
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

// Thêm icon vào library
library.add(faUser, faLock, faBook);

const app = createApp(App);

app.use(router);
// Đăng ký component global
app.component("font-awesome-icon", FontAwesomeIcon);

app.mount("#app");
