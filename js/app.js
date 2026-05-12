// 应用主逻辑

let map = null;
let markersLayer = null;
let selectedProvince = null;
let selectedProject = null;
let allMarkers = {};

const currentLevel = {
    level: 1
};

// 初始化应用
function initApp() {
    initMap();
    renderProvinceList();
}

// 初始化地图
function initMap() {
    map = L.map('map').setView([34.5, 113.65], 5);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    markersLayer = L.featureGroup().addTo(map);
    renderProvinceMarkers();
}

// 渲染省份标记
function renderProvinceMarkers() {
    markersLayer.clearLayers();
    allMarkers = {};

    mapData.provinces.forEach(province => {
        const projectCount = mapData.projects.filter(p => p.provinceId === province.id).length;
        const radius = 15 + projectCount * 3;

        const marker = L.circleMarker([province.latitude, province.longitude], {
            radius: radius,
            fillColor: '#667eea',
            color: '#fff',
            weight: 3,
            opacity: 1,
            fillOpacity: 0.7
        }).on('click', () => {
            selectProvince(province);
        }).bindPopup(
            `<div class="map-popup">
                <strong>${province.name}</strong><br/>
                项目数: ${projectCount}
            </div>`
        );

        marker.addTo(markersLayer);
        allMarkers[province.id] = marker;
    });
}

