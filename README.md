# 🌍 地图信息展示系统 - 三级显示应用

一个纯前端的地图信息三级展示应用，所有数据和资源都存储在本地目录，无需后端服务器。

## 🎯 功能特性

### 三级显示架构

#### **第一级：全国地图** 🌍
- 交互式 Leaflet 地图显示全国省份
- 动态圆形标记（大小根据项目数调整）
- 省份搜索和过滤功能
- 点击省份进入第二级

#### **第二级：省份项目列表** 📍
- 显示选中省份的所有工程项目
- 项目卡片展示：名称、状态、进度条
- 项目搜索和过滤功能
- 地图上动态标记项目位置
- 项目按状态不同色标（竣工/进行中/规划中）

#### **第三级：项目详细信息** 📄

包含完整的**文字信息和照片**：

**📋 基本信息**
- 项目名称、地点、状态、进度百分比

**🏢 承包信息**
- 承包商、项目经理、联系电话、邮箱

**📅 时间信息**
- 开始日期、预计完成日期、工期月数

**💰 预算信息**
- 总预算、已支出、剩余、预算使用率进度条

**📝 项目描述**
- 项目概述、项目范围、技术说明

**⭐ 主要成就**
- 多项成就列表展示

**🖼️ 项目照片**
- 多张项目照片网格展示
- 点击照片放大查看完整图像
- 照片标题说明

## 📦 项目结构

```
MapInfoDisplay/
├── index.html          # 主HTML文件
├── css/
│   └── style.css       # 样式文件
├── js/
│   ├── data.js         # 所有数据存储（省份、项目、照片）
│   └── app.js          # 应用主逻辑
├── data/               # 项目照片存储目录（可选）
└── README.md           # 项目文档
```

## 🚀 快速启动

### 方式1：直接打开（最简单）
```bash
# 直接在浏览器中打开 index.html
open index.html
```

### 方式2：使用 Python 简单服务器
```bash
# Python 3
python3 -m http.server 3000
# 然后访问 http://localhost:3000

# Python 2
python -m SimpleHTTPServer 3000
```

### 方式3：使用 Node.js http-server
```bash
npm install -g http-server
http-server -p 3000
# 访问 http://localhost:3000
```

### 方式4：使用 Live Server (VS Code)
```
1. 安装 Live Server 扩展
2. 右键点击 index.html
3. 选择 "Open with Live Server"
```

## 📊 数据管理

所有数据存储在 `js/data.js` 中的 `mapData` 对象：

### 省份数据
```javascript
provinces: [
    {
        id: 'bj',           // 唯一标识
        name: '北京市',      // 省份名称
        code: '11',         // 省份代码
        latitude: 39.9042,  // 纬度
        longitude: 116.4074,// 经度
        projectCount: 3     // 项目数
    },
    // ...
]
```

### 项目数据
```javascript
projects: [
    {
        id: 'proj001',               // 唯一标识
        name: '项目名称',             // 项目名称
        provinceId: 'bj',            // 所属省份
        location: '北京市朝阳区',     // 具体地点
        latitude: 40.0801,           // 纬度
        longitude: 116.5846,         // 经度
        status: '进行中',             // 状态：竣工/进行中/规划中
        progress: 65,                // 进度百分比
        startDate: '2023-01-15',     // 开始日期
        endDate: '2025-12-31',       // 结束日期
        contractor: '承包商名称',     // 承包商
        manager: '项目经理名字',      // 项目经理
        phone: '010-12345678',       // 电话
        email: 'email@example.com',  // 邮箱
        totalBudget: 125000000,      // 总预算（元）
        spent: 81250000,             // 已支出（元）
        description: '项目概述',      // 项目描述
        scope: '项目范围',           // 项目范围
        technology: '技术说明',       // 技术说明
        achievements: [              // 主要成就列表
            '成就1',
            '成就2'
        ],
        photos: [                    // 项目照片
            {
                id: 1,
                title: '照片标题',
                url: '照片URL或本地路径'
            },
            // ...
        ]
    },
    // ...
]
```

## 🖼️ 添加项目照片

### 本地照片（推荐）

1. 在 `data/photos/` 目录下创建项目照片文件夹
2. 上传照片文件（支持 JPG, PNG 等格式）
3. 在 `js/data.js` 中更新项目的 `photos` 数组：

```javascript
photos: [
    {
        id: 1,
        title: '照片标题',
        url: 'data/photos/project001/photo1.jpg'  // 相对路径
    }
]
```

### 在线图片

使用完整 URL：

```javascript
photos: [
    {
        id: 1,
        title: '照片标题',
        url: 'https://example.com/photo.jpg'  // 完整URL
    }
]
```

### 图表和矢量图

使用 SVG Data URL（如示例中所示）：

```javascript
photos: [
    {
        id: 1,
        title: '图表',
        url: 'data:image/svg+xml,%3Csvg...%3E'  // SVG编码
    }
]
```

## 🔧 自定义和扩展

### 修改样式

编辑 `css/style.css` 文件来自定义：
- 颜色主题（默认：紫蓝色 #667eea）
- 字体和大小
- 布局和间距
- 响应式设计断点

### 修改地图中心

在 `js/app.js` 中的 `initMap()` 函数：

```javascript
map = L.map('map').setView([34.5, 113.65], 5);  // [纬度, 经度], 缩放级别
```

### 改变地图瓦片提供商

在 `js/app.js` 中修改瓦片层：

```javascript
// OpenStreetMap（当前）
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {...})

// 高德地图
L.tileLayer('https://amap.com/...', {...})

// 百度地图
L.tileLayer('https://bmap.com/...', {...})
```

## 📱 浏览器兼容性

- ✅ Chrome（推荐）
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ IE 11 不支持

## 🔐 数据安全

所有数据都存储在本地文件中，不上传到任何服务器：
- 无隐私泄露风险
- 完全离线使用（除需要地图瓦片外）
- 易于备份和版本控制

## 📝 更新日志

### v1.0.0 (2026-05-12)
- ✅ 三级显示系统完成
- ✅ 地图交互功能
- ✅ 搜索和过滤
- ✅ 项目详情展示
- ✅ 照片查看器

## 📖 使用建议

1. **数据维护**：所有数据修改直接编辑 `js/data.js` 文件
2. **照片管理**：建议使用相对路径存储本地照片
3. **性能优化**：照片文件建议压缩到 500KB 以内
4. **备份**：定期备份 `js/data.js` 文件
5. **部署**：可以部署到任何支持静态文件的服务器（GitHub Pages、Netlify、Vercel 等）

## 💡 常见问题

**Q: 为什么打开后地图不显示？**
A: 需要网络连接以加载地图瓦片。确保网络畅通。

**Q: 如何添加更多省份/项目？**
A: 编辑 `js/data.js`，在 `provinces` 或 `projects` 数组中添加新数据。

**Q: 照片无法加载？**
A: 检查照片路径是否正确，确保文件存在。可以在浏览器开发者工具中查看具体错误。

**Q: 如何部署到网络上？**
A: 可以使用 GitHub Pages、Netlify、Vercel 等免费服务部署静态网站。

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**开发时间**: 2026-05-12
**最后更新**: 2026-05-12
