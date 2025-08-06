<template>
  <div class="app-container">
    <el-row>
      <el-col :span="6"><div class="grid-content bg-purple">
        <span >实验室列表</span>
      </div></el-col>
      <el-col :span="6"><div class="grid-content bg-purple-light">
        <el-input
          placeholder="快速查询"
          v-model="labSearchInput"
          clearable>
        </el-input>
      </div></el-col>
      <el-col :span="6"><div class="grid-content bg-purple">
        <el-button
          type="primary"
          icon="el-icon-search"
          @click="searchLab"
        >Search</el-button>
      </div></el-col>
      <el-col :span="6"><div class="grid-content bg-purple-light">
        <el-button
          type="primary"
          icon="el-icon-plus"
          @click="makeNewLab"
          style="float:right;">新增实验室</el-button>
      </div></el-col>
    </el-row>

    <el-tabs  type="card">
      <el-tab-pane label="All Lab List">
        <el-table :data="tableData" v-show="true" class="company" element-loading-text="Loading"
                  border
                  fit
                  stripe
                  highlight-current-row
                  :header-cell-style="{background:'#eef1f6',color:'#606266'}"
        >
          <el-table-column prop="lab_id" label="LabId" width="auto" v-if="false">

          </el-table-column>
          <el-table-column prop="lab_name"  label="LabName"  width="auto"  >
            <template slot-scope="scope">
              <div @click="aqcLabClick(scope.row)" :style="{color: 'blue'}" class="el-dropdown-link">{{scope.row.lab_name}}</div>
            </template>
          </el-table-column>
          <el-table-column prop="application" label="Application"  width="auto">
          </el-table-column>
          <el-table-column prop="lastRunBatchPassRate"  label="Pass Rate"  width="auto"></el-table-column>
          <el-table-column prop="lastRunBatchTotalCase"  label="Total Count"  width="auto"></el-table-column>
          <el-table-column prop="gmt_create"  label="CreateTime"  width="auto"></el-table-column>
          <el-table-column prop="lastRunBatchStatus"  label="Recent Status"  width="auto"></el-table-column>
          <el-table-column prop="create_user"  label="Owner"  width="auto"></el-table-column>
          <el-table-column prop="operation" label="Operation"  width="auto" >
            <template slot-scope="scope">
              <el-button v-if="scope.row.lastRunBatchStatus === 'finish'" @click="aqcLabRunClick(scope.row)" type="text" size="auto">Run</el-button>
              <el-button v-if="scope.row.lastRunBatchStatus === 'init'" @click="aqcLabRunningClick(scope.row)" type="text" size="auto">Running</el-button>
