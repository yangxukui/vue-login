<template>
  <div class="app-container">
    <div class="inputStyle">
      <span  class="inputStyle">编辑任务：</span>
    </div>

    <el-form ref="form" :model="form"  >
      <el-form-item  label="Plan Name" >
        <el-input class="inputStyle" v-model="form.plan_name" />
      </el-form-item>
      <el-form-item label="plan Owner">
        <el-input class="inputStyle" v-model="form.plan_owner" />
      </el-form-item>
      <el-form-item label="relevanceLab">
        <el-button @click="addLabDialogVisible = true">Add Lab</el-button>
      </el-form-item>
      <el-table :data="tableData" v-show="labListShow" style="width: 60%" :show-header="false">
        <el-table-column prop="labName" label="LabName" width="180">
        </el-table-column>
        <el-table-column v-if="false" prop="labId" label="labId" width="180">
        </el-table-column>
        <el-table-column  label="Operation"  width="180" >
          <template slot-scope="scope">
            <el-button
              @click.native.prevent="deleteRow(scope.$index, tableData)"
              type="text"
              size="small">
              移除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-form-item label="TimeTask">
        <el-radio-group v-model="form.time_task_set">
          <el-radio label="Open" @click.native="dialogVisible = true"/>
          <el-radio label="Close"  @click.native="timeTasKCloseClick"/>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="TimeTask Detail:" v-show="timeTaskDetailInfoVisible"  >
