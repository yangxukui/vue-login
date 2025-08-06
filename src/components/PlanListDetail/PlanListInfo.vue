<template>
  <div class="app-container">
    <div class="text">
      <span >Location: </span>
      <span >{{getLabPath()}}</span>
    </div>
    <el-row>
      <el-col :span="20"><div class="grid-content bg-purple">
        <div class="text">
          <span >Current Plan: </span>
          <span >{{getPlanTitle()}}</span>
        </div>
      </div>
      </el-col>
      <el-col :span="4"><div class="grid-content bg-purple">
        <el-button
          icon="el-icon-edit"
          @click="aqcLabSetting"
          style="float:right;">Setting</el-button>
      </div></el-col>
    </el-row>
    <el-tabs v-model="activeTable" type="card" @tab-click="handleTableClick">
      <!--关联实验室列表 -->
      <el-tab-pane label="Related Lab List" name="relateRecord">
        <el-table :data="tableRelatedLabData" v-show="true"  element-loading-text="Loading"
                  border
                  fit
                  stripe
                  highlight-current-row
                  :header-cell-style="{background:'#eef1f6',color:'#606266'}"
        >
          <el-table-column prop="lab_id" label="lab_id"   v-if="false" width="auto"></el-table-column>
          <el-table-column prop="lab_name"  label="Lab Name" ></el-table-column>
          <el-table-column prop="application" label="Application" width="auto" ></el-table-column>
          <el-table-column prop="branch_name" label="Branch"  width="auto"></el-table-column>
          <el-table-column prop="lastRunBatchPassRate"  label="PassRate"  width="100px"></el-table-column>
          <el-table-column prop="lastRunBatchStatus"  label="Status"  width="120px"></el-table-column>
          <el-table-column prop="lastRunBatchRunTime"  label="Duration(ms)"  width="100px"></el-table-column>
          <el-table-column prop="gmt_create"  label="Create Date"  width="auto" ></el-table-column>
          <el-table-column prop="create_user"  label="Owner"  width="auto"></el-table-column>
        </el-table>
      </el-tab-pane>
      <!-- 当前Plan的历史运行记录 -->
      <el-tab-pane label="Running Records" name="historyTab">
        <el-table :data="tableDataPlanHistory" v-show="true"  element-loading-text="Loading"
                  @expand-change="getRecordDetailList"
        >
          <el-table-column type="expand" >
            <template slot-scope="{ row }">
