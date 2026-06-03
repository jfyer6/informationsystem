# 个人信息管理系统 - 技术架构文档

## 1. 系统架构设计

```mermaid
graph TB
    subgraph 前端层
        PC[PC端应用<br/>Vue2 + Element UI]
        Mobile[移动端应用<br/>Vue2 + Vant]
    end
    
    subgraph 状态管理层
        Vuex[Vuex Store<br/>统一数据源]
    end
    
    subgraph 数据层
        LS[LocalStorage<br/>本地持久化]
    end
    
    PC --> Vuex
    Mobile --> Vuex
    Vuex --> LS
```

**说明：**
- PC端和移动端共享同一个Vuex Store实例
- 数据通过LocalStorage实现跨端同步
- 双端采用响应式设计，共享同一套数据模型

---

## 2. 技术栈说明

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue2 | 2.6.14 | 前端框架 |
| Vuex | 3.6.2 | 状态管理 |
| Vue Router | 3.5.3 | 路由管理（仅用于PC/移动端切换） |
| Element UI | 2.15.14 | PC端UI组件库 |
| Vant | 2.12.47 | 移动端UI组件库 |

---

## 3. 路由定义

| 路由 | 用途 | 说明 |
|------|------|------|
| /pc | PC端首页 | 左侧菜单+内容区布局 |
| /mobile | 移动端首页 | 底部TabBar+内容区布局 |

**注意：** 各业务模块（个人信息、教育经历等）不采用独立路由，全部通过Tab/菜单切换显示，由Vuex管理模块切换状态。

---

## 4. 数据模型定义

### 4.1 数据模型ER图

```mermaid
erDiagram
    PERSONAL_INFO ||--o{ EDUCATION : "has"
    PERSONAL_INFO ||--o{ WORK_EXPERIENCE : "has"
    PERSONAL_INFO ||--o{ SKILL_CERTIFICATE : "has"
    PERSONAL_INFO ||--|| SETTINGS : "has"
    
    PERSONAL_INFO {
        string id PK
        string name
        string gender
        date birthday
        string email
        string phone
        string address
        string avatar
        text summary
    }
    
    EDUCATION {
        string id PK
        string school
        string degree
        string major
        date startDate
        date endDate
        text description
    }
    
    WORK_EXPERIENCE {
        string id PK
        string company
        string position
        date startDate
        date endDate
        text description
    }
    
    SKILL_CERTIFICATE {
        string id PK
        string name
        string type
        string level
        date issueDate
        string issuer
        text description
    }
    
    SETTINGS {
        string id PK
        string theme
        string language
        boolean notifications
    }
```

### 4.2 数据存储结构

```javascript
// LocalStorage Key: 'personal-info-system'
{
  personalInfo: { id: 'uuid', name: '', gender: '', ... },
  educationList: [{ id: 'uuid', school: '', degree: '', ... }],
  workExperienceList: [{ id: 'uuid', company: '', position: '', ... }],
  skillCertificateList: [{ id: 'uuid', name: '', type: '', ... }],
  settings: { id: 'uuid', theme: 'light', language: 'zh-CN', notifications: true }
}
```

---

## 5. Vuex Store 模块设计

```javascript
// store/index.js
export default new Vuex.Store({
  state: {
    // 当前激活的模块索引
    activeModule: 0,
    // 个人基本信息
    personalInfo: {},
    // 教育经历列表
    educationList: [],
    // 工作经历列表
    workExperienceList: [],
    // 技能证书列表
    skillCertificateList: [],
    // 系统设置
    settings: {}
  },
  mutations: {
    // 切换模块
    SET_ACTIVE_MODULE(state, index) { ... },
    // PersonalInfo mutations
    SET_PERSONAL_INFO(state, data) { ... },
    // Education mutations
    ADD_EDUCATION(state, item) { ... },
    UPDATE_EDUCATION(state, item) { ... },
    DELETE_EDUCATION(state, id) { ... },
    SET_EDUCATION_LIST(state, list) { ... },
    // WorkExperience mutations
    ADD_WORK_EXPERIENCE(state, item) { ... },
    UPDATE_WORK_EXPERIENCE(state, item) { ... },
    DELETE_WORK_EXPERIENCE(state, id) { ... },
    SET_WORK_EXPERIENCE_LIST(state, list) { ... },
    // SkillCertificate mutations
    ADD_SKILL_CERTIFICATE(state, item) { ... },
    UPDATE_SKILL_CERTIFICATE(state, item) { ... },
    DELETE_SKILL_CERTIFICATE(state, id) { ... },
    SET_SKILL_CERTIFICATE_LIST(state, list) { ... },
    // Settings mutations
    SET_SETTINGS(state, data) { ... }
  },
  actions: {
    // 异步保存数据到LocalStorage
    saveToStorage({ state }) { ... },
    // 从LocalStorage加载数据
    loadFromStorage({ commit }) { ... }
  }
})
```

---

## 6. 组件设计

### 6.1 PC端组件结构

| 组件 | 类型 | 说明 |
|------|------|------|
| Layout Sidebar | 布局组件 | 左侧菜单导航 |
| Content Container | 布局组件 | 内容区域容器 |
| Tab Navigation | 业务组件 | Tab标签切换 |
| Personal Info Form | 业务组件 | 个人信息表单 |
| Education List | 业务组件 | 教育经历列表 |
| Education Form | 业务组件 | 教育经历表单 |
| Work Experience List | 业务组件 | 工作经历列表 |
| Work Experience Form | 业务组件 | 工作经历表单 |
| Skill Certificate List | 业务组件 | 技能证书列表 |
| Skill Certificate Form | 业务组件 | 技能证书表单 |
| Settings Panel | 业务组件 | 设置面板 |

### 6.2 移动端组件结构

| 组件 | 类型 | 说明 |
|------|------|------|
| TabBar | 布局组件 | 底部Tab导航 |
| Content Container | 布局组件 | 内容区域容器 |
| Personal Info Card | 业务组件 | 个人信息卡片 |
| Education Cards | 业务组件 | 教育经历卡片列表 |
| Work Experience Cards | 业务组件 | 工作经历卡片列表 |
| Skill Certificate Cards | 业务组件 | 技能证书卡片列表 |
| Settings List | 业务组件 | 设置列表 |

---

## 7. 双端响应式断点

| 设备 | 宽度范围 | 布局模式 |
|------|---------|---------|
| PC | ≥1024px | 左侧菜单+右侧内容 |
| 平板 | 768px-1023px | 可折叠侧边栏 |
| 移动 | <768px | 底部TabBar |

---

## 8. 数据持久化策略

```javascript
// 数据同步策略
1. 每次mutation操作后自动保存到LocalStorage
2. 页面加载时从LocalStorage读取数据
3. 使用Vuex插件实现自动持久化
```

---

## 9. 项目初始化命令

```bash
# 创建Vue2项目
vue create personal-info-system --preset vue2

# 安装依赖
cd personal-info-system
npm install vuex@3 vue-router@3 element-ui vant @vant/area-data
```