<!--        <el-text class="inputStyle" v-model="form.timeTaskInfo" ></el-text>-->
        <el-input v-model="form.time_task" placeholder="" style="width:50%;"></el-input>
      </el-form-item>
      <el-row>
        <el-col :span="12"><div class="grid-content bg-purple">
          <el-form-item label="Notification Email">
            <el-input class="inputStyle" v-model="form.notification_email" />
          </el-form-item>
        </div></el-col>
        <el-col :span="12"><div class="grid-content bg-purple-light">
          <el-form-item   label="Notification Ding talk">
            <el-input class="inputStyle" v-model="form.notification_ding" />
          </el-form-item>
        </div></el-col>
      </el-row>
      <el-form-item>
        <el-button type="primary" @click="onSubmitAndRun">Update and Execute</el-button>
        <el-button type="primary" @click="onSubmit">Update</el-button>
        <el-button @click="onCancel">Cancel</el-button>
      </el-form-item>
    </el-form>
    <el-dialog
      title="TimeTask choose Dialog"
      :visible.sync="dialogVisible"
      width="50%"
      :before-close="handleClose">
      <el-form >
        <el-row :gutter="10">
          <el-col :span="4">
            <el-form-item label="每:">
              <el-select v-model="myFrequency.base" style="width:90%;" @change="selectChange1">
                <el-option v-for="(item,index) in frequency"
                           :label="item.label" :value="item.value" :key="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item v-show="myFrequency.base == 6" label="月=>">
              <el-select  style="width:85%;"
                          v-model="myFrequency.monthValues"
                          multiple @change="selectChange6">
                <el-option v-for="(item,key) in monthValues"
                           :label="item" :value="key" :key="key">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item  v-show="myFrequency.base == 4" label="星期=>">
              <el-select v-model="myFrequency.dayValues"
                         multiple  style="width:80%;" @change="selectChange4">
                <el-option v-for="(item,key) in dayValues"
                           :label="item" :value="key" :key="key">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item v-show="myFrequency.base >= 5" label="几号=>">
              <el-select style="width:69%" v-model="myFrequency.dayOfMonthValues"
                         multiple @change="selectChange5">
                <el-option v-for="(item,index) in dayOfMonthValues"
                           :label="item.label" :value="item.value" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item v-show="myFrequency.base >= 2" :label="myFrequency.base >=3 ?'点>':'分钟=>'">
              <el-select v-show="myFrequency.base >= 3"
                         v-model="myFrequency.hourValues"
                         multiple style="width:80%" @change="selectChange3">
                <el-option v-for="item in hourValues"
                           :label="item" :value="item" :key="item">
                </el-option>
              </el-select>
              <el-select v-model="myFrequency.minuteValues"
                         v-show="myFrequency.base <3"
                         multiple style="width:70%" @change="selectChange2">
                <el-option v-for="item in minuteValues"
                           :label="item" :value="item" :key="item">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item v-show="myFrequency.base >= 3" label="分钟=>">
              <el-select v-model="myFrequency.minuteValues"
                         multiple style="width:70%" @change="selectChange2">
                <el-option v-for="item in minuteValues"
                           :label="item" :value="item" :key="item">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="23">
            <el-form-item label="cron表达式：">
              {{jobCron}}
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="23">
            <el-form-item label="最近5次运行时间：">
              <el-button type="primary" size="small" @click="runCron">点击查看</el-button>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="23">
            <div v-for="item in cronList" style="padding:0 5px;">{{item}}</div>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
    <el-button @click="timeTasKCancelClick">取 消</el-button>
    <el-button type="primary" @click="timeTasKSaveClick">确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog
      title="Add Lab Dialog"
      :visible.sync="addLabDialogVisible"
      width="50%"
      :before-close="handleClose">
      <span>Select Labs</span>
      <el-divider></el-divider>
      <el-select
        v-model="value"
        multiple
        filterable
        remote
        reserve-keyword
        placeholder="请输入关键词"
        :remote-method="remoteMethod"
        :loading="loading">
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value">
        </el-option>
      </el-select>
      <span slot="footer" class="dialog-footer">
    <el-button @click="addLabsCancelClick">取 消</el-button>
    <el-button type="primary" @click="addLabsSureClick">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  created() {
    //this.getAllLabInfoList()
    this.getPlanInfoDetail()
  },
  data() {
    return {
      dialogVisible: false,
      addLabDialogVisible: false,
      timeTaskDetailInfoVisible: false,
      labListShow:false,
      activeTimeTaskTableName:'',
      form: {
        plan_name: '',
        plan_owner: '',
        relevance_lab:'',
        plan_create_id:'',
        time_task: '',
        time_task_set: "Close",
        notification_email:'',
        notification_ding:''
      },
      tableData: [],
      options: [],
      value: [],
      list: [],
      label:[],
      loading: false,
      states: [],
      //cron
      jobCron:'',
      txtLen:500,
      isCron:true,
      myFrequency:{
        base:1,
        dayValues:'',
        dayOfMonthValues:'',
        monthValues:'',
        hourValues:'',
        minuteValues:''
      },
      modifyFrequency:{
        dayValues:'',
        dayOfMonthValues:'',
        monthValues:'',
        hourValues:'',
        minuteValues:''
      },
      frequency:[
        {
          value: 1,
          label: "分钟"
        }, {
          value: 2,
          label: "小时"
        }, {
          value: 3,
          label: "天"
        }, {
          value: 4,
          label: "星期"
        }, {
          value: 5,
          label: "月"
        }, {
          value: 6,
          label: "年"
        }
      ],
      baseFrequency:{
        minute: 1,
        hour: 2,
        day: 3,
        week: 4,
        month: 5,
        year: 6
      },
      dayValues: {//修改排序
        7: "星期日",
        1: "星期一",
        2: "星期二",
        3: "星期三",
        4: "星期四",
        5: "星期五",
        6: "星期六"
      },
      dayOfMonthValues:[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
      monthValues:{
        1: "一月",
        2: "二月",
        3: "三月",
        4: "四月",
        5: "五月",
        6: "六月",
        7: "七月",
        8: "八月",
        9: "九月",
        10: "十月",
        11: "十一月",
        12: "十二月"
      },
      hourValues: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
      minuteValues:[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55],
      baseCout:0,
      id:'',
      cronList:[]
    }
  },
  mounted() {
      this.list = this.states.map(item => {
        return { value: `value:${item}`, label: `label:${item}` };
      });
    },
  methods: {
    getPlanInfoDetail(){
      this.$http.get("http://localhost:8081/itestmng/api/query/planInfo?planId="+localStorage.getItem('plan_id')+"")
        .then(response=>{
          this.buildInfo=response.data;
          if(response.data.code === 200){
            console.log(response.data.data)
            this.form = response.data.data
            this.labListShow = true
            var relevanceLabs = response.data.data.relevance_lab
            if(relevanceLabs.contains(";")){

            }
            if(this.form.time_task_set === 'Open'){
              this.timeTaskDetailInfoVisible = true
            }
          }
        })
    },
    deleteRow(index, rows) {
      rows.splice(index, 1);
    },
    onSubmitAndRun() {
      this.$message('submit!')
      this.form.runNow = 'Y'
      this.$message('runNow is:'+this.form.runNow)
      this.onSubmit()
    },
    onSubmit() {
      this.$message('submit!')
      this.$message('runNow is:'+this.form.runNow)
      var userId = localStorage.getItem('userId')
      for(let i = 0; i < this.tableData.length; i++){
        if(i===0){
          this.form.relevanceLab = this.tableData[i].labId.toString().split('value:')[1]
        }else{
          this.form.relevanceLab = this.form.relevanceLab+ ';' + this.tableData[i].labId.toString().split('value:')[1]
        }
      }
      console.log('relevanceLab',this.form.relevanceLab)
      console.log('timeTaskSet',this.form.timeTaskSet)
      console.log('timeTaskInfo',this.form.timeTaskInfo)
      var extendInfo = encodeURI("{\"planOwner\":\""+this.form.planOwner+"\",\"relevanceLab\":\""+this.form.relevanceLab+"\",\"timeTaskSet\":\""+this.form.timeTaskSet+"\"" +
        ",\"timeTaskInfo\":\""+this.form.timeTaskInfo+"\",\"planNoteEmail\":\""+this.form.planNoteEmail+"\",\"planNoteDing\":\""+this.form.planNoteDing+"\"}")
      let _this = this;
      if (this.form.planName === '' || this.form.planOwner === ''|| this.form.application === ''|| this.form.relevanceLab === ''|| this.form.timeTaskSet === '') {
        alert('请完善计划创建信息');
      } else {
        this.$http.get("http://localhost:8081/itestmng/api/create/addPlan?planName="+this.form.planName+"&planCreateId="+userId+"&runNow="+this.form.runNow+"&extendInfo="+extendInfo+"")
          .then(data=>{
            this.buildInfo=data.data;
            if(this.buildInfo.success === 'true'){
              alert('计划创建成功');
              _this.$router.push('/plan');
            }
          })}
    },
    getAllLabInfoList(){
      //获取所有实验室的基础信息，在添加实验室使用
      var userId = localStorage.getItem('userId')
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/labList?pageSize=5&isMyLab=N&userId="+userId+"&pageNumber=1")
        .then(response => {
          console.log("=============接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            const labList = response.data.data;
            for(let i=0; i< labList.length;i++){
              const mydata = labList[i];
              console.log('mydata', mydata.lab_name)
              var o={ value: 'value:'+mydata.lab_id, label: 'label:'+mydata.lab_name};
              this.list.push(o)
            }
            console.log('list', this.list)
          }
        })
    },
    remoteMethod(query) {
      if (query !== '') {
        this.loading = true;
        setTimeout(() => {
          this.loading = false;
          this.options = this.list.filter(item => {
            return item.label.toLowerCase()
              .indexOf(query.toLowerCase()) > -1;
          });
        }, 200);
      } else {
        this.options = [];
      }
    },
    addLabsSureClick() {
      this.tableData = [];
      console.log('options', this.options)
      console.log('label', this.label)
      console.log('value', this.value)
      const mydataValue = this.value
      const mydataLabel = this.options
      for(let i=0; i< mydataValue.length;i++){
        console.log('getChooseLabIds', mydataValue[i])
        for(let j=0; j< mydataLabel.length;j++){
          if(mydataValue[i] == mydataLabel[j].value){
            this.label.push(mydataLabel[j].label)
            const tableDataAdd = { labName: mydataLabel[j].label, labId: mydataValue[i]}
            this.tableData.push(tableDataAdd)
          }
        }
      }
      console.log('getChooseLabName',this.label)
      console.log('tableData',this.tableData)
      this.addLabDialogVisible = false
      if(mydataValue.length > 0){
        this.labListShow = true;
        //this.tableData = this.label;
      }else {
        this.labListShow = false;
      }
    },
    addLabsCancelClick(){
      this.addLabDialogVisible = false
      if(this.tableData.length === 0){
        this.labListShow = false
      }
    },
    onCancel() {
      this.$message({
        message: 'cancel!',
        type: 'warning'
      })
    },
    timeTasKCloseClick(){
      this.dialogVisible = false,
      this.timeTaskDetailInfoVisible = false
      this.form.timeTaskInfo = ""
      this.form.timeTaskSet= 0
    },
    timeTasKSaveClick(){
      this.dialogVisible = false,
      this.timeTaskDetailInfoVisible = true
      console.log(this.jobCron.toString())
      this.form.timeTaskInfo = decodeURIComponent(this.jobCron.toString())
      if(this.form.timeTaskInfo !==''){//内容不为‘’
        this.form.timeTaskSet= 1
        this.form.timeTaskSet='Open'
      }
      console.log(decodeURIComponent(this.jobCron.toString()))
    },
    timeTasKCancelClick(){
      this.dialogVisible = false
    },
    handleClose(done) {
      this.$confirm('确认关闭？')
        .then(_ => {
          done();
        })
        .catch(_ => {});
    },
    handleTimeTaskChooseClick(tab, event) {
      console.log(tab, event);
    },
    runCron(){
      let params={
        jobCron:this.jobCron
      }
      this.$http.get("http://localhost:8081/itestmng/api/query/cronRunInfo?cronInfo="+this.jobCron+"")
        .then(response => {
          console.log("=============cronRunInfo接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            this.cronList=response.data.data
          }
        })
    },
    getMothValue(){
      let list = [];
      for (let i = 0; i <31; i++) {
        let j=i;
        let currentJson={
          value:++j,
          label:j+'号'
        }
        list[i]=currentJson
      }
      this.dayOfMonthValues=list
    },
    hasClear(val){
      if(val<this.baseCout){
        this.myFrequency.minuteValues=[]
        this.myFrequency.hourValues=[]
        this.myFrequency.dayValues=[]
        this.myFrequency.dayOfMonthValues=[]
        this.myFrequency.monthValues=[]
      }
    },
    selectChange1(val){
      this.hasClear(val)
      this.baseCout=val
      if(this.modifyFrequency.minuteValues) this.myFrequency.minuteValues=this.modifyFrequency.minuteValues
      if(this.modifyFrequency.hourValues) this.myFrequency.hourValues=this.modifyFrequency.hourValues
      if(this.modifyFrequency.dayValues) this.myFrequency.dayValues=this.modifyFrequency.dayValues
      if(this.modifyFrequency.dayOfMonthValues) this.myFrequency.dayOfMonthValues=this.modifyFrequency.dayOfMonthValues
      if(this.modifyFrequency.monthValues) this.myFrequency.monthValues=this.modifyFrequency.monthValues
      this.modifyFrequency={
        dayValues: '',
        dayOfMonthValues:'',
        monthValues:'',
        hourValues:'',
        minuteValues:''
      }
      this.getCron(val)
    },
    getCron(val){
      var cron = ["0", "*", "*",  "*",  "*", "?"];
      if(val && val>= this.baseFrequency.hour) {
        if(this.myFrequency.minuteValues.length==0) this.myFrequency.minuteValues.push(0)
        cron[1] = typeof this.myFrequency.minuteValues !== "undefined" ? this.myFrequency.minuteValues : "0";
      }
      if(val && val >= this.baseFrequency.day) {
        if(this.myFrequency.hourValues.length==0) this.myFrequency.hourValues.push(0)
        cron[2] = typeof this.myFrequency.hourValues !== "undefined" ? this.myFrequency.hourValues  : "*";
      }
      if(val && val === this.baseFrequency.week) {
        if(this.myFrequency.dayValues.length==0) this.myFrequency.dayValues.push('1')
        cron[3] = "?";
        cron[5] = this.myFrequency.dayValues;
      }
      if(val && val >= this.baseFrequency.month) {
        if(this.myFrequency.dayOfMonthValues.length==0) this.myFrequency.dayOfMonthValues.push(1)
        cron[3] = typeof this.myFrequency.dayOfMonthValues !== "undefined" ? this.myFrequency.dayOfMonthValues : "?";
      }
      if(val && val === this.baseFrequency.year) {
        if(this.myFrequency.monthValues.length==0) this.myFrequency.monthValues.push('1')
        cron[4] = typeof this.myFrequency.monthValues !== "undefined" ? this.myFrequency.monthValues : "*";
      }
      this.jobCron=cron.join(" ");
    },
    selectChange2(val){
      this.myFrequency.minuteValues=val
      this.getCron(this.myFrequency.base)
    },
    selectChange3(val){
      this.myFrequency.hourValues=val
      this.getCron(this.myFrequency.base)
    },
    selectChange4(val){
      this.myFrequency.dayValues=val
      this.getCron(this.myFrequency.base)
    },
    selectChange5(val){
      this.myFrequency.dayOfMonthValues=val
      this.getCron(this.myFrequency.base)
    },
    selectChange6(val){
      this.myFrequency.monthValues=val
      this.getCron(this.myFrequency.base)
    },
    //获取的编辑详情接口
    getModifyData(val){
      this.id=val.id
      let params={
        id:val.id
      }
      ajax.getJson(getTimeTaskMessageUrl,params,res=>{
          if(res.result==200){
            this.fromDefaultCron(res.obj.jobCron)
          }
        },
        err=>{
          console.log(err)
        })
    },
    fromDefaultCron(value){
      let cron = value.replace(/\s+/g, " ").split(" ");
      var frequency = { base: "1" }; // default: every minute
      var tempArray = [];
      if(cron[1] === "*" && cron[2] === "*" && cron[3] === "*"  && cron[4] === "*" && cron[5] === "?") {
        frequency.base = 1; // every minute
      } else if(cron[2] === "*" && cron[3] === "*"  && cron[4] === "*" && cron[5] === "?") {
        frequency.base = 2; // every hour
      } else if(cron[3] === "*"  && cron[4] === "*" && cron[5] === "?") {
        frequency.base = 3; // every day
      } else if(cron[3] === "?") {
        frequency.base = 4; // every week
      } else if(cron[4] === "*" && cron[5] === "?") {
        frequency.base = 5; // every month
      } else if(cron[5] === "?") {
        frequency.base = 6; // every year
      }
      if (cron[1] !== "*") {
        //preparing to handle multiple minutes
        tempArray = cron[1].split(",");
        for (var i = 0; i < tempArray.length; i++) { tempArray[i] = +tempArray[i]; }
        frequency.minuteValues = tempArray;
      }
      if (cron[2] !== "*") {
        //preparing to handle multiple hours
        tempArray = cron[2].split(",");
        for (var i = 0; i < tempArray.length; i++) { tempArray[i] = +tempArray[i]; }
        frequency.hourValues = tempArray;
      }
      if (cron[3] !== "*" && cron[3] !== "?") {
        //preparing to handle multiple days of the month
        tempArray = cron[3].split(",");
        for (var i = 0; i < tempArray.length; i++) { tempArray[i] = +tempArray[i]; }
        frequency.dayOfMonthValues = tempArray;
      }
      if (cron[4] !== "*") {
        //preparing to handle multiple months
        tempArray = cron[4].split(",");
        for (var i = 0; i < tempArray.length; i++) { tempArray[i] = (+tempArray[i])+''; }
        frequency.monthValues = tempArray;
      }
      if (cron[5] !== "*" && cron[5] !== "?") {
        //preparing to handle multiple days of the week
        tempArray = cron[5].split(",");
        for (var i = 0; i < tempArray.length; i++) { tempArray[i] = (+tempArray[i])+''; }
        frequency.dayValues = tempArray;
      }
      this.myFrequency.base=frequency.base
      if(frequency.dayOfMonthValues)   this.modifyFrequency.dayOfMonthValues=frequency.dayOfMonthValues
      if(frequency.hourValues)   this.modifyFrequency.hourValues=frequency.hourValues
      if(frequency.minuteValues)   this.modifyFrequency.minuteValues=frequency.minuteValues
      if(frequency.dayValues)   this.modifyFrequency.dayValues=frequency.dayValues
      if(frequency.monthValues)   this.modifyFrequency.monthValues=frequency.monthValues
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

