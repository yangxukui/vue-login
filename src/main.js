// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'
import router from './router'
import axios from 'axios'
import VueResource from 'vue-resource'
import "vue-easytable/libs/theme-default/index.css";
import 'element-ui/lib/theme-chalk/index.css';
import VueEasytable from "vue-easytable";
import {Button} from "element-ui";
import ElementUI from 'element-ui'

Vue.use(ElementUI)
Vue.use(VueEasytable);
Vue.use(VueResource)
Vue.use(Button)
Vue.prototype.$axios = axios;

Vue.config.productionTip = false

/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  components: { App },
  template: '<App/>',
  filters:{
    filterValue(value){
      if(!value){
        return
      }else{
        if(value.length>16){
          var target=value.substr(0,16)+'....'
        }else{
          target=value
        }
        return target;
      }
    }
  }
})
