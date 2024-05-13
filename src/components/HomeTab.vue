<template>
  <div class="homeContent">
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
export default {
  data() {
    return {
      aaa:[
    {
        "recordId": null,
        "firstAuthor": "Oliveira et al",
        "year": 2019,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "J. S. S. Oliveira, C.: Paul, S. S.: Ramsay, E.: Chamberlain, K.: Kirkham, C.: O'Rourke, S. D.: Hassett, L.: Tiedemann, A., 2019",
        "title": "A combined physical activity and fall prevention intervention improved mobility-related goal attainment but not physical activity in older adults: a randomised trial",
        "articleAbstract": null,
        "doi": "10.1016/j.jphys.2018.11.005",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Morey et al",
        "year": 2009,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "M. C. P. Morey, M. J.: Pieper, C. F.: Sloane, R.: Crowley, G. M.: Cowper, P. A.: McConnell, E. S.: Bosworth, H. B.: Ekelund, C. C.: Pearson, M. P., 2009",
        "title": "The Veterans Learning to Improve Fitness and Function in Elders Study: a randomized trial of primary care-based physical activity counseling for older men",
        "articleAbstract": null,
        "doi": "10.1111/j.1532-5415.2009.02301.x",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Thomas et al",
        "year": 2012,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "G. N. M. Thomas, D. J.: Guo, B.: Cheung, B. M.: McGhee, S. M.: Chou, K. L.: Deeks, J. J.: Lam, T. H.: Tomlinson, B., 2012",
        "title": "Health promotion in older Chinese: a 12-month cluster randomized controlled trial of pedometry and \"peer support\"",
        "articleAbstract": null,
        "doi": "10.1249/MSS.0b013e318244314a",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Thomas et al",
        "year": 2012,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "G. N. M. Thomas, D. J.: Guo, B.: Cheung, B. M.: McGhee, S. M.: Chou, K. L.: Deeks, J. J.: Lam, T. H.: Tomlinson, B., 2012",
        "title": "Health promotion in older Chinese: a 12-month cluster randomized controlled trial of pedometry and \"peer support\"",
        "articleAbstract": null,
        "doi": "10.1249/MSS.0b013e318244314a",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Thomas et al",
        "year": 2012,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "G. N. M. Thomas, D. J.: Guo, B.: Cheung, B. M.: McGhee, S. M.: Chou, K. L.: Deeks, J. J.: Lam, T. H.: Tomlinson, B., 2012",
        "title": "Health promotion in older Chinese: a 12-month cluster randomized controlled trial of pedometry and \"peer support\"",
        "articleAbstract": null,
        "doi": "10.1249/MSS.0b013e318244314a",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Mantyet al",
        "year": 2009,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "M. H. Manty, A.: Leinonen, R.: Tormakangas, T.: Hirvensalo, M.: Kallinen, M.: Sakari, R.: von Bonsdorff, M. B.: Heikkinen, E.: Rantanen, T., 2009",
        "title": "Long-term effect of physical activity counseling on mobility limitation among older people: a randomized controlled study",
        "articleAbstract": null,
        "doi": "10.1093/gerona/gln029",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Rasinaho et al",
        "year": 2012,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "M. H. Rasinaho, M.; T√É¬∂rm√É¬§kangas, T.; Leinonen, R.; Lintunen, T.; Rantanen, T., 2012",
        "title": "Effect of physical activity counseling on physical activity of older people in Finland (ISRCTN 07330512)",
        "articleAbstract": null,
        "doi": "10.1093/heapro/dar057",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "von Bonsdorff et al",
        "year": 2008,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "M. B. L. von Bonsdorff, R.; Kujala, U. M.; Heikkinen, E.; T√É¬∂rm√É¬§kangas, T.; Hirvensalo, M.; Rasinaho, M.; Karhula, S.; M√É¬§nty, M.; Rantanen, T., 2008",
        "title": "Effect of physical activity counseling on disability in older people: a 2-year randomized controlled trial",
        "articleAbstract": null,
        "doi": "10.1111/j.1532-5415.2008.02000.x",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Kerse et al",
        "year": 2005,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "N. E. Kerse, C. R.: Robinson, E.: Arroll, B., 2005",
        "title": "Is physical activity counseling effective for older people? A cluster randomized, controlled trial in primary care",
        "articleAbstract": null,
        "doi": "10.1111/j.1532-5415.2005.00466.x",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Herghelegiu et al",
        "year": 2017,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "A. M. M. Herghelegiu, A.; Prada, G. I.; Born, S.; Wilhelm, M.; Stuck, A. E., 2017",
        "title": "Effects of health risk assessment and counselling on physical activity in older people: A pragmatic randomised trial",
        "articleAbstract": null,
        "doi": "10.1371/journal.pone.0181371",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "McMurdo et al",
        "year": 2010,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "M. E. S. McMurdo, J.: Argo, I.: Boyle, P.: Johnston, D. W.: Sniehotta, F. F.: Donnan, P. T., 2010",
        "title": "Do pedometers increase physical activity in sedentary older women? A randomized controlled trial",
        "articleAbstract": null,
        "doi": "10.1111/j.1532-5415.2010.03127.x",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "McMurdo et al",
        "year": 2010,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "M. E. S. McMurdo, J.: Argo, I.: Boyle, P.: Johnston, D. W.: Sniehotta, F. F.: Donnan, P. T., 2011",
        "title": "Do pedometers increase physical activity in sedentary older women? A randomized controlled trial",
        "articleAbstract": null,
        "doi": "10.1111/j.1532-5415.2010.03127.x",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "King et al",
        "year": 2007,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "A. C. F. King, R.: Marcus, B.: Castro, C.: Napolitano, M.: Ahn, D.: Baker, L., 2007",
        "title": "Ongoing physical activity advice by humans versus computers: the Community Health Advice by Telephone (CHAT) trial",
        "articleAbstract": null,
        "doi": "10.1037/0278-6133.26.6.718",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "King et al",
        "year": 2007,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "A. C. F. King, R.: Marcus, B.: Castro, C.: Napolitano, M.: Ahn, D.: Baker, L., 2007",
        "title": "Ongoing physical activity advice by humans versus computers: the Community Health Advice by Telephone (CHAT) trial",
        "articleAbstract": null,
        "doi": "10.1037/0278-6133.26.6.718",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Wijsman  et al",
        "year": 2013,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "C. A. W. Wijsman, R. G.; Verhagen, E. A. L. M.; Catt, M.; Slagboom, P. E.; de Craen, A. J.; Broekhuizen, K.; van Mechelen, W.; van Heemst, D.; van der Ouderaa, F.; Mooijaart, S. P., 2013",
        "title": "Effects of a web-based intervention on physical activity and metabolism in older adults: randomized controlled trial",
        "articleAbstract": null,
        "doi": "10.2196/jmir.2843",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Morey et al",
        "year": 2006,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "M. C. E. Morey, C.: Pearson, M.: Crowley, G.: Peterson, M.: Sloane, R.: Pieper, C.: McConnell, E.: Bosworth, H., 2006",
        "title": "Project LIFE: a partnership to increase physical activity in elders with multiple chronic illnesses",
        "articleAbstract": null,
        "doi": "10.1123/japa.14.3.324",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Kolt et al",
        "year": 2007,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "G. S. S. Kolt, G. M.: Kerse, N.: Garrett, N.: Oliver, M., 2007",
        "title": "Effect of telephone counseling on physical activity for low-active older people in primary care: a randomized, controlled trial",
        "articleAbstract": null,
        "doi": "10.1111/j.1532-5415.2007.01203.x",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Dubbert et al",
        "year": 2008,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "P. M. M. Dubbert, M. C.: Kirchner, K. A.: Meydrech, E. F.: Grothe, K., 2008",
        "title": "Counseling for home-based walking and strength exercise in older primary care patients",
        "articleAbstract": null,
        "doi": "10.1001/archinte.168.9.979",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Voukelatos et al",
        "year": 2015,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "A. M. Voukelatos, D.: Sherrington, C.: Rissel, C.: Cumming, R. G.: Lord, S. R., 2015",
        "title": "The impact of a home-based walking programme on falls in older people: the Easy Steps randomised controlled trial",
        "articleAbstract": null,
        "doi": "10.1093/ageing/afu186",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Yates et al",
        "year": 2017,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "T. E. Yates, C. L.: Henson, J.: Gray, L. J.: Ashra, N. B.: Troughton, J.: Khunti, K.: Davies, M. J., 2017",
        "title": "Walking Away from Type 2 diabetes: a cluster randomized controlled trial",
        "articleAbstract": null,
        "doi": "10.1111/dme.13254",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    },
    {
        "recordId": null,
        "firstAuthor": "Komulainen et al",
        "year": 2021,
        "physImpAsInclusionCriterion": null,
        "cogImpLowMoodAsInclusionCriterion": null,
        "typeOfPA": null,
        "typeOfPADescription": null,
        "primaryLocation": null,
        "paOutcomesReported": null,
        "fallsOutcomesReported": null,
        "intrinsicCapacityPhysicalDomainOutcomesReported": null,
        "faPhysicalDomainOutcomesReported": null,
        "faSocialDomainOutcomesReported": null,
        "faCognitiveEmotionalDomainOutcomesReported": null,
        "wellbeingAndQualityOfLifeOutcomesReported": null,
        "otherPublicationsFromTheSameStudyIfYesSpecify": null,
        "authorYear": "P. Komulainen, J. Tuomilehto, K. Savonen, R. M√É¬§nnikk√É¬∂, M. Hassinen, T.A. Lakka, T. H√É¬§nninen, V. Kiviniemi, D.R Jacobs, Jr, M. Kivipelto, R. Rauramaa",
        "title": "Exercise, diet, and cognition in a 4-year randomized controlled trial: Dose-Responses to Exercise Training (DR√ïs EXTRA)",
        "articleAbstract": null,
        "doi": "10.1093/ajcn/nqab018",
        "sampleSize": null,
        "pedroScore": null,
        "country": null,
        "countrySpecify": null,
        "remoteness": null,
        "age": null,
        "gender": null
    }
],
      // data: this.baseData,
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
        this.data = this.aaa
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