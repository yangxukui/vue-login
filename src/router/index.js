import Vue from 'vue'
import Router from 'vue-router'
import HelloWorld from '@/components/HelloWorld'
import Login from '@/components/Login'
import AppMain from "@/components/AppMain/index.vue"
import AppLib from "@/components/AppLib/index.vue"
import Layout from "@/components/Layout/layout.vue";
import CreateNewLab from "@/components/AppCreateNewLab/index.vue";
import BatchDetailList from "@/components/AppBatchDetail/index.vue";
import LabPlan from "@/components/AppPlanList/index.vue";
import CreatePlan from "@/components/PlanCreateTimeTask/CreatePlan.vue";
import LabSettings from "@/components/LabSettings/index.vue";
import PlanEdit from "@/components/PlanEditPage/PlanEdit.vue"
import PlanListInfo from "@/components/PlanListDetail/PlanListInfo";
import labQAInfo from "@/components/QASetting/SettingPage.vue";

Vue.use(Router)

const router = new Router({
  routes: [
    {
      path: '/login',
      name: 'login',
      component: Login
    },
    {
      path: '/',
      name: 'home',
      component: Layout,
      redirect:"/plan",
      children:[{path:"/plan",meta:{title:"测试计划"},component: LabPlan}]
    },
    {
      path: '/home',
      name: 'home',
      component: Layout,
      redirect:"/home",
      children:[{path:"/home",meta:{title:"首页"},component: AppMain}]
    },
    {
      path: '/home/batchDetail',
      name: 'home',
      component: Layout,
      redirect:"/home",
      children:[{path:"/home/batchDetail",meta:{title:"batchDetailList"},component: BatchDetailList}]
    },
    // {
    //   path: '/',
    //   name: 'myLab',
    //   component: Layout,
    //   children:[{path:"/myLab",meta:{title:"myLabList"},component: AppLib}]
    // },
    {
      path: '/home/makeNewLab',
      name: 'newLab',
      component: Layout,
      children:[{path:"/home/makeNewLab",meta:{title:"首页3"},component: CreateNewLab}]
    },
    {
      path: '/plan/createPlan',
      name: 'timeTask',
      component: Layout,
      children:[{path:"/plan/createPlan",meta:{title:"定时任务"},component: CreatePlan}]
    },
    {
      path: '/home/labSetting',
      name: 'labSetting',
      component: Layout,
      children:[{path:"/home/labSetting",meta:{title:"lab setting"},component: LabSettings}]
    },
    {
      path: '/plan/planEdit',
      name: 'planEdit',
      component: Layout,
      children:[{path:"/plan/planEdit",meta:{title:"plan编辑"},component: PlanEdit}]
    },
    {
      path: '/plan/PlanListInfo',
      name: 'PlanListInfo',
      component: Layout,
      children:[{path:"/plan/PlanListInfo",meta:{title:"plan详情"},component: PlanListInfo}]
    },
    {
      path: '/labQA',
      name: 'labQA',
      component: Layout,
      children:[{path:"/labQA",meta:{title:"lab QA"},component: labQAInfo}]
    },
    {
      path: '/HelloWorld',
      name: 'HelloWorld',
      component: HelloWorld
    }
  ]
});
// 获取原型对象push函数
const originalPush = Router.prototype.push;

// 获取原型对象replace函数
const originalReplace = Router.prototype.replace;

// 修改原型对象中的push函数
Router.prototype.push = function push(location){
  return originalPush.call(this , location).catch(err=>err)
};

// 修改原型对象中的replace函数
Router.prototype.replace = function replace(location){
  return originalReplace.call(this , location).catch(err=>err)
}

// 导航守卫
// 使用 router.beforeEach 注册一个全局前置守卫，判断用户是否登陆
// router.beforeEach((to, from, next) => {
//   if (to.path === '/login') {
//     next();
//   } else {
//     let token = localStorage.getItem('Authorization');
//
//     if (token === null || token === '') {
//       next('/login');
//     } else {
//       next();
//     }
//   }
// });
export default router;
