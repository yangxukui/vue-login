<template>
  <div class="block">
    <span class="demonstration">我的实验室</span>
<!--    <el-button-->
<!--      type="primary"-->
<!--      icon="el-icon-plus"-->
<!--      @click="getAccountList"-->
<!--      style="float:right;">新增实验室</el-button>-->
      <el-table :data="tableData" v-show="true" stripe style="width: 100%" border fit stripe highlight-current-row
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
<!--      <ve-table :columns="columns" :table-data="tableData" />-->
    <span class="demonstration">完整功能</span>
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="currentPage4"
      :page-sizes="[5, 10, 20]"
      :page-size="10"
      layout="total, sizes, prev, pager, next, jumper"
      :total="40">
    </el-pagination>
    <el-dialog
      title="ArticleContent"
      :visible.sync="dialogVisible"
      width="90%">
      <span style="font-size:16px">{{ArticleContent}}</span>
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

    this.getAccountList()

  },
  methods: {
    rowClick (record,index){
      this.dialogVisible = true
      this.ArticleContent = record.ArticleContent
    },
    //开发步骤：
    //1、在div中把变量绑定到dom元素上
    //2、在return返回中，声明变量，用于接收接口的响应数据，
    //3、条件触发接口调用，获取接口的响应数据，并把响应数据赋值给return中声明的变量
    getAccountList(){
      //alert('创建新实验室');
      let obj = {}
      var userId = localStorage.getItem('userId')
      //发送axios请求
      this.$http.get("http://localhost:8081/itestmng/api/query/labList?pageSize=5&isMyLab=Y&userId="+userId+"&pageNumber=1")
        .then(response => {
          console.log("=============接口响应数据========")
          //console.log(response.data.content.data)
          if (response.data.code === 200) {
            console.log(response.data.data)
            //把响应数据赋值给tableData
            this.tableData = response.data.data
          }
        })
    },
    handleSizeChange(val) {
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
    }
  },
    data() {
      return {
        dialogVisible:false,

        ArticleContent:' ',
        currentPage1: 5,
        currentPage2: 5,
        currentPage3: 5,
        currentPage4: 4,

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

</style>
