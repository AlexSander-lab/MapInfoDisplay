// 数据文件 - 所有地图数据和项目信息

const mapData = {
    provinces: [
        {
            id: 'bj',
            name: '北京市',
            code: '11',
            latitude: 39.9042,
            longitude: 116.4074,
            projectCount: 3
        },
        {
            id: 'sh',
            name: '上海市',
            code: '31',
            latitude: 31.2304,
            longitude: 121.4737,
            projectCount: 2
        },
        {
            id: 'gz',
            name: '广东省',
            code: '44',
            latitude: 23.1291,
            longitude: 113.2644,
            projectCount: 4
        },
        {
            id: 'zj',
            name: '浙江省',
            code: '33',
            latitude: 30.2741,
            longitude: 120.1551,
            projectCount: 3
        },
        {
            id: 'js',
            name: '江苏省',
            code: '32',
            latitude: 32.0603,
            longitude: 118.7969,
            projectCount: 2
        }
    ],
    projects: [
        {
            id: 'proj001',
            name: '北京国际机场T4航站楼扩建项目',
            provinceId: 'bj',
            location: '北京市朝阳区',
            latitude: 40.0801,
            longitude: 116.5846,
            status: '进行中',
            progress: 65,
            startDate: '2023-01-15',
            endDate: '2025-12-31',
            contractor: '中铁建工集团有限公司',
            manager: '李明',
            phone: '010-12345678',
            email: 'contact@ctc.com',
            totalBudget: 125000000,
            spent: 81250000,
            description: '该项目旨在扩建北京国际机场T4航站楼，增加国际航班容量，改善乘客体验。',
            scope: '新增14万平方米航站楼、停机坪、行李系统、地下停车场等',
            technology: 'BIM技术、智能化管理系统、绿色建筑标准',
            achievements: [
                '2023年Q4完成基础施工',
                '2024年Q2封顶主体结构',
                '获得"鲁班奖"提名',
                '通过ISO14001环境管理认证'
            ],
            photos: [
                {
                    id: 1,
                    title: '工程进度-基础施工阶段',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%234A90E2%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E基础施工阶段%3C/text%3E%3C/svg%3E'
                },
                {
                    id: 2,
                    title: '主体结构施工',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%2350C878%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E主体结构施工%3C/text%3E%3C/svg%3E'
                },
                {
                    id: 3,
                    title: '航站楼内景观展示',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%23F5A623%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E室内装修%3C/text%3E%3C/svg%3E'
                }
            ]
        },
        {
            id: 'proj002',
            name: '上海浦东国际金融中心建设项目',
            provinceId: 'sh',
            location: '上海市浦东新区',
            latitude: 31.2741,
            longitude: 121.5051,
            status: '规划中',
            progress: 15,
            startDate: '2024-06-01',
            endDate: '2028-12-31',
            contractor: '中建八局有限公司',
            manager: '王刚',
            phone: '021-87654321',
            email: 'info@cscec.com',
            totalBudget: 280000000,
            spent: 42000000,
            description: '打造上海国际一流金融中心，集办公、商业、酒店为一体的综合体项目。',
            scope: '总建筑面积65万平方米，地上88层，包含5A甲级办公、五星级酒店、顶级商业',
            technology: '超高层建筑技术、智能楼宇管理系统、地震防护设计',
            achievements: [
                '获批国家级重点项目',
                '通过环评审批',
                '完成工程招标工作',
                '获得建筑设计奖'
            ],
            photos: [
                {
                    id: 1,
                    title: '效果图-全景展示',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%239B59B6%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E效果图设计%3C/text%3E%3C/svg%3E'
                },
                {
                    id: 2,
                    title: '地基处理工程',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%231E90FF%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E地基处理%3C/text%3E%3C/svg%3E'
                }
            ]
        },
        {
            id: 'proj003',
            name: '广州南站高铁联络线项目',
            provinceId: 'gz',
            location: '广州市番禺区',
            latitude: 22.9913,
            longitude: 113.1521,
            status: '竣工',
            progress: 100,
            startDate: '2020-03-01',
            endDate: '2024-05-15',
            contractor: '中铁十八局集团有限公司',
            manager: '陈晓',
            phone: '020-11223344',
            email: 'railway@crec.cn',
            totalBudget: 95000000,
            spent: 95000000,
            description: '连接广州南站与地铁网络，缓解交通压力，便利乘客换乘。',
            scope: '新建5.8km联络线，配套3座车站，引入400m进场线',
            technology: '高铁隧道施工、轨道交通自动化、BIM全生命周期管理',
            achievements: [
                '提前3个月竣工',
                '获得"鲁班奖"',
                '无重大安全事故',
                '获社会满意度评价98分以上'
            ],
            photos: [
                {
                    id: 1,
                    title: '联络线全景',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%23E74C3C%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E竣工图片%3C/text%3E%3C/svg%3E'
                },
                {
                    id: 2,
                    title: '车站站台',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%2216A085%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E车站设施%3C/text%3E%3C/svg%3E'
                },
                {
                    id: 3,
                    title: '夜景照明效果',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%23%222980B9%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E夜景照明%3C/text%3E%3C/svg%3E'
                }
            ]
        },
        {
            id: 'proj004',
            name: '深圳前海深港现代服务业合作区开发项目',
            provinceId: 'gz',
            location: '深圳市南山区',
            latitude: 22.5068,
            longitude: 113.9210,
            status: '进行中',
            progress: 55,
            startDate: '2022-09-01',
            endDate: '2026-06-30',
            contractor: '中国国际工程咨询公司',
            manager: '张欣',
            phone: '0755-88888888',
            email: 'qianhai@cec.com.cn',
            totalBudget: 450000000,
            spent: 247500000,
            description: '深化粤港澳合作，打造高水平对外开放新平台。',
            scope: '总面积426.5平方公里，包括商业、办公、居住、教育等功能',
            technology: '生态城市规划、智能建筑、新能源应用、港澳建筑标准融合',
            achievements: [
                '获批国家级合作区',
                '完成一期基础设施建设',
                '吸引企业投资300亿元',
                '创就业岗位5000+'
            ],
            photos: [
                {
                    id: 1,
                    title: '前海片区规划图',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%2327AE60%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E城市规划%3C/text%3E%3C/svg%3E'
                },
                {
                    id: 2,
                    title: '写字楼施工进度',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%22%23F39C12%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E施工进度%3C/text%3E%3C/svg%3E'
                },
                {
                    id: 3,
                    title: '商业街区效果图',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%2332B0E8%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E商业街区%3C/text%3E%3C/svg%3E'
                },
                {
                    id: 4,
                    title: '绿色生态带',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%2399CC66%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E生态景观%3C/text%3E%3C/svg%3E'
                }
            ]
        },
        {
            id: 'proj005',
            name: '杭州亚运会体育中心',
            provinceId: 'zj',
            location: '杭州市滨江区',
            latitude: 30.1925,
            longitude: 120.1849,
            status: '竣工',
            progress: 100,
            startDate: '2019-12-01',
            endDate: '2023-08-31',
            contractor: '中国建筑股份有限公司',
            manager: '刘洋',
            phone: '0571-99999999',
            email: 'hangzhou@cscec.com',
            totalBudget: 156000000,
            spent: 156000000,
            description: '为杭州亚运会打造世界级现代化体育中心。',
            scope: '1个6万座主体育场、3个竞技场馆、训练基地、综合配套设施',
            technology: '大跨度屋顶、智能照明系统、新型建筑材料、可持续设计',
            achievements: [
                '亚运会主要场馆',
                '获得"鲁班奖"',
                '举办国际赛事30场+',
                '申遗项目基础设施'
            ],
            photos: [
                {
                    id: 1,
                    title: '主体育场外景',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%2355B1FF%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E主体育场%3C/text%3E%3C/svg%3E'
                },
                {
                    id: 2,
                    title: '体操竞技馆',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%23FFB74D%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E竞技馆%3C/text%3E%3C/svg%3E'
                },
                {
                    id: 3,
                    title: '夜间灯光秀',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%234169E1%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E灯光秀%3C/text%3E%3C/svg%3E'
                }
            ]
        },
        {
            id: 'proj006',
            name: '南京长江大桥加固改造项目',
            provinceId: 'js',
            location: '南京市鼓楼区',
            latitude: 32.0180,
            longitude: 118.7894,
            status: '进行中',
            progress: 42,
            startDate: '2021-01-15',
            endDate: '2025-12-31',
            contractor: '中铁大桥勘测设计院集团有限公司',
            manager: '吴建平',
            phone: '025-52345678',
            email: 'bridge@crhi.com.cn',
            totalBudget: 68000000,
            spent: 28560000,
            description: '对国家级重点文物南京长江大桥进行全方位加固改造。',
            scope: '桥面沥青铺装更换、防水防腐处理、钢构件加固、上部结构补强',
            technology: '文物保护技术、无损检测、钢结构加固、交通疏导方案',
            achievements: [
                '被列入国家重点文物保护项目',
                '通过历史建筑保护评审',
                '完成第一阶段加固工作',
                '未影响日常交通运行'
            ],
            photos: [
                {
                    id: 1,
                    title: '大桥全景',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%238470CC%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E长江大桥%3C/text%3E%3C/svg%3E'
                },
                {
                    id: 2,
                    title: '加固施工过程',
                    url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect fill=%2345B3E0%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22white%22 text-anchor=%22middle%22 dy=%22.3em%22%3E施工过程%3C/text%3E%3C/svg%3E'
                }
            ]
        }
    ]
};
