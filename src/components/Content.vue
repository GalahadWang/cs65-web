<template>
  <div class="content">
    <h1>Welcome to the Searchable Database </h1>
    <p>To Facilitate Dissemination of Evidence on Physical Activity Programs and Services for Older People</p>
    <br>
    <div class="card">
      <h2>Impact of physical activity programs and services for older adults: a rapid review</h2>
      <p>Authors: Marina B. Pinheiro, Juliana S. Oliveira, Jennifer N. Baldwin, Leanne Hassett, Nathalia Costa, Heidi Gilchrist, Belinda Wang, Wing Kwok, Bruna S. Albuquerque, Luiza R. Pivotto, Ana Paula M. C. Carvalho-Silva, Sweekriti Sharma, Steven Gilbert, Adrian Bauman, Fiona C. Bull, Juana Willumsen, Catherine Sherrington & Anne Tiedemann</p>
      <a href="https://ijbnpa.biomedcentral.com/articles/10.1186/s12966-022-01318-9#Abs1" class="learn-more" target="_blank">Learn more</a>
    </div>
    <div class="card">
      <div class="card-content">
        <img src="@/assets/fig_cover1.png" alt="Cover Image" class="card-image">
        <div class="card-details">
          <h2>Promoting physical activity for older people: <br>a toolkit for action</h2>
          <p>Citation: World Health Organization. (2023). Promoting physical activity for older people: a toolkit for action. World Health Organization. License: CC BY-NC-SA 3.0 IGO</p>
          <a href="https://iris.who.int/handle/10665/373332" class="learn-more" target="_blank">Learn more</a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
h1 {
  margin-top: 20px;
}

.card h2 {
  font-size: 22px;
  font-weight: bold;
  color: #333;
}

.content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.card {
  width: 800px;
  padding: 20px;
  margin: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  background-color: #f9f9f9;
}

.card h2 {
  font-size: 20px;
  margin-bottom: 10px;
}

.card-content {
  display: flex;
  align-items: center;
}

.card-image {
  width: 150px;
  border-radius: 10px 0 0 10px;
}

.card-details {
  flex: 1;
  padding-left: 20px;
}

.card p {
  margin-bottom: 10px;
}

.learn-more {
  display: block;
  text-align: center;
  padding: 10px 20px;
  background-color: #8244FD;
  color: white;
  text-decoration: none;
  border-radius: 5px;
}

.learn-more:hover {
  background-color: #9057fe; 
}
</style>
