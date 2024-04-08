<template>
  <vue class="content">
    <vue class="topView">
      <vue class="searchLayout">
        <input class="text" placeholder="Exercise for the elderly" />
        <vue class="searchbg">
          <img class="searchImg" src="../assets/search.png" />
        </vue>
      </vue>
    </vue>
    <vue class="body">
      <vue class="rowView">
        <vue style="margin-left: 10px;font-size: 20px;">Ariticles</vue>
        <vue style="margin-left: auto; margin-right: 30px; font-size: 20px;">Full View</vue>
        <vue style="margin-right: 50px;font-size: 20px;">My profile</vue>
      </vue>
      <vue class="noShowLine"></vue>
      <vue class="rowBody">
        <vue class="leftView">
          <vue
            style="margin-left: auto;margin-right: auto;box-sizing: border-box; display: flex; flex-direction: column; background-color: #FFFFFF; border-radius: 1px; width: calc(100% - 10px); padding: 2px; ">
            <vue style="width: 40%;text-align: center;">
              <input class="borderless-input" placeholder="search data" />
            </vue>
          </vue>
          <vue style="color: #FFFFFF;font-size: 20px;margin-top: 10px;margin-left: auto;margin-right: auto;">Any
            timeSince</vue>
          <vue style="color: #FFFFFF;font-size: 20px;margin-top: 10px;margin-left: auto;margin-right: auto;">2024Since
          </vue>
          <vue style="color: #FFFFFF;font-size: 20px;margin-top: 10px;margin-left: auto;margin-right: auto;">2023Since
          </vue>
          <vue style="color: #FFFFFF;font-size: 20px;margin-top: 10px;margin-left: auto;margin-right: auto;">2020Custom
          </vue>
          <vue style="color: #FFFFFF;font-size: 20px;margin-top: 10px;margin-left: auto;margin-right: auto;">range...
          </vue>
          <vue style="color: #FFFFFF;font-size: 20px;margin-top: 10px;margin-left: auto;margin-right: auto;">Sort by
            date</vue>
        </vue>
        <div  class="rightView">
          <div class="item" v-for="(item, index) in baseData" :key="index">
            <vue class="itemLine"></vue>
            <vue class="colom">
              <vue style="font-size: 30px;color: #0b1ef0;">
                {{item.title}}
              </vue>
              <vue style="font-size: 25px;color: rgb(49, 169, 85); display: -webkit-box;
                    -webkit-line-clamp: 1;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    text-overflow: ellipsis;">
                {{getName(item)}}
              </vue>
              <vue style="  display: -webkit-box;
                    -webkit-line-clamp: 4;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    text-overflow: ellipsis;">
                    <vue style="font-size: 20px;">{{item.content}}</vue>
               </vue>
              <vue style="width: 100%;display: flex; flex-direction: row;">
                  <vue style="font-size: 20px;color: #0b1ef0;">Save</vue>
                  <vue style="width: 2px;height: 100%;background-color: #0b1ef0;margin-left: 20px;"></vue>
                  <vue style="font-size: 20px;color: #0b1ef0;margin-left: 20px;">Cite</vue>
              </vue>
            </vue>
          </div>
        </div>
      </vue>
    </vue>
  </vue>