<!--              <div @click="getRecordDetailList(props.row)" :style="{color: 'blue'}" class="el-dropdown-link">{{props.row.record_id}}</div>-->
              <el-table :data="tableRecordDetailData" v-show="true"  element-loading-text="loading"
                        border
                        fit
                        align="center"
                        stripe
                        highlight-current-row
                        :header-cell-style="{background:'#eef1f6',color:'#606266'}"
              >
                <el-table-column prop="lab_id" label="lab_id"   v-if="false" width="100px"></el-table-column>
                <el-table-column prop="lab_name"  label="Lab Name"  width="200px"></el-table-column>
                <el-table-column prop="lab_caseCount" label="TestCounts" width="100px" ></el-table-column>
                <el-table-column prop="lab_status" label="Status"  width="100px"></el-table-column>
                <el-table-column prop="lab_passRate"  label="PassRate"  width="100px"></el-table-column>
                <el-table-column prop="lab_branch"  label="Branch"  width="100px"></el-table-column>
                <el-table-column prop="lab_remark"  label="Remark"  width="300px"></el-table-column>
              </el-table>
            </template>
          </el-table-column>
          <el-table-column prop="record_id"  label="Record NO" width="150px" >
            <template slot-scope="scope">
              <div @click="aqcRecordClick(scope.row)" :style="{color: 'blue'}" class="el-dropdown-link">{{scope.row.record_id}}</div>
            </template>
          </el-table-column>
          <el-table-column prop="pass_counts" label="PassCount"  width="120px"></el-table-column>
          <el-table-column prop="total_counts" label="TotalCount"  width="120px">
          </el-table-column>
          <el-table-column prop="record_status"  label="Status"  width="150px"></el-table-column>
          <el-table-column prop="record_rate"  label="Pass Rate%"  width="100px"></el-table-column>
          <el-table-column prop="gmt_create"  label="Submit Time"  width="auto"></el-table-column>
          <el-table-column prop="record_runTime"  label="Duration"  width="100px" ></el-table-column>
          <el-table-column prop="record_submitter" label="Submitter" width="150px" />
          <el-table-column prop="record_lab_counts" label="Lab Count" width="100px" />
        </el-table>
        <span class="demonstration">Running Records 分页功能</span>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="pageChooseList"
          :page-size="pageChooseList[pageChooseNumber]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="totalCaseCount">
        </el-pagination>
      </el-tab-pane>
      <!-- 指定Plan运行记录 修改中-->
      <el-tab-pane :label="openRecordName" name="openRecordDetail" v-if="openRecord">
        <el-row class="text">
          <el-col :span="8"><div class="grid-content bg-purple">
            <span >Case Count(Success/Total): </span>
            <span >{{this.openRecordInfo.caseCount}}</span>
          </div></el-col>
          <el-col :span="8"><div class="grid-content bg-purple-light">
            <span >Pass Rate: </span>
            <span >{{this.openRecordInfo.passRate}}</span>
            <span >% </span>
          </div></el-col>
          <el-col :span="8"><div class="grid-content bg-purple">
            <span >Status: </span>
            <span >{{this.openRecordInfo.recordStatus}}</span>
          </div></el-col>
        </el-row>
        <el-row class="text">
          <el-col :span="8"><div class="grid-content bg-purple">
            <span >Lab Count: </span>
            <span >{{this.openRecordInfo.labCounts}}</span>
          </div></el-col>
          <el-col :span="8"><div class="grid-content bg-purple-light">
            <span >Submit Time: </span>
            <span >{{this.openRecordInfo.submitTime}}</span>
          </div></el-col>
        </el-row>
        <el-table :data="tableOpenRecordData" v-show="true"  element-loading-text="Loading"
                  border
                  fit
                  stripe
                  highlight-current-row
                  :header-cell-style="{background:'#eef1f6',color:'#606266'}"
        >
          <el-table-column prop="executeId"  label="Execute No"  >
            <template slot-scope="scope">
              <el-popover title="详细" trigger="hover" placement="top" width="200">
                <p>{{ scope.row.executeId }}</p>
                <div slot="reference" @click="aqcExecuteClick(scope.row)" :style="{color: 'blue'}" class="el-dropdown-link">
                  <p size="medium" style="white-space: nowrap;overflow: hidden;text-overflow:ellipsis;">{{ scope.row.executeId}}</p>
                </div>
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column prop="labName" label="Lab Name" width="auto" ></el-table-column>
          <el-table-column prop="labId" label="Lab ID" width="auto" v-if="false"></el-table-column>
          <el-table-column prop="labBranch" label="Branch"  width="auto">
          </el-table-column>
          <el-table-column prop="caseCounts"  label="Case Count"  width="100px"></el-table-column>
          <el-table-column prop="status"  label="Status"  width="120px"></el-table-column>
          <el-table-column prop="passRate"  label="PassRate(%)"  width="100px"></el-table-column>
          <el-table-column prop="duration"  label="Duration"  width="auto" ></el-table-column>
            <el-table-column prop="batchId"  label="Batch_ID"  width="auto" v-if="false" >
          </el-table-column>
          <el-table-column prop="batchName"  label="BatchName"  width="auto" v-if="false" ></el-table-column>
        </el-table>
      </el-tab-pane>
    </el-tabs>
  </div>

</template>

