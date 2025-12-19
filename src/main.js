import { createApp } from 'vue'
import App from './App.vue'

import router from './router';

import './assets/theme.css';
import './assets/main.css';

import axios from 'axios';

axios.defaults.baseURL = "http://itsuphan.net"
axios.defaults.withCredentials = true;

createApp(App).use(router).mount('#app')
