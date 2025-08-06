<template>
  <div class="app-container">
    <el-row>
      <el-col :span="6"><div class="grid-content bg-purple">
        <span >计划列表</span>
      </div></el-col>
      <el-col :span="6"><div class="grid-content bg-purple-light">
        <el-input
          placeholder="快速查询"
          v-model="planSearchInput"
          clearable>
        </el-input>
      </div></el-col>
      <el-col :span="6"><div class="grid-content bg-purple">
        <el-button
          type="primary"
          icon="el-icon-search"
          @click="searchPlan"
          >Search</el-button>
      </div></el-col>
      <el-col :span="6"><div class="grid-content bg-purple-light">
        <el-button
          type="primary"
          icon="el-icon-plus"
          @click="buildANewPlan"
          style="float:right;">新增计划任务</el-button>
      </div></el-col>
    </el-row>

    <el-tabs  type="card">
      <el-tab-pane label="All Plan List">
        <el-table :data="tableData" v-show="true" class="company" element-loading-text="Loading"
                  border
                  fit
                  stripe
                  highlight-current-row
                  :header-cell-style="{background:'#eef1f6',color:'#606266'}"
        >
          <el-table-column prop="plan_id" label="PlanId" width="auto" v-if="false">

          </el-table-column>
          <el-table-column prop="plan_name"  label="PlanName"  width="auto"  >
            <template slot-scope="scope">
              <div @click="aqcPlanClick(scope.row)" :style="{color: 'blue'}" class="el-dropdown-link">{{scope.row.plan_name}}</div>
            </template>
          </el-table-column>
          <el-table-column prop="plan_rate"  label="Plan Pass Rate"  width="auto"></el-table-column>
          <el-table-column prop="plan_status"  label="Recent Status"  width="auto"></el-table-column>
          <el-table-column prop="gmt_create"  label="CreateTime"  width="auto"></el-table-column>
          <el-table-column prop="plan_owner"  label="Plan Owner"  width="auto"></el-table-column>
          <el-table-column prop="operation" label="Operation"  width="auto" >
            <template slot-scope="scope">
              <el-button @click="handleLabEditClick(scope.row)" type="text" size="auto">Edit</el-button>
              <el-button @click="handleLabDeleteClick(scope.row)"type="text" size="auto">Delete</el-button>
            </template>
          </el-table-column>
        </el-table>
        <span class="demonstration">All Plan List 分页</span>
        <el-pagination
          @size-change="handleAllPlansSizeChange"
          @current-change="handleAllPlansCurrentChange"
          :current-page="allPlansCurrentPage"
          :page-sizes="allPlansPageChooseList"
          :page-size="allPlansPageChooseList[allPlansPageChooseNumber]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="allPlansTotalCaseCount">
        </el-pagination>
      </el-tab-pane>
      <el-tab-pane label="My Plan List">配置管理</el-tab-pane>
    </el-tabs>

      <!--      <ve-table :columns="columns" :table-data="tableData" />-->
      <el-dialog
        title="ArticleContent"
        :visible.sync="dialogVisible"
        width="90%">
        <span style="font-size:16px">{{ArticleContent}}</span>
      </el-dialog>
    <el-dialog
      title="Plan delete"
      :visible.sync="planDeleteDialogVisible"
      width="30%"
      :before-close="handleClose">
      <span>{{getPlanName()}}</span>
      <span slot="footer" class="dialog-footer">
    <el-button @click="planDeleteDialogVisible = false">取 消</el-button>
    <el-button type="primary" @click="planDeleteSureClick()">确 定</el-button>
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
    this.getAllPlanList(10,1,'')
  },
  methods: {
    planDeleteSureClick(){
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/delete/plan?planId="+this.operationPlanId+"")
        .then(response => {
          console.log("=============delete/plan 接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            this.$message('删除成功');
            this.getAccountList('')
          }
        })
      this.planDeleteDialogVisible = false
    },
    getPlanName(){
      var operPlanName = this.operationPlanName.toString()
      return operPlanName;
    },
    handleLabEditClick(row){
      //将数据写入公共缓存区
      localStorage.setItem('plan_name', row.plan_name.toString());
      localStorage.setItem('plan_id', row.plan_id.toString());
      this.$router.push('/plan/planEdit');
    },
    handleLabDeleteClick(row){
      console.log(row.plan_name.toString()+' delete clicked')
      this.operationPlanName = row.plan_name.toString()
      console.log(row.plan_id.toString()+' delete clicked')
      this.operationPlanId = row.plan_id.toString()
      this.planDeleteDialogVisible = true
    },
    //@cell-click="rowClick"
    rowClick (row,column,event,cell){
      console.log(row.lab_name.toString())
      console.log(column)
      console.log(event)
      console.log(cell)
      alert('数据被点击');
      this.dialogVisible = true
      //this.ArticleContent = record.ArticleContent
    },
    aqcPlanClick(row){
      //将数据写入公共缓存区
      localStorage.setItem('plan_name', row.plan_name.toString());
      localStorage.setItem('plan_id', row.plan_id.toString());
      localStorage.setItem('nowPath', "计划列表/"+row.plan_name.toString());
      this.$router.push('/plan/PlanListInfo');
    },
    aqcLabRunClick(row){
      alert('数据被点击'+row.operation.toString());
    },
    //开发步骤：
    //1、在div中把变量绑定到dom元素上
    //2、在return返回中，声明变量，用于接收接口的响应数据，
    //3、条件触发接口调用，获取接口的响应数据，并把响应数据赋值给return中声明的变量
    getAllPlanList(pageSize,pageNumber,contents){
      //alert('创建新实验室');
      let obj = {}
      var userId = localStorage.getItem('userId')
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/planList?pageSize=5&isMyPlan=N&userId="+userId+"&pageNumber=1&searchContents="+contents+"")
        .then(response => {
          console.log("=============接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.tableData = response.data.data
            this.allPlansTotalCaseCount = response.data.extendInfo.totalPlanCounts
          }
        })
    },
    searchPlan(){
      console.log(`planSearchInput is:`+this.planSearchInput);
      this.getAllPlanList(this.allPlansPageChooseList[this.allPlansPageChooseNumber],this.allPlansCurrentPage,this.planSearchInput)
    },
    buildANewPlan(){
      this.$router.push('/plan/createPlan');
    },
    handleAllPlansSizeChange(val) {
      console.log(`每页 ${val} 条`);
      this.getAllPlanList(val,this.allPlansCurrentPage,this.planSearchInput)
      for(let i = 0; i < this.allPlansPageChooseList.length; i++){
        if(val === this.allPlansPageChooseList[i]){
          this.allPlansPageChooseNumber = i
          break;
        }
      }
    },
    handleAllPlansCurrentChange(val) {
      console.log(`当前页: ${val}`);
      this.getAllPlanList(this.allPlansPageChooseList[this.allPlansPageChooseNumber],val,this.planSearchInput)
      this.allPlansCurrentPage = val
    },
  },
    data() {
      return {
        operationPlanName: '',
        operationPlanId: '',
        activeTable:'All Plan List',
        dialogVisible:false,
        planDeleteDialogVisible:false,
        ArticleContent:'222333 ',
        allPlansCurrentPage: 1,
        allPlansPageChooseList:[10, 20, 40],
        allPlansPageChooseNumber:0,
        allPlansTotalCaseCount:0,
        planSearchInput:'',
        tableData: [
          {
            plan_id: "12",
            plan_name: "John",
            plan_rate: "1900-05-20",
            plan_status: "coding and coding repeat",
            gmt_create: "No.1 Century Avenue, Shanghai",
            plan_owner: "",
            operation:"Run"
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
.text{
  height:30px;
  width: 1000px;
}
</style>
