<template>
  <div class="homeContent">
    <Sidebar :showData="showData" />
    <div class="topView">
      <div class="searchLayout">
        <input class="text" placeholder="Exercise for the elderly" v-model='titleStr' />
        <div class="searchbg" @click="searchTitle()">
          <img class="searchImg" src="../assets/search.png" />
        </div>
      </div>
    </div>
    <div class="body">
      <!-- <div class="rowView">
        <div style="margin-left: 10px;font-size: 20px;">Ariticles</div>
        <div style="margin-left: auto; margin-right: 30px; font-size: 20px;">Full View</div>
        <div style="margin-right: 50px;font-size: 20px;">My profile</div>
      </div> -->
      <div class="noShowLine"></div>
      <div class="rowBody">
        <div class="leftView">
          <div class="leftbox" >
            <div
            style="margin-left: auto;margin-right: auto; display: flex; flex-direction: column; background-color: #FFFFFF; border-radius: 1px; width: calc(100% - 10px); padding: 2px; ">
            <div style="width: 40%;text-align: center;">
              <input class="borderless-input" placeholder="search data" v-model="yearStr" @keyup.enter="yearEnter" />
            </div>
            </div>
            <div class="block" style="margin-top: 10px;">
              <el-date-picker
                v-model="yearStart"
                type="year"
                placeholder="Start"
                :editable="false"
                @change="yearStartClick()"
                value-format="yyyy">
              </el-date-picker>
              <el-date-picker
                v-model="yearEnd" 
                type="year"
                placeholder="End"
                :editable="false"
                @change="yearEndClick()"
                value-format="yyyy">
              </el-date-picker>
            </div>
            <el-button type="text" class="leftboxItem" :style="{'color':year == 2018?'#3BCDE0':'#FFFFFF'}"  @click="yearClick('2018')">Before 2018
            </el-button>
            <el-button type="text" class="leftboxItem" :style="{'color':year == 2013?'#3BCDE0':'#FFFFFF'}"  @click="yearClick('2013')">Before 2013
            </el-button>
            <el-button type="text" class="leftboxItem" :style="{'color':year == 2008?'#3BCDE0':'#FFFFFF'}"  @click="yearClick('2008')">Before 2008
            </el-button>
            <el-button type="text" class="leftboxItem" :style="{'color':year == 'Other'?'#3BCDE0':'#FFFFFF'}"  @click="yearClick('Other')">Other
            </el-button>
          </div>
          <div class="leftbox" >
            <div style="color: #FFFFFF;font-size: 15px;margin-top: 10px;margin-left: auto;margin-right: auto;" >Sort by year
            </div>
            <el-button type="text" class="leftboxItem" :style="{'color':sort == 'ascending order'?'#3BCDE0':'#FFFFFF'}"  @click="sortClick('ascending order')"> ascending order
            </el-button>
            <el-button type="text" class="leftboxItem" :style="{'color':sort == 'descending order'?'#3BCDE0':'#FFFFFF'}"  @click="sortClick('descending order')"> descending order
            </el-button>
            <div style="color: #FFFFFF;font-size: 15px;margin-top: 10px;margin-left: auto;margin-right: auto;"> Sort by Author
            </div>
            <el-button type="text" class="leftboxItem" :style="{'color':sort == 'Author A-Z'?'#3BCDE0':'#FFFFFF'}"   @click="sortClick('Author A-Z')"> A-Z
            </el-button>
            <el-button type="text" class="leftboxItem" :style="{'color':sort == 'Author Z-A'?'#3BCDE0':'#FFFFFF'}"  @click="sortClick('Author Z-A')">  Z-A
            </el-button>
            <div style="color: #FFFFFF;font-size: 15px;margin-top: 10px;margin-left: auto;margin-right: auto;"> Sort by Title 
            </div>
            <el-button type="text" class="leftboxItem" :style="{'color':sort == 'Title A-Z'?'#3BCDE0':'#FFFFFF'}"   @click="sortClick('Title A-Z')"> A-Z
            </el-button>
            <el-button  type="text" class="leftboxItem" :style="{'color':sort == 'Title Z-A'?'#3BCDE0':'#FFFFFF'}"  @click="sortClick('Title Z-A')">  Z-A
            </el-button>
          </div>
          <el-button  class="initialization" size="small"  @click="initialization">List initialization</el-button>
        </div>
        <div  class="rightView">
          <div class="item" v-for="(item, index) in showData" :key="index">
            <div class="itemLine"></div>
            <div class="colom">
              <div style="font-size: 15px;color: #0b1ef0;width:auto;text-align: left;">
                {{item.title}}
              </div>
              <div style="font-size: 10px;color: rgb(49, 169, 85); display: -webkit-box;
                    -webkit-line-clamp: 1;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    width:auto;
                    text-align: left;
                    text-overflow: ellipsis;"
                    >
                {{item.authorYear}}
              </div>
              <div style="  display: -webkit-box;
                    -webkit-line-clamp: 4;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    width:auto;
                    text-align: left;
                    text-overflow: ellipsis;">
                    <div style="font-size: 10px;">{{item.doi}}</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import Sidebar from './Sidebar.vue';
