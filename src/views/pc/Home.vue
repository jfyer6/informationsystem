<template>
  <div class="pc-home">
    <header class="pc-header">
      <div class="logo">
        <i class="el-icon-user"></i>
        <span>个人信息管理系统</span>
      </div>
      <div class="header-right">
        <el-button type="text" @click="goMobile">
          <i class="el-icon-mobile-phone"></i> 移动端
        </el-button>
      </div>
    </header>

    <div class="pc-container">
      <aside class="pc-sidebar">
        <el-menu
          :default-active="String(activeModule)"
          class="pc-menu"
          @select="handleMenuSelect"
        >
          <el-menu-item index="0">
            <i class="el-icon-user"></i>
            <span slot="title">个人信息</span>
          </el-menu-item>
          <el-menu-item index="1">
            <i class="el-icon-collection"></i>
            <span slot="title">教育经历</span>
          </el-menu-item>
          <el-menu-item index="2">
            <i class="el-icon-suitcase"></i>
            <span slot="title">工作经历</span>
          </el-menu-item>
          <el-menu-item index="3">
            <i class="el-icon-trophy"></i>
            <span slot="title">技能证书</span>
          </el-menu-item>
          <el-menu-item index="4">
            <i class="el-icon-setting"></i>
            <span slot="title">设置中心</span>
          </el-menu-item>
        </el-menu>
      </aside>

      <main class="pc-content">
        <div class="content-header">
          <h2>{{ moduleTitle }}</h2>
        </div>
        <div class="content-body">
          <transition name="fade" mode="out-in">
            <component :is="currentModule" :key="activeModule" />
          </transition>
        </div>
      </main>
    </div>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import PersonalInfo from './PersonalInfo.vue'
import Education from './Education.vue'
import WorkExperience from './WorkExperience.vue'
import SkillCertificate from './SkillCertificate.vue'
import Settings from './Settings.vue'

export default {
  name: 'PCHome',
  components: {
    PersonalInfo,
    Education,
    WorkExperience,
    SkillCertificate,
    Settings
  },
  computed: {
    ...mapState(['activeModule']),
    moduleTitle() {
      const titles = ['个人信息', '教育经历', '工作经历', '技能证书', '设置中心']
      return titles[this.activeModule] || ''
    },
    currentModule() {
      const components = ['PersonalInfo', 'Education', 'WorkExperience', 'SkillCertificate', 'Settings']
      return components[this.activeModule] || 'PersonalInfo'
    }
  },
  methods: {
    ...mapMutations(['SET_ACTIVE_MODULE']),
    handleMenuSelect(index) {
      this.SET_ACTIVE_MODULE(parseInt(index))
    },
    goMobile() {
      this.$router.push('/mobile')
    }
  }
}
</script>

<style lang="scss" scoped>
.pc-home {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg-color);
}

.pc-header {
  height: 60px;
  background: var(--white);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: var(--shadow);

  .logo {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 18px;
    font-weight: 600;
    color: var(--primary-color);

    i {
      font-size: 24px;
    }
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }
}

.pc-container {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.pc-sidebar {
  width: 240px;
  background: var(--white);
  border-right: 1px solid var(--border-color);
  overflow-y: auto;

  .pc-menu {
    border-right: none;

    ::v-deep .el-menu-item {
      height: 56px;
      line-height: 56px;
      font-size: 15px;

      &.is-active {
        background: linear-gradient(135deg, rgba(79, 70, 229, 0.1), rgba(16, 185, 129, 0.05));
        color: var(--primary-color);
        border-right: 3px solid var(--primary-color);
      }

      i {
        font-size: 18px;
        margin-right: 12px;
      }
    }
  }
}

.pc-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 24px;

  .content-header {
    margin-bottom: 24px;

    h2 {
      font-size: 24px;
      font-weight: 600;
      color: var(--text-color);
    }
  }

  .content-body {
    flex: 1;
    overflow-y: auto;
    background: var(--white);
    border-radius: var(--radius);
    padding: 24px;
    box-shadow: var(--shadow);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
