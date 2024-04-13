<template>
  <div class="dashboard" :class="{ 'zoomed': zoomedIndex !== null }">
    <div
      v-if="zoomedIndex !== null"
      class="overlay"
      @click.stop
      @click="toggleZoom(null)"
    ></div>

    <h2 class="dashboard-title">Physical activity interventions for older adults by different types</h2>
    <div
      class="card"
      v-for="(card, index) in cards"
      :key="index"
      @click.stop
      @click="toggleZoom(index)"
      :class="{ 'zoomed': zoomedIndex === index }"
    >
      <img :src="card.image" class="card-image" alt="Card Image">
      <div class="card-content">
        <div class="see-more">See more</div>
        <div class="more-options">...</div>
        <div class="title">{{ card.title }}</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data () {
    return {
      cards: [
        { image: require('@/assets/fig1.jpg'), title: 'Activity' },
        { image: require('@/assets/fig2.jpg'), title: 'Structure exercise' },
        { image: require('@/assets/fig3.jpg'), title: 'Multicomponent' },
        { image: require('@/assets/fig4.jpg'), title: 'Recreation/sport' }
      ],
      zoomedIndex: null
    }
  },
  methods: {
    toggleZoom (index) {
      this.zoomedIndex = index === this.zoomedIndex ? null : index
    }
  }
}
</script>

<style scoped>
.dashboard {
  margin-left: 100px;
  display: flex;
  flex-wrap: wrap;
  position: relative;
}

.dashboard-title {
  position: absolute;
  margin-top: 10px;
  max-width: calc(100%);
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1;
}

.card {
  width: 200px;
  margin-top: 100px;
  margin-right: 30px;
  border: 2px solid #ccc;
  border-radius: 5px;
  cursor: pointer;
  position: relative;
  background-color: white;
  z-index: 2;
}

.card.zoomed {
  position: fixed;
  top: 50%;
  left: calc(50% + 100px);
  transform: translate(-50%, -65%) scale(1);
  width: calc(100% - 220px);
  height: calc(100% - 40px);
  z-index: 4;
}

.card.zoomed .card-image {
  width: 90%;
  height: 90%;
}

.card-image {
  width: 150px;
  height: 150px;
  margin-top: 30px;
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
}

.card-content {
  padding: 10px;
  text-align: center;
}

.see-more {
  position: absolute;
  top: 0;
  left: 0;
  background-color: rgba(255, 255, 255, 0.8);
  padding: 5px;
}

.more-options {
  position: absolute;
  top: 0;
  right: 0;
  background-color: rgba(255, 255, 255, 0.8);
  padding: 5px;
}

.title {
  position: absolute;
  bottom: 1px;
  left: 0;
  width: 100%;
  margin-bottom: 0;
  font-weight: bold;
}
</style>