export default {
  components: {
    Sidebar
  },
  data() {
    return {
      data: this.baseData,
      showData:[],
      titleStr:'',
      yearStr:'',
      author:'',
      title:'',
      year:'',
      sort:'',
      yearStart:'',
      yearEnd:''
    }
  },
  props: ['baseData'],
  watch: {
     baseData: {
      handler(newVal) {
        this.data = newVal.data
        this.showData = this.data
      }
    }
  },
  created(){
    this.data = this.aaa
        this.showData = this.data
  },
  methods:{
    searchTitle(){
      this.showData = []
      this.showData =  this.data.filter(item => 
       item.title.toLowerCase().includes(this.titleStr)
      );
      // this.changeList()
    },
    yearClean(isCleanYearStr,isCleanYearStartAndEnd){
      if(isCleanYearStr){
        this.yearStr = ''
      }
      if(isCleanYearStartAndEnd){
        this.yearStart = ''
        this.yearEnd = ''
      }
      this.year = ''
    },
    yearEnter(){
      this.yearClean(false,true)
      this.changeList()
    },
    yearClick(type){
      this.yearClean(true,true)
      this.year = type
      this.changeList()
    },
    sortClick(type){
      this.sort = type
      this.changeList()
    },
    initialization(){
      this.yearClean(true,true)
      this.sort = ''
      this.changeList()
    },
    yearEndClick(){
      this.yearClean(true,false)
      if(this.yearStart!=''){
        if(this.yearStart > this.yearEnd){
          this.$notify({
            message: 'Please enter the correct year',
            type: 'warning'
          });
          this.yearEnd = ''
        }else{
          this.changeList()
        }
      }
    },
    yearStartClick(){
      this.yearClean(true,false)
      if(this.yearEnd!=''){
        if(this.yearStart > this.yearEnd){
          this.$notify({
            message: 'Please enter the correct year',
            type: 'warning'
          });
          this.yearEnd = ''
        }else{
          this.changeList()
        }
      }
    },
    changeList(){
      var newVal = this.data
      if(this.year == ''){
        if(this.yearStr == ''){
            if(this.yearStart != '' && this.yearEnd != ''){
              newVal =  newVal.filter(item => 
                item.year>=this.yearStart && item.year<=this.yearEnd
              );
              console.log("this.yearStart=",this.yearStart)
              console.log("this.yearEnd=",this.yearEnd)
            }
        }else{
          this.year = ''
          newVal =  newVal.filter(item => 
            item.year == this.yearStr
          );
        }
      }
      //year
      if(this.year == 'Other'){
        newVal =  newVal.filter(item => 
          item.year > 2018
        );
      }else if(this.year){
        newVal =  newVal.filter(item => 
          item.year <= Number(this.year)
        );
      }
      //sort
      if(this.sort == 'ascending order'){
        newVal.sort(function(a, b) {
          return a.year - b.year;
        });
      }else if(this.sort == 'descending order'){
        newVal.sort(function(a, b) {
          return b.year - a.year;
        });
      }else if(this.sort == 'Author A-Z'){
        newVal.sort(function(a, b) {
          let nameA = a.authorYear[0].toLowerCase();
          let nameB = b.authorYear[0].toLowerCase();
          if (nameA < nameB) {
            return -1;  
          }
          if (nameA > nameB) {
            return 1;   
          }
          return 0;     
        });
      }else if(this.sort == 'Author Z-A'){
        newVal.sort(function(a, b) {
          let firstLetterA = a.authorYear[0].toLowerCase();
          let firstLetterB = b.authorYear[0].toLowerCase();

          if (firstLetterA > firstLetterB) {
            return -1;  
          }
          if (firstLetterA < firstLetterB) {
            return 1;  
          }
          return 0; 
        });
      }else if(this.sort == 'Title A-Z'){
        newVal.sort(function(a, b) {
          let nameA = a.title[0].toLowerCase();
          let nameB = b.title[0].toLowerCase();
          if (nameA < nameB) {
            return -1;  
          }
          if (nameA > nameB) {
            return 1;   
          }
          return 0;     
        });
      }else if(this.sort == 'Title Z-A'){
        newVal.sort(function(a, b) {
          let firstLetterA = a.title[0].toLowerCase();
          let firstLetterB = b.title[0].toLowerCase();

          if (firstLetterA > firstLetterB) {
            return -1; 
          }
          if (firstLetterA < firstLetterB) {
            return 1;  
          }
          return 0;  
        });
      }
      this.showData = newVal
    }
  }
}
</script>
<style scoped>
.homeContent {
  display: flex;
  flex-direction: column;
  width: calc(100vw - 300px) ; 
  max-width:1200px ;
  height: 1000px ;
  margin: 0 auto ;
  box-sizing:border-box ;
}

