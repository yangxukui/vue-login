<template>
  <div class="app-container">
    <div >
      <el-button type="primary" @click="backClick" icon="el-icon-arrow-left">返回</el-button>
      <span >Location: </span>
      <span >{{getLabPath()}}</span>
    </div>
    <div>
    <el-row >
      <el-col :span="20"><div class="grid-content bg-purple">
        <div class="text">
          <span >Title: </span>
          <span >{{getLabTitle()}}</span>
        </div>
      </div>
      </el-col>
      <el-col :span="4"><div class="grid-content bg-purple">
        <el-button
          type="primary"
          icon="el-icon-edit"
          @click="aqcLabSetting"
          style="float:right;">Setting</el-button>
      </div></el-col>
    </el-row>
    </div>
    <el-tabs v-model="activeTable" type="card" @tab-click="handleTableClick" >
      <!--最近一次运行记录 -->
      <el-tab-pane label="Latest Record Detail" name="latestRecord">
        <el-row class="text">
          <el-col :span="8"><div class="grid-content bg-purple">
            <span >执行id: </span>
            <span >{{this.batchInfo.batch_name}}</span>
          </div></el-col>
          <el-col :span="8"><div class="grid-content bg-purple-light">
            <span >执行数量: </span>
            <span >{{this.batchInfo.test_counts}}</span>
          </div></el-col>
          <el-col :span="8"><div class="grid-content bg-purple">
            <span >通过率: </span>
            <span >{{this.batchInfo.pass_rate}}</span>
            <span >% </span>
          </div></el-col>
        </el-row>
        <el-row class="text">
          <el-col :span="8"><div class="grid-content bg-purple">
            <span >完成时间: </span>
            <span >{{this.batchInfo.gmt_modified}}</span>
          </div></el-col>
          <el-col :span="8"><div class="grid-content bg-purple-light">
            <span >运行时间: </span>
            <span >{{this.batchInfo.batch_runTime}}</span>
            <span >S </span>
          </div></el-col>
          <el-col :span="8"><div class="grid-content bg-purple">
            <span >运行状态: </span>
            <span >{{this.batchInfo.status}}</span>
          </div></el-col>
        </el-row>
        <el-button type="primary" >
          <div >
          <el-dropdown trigger="click" @command="handleLatestReRunCommand" >
          <span class="el-dropdown">Rerun<i class="el-icon-arrow-down el-icon--right " ></i>
          </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item icon="el-icon-caret-right" command="latestReRunAll">fail and NoRun</el-dropdown-item>
              <el-dropdown-item icon="el-icon-caret-right"  command="latestReRunFail">fail case</el-dropdown-item>
              <el-dropdown-item icon="el-icon-caret-right"  command="latestReRunSelect">select case</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
          </div>
        </el-button>


        <el-table :data="tableData" v-show="true"
                  element-loading-text="Loading"
                  border
                  fit
                  stripe
                  highlight-current-row
                  :header-cell-style="{background:'#eef1f6',color:'#606266'}"
                  @selection-change="lastHandleSelectionChange"
        >
          <el-table-column
            type="selection"
            width="40">
          </el-table-column>
          <el-table-column prop="case_path" label="Case Path" width="auto" v-if="false"></el-table-column>
          <el-table-column prop="case_name"  label="Case Name"  >
            <template slot-scope="scope">
              <div v-if='scope.row.case_name && (scope.row.case_name.length > 20)'>
                <el-popover title="详细" trigger="hover" placement="top" width="300">
                  <p>Case Name:</p>
                  <p>{{ scope.row.case_name }}</p>
                  <p>Case path info:</p>
                  <p>{{ scope.row.case_path }}</p>
                  <div slot="reference">
                    <p size="medium" style="white-space: nowrap;overflow: hidden;text-overflow:ellipsis;">{{ scope.row.case_name | case_name}}</p>
                  </div>
                </el-popover>
              </div>
              <div v-else>
                <span>{{ scope.row.filterValue}}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="case_des" label="Case Description"  width="auto">
          </el-table-column>
          <el-table-column prop="case_type"  label="Case Type"  width="100px"></el-table-column>
          <el-table-column prop="case_runtime"  label="Duration(ms)"  width="120px"></el-table-column>
          <el-table-column prop="case_status"  label="Status"  width="100px"></el-table-column>
          <el-table-column prop="error_logs"  label="Error Log"  width="auto" >
            <template slot-scope="scope">
              <el-popover title="详细" trigger="hover" placement="top" width="900">
                <p>{{ scope.row.error_logs }}</p>
                <div slot="reference">
                  <p size="medium" style="white-space: nowrap;overflow: hidden;text-overflow:ellipsis;">{{ scope.row.error_logs}}</p>
                </div>
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column prop="logs_link"  label="All logs"  width="auto">
            <template slot-scope="scope">
              <el-popover title="详细" trigger="hover" placement="top" width="100">
                <p>{{ scope.row.logs_link }}</p>
                <div slot="reference">
                  <p size="medium" style="white-space: nowrap;overflow: hidden;text-overflow:ellipsis;">{{ scope.row.logs_link}}</p>
                </div>
              </el-popover>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <!-- 当前Lab的历史运行记录 -->
      <el-tab-pane label="History Records" name="historyTab">
        <el-table :data="tableDataLabHistory" v-show="true"  element-loading-text="Loading"
                  border
                  fit
                  stripe
                  highlight-current-row
                  :header-cell-style="{background:'#eef1f6',color:'#606266'}"
        >
          <el-table-column prop="batch_id" label="Batch ID" width="auto" v-if="false"/>
          <el-table-column prop="batch_name"  label="Batch Name"  >
            <template slot-scope="scope">
              <div @click="aqcLabHistoryBatchClick(scope.row)" :style="{color: 'blue'}" class="el-dropdown-link">{{scope.row.batch_name}}</div>
            </template>
          </el-table-column>
          <el-table-column prop="pass_rate" label="Batch PassRate"  width="150px">
          </el-table-column>
          <el-table-column prop="gmt_create"  label="CreateTime"  width="auto"></el-table-column>
          <el-table-column prop="batch_runTime"  label="Duration(s)"  width="120px"></el-table-column>
          <el-table-column prop="status"  label="Status"  width="100px"></el-table-column>
          <el-table-column prop="create_name"  label="CreateName"  width="200px" ></el-table-column>
        </el-table>
      </el-tab-pane>
      <!-- open Batch Detail运行记录 -->
      <el-tab-pane :label="openBatchName" name="openBatchDetail" v-if="openBatch">
          <el-row class="text">
            <el-col :span="8"><div class="grid-content bg-purple">
              <span >执行id: </span>
              <span >{{this.openBatchInfo.batch_name}}</span>
            </div></el-col>
            <el-col :span="8"><div class="grid-content bg-purple-light">
              <span >执行数量: </span>
              <span >{{this.openBatchInfo.test_counts}}</span>
            </div></el-col>
            <el-col :span="8"><div class="grid-content bg-purple">
              <span >通过率: </span>
              <span >{{this.openBatchInfo.pass_rate}}</span>
              <span >% </span>
            </div></el-col>
          </el-row>
          <el-row class="text">
            <el-col :span="8"><div class="grid-content bg-purple">
              <span >完成时间: </span>
              <span >{{this.batchInfo.gmt_modified}}</span>
            </div></el-col>
            <el-col :span="8"><div class="grid-content bg-purple-light">
              <span >运行时间: </span>
              <span >{{this.batchInfo.batch_runTime}}</span>
              <span >S </span>
            </div></el-col>
            <el-col :span="8"><div class="grid-content bg-purple">
              <span >运行状态: </span>
              <span >{{this.batchInfo.status}}</span>
            </div></el-col>
          </el-row>
          <el-button type="primary" >
            <div >
              <el-dropdown trigger="click" @command="handleLatestReRunCommand" >
          <span class="el-dropdown">Rerun<i class="el-icon-arrow-down el-icon--right " ></i>
          </span>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item icon="el-icon-userName" command="latestReRunAll">fail and NoRun</el-dropdown-item>
                  <el-dropdown-item icon="el-icon-exit"  command="latestReRunFail">fail case</el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </div>
          </el-button>
          <el-table :data="tableOpenBatchData" v-show="true"  element-loading-text="Loading"
                    border
                    fit
                    stripe
                    highlight-current-row
                    :header-cell-style="{background:'#eef1f6',color:'#606266'}"
          >
            <el-table-column prop="case_name"  label="Case Name"  >
              <template slot-scope="scope">
                <div v-if='scope.row.case_name && (scope.row.case_name.length > 20)'>
                  <el-popover title="详细" trigger="hover" placement="top" width="300">
                    <p>Case Name:</p>
                    <p>{{ scope.row.case_name }}</p>
                    <p>Case path info:</p>
                    <p>{{ scope.row.case_path }}</p>
                    <div slot="reference">
                      <p size="medium" style="white-space: nowrap;overflow: hidden;text-overflow:ellipsis;">{{ scope.row.case_name | case_name}}</p>
                    </div>
                  </el-popover>
                </div>
                <div v-else>
                  <span>{{ scope.row.filterValue}}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="case_path" label="Case Path" width="auto" v-if="false"></el-table-column>
            <el-table-column prop="case_des" label="Case Description"  width="auto">
            </el-table-column>
            <el-table-column prop="case_type"  label="Case Type"  width="100px"></el-table-column>
            <el-table-column prop="case_runtime"  label="Duration(ms)"  width="120px"></el-table-column>
            <el-table-column prop="case_status"  label="Status"  width="100px"></el-table-column>
            <el-table-column prop="error_logs"  label="Error Log"  width="auto" >
              <template slot-scope="scope">
                <el-popover title="详细" trigger="hover" placement="top" width="900">
                  <p>{{ scope.row.error_logs }}</p>
                  <div slot="reference">
                    <p size="medium" style="white-space: nowrap;overflow: hidden;text-overflow:ellipsis;">{{ scope.row.error_logs}}</p>
                  </div>
                </el-popover>
              </template>
            </el-table-column>
            <el-table-column prop="logs_link"  label="All logs"  width="auto">
              <template slot-scope="scope">
                <el-popover title="详细" trigger="hover" placement="top" width="100">
                  <p>{{ scope.row.logs_link }}</p>
                  <div slot="reference">
                    <p size="medium" style="white-space: nowrap;overflow: hidden;text-overflow:ellipsis;">{{ scope.row.logs_link}}</p>
                  </div>
                </el-popover>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
    </el-tabs>

    <span class="demonstration">分页功能</span>
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="currentPage"
      :page-sizes="pageChooseList"
      :page-size="pageChooseList[pageChooseNumber]"
      layout="total, sizes, prev, pager, next, jumper"
      :total="totalCaseCount">
    </el-pagination>