<!--              <div @click="aqcLabRunClick(scope.row)" :style="{color: 'blue'}"  class="el-dropdown-link">{{scope.row.operation}}</div>-->
            </template>
          </el-table-column>
        </el-table>
        <span class="demonstration">All Lab List 分页</span>
        <el-pagination
          @size-change="handleAllLabsSizeChange"
          @current-change="handleAllLabsCurrentChange"
          :current-page="allLabsCurrentPage"
          :page-sizes="allLabsPageChooseList"
          :page-size="allLabsPageChooseList[allLabsPageChooseNumber]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="allLabsTotalCaseCount">
        </el-pagination>
      </el-tab-pane>

      <el-tab-pane label="My Lab List">
        <el-table :data="myTableData" v-show="true" stripe style="width: 100%" border fit stripe highlight-current-row
                  :header-cell-style="{background:'#eef1f6',color:'#606266'}"
                  @row-click="rowClick">
          <el-table-column prop="lab_name"  label="LabName"  width="auto"></el-table-column>
          <el-table-column prop="application" label="Application"  width="auto">
            <!--          &lt;!&ndash;对于不能直接使用的数据，可以使用template标签二次处理后，再绑定到DOM上&ndash;&gt;-->
            <!--          <template slot-scope="scope">-->
            <!--            <span>{{scope.row.realName==='大佬'?'神秘人': scope.row.realName}}</span>-->
            <!--          </template>-->
          </el-table-column>
          <el-table-column prop="lastRunBatchPassRate"  label="Pass Rate"  width="auto"></el-table-column>
          <el-table-column prop="lastRunBatchTotalCase"  label="Total Count"  width="auto"></el-table-column>
          <el-table-column prop="gmt_create"  label="CreateTime"  width="auto"></el-table-column>
          <el-table-column prop="lastRunBatchStatus"  label="Recent Status"  width="auto"></el-table-column>
          <el-table-column prop="create_user"  label="Owner"  width="auto"></el-table-column>
          <el-table-column prop="operation"  label="Operation"  width="auto"></el-table-column>
        </el-table>
        <span class="demonstration">My Lab List 分页</span>
        <el-pagination
          @size-change="handleMyLabsSizeChange"
          @current-change="handleMyLabsCurrentChange"
          :current-page="allLabsCurrentPage"
          :page-sizes="allLabsPageChooseList"
          :page-size="allLabsPageChooseList[allLabsPageChooseNumber]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="allLabsTotalCaseCount">
        </el-pagination>
      </el-tab-pane>
    </el-tabs>

    <el-dialog
      title="实验室重跑"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>{{getLabName()}}</span>
      <span slot="footer" class="dialog-footer">
    <el-button @click="dialogVisible = false">取 消</el-button>
    <el-button type="primary" @click="labReRunClick()">确 定</el-button>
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
  //数据
  //方法
  name: 'agentList2',

  //利用created()方法做到：首次打开页面，执行一次查询操作，把数据绑定的dom元素上
  created(){
    this.getAccountList(10,1,'')
    this.getMyLabsList(10,1,'')
    localStorage.setItem('openBatchThreePart', 'false');
  },
  methods: {
    //@cell-click="rowClick"
    rowClick (row,column,event,cell){
      console.log(row.lab_name.toString())
      console.log(column)
      console.log(event)
      console.log(cell)
      alert('数据被点击');
    },
    aqcLabClick(row){
      localStorage.setItem('lastLocation','/home');
      localStorage.setItem('lab_name', row.lab_name.toString());
      localStorage.setItem('lab_id', row.lab_id.toString());
      localStorage.setItem('owner', row.create_user.toString());
      localStorage.setItem('nowPath', "实验室列表/"+row.lab_name.toString());
      this.$router.push('/home/batchDetail');
    },
    aqcLabRunClick(row){
      //alert('数据被点击'+row.lab_id.toString()+row.operation.toString());
      //Lab 重跑
      this.dialogVisible = true;
      this.reRunLabName = row.lab_name.toString()
      localStorage.setItem('reRunLabId', row.lab_id.toString());
    },
    aqcLabRunningClick(row){
      alert('Lab you click'+row.lab_name.toString()+"is running");
    },
    labReRunClick(){
      this.dialogVisible = false;
      var reRunLabId = localStorage.getItem('reRunLabId')
      this.$http.get("http://localhost:8081/itestmng/api/retryLab?labId="+reRunLabId+"")
        .then(response => {
          console.log("=============接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            alert('重跑成功');
          }
        })
    },
    getLabName(){
      var labName = this.reRunLabName.toString()
      return labName;
    },
    //开发步骤：
    //1、在div中把变量绑定到dom元素上
    //2、在return返回中，声明变量，用于接收接口的响应数据，
    //3、条件触发接口调用，获取接口的响应数据，并把响应数据赋值给return中声明的变量
    getAccountList(pageSize,pageNumber,contents){
      //alert('创建新实验室');
      var userId = localStorage.getItem('userId')
      //发送axios请求
      this.$http.get(config.baseUrl+"/itestmng/api/query/labList?pageSize="+pageSize+"&isMyLab=N&userId="+userId+"&pageNumber="+pageNumber+"&searchContents="+contents+"")
        .then(response => {
          console.log("=============接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.tableData = response.data.data
            this.allLabsTotalCaseCount = response.data.extendInfo.totalLabCount
          }
        })
    },
    getMyLabsList(pageSize,pageNumber,contents){
      this.$http.get(config.baseUrl+"/itestmng/api/query/labList?pageSize="+pageSize+"&isMyLab=Y&userId="+userId+"&pageNumber="+pageNumber+"&searchContents="+contents+"")
        .then(response => {
          console.log("=============接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.myTableData = response.data.data
          }
        })
    },
    handleAllLabsSizeChange(val) {
      console.log(`每页 ${val} 条`);
      this.getAccountList(val,this.allLabsCurrentPage,this.labSearchInput)
      for(let i = 0; i < this.allLabsPageChooseList.length; i++){
        if(val === this.allLabsPageChooseList[i]){
          this.allLabsPageChooseNumber = i
          break;
        }
      }
    },
    handleAllLabsCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.getAccountList(this.allLabsPageChooseList[this.allLabsPageChooseNumber],val,this.labSearchInput)
      this.allLabsCurrentPage = val
    },
    makeNewLab(){
      this.$router.push('/home/makeNewLab');
    },
    searchLab(){
      console.log(`labSearchInput is:`+this.labSearchInput);
      this.getAccountList(this.allLabsPageChooseList[this.allLabsPageChooseNumber],this.allLabsCurrentPage,this.labSearchInput)
    },
  },
    data() {
      return {
        dialogVisible:false,
        ArticleContent:'222333 ',
        labSearchInput:'',
        allLabsCurrentPage: 1,
        allLabsPageChooseList:[10, 20, 40],
        allLabsPageChooseNumber:0,
        allLabsTotalCaseCount:0,
        reRunLabName: '',

        columns: [
          { field: "lab_name", key: "a", title: "LabName", align: "center" },
          { field: "application", key: "b", title: "Application", align: "left" },
          { field: "lastRunBatchPassRate", key: "c", title: "Pass Rate", align: "right" },
          { field: "lastRunBatchTotalCase", key: "d", title: "Total Count",align: "left"  },
          { field: "gmt_create", key: "e", title: "CreateTime",align: "left"  },
          { field: "lastRunBatchStatus", key: "f", title: "Recent Status",align: "left"  },
          { field: "create_user", key: "g", title: "Owner",align: "left"  },
          { field: "operation", key: "h", title: "Operation",align: "left"  }
        ],
        tableData: [
          {
            lab_id: "12",
            lab_name: "John",
            date: "1900-05-20",
            hobby: "coding and coding repeat",
            address: "No.1 Century Avenue, Shanghai",
            create_user: "",
            operation:"Run"
          }
        ],
        myTableData: [
          {
            lab_name: "no lab here",
            date: "1900-05-20",
            hobby: "coding and coding repeat",
            address: "No.1 Century Avenue, Shanghai",
          }
        ]
      };
    },

}
</script>
<style>
.company{
  text-align: center;
}
.el-dropdown-link {
  /* 定义放上去手的形状 */
  cursor: pointer;
}

</style>