.topView {
  display: flex;
  margin:0 auto;
  flex-direction: column;
  width: 100%;
  height: 60px;
  background: #8244FD;
}

.searchLayout {
  border-radius: 5px;
  border: 1px solid #000000;
  margin: auto;
  display: flex;
  flex-direction: row;
  background: #FFFFFF;
  width: 200px;
  height: 30px;
}

.text {
  margin-top: auto;
  margin-bottom: auto;
  margin-left: 10px;
  font-size: 10px;
}

.searchImg {
  margin: auto;
  width: 10px;
  height: 10px;
}

.searchbg {
  display: flex;
  flex-direction: column;
  margin-top: auto;
  margin-bottom: auto;
  margin-left: auto;
  margin-right: 10px;
  width: 30px;
  height: 100%;
  background: #8d95f0;
}

.rowView {
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 30px;
  margin:30px auto;
  align-content: center;
}

.body {
  display: flex;
  flex-direction: column;
    width: 100%; /* 或 100% */
    margin: 0 auto ;
}

.rowBody {
  display: flex;
  flex-direction: row;
  width: auto;
  height: 100%;
}

.leftView {
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  height: 100%;
  width: 300px;
}
.leftbox{
  padding: 10px 2px;
  border-radius: 10px;
  margin-top: 30px;
  width: 200px;
  display: flex;
  flex-direction: column;
  align-content: center;
  justify-content: center;
  background: #8244FD;
}
.borderless-input {
  border: none;
  outline: none;
  /* 去除焦点时的轮廓 */
  box-shadow: none;
  /* 如果需要的话，去除输入框的阴影 */
  text-align: center;
  /* 文本水平居中 */
  padding: 5px 0;
}

.rightView {
  display: flex;
  flex-direction: column;
  width: calc( 100% - 200px);
  padding: 0 20px 20 px 50px;
  height:800px;
  overflow:auto ;
}

.item {
  display: flex;
  flex-direction: row;
  margin-top: 20px;
}

.itemLine {
  margin-left: 30px;
  width: 10px ;
  height: 100%;
  background-color: #8244FD;
}

.colom {
  margin-left: 20px;
  display: flex;
  flex-direction: column;
  width: 70%;
}
.noShowLine{
 width: 100% ;
 height: 3px ;
 background-color: #000000 ;
}
.leftboxItem{
  margin-left: auto;
  margin-right: auto;
  font-size: 12px;
  color: #FFFFFF;
}
.initialization{
  width: 200px;
  margin-top: 20px;
  font-size: 15px;
}
.block{
  display: flex;
  flex-direction: row;
}
</style>