// 渲染项目标记
function renderProjectMarkers(provinceId) {
    markersLayer.clearLayers();
    allMarkers = {};

    const projects = mapData.projects.filter(p => p.provinceId === provinceId);
    projects.forEach(project => {
        const statusColor = {
            '竣工': '#16A085',
            '进行中': '#F39C12',
            '规划中': '#E74C3C'
        }[project.status] || '#667eea';

        const marker = L.circleMarker([project.latitude, project.longitude], {
            radius: 12,
            fillColor: statusColor,
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).on('click', () => {
            selectProject(project);
        }).bindPopup(
            `<div class="map-popup">
                <strong>${project.name}</strong><br/>
                状态: ${project.status}<br/>
                进度: ${project.progress}%
            </div>`
        );

        marker.addTo(markersLayer);
        allMarkers[project.id] = marker;
    });
}

// 选择省份
function selectProvince(province) {
    selectedProvince = province;
    selectedProject = null;
    currentLevel.level = 2;

    // 更新UI
    document.getElementById('level1').style.display = 'none';
    document.getElementById('level2').style.display = 'flex';
    document.getElementById('level3').style.display = 'none';
    document.getElementById('selectedProvince').textContent = province.name;

    // 清空搜索框
    document.getElementById('searchProject').value = '';

    renderProjectList(province.id);
    renderProjectMarkers(province.id);

    // 地图缩放到该省份
    map.setView([province.latitude, province.longitude], 8);
}

// 返回第一级
function backToLevel1() {
    selectedProvince = null;
    selectedProject = null;
    currentLevel.level = 1;

    document.getElementById('level1').style.display = 'flex';
    document.getElementById('level2').style.display = 'none';
    document.getElementById('level3').style.display = 'none';
    document.getElementById('searchProvince').value = '';

    renderProvinceMarkers();
    map.setView([34.5, 113.65], 5);
}

// 返回第二级
function backToLevel2() {
    selectedProject = null;
    currentLevel.level = 2;

    document.getElementById('level3').style.display = 'none';
    document.getElementById('level2').style.display = 'flex';

    renderProjectMarkers(selectedProvince.id);
}

// 选择项目
function selectProject(project) {
    selectedProject = project;
    currentLevel.level = 3;

    document.getElementById('level2').style.display = 'none';
    document.getElementById('level3').style.display = 'flex';

    renderProjectDetail(project);

    // 地图缩放到该项目
    map.setView([project.latitude, project.longitude], 12);
    map.setZoom(13);
}

// 重置地图
function resetMap() {
    backToLevel1();
}

// 渲染省份列表
function renderProvinceList() {
    const list = document.getElementById('provinceList');
    list.innerHTML = '';

    mapData.provinces.forEach(province => {
        const projectCount = mapData.projects.filter(p => p.provinceId === province.id).length;
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <div class="item-card-title">${province.name}</div>
            <div class="item-card-info">代码: ${province.code}</div>
            <div class="item-card-info">项目数: ${projectCount}</div>
        `;
        card.onclick = () => selectProvince(province);
        list.appendChild(card);
    });
}

// 渲染项目列表
function renderProjectList(provinceId) {
    const list = document.getElementById('projectList');
    list.innerHTML = '';

    const projects = mapData.projects.filter(p => p.provinceId === provinceId);
    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'item-card';
        const statusEmoji = {
            '竣工': '✓',
            '进行中': '⏳',
            '规划中': '📋'
        }[project.status] || '•';

        card.innerHTML = `
            <div class="item-card-title">${statusEmoji} ${project.name}</div>
            <div class="item-card-info">状态: ${project.status}</div>
            <div class="item-card-info">进度: ${project.progress}%</div>
            <div class="item-card-progress">
                <div class="item-card-progress-bar" style="width: ${project.progress}%"></div>
            </div>
        `;
        card.onclick = () => selectProject(project);
        list.appendChild(card);
    });
}

// 渲染项目详情
function renderProjectDetail(project) {
    const detail = document.getElementById('projectDetail');
    const budgetUsage = Math.round((project.spent / project.totalBudget) * 100);
    const daysDiff = Math.ceil((new Date(project.endDate) - new Date(project.startDate)) / (1000 * 60 * 60 * 24));
    const monthsDiff = Math.ceil(daysDiff / 30);

    let html = '';

    // 基本信息
    html += `
        <div class="detail-section">
            <div class="detail-title">📍 基本信息</div>
            <div class="detail-info">
                <div class="detail-info-row">
                    <div class="detail-info-label">项目名称</div>
                    <div class="detail-info-value">${project.name}</div>
                </div>
                <div class="detail-info-row">
                    <div class="detail-info-label">地点</div>
                    <div class="detail-info-value">${project.location}</div>
                </div>
                <div class="detail-info-row">
                    <div class="detail-info-label">状态</div>
                    <div class="detail-info-value">${project.status}</div>
                </div>
                <div class="detail-info-row">
                    <div class="detail-info-label">进度</div>
                    <div class="detail-info-value">
                        <div class="progress-bar-label">
                            <span>${project.progress}%</span>
                        </div>
                        <div class="progress-bar-track">
                            <div class="progress-bar-fill" style="width: ${project.progress}%"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // 承包信息
    html += `
        <div class="detail-section">
            <div class="detail-title">🏢 承包信息</div>
            <div class="detail-info">
                <div class="detail-info-row">
                    <div class="detail-info-label">承包商</div>
                    <div class="detail-info-value">${project.contractor}</div>
                </div>
                <div class="detail-info-row">
                    <div class="detail-info-label">项目经理</div>
                    <div class="detail-info-value">${project.manager}</div>
                </div>
                <div class="detail-info-row">
                    <div class="detail-info-label">联系电话</div>
                    <div class="detail-info-value">${project.phone}</div>
                </div>
                <div class="detail-info-row">
                    <div class="detail-info-label">邮箱</div>
                    <div class="detail-info-value" style="font-size: 12px;">${project.email}</div>
                </div>
            </div>
        </div>
    `;

    // 时间信息
    html += `
        <div class="detail-section">
            <div class="detail-title">📅 时间信息</div>
            <div class="detail-info">
                <div class="detail-info-row">
                    <div class="detail-info-label">开始日期</div>
                    <div class="detail-info-value">${project.startDate}</div>
                </div>
                <div class="detail-info-row">
                    <div class="detail-info-label">完成日期</div>
                    <div class="detail-info-value">${project.endDate}</div>
                </div>
                <div class="detail-info-row">
                    <div class="detail-info-label">工期</div>
                    <div class="detail-info-value">${monthsDiff} 个月</div>
                </div>
            </div>
        </div>
    `;

    // 预算信息
    html += `
        <div class="detail-section">
            <div class="detail-title">💰 预算信息</div>
            <div class="detail-info">
                <div class="detail-info-row">
                    <div class="detail-info-label">总预算</div>
                    <div class="detail-info-value">¥ ${(project.totalBudget / 10000).toFixed(0)} 万元</div>
                </div>
                <div class="detail-info-row">
                    <div class="detail-info-label">已支出</div>
                    <div class="detail-info-value">¥ ${(project.spent / 10000).toFixed(0)} 万元</div>
                </div>
                <div class="detail-info-row">
                    <div class="detail-info-label">剩余</div>
                    <div class="detail-info-value">¥ ${((project.totalBudget - project.spent) / 10000).toFixed(0)} 万元</div>
                </div>
                <div class="detail-info-row">
                    <div class="detail-info-label">使用率</div>
                    <div class="detail-info-value">
                        <div class="progress-bar-label">
                            <span>${budgetUsage}%</span>
                        </div>
                        <div class="progress-bar-track">
                            <div class="progress-bar-fill" style="width: ${budgetUsage}%"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // 项目描述
    html += `
        <div class="detail-section">
            <div class="detail-title">📝 项目描述</div>
            <div class="detail-info">
                <div style="margin-bottom: 8px;">
                    <strong>概述:</strong> ${project.description}
                </div>
                <div style="margin-bottom: 8px;">
                    <strong>范围:</strong> ${project.scope}
                </div>
                <div>
                    <strong>技术:</strong> ${project.technology}
                </div>
            </div>
        </div>
    `;

    // 主要成就
    html += `
        <div class="detail-section">
            <div class="detail-title">⭐ 主要成就</div>
            <ul class="achievements-list">
                ${project.achievements.map(a => `<li>${a}</li>`).join('')}
            </ul>
        </div>
    `;

    // 项目照片
    html += `
        <div class="detail-section">
            <div class="detail-title">🖼️ 项目照片</div>
            <div class="photos-grid">
                ${project.photos.map(photo => `
                    <div class="photo-item" onclick="viewPhoto('${photo.url}', '${photo.title}')">
                        <img src="${photo.url}" alt="${photo.title}" class="photo-image">
                        <div class="photo-title">${photo.title}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    detail.innerHTML = html;
}

// 查看照片
function viewPhoto(url, title) {
    document.getElementById('photoTitle').textContent = title;
    document.getElementById('photoImage').src = url;
    const modal = new bootstrap.Modal(document.getElementById('photoModal'));
    modal.show();
}

// 搜索省份
function searchProvinces() {
    const keyword = document.getElementById('searchProvince').value.toLowerCase();
    const cards = document.querySelectorAll('#provinceList .item-card');

    cards.forEach(card => {
        const title = card.querySelector('.item-card-title').textContent.toLowerCase();
        if (title.includes(keyword)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

// 搜索项目
function searchProjects() {
    const keyword = document.getElementById('searchProject').value.toLowerCase();
    const cards = document.querySelectorAll('#projectList .item-card');

    cards.forEach(card => {
        const title = card.querySelector('.item-card-title').textContent.toLowerCase();
        if (title.includes(keyword)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

// 页面加载时初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
