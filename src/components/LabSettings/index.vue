<template>
  <div class="app-container">
    <div class="inputStyle">
      <span  class="inputStyle">Update Lab Info:</span>
    </div>

    <el-form ref="form" :model="form"  >
      <el-form-item  label="Aqc Name" >
        <el-input class="inputStyle" v-model="form.lab_name"/>
      </el-form-item>
      <el-form-item label="Aqc Yaml">
        <el-input class="inputStyle" v-model="form.yaml_name" />
      </el-form-item>
      <el-form-item label="Application">
        <el-input class="inputStyle" v-model="form.application" />
      </el-form-item>
      <el-row>
        <el-col :span="12"><div class="grid-content bg-purple">
          <el-form-item label="Branch Name">
            <el-input class="inputStyle" v-model="form.branch_name" />
          </el-form-item>
        </div></el-col>
        <el-col :span="12"><div class="grid-content bg-purple-light">
          <el-form-item   label="Lab note">
            <el-input class="inputStyle" v-model="form.lab_note" />
          </el-form-item>
        </div></el-col>
      </el-row>
      <el-form-item>
        <el-button type="primary" @click="onSubmit(true)">Update and Execute</el-button>
        <el-button type="primary" @click="onSubmit(false)">Update</el-button>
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
    //将lab数据加载到页面
    this.getLabInfo()
  },
  data() {
    return {
      dialogVisible: false,
      timeTaskDetailInfoVisible: false,
      form: {
        lab_name: '',
        yaml_name: '',
        application:'',
        lab_note:'',
        branch_name:'',
        // timeTaskInfo: [],
        // timeTask: 'Close',
      }
    }
  },
  methods: {
    //修改lab信息并保存/执行
    onSubmit(run) {
      this.$message('submit!')
      var lab_id = localStorage.getItem('lab_id')
      let _this = this;
      if (this.form.lab_name === '' || this.form.yaml_name === ''|| this.form.application === ''|| this.form.lab_note === ''|| this.form.branch_name === '') {
        alert('请完善实验室创建信息');
      } else {
        this.$http.get("http://localhost:8081/itestmng/api/update/labInfo?labId="+lab_id+"&aqcYaml="+this.form.yaml_name+"&aqcName="+this.form.lab_name+"&application="+
          this.form.application+"&branch_name="+this.form.branch_name+"&lab_note="+this.form.lab_note+"&runNow="+run+"")
          .then(data=>{
            this.buildInfo=data.data;
            //alert(data);
            if(this.buildInfo.success === 'true'){
              // this.$router.push({
              //   name:"home",params:{"userId":this.UsersInfo.data.userId,"userName":this.UsersInfo.data.userName}
              // });
              alert('Update Lab success and run '+run);
              _this.$router.push('/home');
            }
          })}
    },
  //此处新增获取lab基础信息请求
    getLabInfo(){
      this.$http.get("http://localhost:8081/itestmng/api/query/labInfo?labId="+localStorage.getItem('lab_id')+"")
        .then(response=>{
          this.buildInfo=response.data;
          if(response.data.code === 200){
            console.log(response.data.data)
            this.form = response.data.data
          }
        })
    },
    onCancel() {
      this.$message({
        message: 'cancel!',
        type: 'warning'
      })
      this.$router.push('/home/batchDetail');
    },
    // timeTasK(){
    //   dialogVisible === true
    //   //this.$router.push('/timeTask');
    // },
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

