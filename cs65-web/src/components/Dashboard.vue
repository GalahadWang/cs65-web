<template>
  <v-app
    style="margin-left: 100px; background-color: #f2f2f2;"
  >
    <v-container
      max-width="1400"
      style="background-color: #f2f2f2;"
    >
      <v-sheet
      class="mx-auto"
      elevation="0"
      max-width="1400"
      borderless
      style="background-color: #f2f2f2;"
      >
        <v-slide-group
          v-model="model"
          class="pa-4"
          show-arrows
          borderless
        >
          <v-slide-item
            v-for="card in cards"
            :key="card.index"
            v-slot="{ active, toggle }"
          >
            <v-Card
              :color="active ? 'primary' : 'grey lighten-1'"
              class="ma-4"
              height="150"
              width="200"
              @click="toggle"
            >
              <v-img
                :src="card.src"
                height=100
                width=200
              >
                <v-row
                  class="fill-height"
                  align="center"
                  justify="center"
                >
                  <v-scale-transition>
                    <v-icon
                      v-if="active"
                      color="purple"
                      size="48"
                      v-text="'mdi-close-circle-outline'"
                    ></v-icon>
                  </v-scale-transition>
                </v-row>
              </v-img>
              <v-card-title
                  height="50"
                >
                  fig x: title
                </v-card-title>
            </v-card>
          </v-slide-item>
        </v-slide-group>

        <v-expand-transition>
          <v-sheet
            v-if="model != null"
            tile
            style="background-color: #f2f2f2;"
          >
            <v-row
              class="fill-height"
              align="center"
              justify="center"
            >
              <v-Card
                class="ma-4"
                style="background-color: #f2f2f2;"
              >
                <v-card-title
                  height="100"
                >
                  fig x: title
                </v-card-title>
                <v-img
                  :src= "cards.at(model).src"
                  height="700"
                  width="1200"
                >
                  <v-btn
                    fab
                    elevation="0"
                    v-for="(area, index) in cards.at(model).areas"
                    :key="index"
                    :style="{ position: 'absolute', top: area.top, left: area.left, width: area.width, height: area.height }"
                    @click="handleAreaClick(area)"
                    color="white"
                  >
                  </v-btn>
                </v-img>
              </v-card>
            </v-row>
          </v-sheet>
        </v-expand-transition>
      </v-sheet>
    </v-container>
  </v-app>
</template>

