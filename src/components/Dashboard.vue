<template>
  <v-app
    style="margin-left: 100px; background-color: #f2f2f2; height: 2000px"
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
              <v-card-title class="subtitle-2" height="50">
                  {{ card.ShortTitle }}
                </v-card-title>
            </v-card>
          </v-slide-item>
        </v-slide-group>

        <v-expand-transition>
          <v-sheet
            v-if="model != null"
            tile
            style="background-color: #f2f2f2;"
            width=1200           
          >
            <v-row
              class="fill-height"
              align="center"
              justify="center"
            >
              <v-Card
                class="ma-4"
                style="background-color: #f2f2f2;"
                width=1200
              >
                <v-card-title
                  height="100"
                  top="0"
                >
                  {{ cards.at(model).title }}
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
                    @click="handleAreaClick(area.name)"
                    color="transparent"
                  >
                  </v-btn>
                </v-img>
                <div style="padding: 0" class="container">
                  <DocumentList :baseData = "baseData"/>
                </div>
              </v-card>
            </v-row>
          </v-sheet>
        </v-expand-transition>
      </v-sheet>
    </v-container>
  </v-app>
</template>

<script>
import DocumentList from './HomeTab.vue';
import axios from 'axios';
import API_CONFIG from '../apiConfig/apiConfig';
export default {
  components: {
    DocumentList
  },
  data: () => ({
    model: null,
    attributes: [
      { figs: 1,
        rowsTitle:["typeOfPA","typeOfPA","typeOfPA","typeOfPA",],
        rows: [[],["Overall activity"],["Structured exercise","Exercise-based videogame"],["Recreation","Competitive sport"]],
        cols: [
          [""],
          ["paOutcomesReported"],
          ["fallsOutcomesReported"],
          ["intrinsicCapacityPhysicalDomainOutcomesReported"],
          ["faPhysicalDomainOutcomesReported"],
          ["faSocialDomainOutcomesReported"],
          ["faCognitiveEmotionalDomainOutcomesReported"],
          ["wellbeingAndQualityOfLifeOutcomesReported"]
        ]
      },
      { figs: 2,
        rowsTitle:["typeOfPA","typeOfPADescription","typeOfPADescription","typeOfPADescription","typeOfPADescription","typeOfPADescription",],
        rows: [["Structured exercise"],["Balance"],["Strength, resistance, power "],["Walking/wheeling "],["Endurance"],["Multi-component "]],
        cols: [
          [""],
          ["paOutcomesReported"],
          ["fallsOutcomesReported"],
          ["intrinsicCapacityPhysicalDomainOutcomesReported"],
          ["faPhysicalDomainOutcomesReported"],
          ["faSocialDomainOutcomesReported"],
          ["faCognitiveEmotionalDomainOutcomesReported"],
          ["wellbeingAndQualityOfLifeOutcomesReported"]
        ]
      },
      { figs: 3,
        rowsTitle:["typeOfPA","typeOfPADescription","typeOfPADescription","typeOfPADescription","typeOfPADescription","typeOfPA",],
        rows: [["Recreation","Competitive sport"],["Tai Chi "],["Yoga","Pilates"],["Dance "],[""],["Competitive sport"]],
        cols: [
          [""],
          ["paOutcomesReported"],
          ["fallsOutcomesReported"],
          ["intrinsicCapacityPhysicalDomainOutcomesReported"],
          ["faPhysicalDomainOutcomesReported"],
          ["faSocialDomainOutcomesReported"],
          ["faCognitiveEmotionalDomainOutcomesReported"],
          ["wellbeingAndQualityOfLifeOutcomesReported"]
        ]
      },
      { figs: 4,
        rowsTitle:["typeOfPA","typeOfPADescription","typeOfPADescription","typeOfPADescription","typeOfPA",],
        rows: [[""],["balance"],["strength"],["walking"],["endurance"]],
        cols: [
          [""],
          ["paOutcomesReported"],
          ["fallsOutcomesReported"],
          ["intrinsicCapacityPhysicalDomainOutcomesReported"],
          ["faPhysicalDomainOutcomesReported"],
          ["faSocialDomainOutcomesReported"],
          ["faCognitiveEmotionalDomainOutcomesReported"],
          ["wellbeingAndQualityOfLifeOutcomesReported"]
        ]
      }
    ],
    cards: [
      { title: 'Fig 3. Physical activity in all populations and locations by type of activity',
        ShortTitle: 'Physical Activity',
        src: require('@/assets/fig1.jpg'),
        areas: [
          { top: '180px', left: '299px', width: '50px', height: '50px', name: '1.1.1' },
          { top: '180px', left: '375px', width: '50px', height: '50px', name: '1.1.2' },
          { top: '180px', left: '451px', width: '50px', height: '50px', name: '1.1.3' },
          { top: '180px', left: '527px', width: '50px', height: '50px', name: '1.1.4' },
          { top: '180px', left: '603px', width: '50px', height: '50px', name: '1.1.5' },
          { top: '180px', left: '679px', width: '50px', height: '50px', name: '1.1.6' },
          { top: '180px', left: '754px', width: '50px', height: '50px', name: '1.1.7' },
          { top: '180px', left: '830px', width: '50px', height: '50px', name: '1.1.8' },
          { top: '256px', left: '299px', width: '50px', height: '50px', name: '1.2.1' },
          { top: '256px', left: '375px', width: '50px', height: '50px', name: '1.2.2' },
          { top: '256px', left: '451px', width: '50px', height: '50px', name: '1.2.3' },
          { top: '256px', left: '527px', width: '50px', height: '50px', name: '1.2.4' },
          { top: '256px', left: '603px', width: '50px', height: '50px', name: '1.2.5' },
          { top: '256px', left: '679px', width: '50px', height: '50px', name: '1.2.6' },
          { top: '256px', left: '754px', width: '50px', height: '50px', name: '1.2.7' },
          { top: '256px', left: '830px', width: '50px', height: '50px', name: '1.2.8' },
          { top: '332px', left: '299px', width: '50px', height: '50px', name: '1.3.1' },
          { top: '332px', left: '375px', width: '50px', height: '50px', name: '1.3.2' },
          { top: '332px', left: '451px', width: '50px', height: '50px', name: '1.3.3' },
          { top: '332px', left: '527px', width: '50px', height: '50px', name: '1.3.4' },
          { top: '332px', left: '603px', width: '50px', height: '50px', name: '1.3.5' },
          { top: '332px', left: '679px', width: '50px', height: '50px', name: '1.3.6' },
          { top: '332px', left: '754px', width: '50px', height: '50px', name: '1.3.7' },
          { top: '332px', left: '830px', width: '50px', height: '50px', name: '1.3.8' },
          { top: '408px', left: '299px', width: '50px', height: '50px', name: '1.4.1' },
          { top: '408px', left: '375px', width: '50px', height: '50px', name: '1.4.2' },
          { top: '408px', left: '451px', width: '50px', height: '50px', name: '1.4.3' },
          { top: '408px', left: '527px', width: '50px', height: '50px', name: '1.4.4' },
          { top: '408px', left: '603px', width: '50px', height: '50px', name: '1.4.5' },
          { top: '408px', left: '679px', width: '50px', height: '50px', name: '1.4.6' },
          { top: '408px', left: '754px', width: '50px', height: '50px', name: '1.4.7' },
          { top: '408px', left: '830px', width: '50px', height: '50px', name: '1.4.8' }
        ]
      },
      { title: 'Fig 7. Physical activity in all locations by type of structured exercise',
        ShortTitle: 'Structured Exercise',
        src: require('@/assets/fig2.jpg'),
        areas: [
          { top: '137px', left: '273px', width: '50px', height: '50px', name: '2.1.1' },
          { top: '137px', left: '339px', width: '50px', height: '50px', name: '2.1.2' },
          { top: '137px', left: '407px', width: '50px', height: '50px', name: '2.1.3' },
          { top: '137px', left: '474px', width: '50px', height: '50px', name: '2.1.4' },
          { top: '137px', left: '542px', width: '50px', height: '50px', name: '2.1.5' },
          { top: '137px', left: '609px', width: '50px', height: '50px', name: '2.1.6' },
          { top: '137px', left: '677px', width: '50px', height: '50px', name: '2.1.7' },
          { top: '137px', left: '745px', width: '50px', height: '50px', name: '2.1.8' },
          { top: '205px', left: '273px', width: '50px', height: '50px', name: '2.2.1' },
          { top: '205px', left: '339px', width: '50px', height: '50px', name: '2.2.2' },
          { top: '205px', left: '407px', width: '50px', height: '50px', name: '2.2.3' },
          { top: '205px', left: '474px', width: '50px', height: '50px', name: '2.2.4' },
          { top: '205px', left: '542px', width: '50px', height: '50px', name: '2.2.5' },
          { top: '205px', left: '609px', width: '50px', height: '50px', name: '2.2.6' },
          { top: '205px', left: '677px', width: '50px', height: '50px', name: '2.2.7' },
          { top: '205px', left: '745px', width: '50px', height: '50px', name: '2.2.8' },
          { top: '273px', left: '273px', width: '50px', height: '50px', name: '2.3.1' },
          { top: '273px', left: '339px', width: '50px', height: '50px', name: '2.3.2' },
          { top: '273px', left: '407px', width: '50px', height: '50px', name: '2.3.3' },
          { top: '273px', left: '474px', width: '50px', height: '50px', name: '2.3.4' },
          { top: '273px', left: '542px', width: '50px', height: '50px', name: '2.3.5' },
          { top: '273px', left: '609px', width: '50px', height: '50px', name: '2.3.6' },
          { top: '273px', left: '677px', width: '50px', height: '50px', name: '2.3.7' },
          { top: '273px', left: '745px', width: '50px', height: '50px', name: '2.3.8' },
          { top: '341px', left: '273px', width: '50px', height: '50px', name: '2.4.1' },
          { top: '341px', left: '339px', width: '50px', height: '50px', name: '2.4.2' },
          { top: '341px', left: '407px', width: '50px', height: '50px', name: '2.4.3' },
          { top: '341px', left: '474px', width: '50px', height: '50px', name: '2.4.4' },
          { top: '341px', left: '542px', width: '50px', height: '50px', name: '2.4.5' },
          { top: '341px', left: '609px', width: '50px', height: '50px', name: '2.4.6' },
          { top: '341px', left: '677px', width: '50px', height: '50px', name: '2.4.7' },
          { top: '341px', left: '745px', width: '50px', height: '50px', name: '2.4.8' },
          { top: '408px', left: '273px', width: '50px', height: '50px', name: '2.5.1' },
          { top: '408px', left: '339px', width: '50px', height: '50px', name: '2.5.2' },
          { top: '408px', left: '407px', width: '50px', height: '50px', name: '2.5.3' },
          { top: '408px', left: '474px', width: '50px', height: '50px', name: '2.5.4' },
          { top: '408px', left: '542px', width: '50px', height: '50px', name: '2.5.5' },
          { top: '408px', left: '609px', width: '50px', height: '50px', name: '2.5.6' },
          { top: '408px', left: '677px', width: '50px', height: '50px', name: '2.5.7' },
          { top: '408px', left: '745px', width: '50px', height: '50px', name: '2.5.8' },
          { top: '476px', left: '273px', width: '50px', height: '50px', name: '2.6.1' },
          { top: '476px', left: '339px', width: '50px', height: '50px', name: '2.6.2' },
          { top: '476px', left: '407px', width: '50px', height: '50px', name: '2.6.3' },
          { top: '476px', left: '474px', width: '50px', height: '50px', name: '2.6.4' },
          { top: '476px', left: '542px', width: '50px', height: '50px', name: '2.6.5' },
          { top: '476px', left: '609px', width: '50px', height: '50px', name: '2.6.6' },
          { top: '476px', left: '677px', width: '50px', height: '50px', name: '2.6.7' },
          { top: '476px', left: '745px', width: '50px', height: '50px', name: '2.6.8' }
        ]
      },
      { title: 'Fig 14. Physical activity in all locations by type of recreation_sport',
        ShortTitle: 'Recreational Activities',
        src: require('@/assets/fig3.jpg'),
        areas: [
          { top: '142px', left: '263px', width: '50px', height: '50px', name: '3.1.1' },
          { top: '142px', left: '333px', width: '50px', height: '50px', name: '3.1.2' },
          { top: '142px', left: '402px', width: '50px', height: '50px', name: '3.1.3' },
          { top: '142px', left: '472px', width: '50px', height: '50px', name: '3.1.4' },
          { top: '142px', left: '542px', width: '50px', height: '50px', name: '3.1.5' },
          { top: '142px', left: '612px', width: '50px', height: '50px', name: '3.1.6' },
          { top: '142px', left: '681px', width: '50px', height: '50px', name: '3.1.7' },
          { top: '142px', left: '751px', width: '50px', height: '50px', name: '3.1.8' },
          { top: '209px', left: '263px', width: '50px', height: '50px', name: '3.2.1' },
          { top: '209px', left: '333px', width: '50px', height: '50px', name: '3.2.2' },
          { top: '209px', left: '402px', width: '50px', height: '50px', name: '3.2.3' },
          { top: '209px', left: '472px', width: '50px', height: '50px', name: '3.2.4' },
          { top: '209px', left: '542px', width: '50px', height: '50px', name: '3.2.5' },
          { top: '209px', left: '612px', width: '50px', height: '50px', name: '3.2.6' },
          { top: '209px', left: '681px', width: '50px', height: '50px', name: '3.2.7' },
          { top: '209px', left: '751px', width: '50px', height: '50px', name: '3.2.8' },
          { top: '274px', left: '263px', width: '50px', height: '50px', name: '3.3.1' },
          { top: '274px', left: '333px', width: '50px', height: '50px', name: '3.3.2' },
          { top: '274px', left: '402px', width: '50px', height: '50px', name: '3.3.3' },
          { top: '274px', left: '472px', width: '50px', height: '50px', name: '3.3.4' },
          { top: '274px', left: '542px', width: '50px', height: '50px', name: '3.3.5' },
          { top: '274px', left: '612px', width: '50px', height: '50px', name: '3.3.6' },
          { top: '274px', left: '681px', width: '50px', height: '50px', name: '3.3.7' },
          { top: '274px', left: '751px', width: '50px', height: '50px', name: '3.3.8' },
          { top: '341px', left: '263px', width: '50px', height: '50px', name: '3.4.1' },
          { top: '341px', left: '333px', width: '50px', height: '50px', name: '3.4.2' },
          { top: '341px', left: '402px', width: '50px', height: '50px', name: '3.4.3' },
          { top: '341px', left: '472px', width: '50px', height: '50px', name: '3.4.4' },
          { top: '341px', left: '542px', width: '50px', height: '50px', name: '3.4.5' },
          { top: '341px', left: '612px', width: '50px', height: '50px', name: '3.4.6' },
          { top: '341px', left: '681px', width: '50px', height: '50px', name: '3.4.7' },
          { top: '341px', left: '751px', width: '50px', height: '50px', name: '3.4.8' },
          { top: '407px', left: '263px', width: '50px', height: '50px', name: '3.5.1' },
          { top: '407px', left: '333px', width: '50px', height: '50px', name: '3.5.2' },
          { top: '407px', left: '402px', width: '50px', height: '50px', name: '3.5.3' },
          { top: '407px', left: '472px', width: '50px', height: '50px', name: '3.5.4' },
          { top: '407px', left: '542px', width: '50px', height: '50px', name: '3.5.5' },
          { top: '407px', left: '612px', width: '50px', height: '50px', name: '3.5.6' },
          { top: '407px', left: '681px', width: '50px', height: '50px', name: '3.5.7' },
          { top: '407px', left: '751px', width: '50px', height: '50px', name: '3.5.8' },
          { top: '473px', left: '263px', width: '50px', height: '50px', name: '3.6.1' },
          { top: '473px', left: '333px', width: '50px', height: '50px', name: '3.6.2' },
          { top: '473px', left: '402px', width: '50px', height: '50px', name: '3.6.3' },
          { top: '473px', left: '472px', width: '50px', height: '50px', name: '3.6.4' },
          { top: '473px', left: '542px', width: '50px', height: '50px', name: '3.6.5' },
          { top: '473px', left: '612px', width: '50px', height: '50px', name: '3.6.6' },
          { top: '473px', left: '681px', width: '50px', height: '50px', name: '3.6.7' },
          { top: '473px', left: '751px', width: '50px', height: '50px', name: '3.6.8' }
        ]
      },
      { title: 'Fig 13. Physical activity in all populations and locations by type of multi-component exercise',
        ShortTitle: 'Multi-Component Exercise Programs',
        src: require('@/assets/fig4.jpg'),
        areas: [
          { top: '172px', left: '302px', width: '50px', height: '50px', name: '4.1.1' },
          { top: '172px', left: '374px', width: '50px', height: '50px', name: '4.1.2' },
          { top: '172px', left: '446px', width: '50px', height: '50px', name: '4.1.3' },
          { top: '172px', left: '518px', width: '50px', height: '50px', name: '4.1.4' },
          { top: '172px', left: '590px', width: '50px', height: '50px', name: '4.1.5' },
          { top: '172px', left: '662px', width: '50px', height: '50px', name: '4.1.6' },
          { top: '172px', left: '734px', width: '50px', height: '50px', name: '4.1.7' },
          { top: '172px', left: '806px', width: '50px', height: '50px', name: '4.1.8' },
          { top: '244px', left: '302px', width: '50px', height: '50px', name: '4.2.1' },
          { top: '244px', left: '374px', width: '50px', height: '50px', name: '4.2.2' },
          { top: '244px', left: '446px', width: '50px', height: '50px', name: '4.2.3' },
          { top: '244px', left: '518px', width: '50px', height: '50px', name: '4.2.4' },
          { top: '244px', left: '590px', width: '50px', height: '50px', name: '4.2.5' },
          { top: '244px', left: '662px', width: '50px', height: '50px', name: '4.2.6' },
          { top: '244px', left: '734px', width: '50px', height: '50px', name: '4.2.7' },
          { top: '244px', left: '806px', width: '50px', height: '50px', name: '4.2.8' },
          { top: '316px', left: '302px', width: '50px', height: '50px', name: '4.3.1' },
          { top: '316px', left: '374px', width: '50px', height: '50px', name: '4.3.2' },
          { top: '316px', left: '446px', width: '50px', height: '50px', name: '4.3.3' },
          { top: '316px', left: '518px', width: '50px', height: '50px', name: '4.3.4' },
          { top: '316px', left: '590px', width: '50px', height: '50px', name: '4.3.5' },
          { top: '316px', left: '662px', width: '50px', height: '50px', name: '4.3.6' },
          { top: '316px', left: '734px', width: '50px', height: '50px', name: '4.3.7' },
          { top: '316px', left: '806px', width: '50px', height: '50px', name: '4.3.8' },
          { top: '388px', left: '302px', width: '50px', height: '50px', name: '4.4.1' },
          { top: '388px', left: '374px', width: '50px', height: '50px', name: '4.4.2' },
          { top: '388px', left: '446px', width: '50px', height: '50px', name: '4.4.3' },
          { top: '388px', left: '518px', width: '50px', height: '50px', name: '4.4.4' },
          { top: '388px', left: '590px', width: '50px', height: '50px', name: '4.4.5' },
          { top: '388px', left: '662px', width: '50px', height: '50px', name: '4.4.6' },
          { top: '388px', left: '734px', width: '50px', height: '50px', name: '4.4.7' },
          { top: '388px', left: '806px', width: '50px', height: '50px', name: '4.4.8' },
          { top: '460px', left: '302px', width: '50px', height: '50px', name: '4.5.1' },
          { top: '460px', left: '374px', width: '50px', height: '50px', name: '4.5.2' },
          { top: '460px', left: '446px', width: '50px', height: '50px', name: '4.5.3' },
          { top: '460px', left: '518px', width: '50px', height: '50px', name: '4.5.4' },
          { top: '460px', left: '590px', width: '50px', height: '50px', name: '4.5.5' },
          { top: '460px', left: '662px', width: '50px', height: '50px', name: '4.5.6' },
          { top: '460px', left: '734px', width: '50px', height: '50px', name: '4.5.7' },
          { top: '460px', left: '806px', width: '50px', height: '50px', name: '4.5.8' }
        ]
      }
    ],
    baseData:[]
  }),
  methods: {
    handleImageClick () {
    },
    handleAreaClick (name) {
      if(name == "1.4.1"){
        axios.post(`${API_CONFIG.getBaseUrl()}/maindata/specialValue`, {number: 1})
        .then(response => {
          this.baseData = response.data
        })
        .catch(error => {
          console.error(error);
        });
        return;
      }
      if(name == "2.2.1"){
        axios.post(`${API_CONFIG.getBaseUrl()}/maindata/specialValue`, {number: 2})
        .then(response => {
          this.baseData = response.data
        })
        .catch(error => {
          console.error(error);
        });
        return;
      }
      if(name == "2.6.1"){
        axios.post(`${API_CONFIG.getBaseUrl()}/maindata/specialValue`, {number: 3})
        .then(response => {
          this.baseData = response.data
        })
        .catch(error => {
          console.error(error);
        });
        return;
      }
      if(name == "3.2.1"){
        axios.post(`${API_CONFIG.getBaseUrl()}/maindata/specialValue`, {number: 4})
        .then(response => {
          this.baseData = response.data
        })
        .catch(error => {
          console.error(error);
        });
        return;
      }
      if(name == "3.1.1"){
        axios.post(`${API_CONFIG.getBaseUrl()}/maindata/specialValue`, {number: 1})
        .then(response => {
          this.baseData = response.data
        })
        .catch(error => {
          console.error(error);
        });
        return;
      }
      if(name == "2.5.1"){
        axios.post(`${API_CONFIG.getBaseUrl()}/maindata/mainSearchFirstColumn`, {"typeOfPADescription": ["Endurance (other)"]})
        .then(response => {
          this.baseData = response.data
        })
        .catch(error => {
          console.error(error);
        });
        return;
      }

      const [fig, row, col] = name.split('.');
      
      if(fig != 4){
        if(col!=1){
        const rowsTitleString = this.attributes[fig-1].rowsTitle.at(row-1);
        const rowString = this.attributes[fig-1].rows.at(row-1);
        const colString = this.attributes[fig-1].cols.at(col-1);

        const postData = {
          [rowsTitleString]:rowString,
          [colString]:["Yes"]
        };
        
        axios.post(`${API_CONFIG.getBaseUrl()}/maindata/mainSearch`, postData)
        .then(response => {
          this.baseData = response.data
        })
        .catch(error => {
          console.error(error);
        });
        }else{
          const rowsTitleString = this.attributes[fig-1].rowsTitle.at(row-1);
          const rowString = this.attributes[fig-1].rows.at(row-1);

          const postData = {
            [rowsTitleString]:rowString,
          };

          axios.post(`${API_CONFIG.getBaseUrl()}/maindata/mainSearchFirstColumn`, postData)
          .then(response => {
            this.baseData = response.data
          })
          .catch(error => {
            console.error(error);
          });
        }
      }else{
        if(col!=1){
        const rowString = this.attributes[fig-1].rows.at(row-1);
        const colString = this.attributes[fig-1].cols.at(col-1);

        const postData = {
          [rowString]:["Yes"],
          [colString]:["Yes"]
        };
        
        axios.post(`${API_CONFIG.getBaseUrl()}/maindata/figFive`, postData)
        .then(response => {
          this.baseData = response.data
        })
        .catch(error => {
          console.error(error);
        });
        }else{
          const rowString = this.attributes[fig-1].rows.at(row-1);

          const postData = {
            [rowString]:["Yes"]
          };

          axios.post(`${API_CONFIG.getBaseUrl()}/maindata/figFiveFirstColumn`, postData)
          .then(response => {
            this.baseData = response.data
          })
          .catch(error => {
            console.error(error);
          });
        }
      }
    }
  }
}
</script>
<style scoped>
.container{
  max-width:1400px; 
  height: 2000px;
   box-sizing:border-box;
  overflow:hidden;
}
</style>