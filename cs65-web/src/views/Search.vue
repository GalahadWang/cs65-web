<template>
    <div>
        <div class="search-container">
            <el-input class="search-box" type="text" prefix-icon="el-icon-search" v-model="keyword"
                placeholder="Please enter words..."></el-input>
            <el-button class="search-button" type="primary" @click="onSearch">Search</el-button>
        </div>
        <div class="filter-container">
            <h2>Population</h2>
            <el-select class="filter-options" v-model="value1" multiple placeholder="Please select">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <h2 style="margin-left: 20px;">Intervention details</h2>
            <el-select class="filter-options" v-model="value2" multiple placeholder="Please select">
                <el-option v-for="item in inOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
        </div>
        <div class="filter-container" style="margin-top: -5px;">
            <h2>Outcomes</h2>
            <el-select class="filter-options" style="width: 600px; height: 55px; " v-model="value3" multiple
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
    </div>

</template>
<script>
import * as echarts from "echarts";

export default {
    data() {
        return {
            selectedValue: '', // 用于存储选中的值
            options: [ // 选项数组
                { label: 'Physical impairment/limitations as inclusion criterion?', value: '1' },
                { label: 'Cognitive impairment or low mood as inclusion criterion?', value: '2' }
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
            keyword: '',
            value1: [],
            value2: [],
            value3: []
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
    display: flex;
    margin-left: 80px;
    margin-top: 20px;
}

.filter-options {
    margin-left: 20px;
    margin-top: 15px;
    width: 400px;
}
</style>