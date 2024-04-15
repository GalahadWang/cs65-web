<template>
    <div style="margin-left: 10px;">
        <div class="search-container">
            <el-input class="search-box" type="text" prefix-icon="el-icon-search" v-model="keyword"
                placeholder="Please enter words..."></el-input>
            <el-button class="search-button" type="primary" @click="onSearch">Search</el-button>
        </div>
        <div class="filter-container">
            <h2>Population</h2>
            <h4>Physical impairment/limitations as inclusion criterion?</h4>
            <el-select class="filter-options" v-model="value1"  placeholder="Please select">
                <el-option v-for="item in boolOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <h4 style="margin-left: 20px;">Physical impairment/limitations as inclusion criterion?</h4>
            <el-select class="filter-options" v-model="value2"  placeholder="Please select">
                <el-option v-for="item in boolOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
        </div>
        <div class="filter-container">
            <h2>Intervention details</h2>
            <h4>Type of physical activity (PA)</h4>
            <el-select class="filter-options" v-model="paValue" multiple placeholder="Please select">
                <el-option v-for="item in paOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <h4 style="margin-left: 20px;">Type of PA| Description</h4>
            <el-select class="filter-options" v-model="desValue" multiple placeholder="Please select">
                <el-option v-for="item in desOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <h4 style="margin-left: 20px;">Primary location</h4>
            <el-select class="filter-options" v-model="locValue" multiple placeholder="Please select">
                <el-option v-for="item in locOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
        </div>
        <div class="filter-container" >
            <h2>Outcomes</h2>
            <el-select class="filter-options" style="width: 600px; height: 55px; " v-model="value3" 
                placeholder="Please select">
                <el-option v-for="item in outOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <div class="pie-chart-container">
            <!-- 饼图进度条 -->
            <div ref="mychart" id="mychart" :style="{ float: 'right', width: '200px', height: '300px', marginLeft:'200px' }">
            </div>
        </div>
        </div>
        <div style="padding: 0">
            <DocumentList />
        </div>
    </div>

</template>
<script>
import * as echarts from "echarts";
import DocumentList from "@/components/HomeTab.vue";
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
                { label: 'Physical activity (PA) outcomes reported?', value: '1' },
                { label: 'Falls outcomes reported?', value: '2' },
                { label: 'Intrinsic capacity: Physical domain outcomes reported?', value: '3' },
                { label: 'Functional ability: Physical domain outcomes reported?', value: '4' },
                { label: 'Functional ability: Social Domain outcomes reported?', value: '5' },
                { label: 'Functional ability: cognitive & emotional domain outcomes reported?', value: '6' },
                { label: 'Wellbeing and Quality of life outcomes reported?', value: '7' }
            ],
            paOptions: [
                { label: 'Structured exercise', value: '1' },
                { label: 'Competitive Sport', value: '2' },
                { label: 'Excecise-based videogame', value: '3' },
                { label: 'Overall activity', value: '4' },
                { label: 'Recreation', value: '5' }
            ],
            desOptions: [
                { label: 'Multi-component', value: '1' },
                { label: 'Not applicable', value: '2' }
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
            locValue: []
        };

    },
    mounted() {
        this.initEcharts();
    },
    methods: {
        initEcharts() {
        const option = {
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
            data:[
                {value: 335, name: 'positive'},
                {value: 310, name: 'negative'},
            ],
            label: {
                show: false
            },
          }
        ]
      };
      const myChart = echarts.init(this.$refs.mychart);// 图标初始化
      myChart.setOption(option);// 渲染页面
      window.addEventListener("resize", () => {
        myChart.resize();
      });
    }
    }
};

</script>
<style scoped>
.search-container {
    /* 使容器充满整个视口 */
    display: flex;
    justify-content: center;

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
    margin-left: 80px;
    margin-top: 20px;
}

.filter-options {
    margin-left: 20px;
    width: 400px;
}
</style>