<template>
  <div>
    <!--flex弹性盒子模型，justify-content：主抽 -->
    <div style="display: flex;justify-content: center;margin-top: 150px">
      <el-card style="width: 400px">
        <div slot="header" class="clearfix">
          <span>登录</span>
        </div>
        <table>
          <tr>
            <td>用户名</td>
            <td>
              <input type='text 'v-model="loginForm.username" placeholder="请输入用户名"></input>
            </td>
          </tr>
          <tr>
            <td>密码</td>
            <td>
              <input type="password" v-model="loginForm.password" placeholder="请输入密码"
                        @keydown.enter.native="doLogin"></input>
              <!-- @keydown.enter.native="doLogin"当按下enter键的时候也会执行doLogin方法-->
            </td>
          </tr>
          <tr>
            <!-- 占两行-->
            <td colspan="2">
              <!-- 点击事件的两种不同的写法v-on:click和 @click-->
              <!--<el-button style="width: 300px" type="primary" v-on:click="doLogin">登录</el-button>-->
              <button style="width: 300px" type="primary" @click="doLogin">登录</button>
            </td>
          </tr>
        </table>
      </el-card>
    </div>
  </div>
</template>
<script>
import { mapMutations } from 'vuex';
export default {
  data () {
    return {
      loginForm : {
        username : '',
        password : ''
      }
    }
  },
  methods : {
    ...mapMutations(['changeLogin']),
    doLogin () {
      //alert(JSON.stringify(this.user))
      let _this = this;
      if (this.loginForm.username === '' || this.loginForm.password === '') {
        alert('账号或密码不能为空');
      } else {
        this.$http.get("http://localhost:8081/Login?userName="+this.loginForm.username+"&passWord="+this.loginForm.password+"")
          .then(data=>{
            this.UsersInfo=data.data;
            console.log(this.UsersInfo);
            console.log('userid is:'+this.UsersInfo.data.userId);
            console.log('username is:'+this.UsersInfo.data.userName);
            //alert(data);
            if(this.UsersInfo.success === 'true'){
              // this.$router.push({
              //   name:"home",params:{"userId":this.UsersInfo.data.userId,"userName":this.UsersInfo.data.userName}
              // });
              localStorage.setItem('userId', this.UsersInfo.data.userId);
              localStorage.setItem('userName', this.UsersInfo.data.userName);
              _this.$router.push('/home');
               alert('登陆成功');
            }
          })
        // this.$axios({
        //   method: 'post',
        //   url: 'http://localhost:8081/Login?userName='+this.loginForm.username+'passWord='+this.loginForm.password,
        //   data: _this.loginForm
        // }).then(res => {
        //   console.log(res.data);
        //   _this.success =  res.data.success;
        //   // 将用户token保存到vuex中
        //   // _this.changeLogin({ Authorization: _this.userToken });
        //   if(this.success=== 'true'){
        //     _this.$router.push('/home');
        //     alert('登陆成功');
        //   }else {
        //     alert('登陆失败，账号密码不正确');
        //   }
        // }).catch(error => {
        //   alert('账号或密码错误');
        //   console.log(error);
        // });
      }
    }
  }
}
</script>
