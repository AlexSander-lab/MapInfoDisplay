<template>
  <div class="map-view">
    <div id="map" class="map"></div>
    <div v-if="selectedItem" class="info-panel">
      <el-card class="box-card">
        <template #header>
          <div class="card-header">
            <span>{{ selectedItem.name }}</span>
            <el-button type="danger" size="small" @click="closeInfoPanel">关闭</el-button>
          </div>
        </template>
        <div class="info-content">
          <p v-if="currentLevel === '1'">
            <strong>代码:</strong> {{ selectedItem.code }}
          </p>
          <p v-if="currentLevel === '1'">
            <strong>坐标:</strong> ({{ selectedItem.latitude }}, {{ selectedItem.longitude }})
          </p>
          <p v-if="currentLevel === '1'">
            <strong>项目数:</strong> {{ selectedItem.projectCount }}
          </p>
          <p v-if="currentLevel === '1'">
            <strong>城市数:</strong> {{ selectedItem.cityCount }}
          </p>

          <p v-if="currentLevel === '2'">
            <strong>代码:</strong> {{ selectedItem.code }}
          </p>
          <p v-if="currentLevel === '2'">
            <strong>坐标:</strong> ({{ selectedItem.latitude }}, {{ selectedItem.longitude }})
          </p>
          <p v-if="currentLevel === '2'">
            <strong>项目数:</strong> {{ selectedItem.projectCount }}
          </p>

          <p v-if="currentLevel === '3'">
            <strong>状态:</strong> {{ selectedItem.status }}
          </p>
          <p v-if="currentLevel === '3'">
            <strong>进度:</strong> {{ selectedItem.progress }}%
          </p>
          <p v-if="currentLevel === '3'">
            <strong>承包商:</strong> {{ selectedItem.contractor || '未知' }}
          </p>
          <p v-if="currentLevel === '3'">
            <strong>联系方式:</strong> {{ selectedItem.phone || '未知' }}
          </p>
          <p v-if="selectedItem.description">
            <strong>描述:</strong> {{ selectedItem.description }}
          </p>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import L from 'leaflet'

const props = defineProps({
  selectedProvince: Object,
  selectedCity: Object,
  selectedProject: Object,
  currentLevel: String
})

let map = null
let markersLayer = null
const infoVisible = ref(true)

const selectedItem = computed(() => {
  if (props.currentLevel === '1') return props.selectedProvince
  if (props.currentLevel === '2') return props.selectedCity
  if (props.currentLevel === '3') return props.selectedProject
  return null
})

const initMap = () => {
  // 初始化地图
  map = L.map('map').setView([35.8617, 104.1954], 5) // 中国中心坐标

  // 添加地图瓦片
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19
  }).addTo(map)

  // 创建标记层
  markersLayer = L.featureGroup().addTo(map)
}

const updateMap = () => {
  if (!map || !markersLayer) return

  markersLayer.clearLayers()

  if (props.currentLevel === '1' && props.selectedProvince) {
    addMarker(
      props.selectedProvince.latitude,
      props.selectedProvince.longitude,
      props.selectedProvince.name,
      'province'
    )
    map.setView([props.selectedProvince.latitude, props.selectedProvince.longitude], 7)
  } else if (props.currentLevel === '2' && props.selectedCity) {
    addMarker(
      props.selectedCity.latitude,
      props.selectedCity.longitude,
      props.selectedCity.name,
      'city'
    )
    map.setView([props.selectedCity.latitude, props.selectedCity.longitude], 10)
  } else if (props.currentLevel === '3' && props.selectedProject) {
    addMarker(
      props.selectedProject.latitude,
      props.selectedProject.longitude,
      props.selectedProject.name,
      'project'
    )
    map.setView([props.selectedProject.latitude, props.selectedProject.longitude], 12)
  }
}

const addMarker = (lat, lng, title, type) => {
  const colors = {
    province: '#667eea',
    city: '#764ba2',
    project: '#f093fb'
  }

  const marker = L.circleMarker([lat, lng], {
    radius: type === 'province' ? 15 : type === 'city' ? 12 : 8,
    fillColor: colors[type],
    color: '#fff',
    weight: 2,
    opacity: 1,
    fillOpacity: 0.8
  }).bindPopup(title)

  marker.addTo(markersLayer)
}

const closeInfoPanel = () => {
  infoVisible.value = false
}

onMounted(() => {
  initMap()
  updateMap()
})

watch(
  () => [props.selectedProvince, props.selectedCity, props.selectedProject, props.currentLevel],
  () => {
    updateMap()
    infoVisible.value = true
  }
)
</script>

<style scoped>
.map-view {
  height: 100%;
  position: relative;
}

.map {
  width: 100%;
  height: 100%;
  border-radius: 0;
}

.info-panel {
  position: absolute;
  top: 15px;
  right: 15px;
  width: 320px;
  max-height: 500px;
  overflow-y: auto;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
}

.box-card {
  border: none;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.info-content {
  font-size: 14px;
  line-height: 1.8;
}

.info-content p {
  margin: 8px 0;
  word-break: break-word;
}

.info-content strong {
  color: #667eea;
}
</style>
