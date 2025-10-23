<template>
  
  <div>
    <Nav v-if="showNav"/>
    <router-view/>
  </div>
</template>


<script>

  import Nav from './components/Nav.vue';

  export default {
    components : {
      Nav,
    },
    computed:{
      showNav(){
        return this.$route.path !== '/login'
      }
    }
  }

</script>



<style scoped>


</style>
