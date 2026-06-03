<template>
  <div class="mobile-settings">
    <van-cell-group inset>
      <van-cell title="主题设置" is-link @click="showThemePicker = true">
        <template #label>
          <span>{{ settings.sysTheme === 'light' ? '浅色' : '深色' }}</span>
        </template>
      </van-cell>
      <van-cell title="语言设置" is-link @click="showLanguagePicker = true">
        <template #label>
          <span>{{ settings.language === 'zh-CN' ? '中文' : 'English' }}</span>
        </template>
      </van-cell>
      <van-cell title="消息通知">
        <template #right-icon>
          <van-switch v-model="settings.notifications" size="20" />
        </template>
      </van-cell>
    </van-cell-group>

    <van-cell-group inset style="margin-top: 12px">
      <van-cell title="清除所有数据" is-link @click="handleClearData">
        <template #label>
          <span style="color: #f56c6c">谨慎操作，此操作不可恢复</span>
        </template>
      </van-cell>
    </van-cell-group>

    <van-cell-group inset style="margin-top: 12px">
      <van-cell title="关于系统">
        <template #label>
          <div style="font-size: 12px; color: #666;">
            <p>个人信息管理系统 v1.0.0</p>
            <p>基于 Vue2 + Vant 构建</p>
            <p>支持PC端和移动端双端访问</p>
          </div>
        </template>
      </van-cell>
    </van-cell-group>

    <!-- 主题选择 -->
    <van-action-sheet
      v-model="showThemePicker"
      :actions="themeOptions"
      @select="handleThemeSelect"
    />

    <!-- 语言选择 -->
    <van-action-sheet
      v-model="showLanguagePicker"
      :actions="languageOptions"
      @select="handleLanguageSelect"
    />
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'

export default {
  name: 'MobileSettings',
  data() {
    return {
      showThemePicker: false,
      showLanguagePicker: false,
      themeOptions: [
        { name: '浅色', value: 'light' },
        { name: '深色', value: 'dark' }
      ],
      languageOptions: [
        { name: '中文', value: 'zh-CN' },
        { name: 'English', value: 'en-US' }
      ]
    }
  },
  computed: {
    ...mapState(['settings'])
  },
  methods: {
    ...mapMutations(['SET_SETTINGS', 'CLEAR_ALL_DATA']),
    handleThemeSelect(action) {
      this.SET_SETTINGS({ sysTheme: action.value })
      this.showThemePicker = false
      this.$toast.success(`已切换到${action.name}主题`)
    },
    handleLanguageSelect(action) {
      this.SET_SETTINGS({ language: action.value })
      this.showLanguagePicker = false
      this.$toast.success(`已切换到${action.name}`)
    },
    handleClearData() {
      this.$dialog.confirm({
        title: '危险操作',
        message: '确定要清除所有数据吗？此操作不可恢复！',
        confirmButtonColor: '#f56c6c'
      }).then(() => {
        this.CLEAR_ALL_DATA()
        this.$toast.success('所有数据已清除')
      }).catch(() => {})
    }
  }
}
</script>

<style lang="scss" scoped>
.mobile-settings {
  padding: 12px 0;
}
</style>
