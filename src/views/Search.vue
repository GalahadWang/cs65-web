<template>
    <div style="margin-left: 10px;">

        <div class="filter-container">
            <h2>Population</h2>
            <h4>Physical impairment/limitations as inclusion criterion</h4>
            <el-select class="filter-options" v-model="value1" placeholder="Please select" clearable>
                <el-option v-for="item in boolOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <h4 style="margin-left: 20px;">Cognitive impairment or low mood as inclusion criterion</h4>
            <el-select class="filter-options" v-model="value2" placeholder="Please select" clearable>
                <el-option v-for="item in cogBoolOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
        </div>

        <div class="filter-container">
            <h2>Intervention details</h2>
            <h4>Type of physical activity (PA)</h4>
            <el-select class="filter-options" v-model="paValue" placeholder="Please select" clearable>
                <el-option v-for="item in paOptions" :key="item.value" :label="item.label" :value="item.label">
                </el-option>
            </el-select>
            <h4 style="margin-left: 20px;">Type of PA| Description</h4>
            <el-select class="filter-options" v-model="desValue" multiple placeholder="Please select" clearable>
                <el-option v-for="item in filteredDevOptions" :key="item.value" :label="item.label" :value="item.label">
                </el-option>
            </el-select>
            <h4 style="margin-left: 20px;">Primary location</h4>
            <el-select class="filter-options" v-model="locValue" multiple placeholder="Please select" clearable>
                <el-option v-for="item in locOptions" :key="item.value" :label="item.label" :value="item.label">
                </el-option>
            </el-select>
        </div>

        <div class="filter-container">
            <div>
                <h2>Outcomes</h2>
                <p>(must be selected)</p>
            </div>
            <el-select class="filter-options" style="width: 600px; height: 55px; " v-model="value3"
                placeholder="Please select" clearable>
                <el-option v-for="item in outOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
        </div>

        <div class="search-container">
            <el-input readonly class="search-box" type="textarea" v-model="generatedText"
                placeholder="Generated Keyword"></el-input>
            <el-button class="search-button" type="primary" @click="onSearch">Generate Result</el-button>
        </div>

        <div class="pie-chart-container">
            <!-- 饼图进度条 -->
            <div ref="mychart" id="mychart"
                :style="{ width: '200px', height: '300px', margin: '0 auto', marginTop: '50px' }"></div>
            <div :style="{ width: '800px', margin: '0 auto' }">This figure displays effect direction and significance
                in studies with ≥50 participants per group and a
                PEDro score ≥6. Circle sizes indicate the number of intervention groups: large (&ge;20), medium (10-20),
                small (&lt;10). Darker colors reflect a higher proportion of positive effects; * and ** denote 50-75%
                and &gt;75% positive significant outcomes, respectively. No shading indicates &lt;50% positive or
                negative effects.</div>
        </div>

        <div>
            <el-table :data="tableData" v-if="tableData.length > 0"
                style="margin: 0 auto; max-width: fit-content; margin-top: 30px;">
                <el-table-column v-for="column in tableColumns" :key="column.prop" :prop="column.prop"
                    :label="column.prop" :width="140">
                </el-table-column>
            </el-table>
        </div>

    </div>

</template>

<script>
import * as echarts from "echarts";
import DocumentList from "@/components/HomeTab.vue";
import axios from 'axios';
import { GoogleGenerativeAI } from "@google/generative-ai";
import API_CONFIG from '../apiConfig/apiConfig';
import { Message } from 'element-ui';

