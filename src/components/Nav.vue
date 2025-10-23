<template>
    <nav class="navbar navbar-expand-lg" id="inicio">
    <div class="container-fluid">
      <a class="name" href="#">Prueba <span class="last">Jr</span></a>
      
      <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div class="navbar-nav">
          <router-link class="nav-link a-menu" aria-current="page" to="/people">Personas</router-link>
          <router-link class="nav-link a-menu" aria-current="page" to="/appointment">Citas</router-link> 
          <a @click="logout()" class="nav-link a-menu cursor-pointer">Cerrar sesion</a>
        </div>
      </div>
    </div>
  </nav>
  </template>

  <script>
  import axios from 'axios';

  export default {
      name: 'Nav',
      data() {
          return {
          }
      },
      methods: {
        //metodo para cerrar sesion
          logout(){
              axios.post('http://localhost:8000/api/logout', {
                headers: {
                  'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
              })
              .then(response => {
                  localStorage.clear();
                  this.$router.push('/login').then(() => {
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
  
  nav {
    background-color: rgb(190, 147, 183);
    padding: 1rem;
    font-family: "Quicksand", sans-serif;
    font-weight: 400;
    font-style: normal;
    font-weight: bold;
    
  }
  .name{
    font-size: 1.2rem;
    color: white;
    text-decoration: none;
    margin-right: 30px;
  }
  
  .a-menu{
    color: white;
    text-decoration: none;
    margin-right: 30px;
    cursor: pointer;
  }
  
  .a-menu:hover{
    text-decoration: underline;
    color:white;
  }
  
  .last{
    color: #93BEA9 ;
  }

  .container-fluid{
    display: flex;
    justify-content: space-between;
  }
  
  
  
  </style>