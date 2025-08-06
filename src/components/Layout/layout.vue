<template>
  <div>
    <app-header class="header"/>
    <app-navbar class="navbar">
    </app-navbar>
    <router-view class="main"/>

  </div>

</template>

<script>
import AppHeader from "../AppHeader";
import AppMain from "../AppMain";
import AppNavbar from "../AppNavbar";
export default {
  name:'layout',
  components: {
    AppHeader,
    AppNavbar,
    AppMain,
  },
  created() {
  }
};
</script>

<style>
.header {

  line-height: 50px;
  /*background-color: cornflowerblue;*/
  padding: 0px;
  top: 0px;
  left: 200px;
  position: fixed;
  width: calc(100% - 200px);
  text-align: center;
}

.navbar {
  position: fixed;
  width: 200px;
  left: 0px;
  top: 0px;
  height: 100%;
  /*background-color: rgb(192, 192, 192);*/
  background-color:cornflowerblue;
  /*background: #000;*/

}
.main {
  position: relative;
  top: 20px;
  left: 200px;
  padding: 10px;
  width: calc(100% - 200px);
  height: 100%;
  margin-top: 70px;
}
</style>
