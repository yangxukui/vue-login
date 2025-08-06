<template>
  <div class="app-container">
    <div class="inputStyle">
      <span  class="inputStyle">创建新实验室：</span>
    </div>

    <el-form ref="form" :model="form"  >
      <el-form-item  label="Aqc Name" >
        <el-input class="inputStyle" v-model="form.aqcName" />
      </el-form-item>
      <el-form-item label="Aqc Yaml" >
<!--        <el-input class="inputStyle" v-model="form.aqcYaml" />-->
        <el-autocomplete
          v-model="form.aqcYaml"
          :fetch-suggestions="querySearchAsyncYaml"
          placeholder="请输入内容"
          @select="handleSelectYaml"
        ></el-autocomplete>
      </el-form-item>
      <el-form-item label="Application">
        <el-input class="inputStyle" v-model="form.application" />
      </el-form-item>
      <el-row>
        <el-col :span="12"><div class="grid-content bg-purple">
          <el-form-item label="Branch Name">
<!--            <el-input class="inputStyle" v-model="form.aqcBranchName" />-->
            <el-autocomplete
              v-model="form.aqcBranchName"
              :fetch-suggestions="querySearchAsync"
              placeholder="请输入内容"
              @select="handleSelect"
            ></el-autocomplete>
          </el-form-item>
        </div></el-col>
        <el-col :span="12"><div class="grid-content bg-purple-light">
          <el-form-item   label="Lab note">
            <el-input class="inputStyle" v-model="form.aqcNote" />
          </el-form-item>
        </div></el-col>
      </el-row>
      <el-form-item>
        <el-button type="primary" @click="onSubmit">Create and Execute</el-button>
        <el-button @click="onCancel">Cancel</el-button>
      </el-form-item>
    </el-form>
    <el-dialog
      title="提示"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>这是一段信息</span>
      <span slot="footer" class="dialog-footer">
    <el-button @click="dialogVisible = false">取 消</el-button>
    <el-button type="primary" @click="dialogVisible = false">确 定</el-button>
  </span>
    </el-dialog>

  </div>
</template>

<script>
export default {
  created() {
    this.loadAll()
    this.loadAllYaml()
  },
  data() {
    return {
      dialogVisible: false,
      timeTaskDetailInfoVisible: false,
      form: {
        aqcName: '',
        aqcYaml: '',
        application:'',
        aqcNote:'',
        aqcBranchName:'',
      },
      restaurants: [],
      restaurantsYaml: [],
      timeout:  null
    }
  },
  methods: {
    loadAllYaml() {
      this.$http.get("http://localhost:8081/itestmng/api/query/gitYamlConfigList")
        .then(response => {
          console.log("=============cronRunInfo接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            const yamlList = response.data.data;
            for(let i=0; i< yamlList.length;i++){
              var o={ value: yamlList[i]};
              this.restaurantsYaml.push(o)
            }
          }
        })
    },
    querySearchAsyncYaml(queryString, cb) {
      var restaurants = this.restaurantsYaml;
      var results = queryString ? restaurants.filter(this.createStateFilterYaml(queryString)) : restaurants;

      clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        cb(results);
      }, 1000 * Math.random());
    },
    createStateFilterYaml(queryString) {
      return (state) => {
        return (state.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0);
      };
    },
    handleSelectYaml(item) {
      console.log(item);
    },
    loadAll() {
      this.$http.get("http://localhost:8081/itestmng/api/query/gitBanchList")
        .then(response => {
          console.log("=============cronRunInfo接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            const branchList = response.data.data;
            for(let i=0; i< branchList.length;i++){
              var o={ value: branchList[i]};
              this.restaurants.push(o)
            }
          }
        })
    },
    querySearchAsync(queryString, cb) {
      var restaurants = this.restaurants;
      var results = queryString ? restaurants.filter(this.createStateFilter(queryString)) : restaurants;

      clearTimeout(this.timeout);
      this.timeout = setTimeout(() => {
        cb(results);
      }, 3000 * Math.random());
    },
    createStateFilter(queryString) {
      return (state) => {
        return (state.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0);
      };
    },
    handleSelect(item) {
      console.log(item);
    },
  // mounted() {
  //   this.restaurants = this.loadAll();
  // },
    onSubmit() {
      this.$message('submit!')
      var userId = localStorage.getItem('userId')
      var extendInfo = encodeURI("{\"application\":\""+this.form.application+"\",\"lab_note\":\""+this.form.aqcNote+"\",\"branch_name\":\""+this.form.aqcBranchName+"\"}")
      let _this = this;
      if (this.form.aqcName === '' || this.form.aqcYaml === ''|| this.form.application === ''|| this.form.aqcNote === ''|| this.form.aqcBranchName === '') {
        alert('请完善实验室创建信息');
      } else {
        this.$http.get("http://localhost:8081/buildJenkinsJob?aqcYaml="+this.form.aqcYaml+"&aqcCreateId="+userId+"&aqcName="+this.form.aqcName+"&extendInfo="+extendInfo+"")
          .then(data=>{
            this.buildInfo=data.data;
            //alert(data);
            if(this.buildInfo.success === 'true'){
              // this.$router.push({
              //   name:"home",params:{"userId":this.UsersInfo.data.userId,"userName":this.UsersInfo.data.userName}
              // });
              alert('实验室创建成功');
              _this.$router.push('/home');
            }
          })}
    },
    onCancel() {
      this.$message({
        message: 'create new cancel!',
        type: 'warning'
      }),
        Object.keys(this.form).forEach((key) => (this.form[key] = ''))
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    }
  }
}
</script>

<style scoped>
.line{
  text-align: left;
}

.inputStyle{
  width: 400px;
  height:40px
}

.textStyle{
  width: 100px;
}
</style>