<script>
export default {
  data: () => ({
    model: null,
    cards: [
      { title: 'Pre-fab homes',
        src: require('@/assets/fig1.jpg'),
        areas: [
          { top: '180px', left: '292px', width: '50px', height: '50px', name: 'Area 1.1.1' },
          { top: '180px', left: '368px', width: '50px', height: '50px', name: 'Area 1.1.2' },
          { top: '180px', left: '444px', width: '50px', height: '50px', name: 'Area 1.1.3' },
          { top: '180px', left: '520px', width: '50px', height: '50px', name: 'Area 1.1.4' },
          { top: '180px', left: '596px', width: '50px', height: '50px', name: 'Area 1.1.5' },
          { top: '180px', left: '672px', width: '50px', height: '50px', name: 'Area 1.1.6' },
          { top: '180px', left: '748px', width: '50px', height: '50px', name: 'Area 1.1.7' },
          { top: '180px', left: '824px', width: '50px', height: '50px', name: 'Area 1.1.8' },
          { top: '256px', left: '292px', width: '50px', height: '50px', name: 'Area 1.2.1' },
          { top: '256px', left: '368px', width: '50px', height: '50px', name: 'Area 1.2.2' },
          { top: '256px', left: '444px', width: '50px', height: '50px', name: 'Area 1.2.3' },
          { top: '256px', left: '520px', width: '50px', height: '50px', name: 'Area 1.2.4' },
          { top: '256px', left: '596px', width: '50px', height: '50px', name: 'Area 1.2.5' },
          { top: '256px', left: '672px', width: '50px', height: '50px', name: 'Area 1.2.6' },
          { top: '256px', left: '748px', width: '50px', height: '50px', name: 'Area 1.2.7' },
          { top: '256px', left: '824px', width: '50px', height: '50px', name: 'Area 1.2.8' },
          { top: '332px', left: '292px', width: '50px', height: '50px', name: 'Area 1.3.1' },
          { top: '332px', left: '368px', width: '50px', height: '50px', name: 'Area 1.3.2' },
          { top: '332px', left: '444px', width: '50px', height: '50px', name: 'Area 1.3.3' },
          { top: '332px', left: '520px', width: '50px', height: '50px', name: 'Area 1.3.4' },
          { top: '332px', left: '596px', width: '50px', height: '50px', name: 'Area 1.3.5' },
          { top: '332px', left: '672px', width: '50px', height: '50px', name: 'Area 1.3.6' },
          { top: '332px', left: '748px', width: '50px', height: '50px', name: 'Area 1.3.7' },
          { top: '332px', left: '824px', width: '50px', height: '50px', name: 'Area 1.3.8' },
          { top: '408px', left: '292px', width: '50px', height: '50px', name: 'Area 1.4.1' },
          { top: '408px', left: '368px', width: '50px', height: '50px', name: 'Area 1.4.2' },
          { top: '408px', left: '444px', width: '50px', height: '50px', name: 'Area 1.4.3' },
          { top: '408px', left: '520px', width: '50px', height: '50px', name: 'Area 1.4.4' },
          { top: '408px', left: '596px', width: '50px', height: '50px', name: 'Area 1.4.5' },
          { top: '408px', left: '672px', width: '50px', height: '50px', name: 'Area 1.4.6' },
          { top: '408px', left: '748px', width: '50px', height: '50px', name: 'Area 1.4.7' },
          { top: '408px', left: '824px', width: '50px', height: '50px', name: 'Area 1.4.8' }
        ]
      },
      { title: 'Favorite road trips',
        src: require('@/assets/fig2.jpg'),
        areas: [
          { top: '137px', left: '265px', width: '50px', height: '50px', name: 'Area 2.1.1' },
          { top: '137px', left: '332px', width: '50px', height: '50px', name: 'Area 2.1.2' },
          { top: '137px', left: '399px', width: '50px', height: '50px', name: 'Area 2.1.3' },
          { top: '137px', left: '467px', width: '50px', height: '50px', name: 'Area 2.1.4' },
          { top: '137px', left: '534px', width: '50px', height: '50px', name: 'Area 2.1.5' },
          { top: '137px', left: '600px', width: '50px', height: '50px', name: 'Area 2.1.6' },
          { top: '137px', left: '670px', width: '50px', height: '50px', name: 'Area 2.1.7' },
          { top: '137px', left: '738px', width: '50px', height: '50px', name: 'Area 2.1.8' },
          { top: '205px', left: '265px', width: '50px', height: '50px', name: 'Area 2.2.1' },
          { top: '205px', left: '332px', width: '50px', height: '50px', name: 'Area 2.2.2' },
          { top: '205px', left: '399px', width: '50px', height: '50px', name: 'Area 2.2.3' },
          { top: '205px', left: '467px', width: '50px', height: '50px', name: 'Area 2.2.4' },
          { top: '205px', left: '534px', width: '50px', height: '50px', name: 'Area 2.2.5' },
          { top: '205px', left: '600px', width: '50px', height: '50px', name: 'Area 2.2.6' },
          { top: '205px', left: '670px', width: '50px', height: '50px', name: 'Area 2.2.7' },
          { top: '205px', left: '738px', width: '50px', height: '50px', name: 'Area 2.2.8' },
          { top: '273px', left: '265px', width: '50px', height: '50px', name: 'Area 2.3.1' },
          { top: '273px', left: '332px', width: '50px', height: '50px', name: 'Area 2.3.2' },
          { top: '273px', left: '399px', width: '50px', height: '50px', name: 'Area 2.3.3' },
          { top: '273px', left: '467px', width: '50px', height: '50px', name: 'Area 2.3.4' },
          { top: '273px', left: '534px', width: '50px', height: '50px', name: 'Area 2.3.5' },
          { top: '273px', left: '600px', width: '50px', height: '50px', name: 'Area 2.3.6' },
          { top: '273px', left: '670px', width: '50px', height: '50px', name: 'Area 2.3.7' },
          { top: '273px', left: '738px', width: '50px', height: '50px', name: 'Area 2.3.8' },
          { top: '341px', left: '265px', width: '50px', height: '50px', name: 'Area 2.4.1' },
          { top: '341px', left: '332px', width: '50px', height: '50px', name: 'Area 2.4.2' },
          { top: '341px', left: '399px', width: '50px', height: '50px', name: 'Area 2.4.3' },
          { top: '341px', left: '467px', width: '50px', height: '50px', name: 'Area 2.4.4' },
          { top: '341px', left: '534px', width: '50px', height: '50px', name: 'Area 2.4.5' },
          { top: '341px', left: '600px', width: '50px', height: '50px', name: 'Area 2.4.6' },
          { top: '341px', left: '670px', width: '50px', height: '50px', name: 'Area 2.4.7' },
          { top: '341px', left: '738px', width: '50px', height: '50px', name: 'Area 2.4.8' },
          { top: '409px', left: '265px', width: '50px', height: '50px', name: 'Area 2.5.1' },
          { top: '409px', left: '332px', width: '50px', height: '50px', name: 'Area 2.5.2' },
          { top: '409px', left: '399px', width: '50px', height: '50px', name: 'Area 2.5.3' },
          { top: '409px', left: '467px', width: '50px', height: '50px', name: 'Area 2.5.4' },
          { top: '409px', left: '534px', width: '50px', height: '50px', name: 'Area 2.5.5' },
          { top: '409px', left: '600px', width: '50px', height: '50px', name: 'Area 2.5.6' },
          { top: '409px', left: '670px', width: '50px', height: '50px', name: 'Area 2.5.7' },
          { top: '409px', left: '738px', width: '50px', height: '50px', name: 'Area 2.5.8' },
          { top: '477px', left: '265px', width: '50px', height: '50px', name: 'Area 2.6.1' },
          { top: '477px', left: '332px', width: '50px', height: '50px', name: 'Area 2.6.2' },
          { top: '477px', left: '399px', width: '50px', height: '50px', name: 'Area 2.6.3' },
          { top: '477px', left: '467px', width: '50px', height: '50px', name: 'Area 2.6.4' },
          { top: '477px', left: '534px', width: '50px', height: '50px', name: 'Area 2.6.5' },
          { top: '477px', left: '600px', width: '50px', height: '50px', name: 'Area 2.6.6' },
          { top: '477px', left: '670px', width: '50px', height: '50px', name: 'Area 2.6.7' },
          { top: '477px', left: '738px', width: '50px', height: '50px', name: 'Area 2.6.8' }
        ]
      },
      { title: 'Best airlines',
        src: require('@/assets/fig3.jpg'),
        areas: [
          { top: '180px', left: '292px', width: '50px', height: '50px', name: 'Area 3.1.1' },
          { top: '180px', left: '368px', width: '50px', height: '50px', name: 'Area 3.1.2' },
          { top: '180px', left: '444px', width: '50px', height: '50px', name: 'Area 3.1.3' },
          { top: '180px', left: '520px', width: '50px', height: '50px', name: 'Area 3.1.4' },
          { top: '180px', left: '596px', width: '50px', height: '50px', name: 'Area 3.1.5' },
          { top: '180px', left: '672px', width: '50px', height: '50px', name: 'Area 3.1.6' },
          { top: '180px', left: '748px', width: '50px', height: '50px', name: 'Area 3.1.7' },
          { top: '180px', left: '824px', width: '50px', height: '50px', name: 'Area 3.1.8' }
        ]
      },
      { title: 'Best airlines1',
        src: require('@/assets/fig4.jpg'),
        areas: [
          { top: '180px', left: '292px', width: '50px', height: '50px', name: 'Area 1.1.1' },
          { top: '180px', left: '368px', width: '50px', height: '50px', name: 'Area 1.1.2' },
          { top: '180px', left: '444px', width: '50px', height: '50px', name: 'Area 1.1.3' },
          { top: '180px', left: '520px', width: '50px', height: '50px', name: 'Area 1.1.4' },
          { top: '180px', left: '596px', width: '50px', height: '50px', name: 'Area 1.1.5' },
          { top: '180px', left: '672px', width: '50px', height: '50px', name: 'Area 1.1.6' },
          { top: '180px', left: '748px', width: '50px', height: '50px', name: 'Area 1.1.7' },
          { top: '180px', left: '824px', width: '50px', height: '50px', name: 'Area 1.1.8' }
        ]
      }
    ]
  }),
  methods: {
    handleImageClick () {
    },
    handleAreaClick (area) {
    }
  }
}
</script>
