<template>
  <div class="homeContent">
    <div class="topView">
      <div class="searchLayout">
        <input class="text" placeholder="Exercise for the elderly" />
        <div class="searchbg">
          <img class="searchImg" src="../assets/search.png" />
        </div>
      </div>
    </div>
    <div class="body">
      <div class="rowView">
        <div style="margin-left: 10px;font-size: 20px;">Ariticles</div>
        <div style="margin-left: auto; margin-right: 30px; font-size: 20px;">Full View</div>
        <div style="margin-right: 50px;font-size: 20px;">My profile</div>
      </div>
      <div class="noShowLine"></div>
      <div class="rowBody">
        <div class="leftView">
          <div class="leftbox" >
            <div
            style="margin-left: auto;margin-right: auto; display: flex; flex-direction: column; background-color: #FFFFFF; border-radius: 1px; width: calc(100% - 10px); padding: 2px; ">
            <div style="width: 40%;text-align: center;">
              <input class="borderless-input" placeholder="search data" />
            </div>
            </div>
            <div style="color: #FFFFFF;font-size: 15px;margin-top: 10px;margin-left: auto;margin-right: auto;">Before 2018
            </div>
            <div style="color: #FFFFFF;font-size: 15px;margin-top: 10px;margin-left: auto;margin-right: auto;">Before 2013
            </div>
            <div style="color: #FFFFFF;font-size: 15px;margin-top: 10px;margin-left: auto;margin-right: auto;">Before 2008
            </div>
            <div style="color: #FFFFFF;font-size: 15px;margin-top: 10px;margin-left: auto;margin-right: auto;">Other
            </div>
          </div>
          <div class="leftbox" >
           
            <div style="color: #FFFFFF;font-size: 15px;margin-top: 10px;margin-left: auto;margin-right: auto;">Sort by year
            </div>
            <div style="color: #FFFFFF;font-size: 12px;margin-top: 10px;margin-left: auto;margin-right: auto;"> ascending order
            </div>
            <div style="color: #FFFFFF;font-size: 12px;margin-top: 10px;margin-left: auto;margin-right: auto;"> descending order
            </div>
            <div style="color: #FFFFFF;font-size: 15px;margin-top: 10px;margin-left: auto;margin-right: auto;"> Sort by Author
            </div>
            <div style="color: #FFFFFF;font-size: 12px;margin-top: 10px;margin-left: auto;margin-right: auto;"> A-Z
            </div>
            <div style="color: #FFFFFF;font-size: 12px;margin-top: 10px;margin-left: auto;margin-right: auto;">  Z-A
            </div>
            <div style="color: #FFFFFF;font-size: 15px;margin-top: 10px;margin-left: auto;margin-right: auto;"> Sort by Article 
            </div>
            <div style="color: #FFFFFF;font-size: 12px;margin-top: 10px;margin-left: auto;margin-right: auto;"> A-Z
            </div>
            <div style="color: #FFFFFF;font-size: 12px;margin-top: 10px;margin-left: auto;margin-right: auto;">  Z-A

            </div>
          </div>
          
        </div>
        <div  class="rightView">
          <div class="item" v-for="(item, index) in baseData" :key="index">
            <div class="itemLine"></div>
            <div class="colom">
              <div style="font-size: 15px;color: #0b1ef0;width:auto;">
                {{item.title}}
              </div>
              <div style="font-size: 10px;color: rgb(49, 169, 85); display: -webkit-box;
                    -webkit-line-clamp: 1;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    width:auto;
                    text-overflow: ellipsis;">
                {{getName(item)}}
              </div>
              <div style="  display: -webkit-box;
                    -webkit-line-clamp: 4;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    width:auto;
                    text-overflow: ellipsis;">
                    <div style="font-size: 10px;">{{item.content}}</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      baseData: [{
        "title": "Multicentre cluster randomised trial comparing a community group exercise programme and home-based exercise with usual care for people aged 65 years and over in primary care",
        "name": [
          "S. K. Iliffe, D.: Morris, R.: Masud, T.: Gage, H.: Skelton, D.: Dinan, S.: Bowling, A.: Griffin, M.: Haworth, D.: Swanwick, G.: Carpenter, H.: Kumar, A.: Stevens, Z.: Gawler, S.: Barlow, C.: Cook, J.: Belcher, C., 2014"
        ],
        "content": "10.3310/hta18490"
         }, {
        "title": "A post-hospital home exercise program improved mobility but increased falls in older people: a randomised controlled trial",
        "name": [
          "C. L. Sherrington, S. R.; Vogler, C. M.; Close, J. C.; Howard, K.; Dean, C. M.; Heller, G. Z.; Clemson, L.; O'Rourke, S. D.; Ramsay, E.; Barraclough, E.; Herbert, R. D.; Cumming, R. G., 2014"
        ],
        "content": "10.1371/journal.pone.0104412"
        }, {
        "title": "Effect of a Home-Based Exercise Program on Subsequent Falls Among Community-Dwelling High-Risk Older Adults After a Fall: A Randomized Clinical Trial",
        "name": [
          "T. D. Liu-Ambrose, J. C.; Best, J. R.; Dian, L.; Madden, K.; Cook, W.; Hsu, C. L.; Khan, K. M., 2019"
        ],
        "content": "10.1001/jama.2019.5795"
        }, {
        "title": "Effects of a simple home-based exercise program on fall prevention in older adults: A 12-month primary care setting, randomized controlled trial",
        "name": [
          "C. K. Boongird, P.; Phiphadthakusolkul, S.; Rattanasiri, S.; Thakkinstian, A., 2017"
        ],
        "content": "10.1111/ggi.13052"
        }, {
        "title": "Pragmatic exercise-oriented prevention of falls among the elderly: a population-based, randomized, controlled trial",
        "name": [
          "H. L. Luukinen, S.; Jokelainen, J.; Väänänen-Sainio, R.; Lotvonen, S.; Koistinen, P., 2007"
        ],
        "content": "10.1016/j.ypmed.2006.09.011"
        }, {
        "title": "Randomised factorial trial of falls prevention among older people living in their own homes",
        "name": [
          "L. F. Day, Brian;Gordon, Ian;Fitzharris, Michael;Flamer, Harold;Lord, Stephen, 2002"
        ],
        "content": "10.1136/bmj.325.7356.128"
       }, {
        "title": "Randomised controlled trial of a general practice programme of home based exercise to prevent falls in elderly women",
        "name": [
          "A. J. R. Campbell, M. C.; Gardner, M. M.; Norton, R. N.; Tilyard, M. W.; Buchner, D. M., 1997"
        ],
        "content": "10.1136/bmj.315.7115.1065"
        }, {
        "title": "Effectiveness and economic evaluation of a nurse delivered home exercise programme to prevent falls. 1: Randomised controlled trial",
        "name": [
          "M. C. D. Robertson, N.;Gardner, M. M.;Campbell, A. J., 2001"
        ],
        "content": "10.1136/bmj.322.7288.697"
        }, {
        "title": "Effect of impact exercise on bone mineral density in elderly women with low BMD: a population-based randomized controlled 30-month intervention",
        "name": [
          "R. K.-K. Korpelainen, S.; Heikkinen, J.; Väänänen, K.; Korpelainen, J., 2006"
        ],
        "content": "10.1007/s00198-005-1924-2"
        }, {
        "title": "Effectiveness of a targeted exercise intervention in reversing older people's mild balance dysfunction: a randomized controlled trial",
        "name": [
          "X. J. H. Yang, K.;Moore, K.;Williams, S.;Dowson, L.;Borschmann, K.;Simpson, J. A.;Dharmage, S. C., 2012"
        ],
        "content": "10.2522/ptj.20100289"
        }, {
        "title": "Integration of balance and strength training into daily life activity to reduce rate of falls in older people (the LiFE study): randomised parallel trial",
        "name": [
          "L. F. S. Clemson, Maria A; Bundy, Anita; Cumming, Robert G; Manollaras, Kate; O’Loughlin, Patricia; Black, Deborah, 2012"
        ],
        "content": "10.1136/bmj.e4547"
        }]
    }
  },
  methods:{
    getName(item) {
      var name = ''
      item.name.forEach((element,index) => {
       
        if(index!=0){
          name += ","+element
        }else{
          name += element
        }
      });
        return name 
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
  background: #313CA9;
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
  width: 200px;
}
.leftbox{
  padding: 10px 2px;
  border-radius: 10px;
  margin-top: 30px;
  width: 200px;
  align-content: center;
  justify-content: center;
  background: #313CA9;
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
  height: 100%;
}

.itemLine {
  margin-left: 30px;
  width: 10px ;
  height: 100%;
  background-color: #313CA9;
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
</style>