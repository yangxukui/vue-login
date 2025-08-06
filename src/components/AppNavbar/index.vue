<template>
  <div class="navbar" @touchmove.prevent.stop>
    <el-menu
      :router="true"
      :default-active="'/'+$route.path.split('/')[1]"
      class="el-menu-vertical-demo"
      background-color=cornflowerblue
      text-color="#fff"
      active-text-color="#ffd04b"

    >
      <el-menu-item index="/plan">
        <i class="el-icon-share"></i>
        <span slot="title">测试计划</span>
      </el-menu-item>
      <el-menu-item index="/home">
        <i class="el-icon-menu"></i>
        <span slot="title">实验室列表</span>
      </el-menu-item>
<!--      <el-menu-item index="/myLab">-->
<!--        <i class="el-icon-s-platform"></i>-->
<!--        <span slot="title">我的实验室</span>-->
<!--      </el-menu-item>-->
<!--      <el-menu-item index="/makeNewLab">-->
<!--        <i class="el-icon-apple"></i>-->
<!--        <span slot="title">创建新实验室</span>-->
<!--      </el-menu-item>-->
      <el-menu-item index="/labQA">
        <i class="el-icon-cloudy-and-sunny"></i>
        <span slot="title">实验室Q&A</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script>
export default {
  created() {
    this.stopScroll()
  },
  data () {
    return {
      msg:this.$route.path
    }
  },
  //禁止滚动
  stopScroll(){
    var mo=function(e){e.preventDefault();};
    document.body.style.overflow='hidden';
    document.addEventListener("touchmove",mo,false);//禁止页面滑动
  }
};
</script>

<style>

</style>
