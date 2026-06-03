<template>
  <div class="settings">
    <div class="settings-list">
      <el-card class="settings-item" shadow="hover">
        <div class="item-content">
          <div class="item-info">
            <i class="el-icon-lightbulb"></i>
            <div class="item-text">
              <span class="item-title">主题设置</span>
              <span class="item-desc">切换系统主题外观</span>
            </div>
          </div>
          <el-radio-group v-model="settings.sysTheme" @change="handleThemeChange">
            <el-radio label="light">浅色</el-radio>
            <el-radio label="dark">深色</el-radio>
          </el-radio-group>
        </div>
      </el-card>

      <el-card class="settings-item" shadow="hover">
        <div class="item-content">
          <div class="item-info">
            <i class="el-icon-message"></i>
            <div class="item-text">
              <span class="item-title">语言设置</span>
              <span class="item-desc">选择系统显示语言</span>
            </div>
          </div>
          <el-radio-group v-model="settings.language" @change="handleLanguageChange">
            <el-radio label="zh-CN">中文</el-radio>
            <el-radio label="en-US">English</el-radio>
          </el-radio-group>
        </div>
      </el-card>

      <el-card class="settings-item" shadow="hover">
        <div class="item-content">
          <div class="item-info">
            <i class="el-icon-bell"></i>
            <div class="item-text">
              <span class="item-title">消息通知</span>
              <span class="item-desc">接收系统消息提醒</span>
            </div>
          </div>
          <el-switch
            v-model="settings.notifications"
            @change="handleNotificationChange"
          ></el-switch>
        </div>
      </el-card>

      <el-card class="settings-item danger" shadow="hover">
        <div class="item-content">
          <div class="item-info">
            <i class="el-icon-warning"></i>
            <div class="item-text">
              <span class="item-title">清除所有数据</span>
              <span class="item-desc">谨慎操作，此操作不可恢复</span>
            </div>
          </div>
          <el-button type="danger" @click="handleClearData">
            清除数据
          </el-button>
        </div>
      </el-card>
    </div>

    <div class="about">
      <el-card shadow="hover">
        <div class="about-content">
          <h3>关于系统</h3>
          <p>个人信息管理系统 v1.0.0</p>
          <p>基于 Vue2 + Element UI 构建</p>
          <p>支持PC端和移动端双端访问</p>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'

export default {
  name: 'Settings',
  computed: {
    ...mapState(['settings'])
  },
  methods: {
    ...mapMutations(['SET_SETTINGS', 'CLEAR_ALL_DATA']),
    handleThemeChange(val) {
      this.SET_SETTINGS({ sysTheme: val })
      this.$message.success(`已切换到${val === 'light' ? '浅色' : '深色'}主题`)
    },
    handleLanguageChange(val) {
      this.SET_SETTINGS({ language: val })
      this.$message.success(`已切换到${val === 'zh-CN' ? '中文' : 'English'}语言`)
    },
    handleNotificationChange(val) {
      this.SET_SETTINGS({ notifications: val })
      this.$message.success(`已${val ? '开启' : '关闭'}消息通知`)
    },
    handleClearData() {
      this.$confirm('确定要清除所有数据吗？此操作不可恢复！', '危险操作', {
        confirmButtonText: '确定清除',
        cancelButtonText: '取消',
        type: 'error'
      }).then(() => {
        this.CLEAR_ALL_DATA()
        this.$message.success('所有数据已清除')
      }).catch(() => {})
    }
  }
}
</script>

<style lang="scss" scoped>
.settings {
  .settings-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-bottom: 24px;
  }

  .settings-item {
    .item-content {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .item-info {
        display: flex;
        align-items: center;
        gap: 16px;

        i {
          font-size: 28px;
          color: var(--primary-color);
        }

        .item-text {
          display: flex;
          flex-direction: column;
          gap: 4px;

          .item-title {
            font-size: 16px;
            font-weight: 500;
            color: var(--text-color);
          }

          .item-desc {
            font-size: 13px;
            color: #999;
          }
        }
      }
    }

    &.danger {
      .item-info i {
        color: #f56c6c;
      }
    }
  }

  .about {
    .about-content {
      text-align: center;
      padding: 16px 0;

      h3 {
        font-size: 18px;
        margin-bottom: 12px;
        color: var(--primary-color);
      }

      p {
        font-size: 14px;
        color: #666;
        margin-bottom: 8px;
      }
    }
  }
}
</style>