export default {
    components: {
        DocumentList
    },
    data() {
        return {
            selectedValue: '', // 用于存储选中的值
            options: [ // 选项数组
                { label: 'Physical impairment/limitations as inclusion criterion?', value: '1' },
                { label: 'Cognitive impairment or low mood as inclusion criterion?', value: '2' }
            ],
            boolOptions: [
                { label: 'Yes', value: 'Physical impairment/limitations as inclusion criterion' },
                { label: 'No', value: 'Physical impairment/limitations are not as inclusion criterion' }
            ],
            cogBoolOptions: [
                { label: 'Yes', value: 'Cognitive impairment or low mood as inclusion criterion' },
                { label: 'No', value: 'Cognitive impairment or low mood is not as inclusion criterion' }
            ],
            inOptions: [
                { label: 'Type of physical activity (PA)', value: '1' },
                { label: 'Type of PA| Description', value: '2' },
                { label: 'Primary location', value: '3' }
            ],
            outOptions: [
                { label: 'Physical activity (PA)', value: 'paOutcomesReported' },
                { label: 'Falls', value: 'fallsOutcomesReported' },
                { label: 'Intrinsic capacity: Physical domain', value: 'intrinsicCapacityPhysicalDomainOutcomesReported' },
                { label: 'Functional ability: Physical domain', value: 'faPhysicalDomainOutcomesReported' },
                { label: 'Functional ability: Social Domain', value: 'faSocialDomainOutcomesReported' },
                { label: 'Functional ability: cognitive & emotional domain', value: 'faCognitiveEmotionalDomainOutcomesReported' },
                { label: 'Wellbeing and Quality of life', value: 'wellbeingAndQualityOfLifeOutcomesReported' }
            ],
            paOptions: [
                { label: 'Structured exercise', value: '1' },
                { label: 'Competitive Sport', value: '2' },
                { label: 'Excecise-based videogame', value: '3' },
                { label: 'Overall activity', value: '4' },
                { label: 'Recreation', value: '5' }
            ],
            desOptions: [
                { typeId: 'Overall activity', label: 'Not applicable', value: '3' },
                { typeId: 'Competitive Sport', label: 'Golf', value: '4' },
                { typeId: 'Excecise-based videogame', label: 'Not applicable', value: '5' },
                { typeId: 'Recreation', label: 'Dance ', value: '7' },
                { typeId: 'Recreation', label: 'Pilates', value: '8' },
                { typeId: 'Recreation', label: 'Tai Chi ', value: '9' },
                { typeId: 'Recreation', label: 'Yoga', value: '10' },
                { typeId: 'Structured exercise', label: 'Multi-component ', value: '1' },
                { typeId: 'Structured exercise', label: 'Strength, resistance, power ', value: '2' },
                { typeId: 'Structured exercise', label: 'Balance, functional, neuromotor ', value: '11' },
                { typeId: 'Structured exercise', label: 'Walking/wheeling ', value: '12' },
                { typeId: 'Structured exercise', label: 'Endurance (other)', value: '13' },
            ],
            locOptions: [
                { label: 'Own home', value: '1' },
                { label: 'Community', value: '2' },
                { label: 'Health facility', value: '3' },
                { label: 'Residential aged care facility', value: '4' },
                { label: 'Retirement Village', value: '5' },
            ],
            keyword: '',
            value1: [],
            value2: [],
            value3: [],
            paValue: [],
            desValue: [],
            locValue: [],
            chartOptions: {
                legend: {
                    top: '10%',
                    data: ['positive', 'negative']
                },
                title: {
                    text: "Postive Result",
                    left: 'center'
                },
                series: [
                    {
                        type: "pie",
                        radius: "70%",
                        center: ["50%", "50%"],
                        data: [
                            { value: 100, name: 'positive' },
                            { value: 0, name: 'negative' },
                        ],
                        label: {
                            show: false
                        },
                    }
                ]
            },
            myChart: null,
            tableColumns: [],
            tableData: [],
            generatedText: ''
        };

    },
    mounted() {
        this.initEcharts();
    },
    computed: {
        filteredDevOptions() {
            return this.desOptions.filter(desoption => desoption.typeId === this.paValue);
        },
        generateKeyword() {
            let select_one = this.value1 == "Yes" ? "Physical impairment/limitations" : ""
            let select_two = this.value2 == "Yes" ? " & Cognitive impairment or low mood as inclusion criterion" : ""

            let generateKey = select_one + select_two + " " + this.paValue
            return generateKey
        }
    },
    watch: {
        value1: 'generateText',
        value2: 'generateText',
        paValue: 'generateText',
        desValue: 'generateText',
        locValue: 'generateText',
        value3: 'generateText'
    },
    methods: {
        initEcharts() {
            this.myChart = echarts.init(this.$refs.mychart);// 图标初始化
            this.myChart.setOption(this.chartOptions);// 渲染页面
            window.addEventListener("resize", () => {
                myChart.resize();
            });
        },
        onSearch() {
            const url = `${API_CONFIG.getBaseUrl()}/article/calculateOutcomes`;

            let data = this.processPostData()
            console.log(data)

            axios.post(url, data)
                .then(response => {
                    try {
                        const { code, message } = response.data;
                        if(code == 50000) {
                            Message.error(message || 'Server error!');
                        }
                        console.log(response.data)
                        this.chartOptions.series[0].data = this.covertResponseData(response.data.data)

                        this.myChart.setOption(this.chartOptions)
                    }
                    catch (error) {
                        console.log("Error:", error.message)
                    }

                })
                .catch(error => {
                    console.error('Error:', error.response);
                });
        },
        processPostData() {
            let postData = {
                "physImpAsInclusionCriterion": this.generateBoolVal(this.value1),
                "cogImpLowMoodAsInclusionCriterion": this.generateBoolVal(this.value2),
                "typeOfPA": this.paValue == "" ? [] : [this.paValue],
                "typeOfPADescription": this.desValue || [],
                "primaryLocation": this.locValue || [],
                [this.value3]: ["Yes"]
            };
            return postData
        },
        generateBoolVal(criValue) {
            let result =  criValue === '' ?
             null :
             criValue.includes('not') ?
             ['No'] :
             ['Yes'];
             return result
        },
        covertResponseData(res) {
            console.log(res)
            this.tableColumns.length = 0
            this.tableData.length = 0

            let keyName = "Overall Outcome"
            let posPerc = this.convertToFloat(res[keyName])
            for (const [key, value] of Object.entries(res)) {
                this.tableColumns.push({ "prop": key })
            }
            console.log(this.tableColumns)

            let lineData = {}
            for (const [key, value] of Object.entries(res)) {
                lineData[key] = value
            }
            this.tableData.push(lineData)

            let chartData = [
                { value: posPerc, name: 'positive' },
                { value: 100 - posPerc, name: 'negative' }
            ];
            return chartData
        },
        convertToFloat(percString) {
            // 去除百分号
            const numericPart = percString.replace('%', '');
            // 将字符串转换为浮点数
            return parseFloat(numericPart);
        },
        async generateText() {
            const API_KEY = "AIzaSyBSZm9w6vggHJ_lVp4A235zHJ1JBJhaRPg";
            const genAI = new GoogleGenerativeAI(API_KEY);

            let options = this.value1 + this.value2 + this.value3 + this.paValue + this.desValue + this.locValue
            if (!options.trim()) {
                console.log("String is empty, function will terminate.");
                this.generatedText = "Generated Keyword"
                return;
            }

            // For text-only input, use the gemini-pro model
            const model = genAI.getGenerativeModel({ model: "gemini-pro" });
            let prompt =
                "Summarize the Fllowing filter options into a smooth and coherent sentence, describing the selected content in just one sentence." +
                this.value1 + this.value2 + this.value3 + this.paValue + this.desValue + this.locValue
            const result = await model.generateContent(prompt);
            const response = await result.response;
            this.generatedText = response.text();
        }
    }
};

</script>
<style scoped>
.search-container {
    /* 使容器充满整个视口 */
    display: flex;
    justify-content: center;
    margin-top: 50px;

    /* 水平居中 */
    .el-input__inner {
        height: 50px;
    }
}

.search-box {
    width: 700px;
}

.search-button {
    height: 50px;
    margin-left: 15px;
}

.filter-container {
    max-width: 1250px;
    display: flex;
    margin-left: 100px;
    margin-top: 40px;
}

.filter-options {
    margin-left: 20px;
    width: 400px;
}

.pie-chart-container {
    margin-left: 100px;
}
</style>