</template>
<script>
export default {
  data() {
    return {
      baseData: [{
        "title": "Multicentre cluster randomised trial comparing a community group exercise programme and home-based exercise with usual care for people aged 65 years and over in primary care",
        "name": [
          "Iliffe et al 2014",
        ],
        "content": "BACKGROUND: Regular physical activity (PA) reduces the risk of falls and hip fractures, and mortality from all causes. However, PA levels are low in the older population and previous intervention studies have demonstrated only modest, short-term improvements. OBJECTIVE: To evaluate the impact of two exercise promotion programmes on PA in people aged >/= 65 years. DESIGN: The ProAct65+ study was a pragmatic, three-arm parallel design, cluster randomised controlled trial of class-based exercise [Falls Management Exercise (FaME) programme], home-based exercise [Otago Exercise Programme (OEP)] and usual care among older people (aged >/= 65 years) in primary care. SETTING: Forty-three UK-based general practices in London and Nottingham/Derby. PARTICIPANTS: A total of 1256 people >/= 65 years were recruited through their general practices to take part in the trial. INTERVENTIONS: The FaME programme and OEP. FaME included weekly classes plus home exercises for 24 weeks and encouraged walking. OEP included home exercises supported by peer mentors (PMs) for 24 weeks, and encouraged walking. MAIN OUTCOME MEASURES: The primary outcome was the proportion that reported reaching the recommended PA target of 150 minutes of moderate to vigorous physical activity (MVPA) per week, 12 months after cessation of the intervention. Secondary outcomes included functional assessments of balance and falls risk, the incidence of falls, fear of falling, quality of life, social networks and self-efficacy. An economic evaluation including participant and NHS costs was embedded in the clinical trial. RESULTS: In total, 20,507 patients from 43 general practices were invited to participate. Expressions of interest were received from 2752 (13%) and 1256 (6%) consented to join the trial; 387 were allocated to the FaME arm, 411 to the OEP arm and 458 to usual care. Primary outcome data were available at 12 months after the end of the intervention period for 830 (66%) of the study participants. The proportions reporting at least 150 minutes of MVPA per week rose between baseline and 12 months after the intervention from 40% to 49% in the FaME arm, from 41% to 43% in the OEP arm and from 37.5% to 38.0% in the usual-care arm. A significantly higher proportion in the FaME arm than in the usual-care arm reported at least 150 minutes of MVPA per week at 12 months after the intervention [adjusted odds ratio (AOR) 1.78, 95% confidence interval (CI) 1.11 to 2.87; p = 0.02]. There was no significant difference in MVPA between OEP and usual care (AOR 1.17, 95% CI 0.72 to 1.92; p = 0.52). Participants in the FaME arm added around 15 minutes of MVPA per day to their baseline physical activity level. In the 12 months after the close of the intervention phase, there was a statistically significant reduction in falls rate in the FaME arm compared with the usual-care arm (incidence rate ratio 0.74, 95% CI 0.55 to 0.99; p = 0.042). Scores on the Physical Activity Scale for the Elderly showed a small but statistically significant benefit for FaME compared with usual care, as did perceptions of benefits from exercise. Balance confidence was significantly improved at 12 months post intervention in both arms compared with the usual-care arm. There were no statistically significant differences between intervention arms and the usual-care arm in other secondary outcomes, including quality-adjusted life-years. FaME is more expensive than OEP delivered with PMs ( pound269 vs. pound88 per participant in London; pound218 vs. pound117 in Nottingham). The cost per extra person exercising at, or above, target was pound1919.64 in London and pound1560.21 in Nottingham (mean pound1739.93). CONCLUSION: The FaME intervention increased self-reported PA levels among community-dwelling older adults 12 months after the intervention, and significantly reduced falls. Both the FaME and OEP interventions appeared to be safe, with no significant differences in adverse reactions between study arms. TRIAL REGISTRATION: This trial is registered as ISRCTN43453770. FUNDING: This project was funded by the NIHR Health Technology Assessment programme and will be published in full in Health Technology Assessment; Vol. 18, No. 49. See the NIHR Journals Library website for further project information."
      }, {
        "title": "A post-hospital home exercise program improved mobility but increased falls in older people: a randomised controlled trial",
        "name": [
          "Sherrington et al 2014"
        ],
        "content": "BACKGROUND: Home exercise can prevent falls in the general older community but its impact in people recently discharged from hospital is not known. The study aimed to investigate the effects of a home-based exercise program on falls and mobility among people recently discharged from hospital. METHODS AND FINDINGS: This randomised controlled trial (ACTRN12607000563460) was conducted among 340 older people. Intervention group participants (n = 171) were asked to exercise at home for 15-20 minutes up to 6 times weekly for 12 months. The control group (n = 169) received usual care. Primary outcomes were rate of falls (assessed over 12 months using monthly calendars), performance-based mobility (Lower Extremity Summary Performance Score, range 0-3, at baseline and 12 months, assessor unaware of group allocation) and self-reported ease of mobility task performance (range 0-40, assessed with 12 monthly questionaries). Participants had an average age of 81.2 years (SD 8.0) and 70% had fallen in the past year. Complete primary outcome data were obtained for at least 92% of randomised participants. Participants in the intervention group reported more falls than the control group (177 falls versus 123 falls) during the 12-month study period and this difference was statistically significant (incidence rate ratio 1.43, 95% CI 1.07 to 1.93, p = 0.017). At 12-months, performance-based mobility had improved significantly more in the intervention group than in the control group (between-group difference adjusted for baseline performance 0.13, 95% CI 0.04 to 0.21, p = 0.004). Self-reported ease in undertaking mobility tasks over the 12-month period was not significantly different between the groups (0.49, 95% CI -0.91 to 1.90, p = 0.488). CONCLUSIONS: An Individualised home exercise prescription significantly improved performance-based mobility but significantly increased the rate of falls in older people recently discharged from hospital. TRIAL REGISTRATION: Australian New Zealand Clinical Trials Registry ACTRN12607000563460."
      }, {
        "title": "Effect of a Home-Based Exercise Program on Subsequent Falls Among Community-Dwelling High-Risk Older Adults After a Fall: A Randomized Clinical Trial",
        "name": [
          "Liu-Ambrose et al 2019"
        ],
        "content": "IMPORTANCE: Whether exercise reduces subsequent falls in high-risk older adults who have already experienced a fall is unknown. OBJECTIVE: To assess the effect of a home-based exercise program as a fall prevention strategy in older adults who were referred to a fall prevention clinic after an index fall. DESIGN, SETTING, AND PARTICIPANTS: A 12-month, single-blind, randomized clinical trial conducted from April 22, 2009, to June 5, 2018, among adults aged at least 70 years who had a fall within the past 12 months and were recruited from a fall prevention clinic. INTERVENTIONS: Participants were randomized to receive usual care plus a home-based strength and balance retraining exercise program delivered by a physical therapist (intervention group; n = 173) or usual care, consisting of fall prevention care provided by a geriatrician (usual care group; n = 172). Both were provided for 12 months. MAIN OUTCOMES AND MEASURES: The primary outcome was self-reported number of falls over 12 months. Adverse event data were collected in the exercise group only and consisted of falls, injuries, or muscle soreness related to the exercise intervention. RESULTS: Among 345 randomized patients (mean age, 81.6 [SD, 6.1] years; 67% women), 296 (86%) completed the trial. During a mean follow-up of 338 (SD, 81) days, a total of 236 falls occurred among 172 participants in the exercise group vs 366 falls among 172 participants in the usual care group. Estimated incidence rates of falls per person-year were 1.4 (95% CI, 0.1-2.0) vs 2.1 (95% CI, 0.1-3.2), respectively. The absolute difference in fall incidence was 0.74 (95% CI, 0.04-1.78; P = .006) falls per person-year and the incident rate ratio was 0.64 (95% CI, 0.46-0.90; P = .009). No adverse events related to the intervention were reported. CONCLUSIONS AND RELEVANCE: Among older adults receiving care at a fall prevention clinic after a fall, a home-based strength and balance retraining exercise program significantly reduced the rate of subsequent falls compared with usual care provided by a geriatrician. These findings support the use of this home-based exercise program for secondary fall prevention but require replication in other clinical settings. TRIAL REGISTRATION: ClinicalTrials.gov Identifiers: NCT01029171; NCT00323596."
      }, {
        "title": "Effects of a simple home-based exercise program on fall prevention in older adults: A 12-month primary care setting, randomized controlled trial",
        "name": [
          "Boongird et al 2017"
        ],
        "content": "AIM: To investigate the effects of a simple home-based exercise program on falls, physical functioning, fear of falling and quality of life in a primary care setting. METHODS: Participants (n = 439), aged ≥65 years with mild-to-moderate balance dysfunction were randomly assigned to an exercise (n = 219) or control (n = 220) group. The program consisted of five combined exercises, which progressed in difficulty, and a walking plan. Controls received fall prevention education. Physical functioning and other outcomes were measured at 3- and 6-month follow-up visits. Falls were monitored with fall diaries and phone interviews at 3, 6, 9, and 12 months respectively. RESULTS: The 12 months of the home-based exercise program showed the incidence of falls was 0.30 falls per person year in the exercise group, compared with 0.40 in the control group. The estimated incidence rate ratio was 0.75 (95% CI 0.55-1.04), which was not statistically significant. The fear of falling (measured by the Thai fall efficacy scale) was significantly lower in the exercise than control group (24.7 vs 27.0, P = 0.003). Also, the trend of program adherence increased in the exercise group. (29.6% to 56.8%). CONCLUSIONS: This simple home-based exercise program showed a reduction in fear of falling and a positive trend towards exercise adherence. Further studies should focus on factors associated with exercise adherence, the benefits of increased home visits and should follow participants longer in order to evaluate the effects of the program. Geriatr Gerontol Int 2017; 17: 2157-2163."
      }, {
        "title": "Pragmatic exercise-oriented prevention of falls among the elderly: a population-based, randomized, controlled trial",
        "name": [
          "Luukinen et al 2007"
        ],
        "content": "OBJECTIVES: To assess the effectiveness of an intervention planned and implemented by regional geriatric care teams in order to prevent falls in an elderly population. METHODS: The study was conducted among 555 (67%) home-dwelling Finnish persons aged 85 years or older of a representative population sample (N=827) in 2000-2003. Altogether 486 subjects (88%) had a history of recurrent falls or at least one risk factor for disability in the activities of daily living or mobility and were randomly assigned to receive suggestions for a programme consisting of home exercise, walking exercise, group activities or self-care exercise or alternatively routine care. Falls were monitored for a median of 16 months during the intervention. RESULTS: The time to first four falls and all falls did not significantly differ in the targeted intervention group (N=217); compared to controls (N=220), hazard ratio 0.88 (95% CI 0.74 to 1.04) and 0.93 (0.80-1.09), respectively. Among those able to move outdoors, the corresponding hazard ratios in the intervention group (N=168) compared to the controls (N=178) were 0.78 (0.64-0.94) and 0.88 (0.74-1.05). After the intervention period, impaired balance was less common in the intervention than in the control subjects; 64 (45%) and 89 (59%) (p<0.05). CONCLUSIONS: A pragmatic intervention was not effective in reducing the falling risk at the population level, but slowed down the reduction of balance performance. Among those able to move outdoors, the intervention was also effective in reducing the risk of first four falls."
      }, {
        "title": "Randomised factorial trial of falls prevention among older people living in their own homes",
        "name": [
          "Day et al 2002"
        ],
        "content": "Abstract Objective: To test the effectiveness of, and explore interactions between, three interventions to prevent falls among older people. Design: A randomised controlled trial with a full factorial design. Setting: Urban community in Melbourne, Australia. Participants: 1090 aged 70 years and over and living at home. Most were Australian born and rated their health as good to excellent; just over half lived alone. Interventions: Three interventions (group based exercise, home hazard management, and vision improvement) delivered to eight groups defined by the presence or absence of each intervention. Main outcome measure: Time to first fall ascertained by an 18 month falls calendar and analysed with survival analysis techniques. Changes to targeted risk factors were assessed by using measures of quadriceps strength, balance, vision, and number of hazards in the home. Results: The rate ratio for exercise was 0.82 (95% confidence interval 0.70 to 0.97, P=0.02), and a significant effect (P<0.05) was observed for the combinations of interventions that involved exercise. Balance measures improved significantly among the exercise group. Neither home hazard management nor treatment of poor vision showed a significant effect. The strongest effect was observed for all three interventions combined (rate ratio 0.67 (0.51 to 0.88, P=0.004)), producing an estimated 14.0% reduction in the annual fall rate. The number of people needed to be treated to prevent one fall a year ranged from 32 for home hazard management to 7 for all three interventions combined. Conclusions: Group based exercise was the most potent single intervention tested, and the reduction in falls among this group seems to have been associated with improved balance. Falls were further reduced by the addition of home hazard management or reduced vision management, or both of these. Cost effectiveness is yet to be examined. These findings are most applicable to Australian born adults aged 70–84 years living at home who rate their health as good."
      }, {
        "title": "Randomised controlled trial of a general practice programme of home based exercise to prevent falls in elderly women",
        "name": [
          "Campbell  et al 1997"
        ],
        "content": "OBJECTIVE: To assess the effectiveness of a home exercise programme of strength and balance retraining exercises in reducing falls and injuries in elderly women. DESIGN: Randomised controlled trial of an Individually tailored programme of physical therapy in the home (exercise group, n = 116) compared with the usual care and an equal number of social visits (control group, n = 117). SETTING: 17 general practices in Dunedin, New Zealand. SUBJECTS: Women aged 80 years and older living in the community and registered with a general practice in Dunedin. MAIN OUTCOME MEASURES: Number of falls and injuries related to falls and time between falls during one year of follow up; changes in muscle strength and balance measures after six months. RESULTS: After one year there were 152 falls in the control group and 88 falls in the exercise group. The mean (SD) rate of falls was lower in the exercise than the control group (0.87 (1.29) v 1.34 (1.93) falls per year respectively; difference 0.47; 95% confidence interval 0.04 to 0.90). The relative hazard for the first four falls in the exercise group compared with the control group was 0.68 (0.52 to 0.90). The relative hazard for a first fall with injury in the exercise group compared with the control group was 0.61 (0.39 to 0.97). After six months, balance had improved in the exercise group (difference between groups in change in balance score 0.43 (0.21 to 0.65). CONCLUSIONS: An Individual programme of strength and balance retraining exercises improved physical function and was effective in reducing falls and injuries in women 80 years and older."
      }, {
        "title": "Effectiveness and economic evaluation of a nurse delivered home exercise programme to prevent falls. 1: Randomised controlled trial",
        "name": [
          "Robertson  et al 2001"
        ],
        "content": "OBJECTIVES: To assess the effectiveness of a trained district nurse Individually prescribing a home based exercise programme to reduce falls and injuries in elderly people and to estimate the cost effectiveness of the programme. DESIGN: Randomised controlled trial with one year's follow up. SETTING: Community health service at a New Zealand hospital. PARTICIPANTS: 240 women and men aged 75 years and older. INTERVENTION: 121 participants received the exercise programme (exercise group) and 119 received usual care (control group); 90% (211 of 233) completed the trial. MAIN OUTCOME MEASURES: Number of falls, number of injuries resulting from falls, costs of implementing the programme, and hospital costs as a result of falls. RESULTS: Falls were reduced by 46% (incidence rate ratio 0.54, 95% confidence interval 0.32 to 0.90). Five hospital admissions were due to injuries caused by falls in the control group and none in the exercise group. The programme cost $NZ1803 (523 pound sterling) (at 1998 prices) per fall prevented for delivering the programme and $NZ155 per fall prevented when hospital costs averted were considered. CONCLUSION: A home exercise programme, previously shown to be successful when delivered by a physiotherapist, was also effective in reducing falls when delivered by a trained nurse from within a home health service. Serious injuries and hospital admissions due to falls were also reduced. The programme was cost effective in participants aged 80 years and older compared with younger participants."
      }, {
        "title": "Effect of impact exercise on bone mineral density in elderly women with low BMD: a population-based randomized controlled 30-month intervention",
        "name": [
          "Korpelainen et al 2006"
        ],
        "content": "Evidence of the effect of exercise on bone loss comes mainly from studies in voluntary postmenopausal women, and no population-based, long-term interventions have been performed. The purpose of this population-based, randomized, controlled trial was to determine the effect of long-term impact exercise on bone mass at various skeletal sites in elderly women with low bone mineral density (BMD) at the radius and hip. Participants (n=160) were randomly assigned to 30 months either of supervised and home-based impact exercise training or of no intervention. The primary outcome measures were femoral neck, trochanter and total hip BMD, and the secondary outcomes were bone density measures at the radius and calcaneum. Outcomes were assessed at baseline, 12 months and 30 months using blinded operators. The analyses were performed on an intention-to-treat analysis. Mean femoral neck and trochanter BMD decreased in the control group [-1.1%, 95% confidence interval (CI) -0.1% to -2.1% and -1.6%, 95% CI -0.4% to -2.7%], while no change occurred in the exercise group. Mean trochanter BMC decreased more in the control group (-7.7%, 95% CI -9.7% to -5.6% vs. -2.9%, 95% CI -5.3 to -0.9). There were six falls that resulted in fractures in the exercise group and 16 in the control group during the 30-month intervention (P=0.019). A significant bone loss occurred in both groups at the radius and calcaneum. In multivariate analysis, weight gain was associated with increased BMD and BMC at all femur sites both in the exercise group and in the pooled groups. In conclusion, impact exercise had no effect on BMD, while there was a positive effect on BMC at the trochanter. Exercise may prevent fall-related fractures in elderly women with low bone mass."
      }, {
        "title": "Effectiveness of a targeted exercise intervention in reversing older people's mild balance dysfunction: a randomized controlled trial",
        "name": [
          "Yang et al 2012"
        ],
        "content": "BACKGROUND: Previous research has mainly targeted older people with high risk of falling. The effectiveness of exercise interventions in older people with mild levels of balance dysfunction remains unexplored. OBJECTIVE: This study evaluated the effectiveness of a home balance and strength exercise intervention in older people systematically screened as having mild balance dysfunction. DESIGN: This was a community-based, randomized controlled trial with assessors blinded to group allocation. PARTICIPANTS: Study participants were older people who reported concerns about their balance but remained community ambulant (n=225). After a comprehensive balance assessment, those classified as having mild balance dysfunction (n=165) were randomized into the trial. INTERVENTION: Participants in the intervention group (n=83) received a 6-month physical therapist-prescribed balance and strength home exercise program, based on the Otago Exercise Program and the Visual Health Information Balance and Vestibular Exercise Kit. Participants in the control group (n=82) continued with their usual activities. OUTCOME MEASURES: Laboratory and clinical measures of balance, mobility, and strength were assessed at baseline and at a 6-month reassessment. RESULTS: After 6 months, the intervention group (n=59) significantly improved relative to the control group (n=62) for: the Functional Reach Test (mean difference=2.95 cm, 95% confidence interval [CI]=1.75 to 4.15), the Step Test (2.10 steps/15 seconds, 95% CI=1.17 to 3.02), hip abductor strength (0.02, 95% CI=0.01 to 0.03), and gait step width (2.17 cm, 95% CI=1.23 to 3.11). There were nonsignificant trends for improvement on most other measures. Fourteen participants in the intervention group (23.7%) achieved balance performance within the normative range following the exercise program, compared with 3 participants (4.8%) in the control group. LIMITATIONS: Loss to follow-up (26.6%) was slightly higher than in some similar studies but was unlikely to have biased the results. CONCLUSIONS: A physical therapist-prescribed home exercise program targeting balance and strength was effective in improving a number of balance and related outcomes in older people with mild balance impairment."
      }, {
        "title": "Integration of balance and strength training into daily life activity to reduce rate of falls in older people (the LiFE study): randomised parallel trial",
        "name": [
          "Clemson et al 2012"
        ],
        "content": "Objectives To determine whether a lifestyle integrated approach to balance and strength training is effective in reducing the rate of falls in older, high risk people living at home. Design Three arm, randomised parallel trial; assessments at baseline and after six and 12 months. Randomisation done by computer generated random blocks, stratified by sex and fall history and concealed by an independent secure website.Setting Residents in metropolitan Sydney, Australia.Participants Participants aged 70 years or older who had two or more falls or one injurious fall in past 12 months, recruited from Veteran’s Affairs databases and general practice databases. Exclusion criteria were moderate to severe cognitive problems, inability to ambulate independently, neurological conditions that severely influenced gait and mobility, resident in a nursing home or hostel, or any unstable or terminal illness that would affect ability to do exercises.Interventions Three home based interventions: Lifestyle integrated Functional Exercise (LiFE) approach (n=107; taught principles of balance and strength training and integrated selected activities into everyday routines), structured programme (n=105; exercises for balance and lower limb strength, done three times a week), sham control programme (n=105; gentle exercise). LiFE and structured groups received five sessions with two booster visits and two phone calls; controls received three home visits and six phone calls. Assessments made at baseline and after six and 12 months. Main outcome measures Primary measure: rate of falls over 12 months, collected by self report. Secondary measures: static and dynamic balance; ankle, knee and hip strength; balance self efficacy; daily living activities; participation; habitual physical activity; quality of life; energy expenditure; body mass index; and fat free mass.Results After 12 months’ follow-up, we recorded 172, 193, and 224 falls in the LiFE, structured exercise, and control groups, respectively. The overall incidence of falls in the LiFE programme was 1.66 per person years, compared with 1.90 in the structured programme and 2.28 in the control group. We saw a significant reduction of 31% in the rate of falls for the LiFE programme compared with controls (incidence rate ratio 0.69 (95% confidence interval 0.48 to 0.99)); the corresponding difference between the structured group and controls was non-significant (0.81 (0.56 to 1.17)). Static balance on an eight level hierarchy scale, ankle strength, function, and participation were significantly better in the LiFE group than in controls. LiFE and structured groups had a significant and moderate improvement in dynamic balance, compared with controls. Conclusions The LiFE programme provides an alternative to traditional exercise to consider for fall prevention. Functional based exercise should be a focus for interventions to protect older, high risk people from falling and to improve and maintain functional capacity.Trial registration Australia and New Zealand Clinical Trials Registry 12606000025538."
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
.content {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  position: fixed;
}

.topView {
  display: flex;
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
  margin-bottom: 30px;
  margin-top: 30px;
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 30px;
  align-content: center;
}

.body {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
}

.rowBody {
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 100%;
}

.leftView {
  padding: 10px 2px;
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  border-radius: 10px;
  margin-top: 30px;
  width: 200px;
  height: 270px;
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
  width: 100%;
  height: calc(100vh - 200px);
  overflow: auto;
  padding: 0 20px 20 px 50px;
  box-sizing: border-box;
}

.item {
  display: flex;
  flex-direction: row;
  margin-top: 20px;
}

.itemLine {
  margin-left: 30px;
  width: 10px;
  height: 100%;
  background-color: #313CA9;
}

.colom {
  margin-left: 20px;
  display: flex;
  flex-direction: column;
  width: 100%;
}

.noShowLine{
  width: 100vw;height: 3px;background-color: #000000;
}
</style>