<!--    <el-dialog-->
<!--      title="ArticleContent"-->
<!--      :visible.sync="dialogVisible"-->
<!--      width="90%">-->
<!--      <span style="font-size:16px">{{ArticleContent}}</span>-->
<!--    </el-dialog>-->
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
import Vue from "vue";
import {Table,TableColumn} from "element-ui";
Vue.use(Table);
Vue.use(TableColumn);
export default {
  name: 'agentList2',
  //利用created()方法做到：首次打开页面，执行一次查询操作，把数据绑定的dom元素上
  created(){
    this.getBatchInfo()
    this.openThreePart()
  },
  mounted() {
    this.openThreePart()
  },
  methods: {
    handleTableClick(tab, event) {
      console.log(tab, event);
    },
    lastHandleSelectionChange(val) {
      this.lastCaseSelection = val;
      for(var i = 0; i< this.lastCaseSelection.length; i++){
        console.log('id:'+this.lastCaseSelection[i].case_path)
      }
    },
    backClick(){
     var backLocation = localStorage.getItem('lastLocation')
      this.$router.push(backLocation);
    },
    openThreePart(){
      var openThreepart = localStorage.getItem('openBatchThreePart')
      if(openThreepart === 'true'){
        //打开第三个Tab
        this.openBatch = true
        this.activeTable ='openBatchDetail'
        //加载新打开的batch基础数据
        this.openBatchName = this.getOpenBatchTitle()
        this.getOpenBatchInfo()
      }else {
        this.openBatch = false
        this.activeTable ='latestRecord'
      }
    },
    aqcLabSetting(){
      this.$router.push('/home/labSetting');
    },
    aqcLabHistoryBatchClick(row){
      //this.$router.push('/home/batchDetail');
      //缓存打开的history基础信息
      localStorage.setItem('openBatchName', row.batch_name.toString());
      localStorage.setItem('openBatchId', row.batch_id.toString());
      //打开第三个Tab
      this.openBatch = true
      this.activeTable ='openBatchDetail'
      //加载新打开的batch基础数据
      this.openBatchName = this.getOpenBatchTitle()
      this.getOpenBatchInfo()
    },

    getLabPath(){
      var nowPath = localStorage.getItem('nowPath')
      return nowPath;
    },
    getLabTitle(){
      var lab_name = localStorage.getItem('lab_name')
      return lab_name+" Run Record";
    },
    getOpenBatchTitle(){
      var lab_name = localStorage.getItem('openBatchName')
      return lab_name+" Detail";
    },
    //获取基础batch信息
    getBatchInfo(){
      var labId = localStorage.getItem('lab_id')
      //发送axios请求
      this.$http.get(config.baseUrl+"/itestmng/api/query/batchInfo?labId="+labId+"")
        .then(response => {
          console.log("=========query/batchInfo接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.batchInfo = response.data.data
            //此时打开的batchid写入到缓存数据，为后续重跑准备
            localStorage.setItem('batchId', this.batchInfo.batch_id);
            this.getBatchList(10,this.currentPage)
            this.getLabHistoryInfo()
          }
        })
    },
    //获取Lab history 信息
    getLabHistoryInfo(){
      var host = config.baseUrl
      var labId = localStorage.getItem('lab_id')
      //发送axios请求
      this.$http.get(config.baseUrl+"/itestmng/api/query/labHistory?pageSize=5&pageNumber=1&labId="+labId+"")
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
    //获取batch 运行列表内容
    getBatchList(pageSize,pageNumber){
      let obj = {}
      console.log('batch_id is:'+this.batchInfo.batch_id)
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/batchList?batchId="+this.batchInfo.batch_id+"&pageSize="+pageSize+"&pageNumber="+pageNumber+"")
        .then(response => {
          console.log("=============query/batchList接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.tableData = response.data.data
            this.totalCaseCount = response.data.extendInfo.totalCaseCount
          }
        })
    },
    getOpenBatchList(){
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/batchList?batchId="+this.openBatchInfo.batch_id+"&pageSize=10&pageNumber=1")
        .then(response => {
          console.log("=============query/batchList接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.tableOpenBatchData = response.data.data
          }
        })
    },
    //获取open batch信息
    getOpenBatchInfo(){
      var batchId = localStorage.getItem('openBatchId')
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/batchInfoById?batchId="+batchId+"")
        .then(response => {
          console.log("=========query/batchInfoById 接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.openBatchInfo = response.data.data
            this.getOpenBatchList()
          }
        })
    },
    //分页效果只做了最近一次打开数据重新获取，如果后面2个页面需要需要重新获取数据，注意是否打开第三页面
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
      this.getBatchList(val,this.currentPage)
      for(let i = 0; i < this.pageChooseList.length; i++){
        if(val === this.pageChooseList[i]){
          this.pageChooseNumber = i
          break;
        }
      }
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.getBatchList(this.pageChooseList[this.pageChooseNumber],val)
      this.currentPage = val
    },
    handleLatestReRunCommand(command) {
      console.log('click :'+command);
      var batchId = this.batchInfo.batch_id;
      var mode=''
      var selectCaseList = ''
      //此处实现batch重跑请求
      if(command === 'latestReRunAll'){
        mode = 'FAIL_NORUN_CASE'
      }
      if(command === 'latestReRunSelect'){
        mode = 'SELECT_CASE'
        //此处URL内容需要变更，带上需要执行的casename,case id，描述等基础信息；
        if( this.lastCaseSelection.length === 0){
          alert('Not choose any case');
          return false;
        }
        if( this.lastCaseSelection.length === 1){
          selectCaseList = this.lastCaseSelection
        }
        if( this.lastCaseSelection.length > 1) {
          selectCaseList = this.lastCaseSelection[0].case_path
          for(var i = 1; i< this.lastCaseSelection.length; i++){
            selectCaseList = selectCaseList + ';' + this.lastCaseSelection[i].case_path
          }
        }
      }
      else{
        mode = 'FAIL_CASE'
      }
      //发送axios batch 重跑请求
      this.$http.get("http://localhost:8081/rtcenter/api/retryBatch?batchId="+batchId+"&mode="+mode+"&selectCaseList="+selectCaseList+"")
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
        batchInfo : {
          batch_id : '',
          batch_name:'',
          test_counts : '',
          gmt_create:'',
          gmt_modified:'',
          batch_runTime:'',
          status:'',
          pass_rate:'',
          create_name:''
        },
        batchHistoryInfo : {
          batch_id_his : '',
          batch_name_his:'',
          test_counts_his : '',
          gmt_create_his:'',
          gmt_modified_his:'',
          batch_runTime_his:'',
          status_his:'',
          pass_rate_his:'',
          create_name_his:''
        },
        openBatch:'',
        openBatchName:'',
        openBatchInfo : {
          batch_id : '',
          batch_name:'',
          test_counts : '',
          gmt_create:'',
          gmt_modified:'',
          batch_runTime:'',
          status:'',
          pass_rate:'',
          create_name:''
        },
        activeTable:'latestRecord',
        dialogVisible:false,
        ArticleContent:'222333 ',
        currentPage: 1,
        pageChooseList:[10, 20,50],
        pageChooseNumber:0,
        totalCaseCount:0,
        lastCaseSelection: [],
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
        tableData: [
          {
            case_path:"",
            case_name: "John",
            case_des: "1900-05-20",
            hobby: "coding and coding repeat",
            error_logs: "No.1 Century Avenue, Shanghai",
            logs_link:"Run"
          }
        ],
        tableOpenBatchData: [
          {
            case_path:"",
            case_name: "John",
            case_des: "1900-05-20",
            hobby: "coding and coding repeat",
            error_logs: "No.1 Century Avenue, Shanghai",
            logs_link:"Run"
          }
        ],
        tableDataLabHistory: [
          {
            batch_id:"123",
            batch_name: "John",
            gmt_create: "1900-05-20",
            create_name: "coding and coding repeat",
            pass_rate: "100",
            status:"Run"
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