<script>
import Vue from "vue";
import {Table,TableColumn} from "element-ui";
Vue.use(Table);
Vue.use(TableColumn);
export default {
  name: 'agentList2',
  //利用created()方法做到：首次打开页面，执行一次查询操作，把数据绑定的dom元素上
  created(){
    this.getPlanRelateLabList()
  },
  methods: {
    getRecordDetail(){
      console.log("111")
    },
    handleTableClick(tab, event) {
      console.log(tab, event);
    },
    aqcLabSetting(){
      this.$router.push('/plan/planEdit');
    },
    aqcRecordClick(row){
      //this.$router.push('/home/batchDetail');
      //缓存打开的history基础信息
      localStorage.setItem('openRecordId', row.record_id.toString());
      //localStorage.setItem('openBatchName', row.batch_name.toString());
      //localStorage.setItem('openBatchId', row.batch_id.toString());
      //打开第三个Tab
      this.openRecord = true
      this.activeTable ='openRecordDetail'
      //加载新打开的batch基础数据
      this.openRecordName = this.getOpenRecordTitle()
      this.getOpenRecordInfo()
    },
    aqcExecuteClick(row){
      localStorage.setItem('lab_name', row.labName.toString());
      localStorage.setItem('lab_id', row.labId.toString());
      localStorage.setItem('openBatchName', row.batchName.toString());
      localStorage.setItem('openBatchId', row.batchId.toString());
      localStorage.setItem('openBatchThreePart', 'true');
      this.$router.push('/home/batchDetail');

      localStorage.setItem('nowPath', "实验室列表/"+row.labName.toString());
    },

    getLabPath(){
      var nowPath = localStorage.getItem('nowPath')
      return nowPath;
    },
    getPlanTitle(){
      var lab_name = localStorage.getItem('plan_name')
      return lab_name+" Run Record";
    },
    getOpenRecordTitle(){
      var openRecordIdNow = localStorage.getItem('openRecordId')
      return openRecordIdNow+" Detail";
    },
    //获取基础batch信息
    getBatchInfo(){
      var labId = localStorage.getItem('lab_id')
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/batchInfo?labId="+labId+"")
        .then(response => {
          console.log("=========query/batchInfo接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.batchInfo = response.data.data
            //此时打开的batchid写入到缓存数据，为后续重跑准备
            localStorage.setItem('batchId', this.batchInfo.batch_id);
            //this.getBatchList(5,this.currentPage)
            //this.getLabHistoryInfo()
          }
        })
    },
    //获取Lab history 信息
    getLabHistoryInfo(){
      var labId = localStorage.getItem('lab_id')
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/labHistory?pageSize=5&pageNumber=1&labId="+labId+"")
        .then(response => {
          console.log("=========query/batchInfo接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.tableDataLabHistory = response.data.data
          }
        })
    },
    //Relate labs 运行列表内容
    getPlanRelateLabList(){
      var planId = localStorage.getItem('plan_id').toString()
      console.log('plan_id is:'+planId)
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/labListByPlanId?planId="+planId+"")
        .then(response => {
          console.log("=============query/Relate lab List接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.tableRelatedLabData = response.data.data
            this.totalCaseCount = response.data.extendInfo.totalLabCount
            this.getPlanRunRecordList(10,this.currentPage)
          }
        })
    },

    //Relate labs 运行列表内容
    getPlanRunRecordList(pageSize,pageNumber){
      var planId = localStorage.getItem('plan_id').toString()
      console.log('plan_id is:'+planId)
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/planRunRecordInfo?planId="+planId+"&pageSize="+pageSize+"&pageNumber="+pageNumber+"")
        .then(response => {
          console.log("=============query/PlanRunRecord List接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.tableDataPlanHistory = response.data.data
            this.totalCaseCount = response.data.extendInfo.planRunRecordInfoCount
          }
        })
    },
    //Record Detail 信息获取
    getRecordDetailList(row){
      var recordId = row.record_id.toString()
       console.log('recordId is:'+recordId)
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/getRecordRunDetail?recordId="+recordId+"")
        .then(response => {
          console.log("=============query/getRecordRunDetail List接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.tableRecordDetailData = response.data.data
            this.loading = false
            //this.totalCaseCount = response.data.extendInfo.totalLabCount
          }
        })
    },
    getOpenRecordList(){
      var record = localStorage.getItem('openRecordId')
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/recordRunDetailInfo?recordId="+record+"")
        .then(response => {
          console.log("=============query/batchList接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.tableOpenRecordData = response.data.data
          }
        })
    },
    //获取open batch信息
    getOpenRecordInfo(){
      var record = localStorage.getItem('openRecordId')
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/recordDetailInfo?recordId="+record+"")
        .then(response => {
          console.log("=========query/recordDetailInfo 接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.openRecordInfo = response.data.data
            this.getOpenRecordList()
          }
        })
    },
    //分页效果只做了最近一次打开数据重新获取，如果后面2个页面需要需要重新获取数据，注意是否打开第三页面
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
      this.getPlanRunRecordList(val,this.currentPage)
      for(let i = 0; i < this.pageChooseList.length; i++){
        if(val === this.pageChooseList[i]){
          this.pageChooseNumber = i
          break;
        }
      }
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.getPlanRunRecordList(this.pageChooseList[this.pageChooseNumber],val)
      this.currentPage = val
    },
    handleLatestReRunCommand(command) {
      console.log('click :'+command);
      var batchId = this.batchInfo.batch_id;
      var mode=''
      //此处实现batch重跑请求
      if(command === 'latestReRunAll'){
        mode = 'FAIL_NORUN_CASE'
      }else{
        mode = 'FAIL_CASE'
      }
      //发送axios batch 重跑请求
      this.$http.get("http://localhost:8081/rtcenter/api/retryBatch?batchId="+batchId+"&mode="+mode+"")
        .then(response => {
          console.log("=============retry Batch 接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            alert('重跑成功');
          }else{
            // var errorInfo = response.data.
          }
        })
    },
  },

  data() {
    return {
      labInfo : {
        lab_id:"",
        lab_name:"",
        application:"",
        branch_name:"",
        lastRunBatchPassRate:"",
        lastRunBatchStatus:"",
        lastRunBatchRunTime:0,
        gmt_create:"",
        create_user:""
      },
      openRecordInfoDetail : {
        executeId : '',
        labName:'',
        labBranch : '',
        caseCounts:'',
        status:'',
        passRate:'',
        duration:''
      },
      openRecord:'',
      openRecordName:'',
      openRecordInfo : {
        caseCount : '',
        passRate:'',
        submitTime:'',
        recordStatus:'',
        labCounts:''
      },
      activeTable:'relateRecord',
      dialogVisible:false,
      ArticleContent:'222333 ',
      currentPage: 1,
      pageChooseList:[10, 20, 50],
      pageChooseNumber:0,
      totalCaseCount:0,
      loading:true,
      columns: [
        { field: "case_name", key: "a", title: "LabName", align: "center" },
        { field: "case_path", key: "h", title: "Case Path", align: "center" },
        { field: "case_des", key: "b", title: "Application", align: "left" },
        { field: "case_type", key: "c", title: "Pass Rate", align: "right" },
        { field: "case_runtime", key: "d", title: "Total Count",align: "left"  },
        { field: "case_status", key: "e", title: "CreateTime",align: "left"  },
        { field: "error_logs", key: "f", title: "Recent Status",align: "left"  },
        { field: "logs_link", key: "g", title: "Owner",align: "left"  },
      ],
      columns_labHistoryList: [
        { field: "batch_id", key: "a", title: "BatchID", align: "center" },
        { field: "batch_name", key: "f", title: "BatchName", align: "center" },
        { field: "pass_rate", key: "h", title: "Pass Rate", align: "center" },
        { field: "gmt_create", key: "b", title: "CreateTime", align: "left" },
        { field: "batch_runTime", key: "c", title: "RunTime", align: "right" },
        { field: "status", key: "d", title: "BatchStatus",align: "left"  },
        { field: "create_name", key: "e", title: "CreateName",align: "left"  },
      ],
      tableRelatedLabData: [
        {
          lab_id:"",
          lab_name:"",
          application:"",
          branch_name:"",
          lastRunBatchPassRate:"",
          lastRunBatchStatus:"",
          lastRunBatchRunTime:0,
          gmt_create:"",
          create_user:""
        }
      ],
      tableRecordDetailData: [
        {
          lab_id:"",
          lab_name:"",
          lab_caseCount:"",
          lab_passRate:"",
          lab_branch:"",
          lab_remark:""
        }
      ],
      tableOpenRecordData: [
        {
          executeId: "John",
          labName: "1900-05-20",
          labId:"",
          labBranch: "coding and coding repeat",
          caseCounts: "No.1 Century Avenue, Shanghai",
          status:"Run",
          passRate:"",
          duration:"",
          batchId:"",
          batchName:""
        }
      ],
      tableDataPlanHistory: [
        {
          record_id:"123",
          pass_counts:"",
          total_counts: "John",
          record_status: "1900-05-20",
          record_rate: "coding and coding repeat",
          gmt_create: "100",
          record_runTime:"Run",
          record_submitter:"",
          record_lab_counts:""
        }
      ]
    };
  },

}
</script>
<style>
.text{
  height:30px;
  width: 1000px;
}
.littleText{
  height:30px;
  width: 200px;
}
.reRunButton{
  width:60px;
  height:30px;
  background-color: dodgerblue;
}
.el-dropdown-link {
  /* 定义放上去手的形状 */
  cursor: pointer;
}

</style>
