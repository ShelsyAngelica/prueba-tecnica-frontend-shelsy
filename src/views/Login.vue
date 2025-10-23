<template>
    <section class="container-login">
        
       <div class="div-login">
            <h1 class="title-text-login">Inicia <span class="span-text-login">Sesion</span></h1>

            <form class="form-login" @submit.prevent="login">
                <label for="">Ingrese su correo</label>
                <input type="email" v-model="email">

                <label for="">Ingrese su contraseña</label>
                <input type="password" v-model="password">

                <button class="button-login" type="submit">Ingresar</button>
            </form>

            <a href="" class="a-login">Olvido su contraseña</a>
            <a href="" class="a-login">Registrese</a>
       </div>

    </section>            
</template>

<script>

import axios from 'axios';
import { useRouter } from 'vue-router'

export default {
    name: 'Login',
    data() {
        return {
            email: null,
            password: null
        }
    },
    methods: {
        //metodo para iniciar sesion
        login(){
            axios.post('http://localhost:8000/api/login',{
                email: this.email,
                password: this.password
            })
            .then(response => {
                localStorage.setItem('token', response.data.token)
                this.$router.push('/people').then(() => {
                    window.location.reload()
                })
            })
            .catch(error => {
                console.log(error);
            });
        }
    }
}
</script>

<style scoped>

.container-login{
    background-color: rgb(190, 147, 183);
    min-height: 100vh;
    font-family: "Quicksand", sans-serif;
    display: flex;
    align-items: center;
}

.title-text-login{
    text-align: center;
    color: white;
}

.span-text-login{
    color: #93BEA9;
}

.div-login{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px 16px;
    max-width: 300px;
    margin: 20px auto;
    background: #f5e6f7;
    padding: 20px;
    border-radius: 10px;
}
.div-login form {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px 16px;
}
.div-login form input{
    padding: 6px 10px;
    border: 1px solid #ccc;
    border-radius: 6px;
    height: 25px;
    width: 208px;
}

.button-login{
    background-color: #93BEA9;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 20px;
    width: 100px;
}

.a-login{
    text-decoration: none;
    color: rgb(190, 147, 183);
}

</style>