<template>
  <div class="header-back" >
    <a href="#">
      <img src="@/assets/logo.png" class="logo" alt="" />
      <span class="company">接口自动化管理系统</span>
    </a>

    <el-dropdown trigger="click" @command="handleCommand">
      <span class="el-dropdown">下拉菜单<i class="el-icon-arrow-down el-icon--right"></i>
      </span>
      <el-dropdown-menu slot="dropdown">
        <el-dropdown-item icon="el-icon-userName" command="a">{{getUserName()}}</el-dropdown-item>
        <el-dropdown-item icon="el-icon-exit"  command="b">退出</el-dropdown-item>
        <!-- <el-dropdown-item icon="el-icon-circle-plus-outline">螺蛳粉</el-dropdown-item>
        <el-dropdown-item icon="el-icon-check">双皮奶</el-dropdown-item>
        <el-dropdown-item icon="el-icon-circle-check">蚵仔煎</el-dropdown-item> -->
      </el-dropdown-menu>
    </el-dropdown>
<!--    <div>-->
<!--      <el-row>-->
<!--        <el-col :span="24"><div class="grid-content bg-purple-dark">123</div></el-col>-->
<!--      </el-row>-->
<!--    </div>-->
  </div>

</template>

<script>
export default {
  methods: {
    handleCommand(command) {
      console.log('click on item:'+command);
      if(command === 'b'){
        let _this = this;
        _this.$router.push('/login');
      }
    },
    getUserName() {
      //return this.$route.params.userName
      console.log(localStorage.getItem('userName'));
      return localStorage.getItem('userName')
    },
    data(){
      return{
        loginUserName: this.$route.params.userName
      }
    }
  }
};
</script>

<style scoped>
.logo{
  width: 30px;
  height: 30px;
}
.company{
  color:white;
  position: absolute;
}
/* 下拉菜单展示效果 */
.el-dropdown{
  float: right;
  margin-right: 40px;
  cursor: pointer;
  color: white;
}
.header-back{
  background-color: cornflowerblue;
}

</style>
