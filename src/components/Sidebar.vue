<!-- Sidebar.vue -->
<template>
  <div class="sidebar">
    <router-link to="/" class="sidebar-link"><i class="el-icon-s-home"></i>&nbsp;&nbsp;Home</router-link>
    <router-link to="/dashboard" class="sidebar-link"><i class="el-icon-data-board"></i>&nbsp;&nbsp;Dashboard</router-link>
    <router-link to="/Search" class="sidebar-link"><i class="el-icon-s-data"></i>&nbsp;&nbsp;Positive Result</router-link>
    <button @click="downloadCitation" class="download-button"><i class="el-icon-download"></i>&nbsp;&nbsp;Download Citation</button>
  </div>
</template>

<script>
export default {
  name: 'Sidebar',
  props: {
    showData: {}
  },
  methods: {
  async downloadCitation() {
    try {
      // const response = await fetch('http://localhost:8081/maindata/mainSearch', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify({
      //     typeOfPA: ["Overall activity"],
      //     paOutcomesReported: ["Yes"]
      //   })
      // });
      
      // if (!response.ok) {
      //   throw new Error('Network response was not ok');
      // }
      
      //const data = await response.json();
      // 深拷贝 showData 数组
      const data = JSON.parse(JSON.stringify(this.showData));
      //const data = this.showData;
      console.log(data);
      // Sort data by the first letter of the title
      data.sort((a, b) => {
            const titleA = a.title.charAt(0).toLowerCase();
            const titleB = b.title.charAt(0).toLowerCase();
            if (titleA < titleB) return -1;
            if (titleA > titleB) return 1;
            return 0;
        });
      
      let bibEntries = '';
      let harvardCitations = [];

      // 处理每个返回的数据项
      for (const item of data) {
        const { firstAuthor, year, title, doi, authorYear } = item;

        // 将作者和年份解析为数组
        const authors = authorYear.slice(0, -6); // 去除最后的年份部分
        const parsedYear = authorYear.slice(-4); // 获取年份部分

        // 构建哈佛格式的引用
        const harvardCitation = `\n\n${authors} (${parsedYear}) "${title}", DOI: ${doi}`;
        
        const bibEntry = `@article{${doi},\n` + 
        `  author = {${authors}},\n` + 
        `  title = {${title}},\n` + 
        `  year = {${parsedYear}},\n` + 
        `  doi = {${doi}},\n` + 
        ` }\n\n`;

        bibEntries += bibEntry;
        harvardCitations.push(harvardCitation);
      }

      // 对哈佛引用数组按作者的首字母排序
      harvardCitations.sort((a, b) => {
          const authorA = a.split(' ')[0].toLowerCase(); // 获取第一个作者名的首字母
          const authorB = b.split(' ')[0].toLowerCase(); // 获取第一个作者名的首字母
          if (authorA < authorB) return -1;
          if (authorA > authorB) return 1;
          return 0;
        });
      console.log("Harvard Format sorted by initial letter:\n", harvardCitations.join('\n'));

      // // 构建文献引用
      // const references = data.data.map(item => {
      //   // 删除倒数第六位
      //   const authorYearWithoutSixth = item.authorYear.substring(0, item.authorYear.length - 6) + item.authorYear.substring(item.authorYear.length - 5);
      //   // 获取最后四位年份
      //   const year = authorYearWithoutSixth.slice(-4);
      //   // 在最后四位年份前后加上括号
      //   const authorYearFormatted = `${authorYearWithoutSixth.slice(0, -4)}(${year})`;
      //   return `${authorYearFormatted}. ${item.title}. doi: ${item.doi}`;
      //   });

      // // 将文献引用转换为字符串
      // const referencesString = references.join('\n\n');

      //  // 在控制台输出reference数据
      //  console.log(references);

      // 创建一个Blob对象，并将字符串数据放入其中
      const blob = new Blob([bibEntries], { type: 'text/plain' });

      // 创建一个URL对象，用于生成文件下载链接
      const url = window.URL.createObjectURL(blob);

      // 创建一个<a>标签，设置其href属性为URL对象，并设置download属性为文件名
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'References.bib');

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

<style scoped>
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
  padding: 35px;
  color: white;
  text-decoration: none;
  text-align: center;
}

.sidebar-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

/* 圆角按钮样式 */
.download-button {
  margin: 10px;
  margin-top: auto;
  padding: 20px; /* 减少 padding 使按钮不要太高 */
  background-color: #8071ed;
  color: white;
  border: none;
  border-radius: 10px; /* 圆角半径设置为按钮高度的一半 */
  cursor: pointer;
  transition: background-color 0.3s;
  text-align: center;
  display: flex; /* 使用 Flexbox 布局 */
  flex-direction: column; /* 设置为垂直方向排列 */
  align-items: center; /* 水平居中 */
  justify-content: center; /* 垂直居中 */
}

/* 悬停时的样式 */
.download-button:hover {
  background-color: #aaa0f3;
}

/* 图标样式 */
.download-button i {
  margin-bottom: 5px; /* 图标下移一些 */
}
</style>
