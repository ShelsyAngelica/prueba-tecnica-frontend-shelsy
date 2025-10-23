import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import axios from 'axios'

//Permite tener una URL base para las peticiones a la API
axios.defaults.baseURL = 'http://127.0.0.1:8000/api'
//Permite agregar el token de autenticacion a las peticiones a la API
axios.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('token')}`

const app = createApp(App)
app.use(router)
app.mount('#app')