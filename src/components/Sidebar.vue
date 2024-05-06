<!-- Sidebar.vue -->
<template>
  <div class="sidebar">
    <router-link to="/" class="sidebar-link"><i class="el-icon-menu"></i>&nbsp;&nbsp;Home</router-link>
    <router-link to="/dashboard" class="sidebar-link"><i class="el-icon-data-board"></i>&nbsp;&nbsp;Dashboard</router-link>
    <router-link to="/Search" class="sidebar-link"><i class="el-icon-search"></i>&nbsp;&nbsp;Search</router-link>
    <button @click="downloadCitation" class="download-button"><i class="el-icon-download"></i>&nbsp;&nbsp;Download</button>
  </div>
</template>

<script>
export default {
  name: 'Sidebar',
  methods: {
  async downloadCitation() {
    try {
      const response = await fetch('http://localhost:8081/maindata/mainSearch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          typeOfPA: ["Overall activity"],
          paOutcomesReported: ["Yes"]
        })
      });
      
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      const data = await response.json();
      
      // 构建文献引用
      const references = data.data.map(item => {
        // 删除倒数第六位
        const authorYearWithoutSixth = item.authorYear.substring(0, item.authorYear.length - 6) + item.authorYear.substring(item.authorYear.length - 5);
        // 获取最后四位年份
        const year = authorYearWithoutSixth.slice(-4);
        // 在最后四位年份前后加上括号
        const authorYearFormatted = `${authorYearWithoutSixth.slice(0, -4)}(${year})`;
        return `${authorYearFormatted}. ${item.title}. doi: ${item.doi}`;
        });

      // 将文献引用转换为字符串
      const referencesString = references.join('\n\n');

       // 在控制台输出reference数据
       console.log(references);

      // 创建一个Blob对象，并将字符串数据放入其中
      const blob = new Blob([referencesString], { type: 'text/plain' });

      // 创建一个URL对象，用于生成文件下载链接
      const url = window.URL.createObjectURL(blob);

      // 创建一个<a>标签，设置其href属性为URL对象，并设置download属性为文件名
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'References.txt');

      // 将<a>标签添加到页面中
      document.body.appendChild(link);

      // 模拟点击<a>标签来触发下载
      link.click();

      // 释放URL对象，以防内存泄漏
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error('There was a problem with the fetch operation:', error);
    }
  }
}
}
</script>

<style>
.sidebar {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  width: 200px;
  background-color: #8244FD;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-top: 100px;
}

.sidebar-link {
  padding: 30px;
  color: white;
  text-decoration: none;
  text-align: center;
}

.sidebar-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

/* 圆角按钮样式 */
.download-button {
  padding: 20px 20px;
  background-color: #786add;
  color: white;
  border: none;
  border-radius: 15px; /* 圆角半径设置为按钮高度的一半 */
  cursor: pointer;
  transition: background-color 0.3s;
  text-align: center;
}

.download-button:hover {
  background-color: #5A4BD1;
}
</style>
