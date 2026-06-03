<template>
  <div class="mobile-home">
    <!-- 内容区域 -->
    <div class="mobile-content">
      <transition name="slide" mode="out-in">
        <component :is="currentModule" :key="activeModule" />
      </transition>
    </div>

    <!-- 底部TabBar -->
    <van-tabbar
      v-model="activeModule"
      class="mobile-tabbar"
      active-color="#4F46E5"
      inactive-color="#999"
      @change="handleTabChange"
    >
      <van-tabbar-item name="0" icon="user-o">
        <span>个人信息</span>
      </van-tabbar-item>
      <van-tabbar-item name="1" icon="orders-o">
        <span>教育</span>
      </van-tabbar-item>
      <van-tabbar-item name="2" icon="bag-o">
        <span>工作</span>
      </van-tabbar-item>
      <van-tabbar-item name="3" icon="award-o">
        <span>技能</span>
      </van-tabbar-item>
      <van-tabbar-item name="4" icon="setting-o">
        <span>设置</span>
      </van-tabbar-item>
    </van-tabbar>

    <!-- 顶部header -->
    <div class="mobile-header">
      <div class="header-left">
        <van-icon name="arrow-left" @click="goPC" />
      </div>
      <div class="header-title">{{ moduleTitle }}</div>
      <div class="header-right">
        <van-icon name="cluster" @click="goPC" />
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import MobilePersonalInfo from './MobilePersonalInfo.vue'
import MobileEducation from './MobileEducation.vue'
import MobileWorkExperience from './MobileWorkExperience.vue'
import MobileSkillCertificate from './MobileSkillCertificate.vue'
import MobileSettings from './MobileSettings.vue'

export default {
  name: 'MobileHome',
  components: {
    MobilePersonalInfo,
    MobileEducation,
    MobileWorkExperience,
    MobileSkillCertificate,
    MobileSettings
  },
  computed: {
    ...mapState(['activeModule']),
    moduleTitle() {
      const titles = ['个人信息', '教育经历', '工作经历', '技能证书', '设置中心']
      return titles[this.activeModule] || ''
    },
    currentModule() {
      const components = [
        'MobilePersonalInfo',
        'MobileEducation',
        'MobileWorkExperience',
        'MobileSkillCertificate',
        'MobileSettings'
      ]
      return components[this.activeModule] || 'MobilePersonalInfo'
    }
  },
  methods: {
    ...mapMutations(['SET_ACTIVE_MODULE']),
    handleTabChange(index) {
      this.SET_ACTIVE_MODULE(parseInt(index))
    },
    goPC() {
      this.$router.push('/pc')
    }
  }
}
</script>

<style lang="scss" scoped>
.mobile-home {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
  padding-top: 50px;
  padding-bottom: 50px;
}

.mobile-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 50px;
  background: var(--white);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  z-index: 100;

  .header-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-color);
  }

  .header-left,
  .header-right {
    width: 40px;
    display: flex;
    justify-content: center;

    i {
      font-size: 20px;
      color: var(--primary-color);
    }
  }
}

.mobile-content {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
}

.mobile-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
  z-index: 100;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.2s ease;
}

.slide-enter,
.slide-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
