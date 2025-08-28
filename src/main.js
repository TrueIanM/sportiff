// Main entry point for the Vue 3 application
// Sets up router, Pinia store, global components, FontAwesome icons, and Axios defaults

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { createPinia } from "pinia";
import { Tabs, Tab } from "vue3-tabs-component";
import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import "animate.css";
import axios from "axios";

import {
  faFacebook,
  faInstagram,
  faWhatsapp,
  faPaypal,
  faYoutube,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";
import {
  faPhone,
  faCircleCheck,
  faCircleMinus,
  faCircleXmark,
  faEnvelope,
  faCoins,
  faFutbol,
  faShield,
  faMoneyBillWave,
  faXmark,
  faBars,
} from "@fortawesome/free-solid-svg-icons";

import "./assets/main.css";

// Add all used FontAwesome icons to the library
library.add(
  faFacebook,
  faInstagram,
  faPhone,
  faCircleCheck,
  faCircleMinus,
  faCircleXmark,
  faWhatsapp,
  faEnvelope,
  faCoins,
  faPaypal,
  faFutbol,
  faShield,
  faMoneyBillWave,
  faXmark,
  faBars,
  faYoutube,
  faTiktok
);

// Create Vue application instance
const application = createApp(App);

// Register router and Pinia store
application.use(router);
application.use(createPinia());

// Register global components
application.component("font-awesome-icon", FontAwesomeIcon);
application.component("tabs", Tabs);
application.component("tab", Tab);

// Mount the application
application.mount("#app");

// Set default base URL for Axios
axios.defaults.baseURL = "https://ruirusportiffacademy.com";
