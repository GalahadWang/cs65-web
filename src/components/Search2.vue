<template>
    <div style="margin-left: 10px;">
  
        <div class="filter-container">
            <h2>Population</h2>
            <h4>Physical impairment/limitations as inclusion criterion</h4>
            <el-select class="filter-options" v-model="value1" placeholder="Please select" clearable>
                <el-option v-for="item in boolOptions" :key="item.value" :label="item.label" :value="item.label">
                </el-option>
            </el-select>
            <h4 style="margin-left: 20px;">Cognitive impairment or low mood as inclusion criterion</h4>
            <el-select class="filter-options" v-model="value2" placeholder="Please select" clearable>
                <el-option v-for="item in boolOptions" :key="item.value" :label="item.label" :value="item.label">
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
            <h2>Outcomes</h2>
            <el-select class="filter-options" style="width: 600px; height: 55px; " v-model="value3"
                placeholder="Please select" clearable>
                <el-option v-for="item in outOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
        </div>
        <div class="search-container">
            <el-input readonly class="search-box" type="text" v-model="generateKeyword"
                placeholder="Generated Keyword"></el-input>
            <el-button class="search-button" type="primary" @click="onSearch">Search</el-button>
        </div>

        <div class="pie-chart-container">
            <!-- 饼图进度条 -->
            <div ref="mychart" id="mychart" :style="{ width: '200px', height: '300px', margin: '0 auto', marginTop: '50px' }"></div>
        </div>

        <div>
            <el-table :data="tableData" v-if="tableData.length > 0" style="margin: 0 auto; max-width: fit-content;">
                <el-table-column
                    v-for="column in tableColumns"
                    :key="column.prop"
                    :prop="column.prop"
                    :label="column.prop"
                    :width="180">
                </el-table-column>
            </el-table>
        </div>
            
    </div>

</template>
<script>
import * as echarts from "echarts";
import DocumentList from "@/components/HomeTab.vue";
import axios from 'axios';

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
                { label: 'Yes', value: '1' },
                { label: 'No', value: '2' }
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
                { typeId: 'Recreation', label: 'Dance', value: '7' },
                { typeId: 'Recreation', label: 'Pilates', value: '8' },
                { typeId: 'Recreation', label: 'Tai Chi', value: '9' },
                { typeId: 'Recreation', label: 'Yoga', value: '10' },
                { typeId: 'Structured exercise', label: 'Multi-component', value: '1' },
                { typeId: 'Structured exercise', label: 'Strength, resistance, power', value: '2' },
                { typeId: 'Structured exercise', label: 'Balance, functional, neuromotor', value: '11' },
                { typeId: 'Structured exercise', label: 'Walking/wheeling ', value: '12' },
                { typeId: 'Structured exercise', label: 'Endurance (other) ', value: '13' },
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
                    text: "Postive percentage"
                },
                series: [
                    {
                        type: "pie",
                        radius: "70%",
                        center: ["50%", "50%"],
                        data: [
                            { value: 335, name: 'positive' },
                            { value: 310, name: 'negative' },
                        ],
                        label: {
                            show: false
                        },
                    }
                ]
            },
            myChart: null,
            tableColumns: [],
            tableData: []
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
            
            let generateKey =  select_one + select_two + " " + this.paValue
            return generateKey
        }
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
            const url = 'http://localhost:8081/article/calculateOutcomes';

            console.log(this.paValue)
            
            let data = this.processPostData()
            console.log(data)

            axios.post(url, data)
                .then(response => {
                    try {
                        console.log('Response:', response.data);
                        console.log(typeof response.data.data.MVPA)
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
                "typeOfPA": this.paValue == "" ? [] : [this.paValue],
                "typeOfPADescription": this.desValue || [],
                "primaryLocation": this.locValue || [],
                [this.value3]: ["Yes"]
                };
            return postData
        },
        covertResponseData(res) {
            this.tableColumns.length = 0
            this.tableData.length = 0

            let keyName = "Overall Outcome"
            let posPerc = this.convertToFloat(res[keyName])
            for (const [key, value] of Object.entries(res)) {
                this.tableColumns.push({"prop" : key})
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


</style>