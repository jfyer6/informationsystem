<template>
  <div class="mobile-personal-info">
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <div v-if="hasData" class="info-card">
        <div class="info-avatar">
          <img v-if="form.avatar" :src="form.avatar" alt="头像" />
          <van-icon v-else name="user-o" size="48" />
        </div>
        <div class="info-content">
          <div class="info-name">{{ form.name }}</div>
          <div class="info-summary" v-if="form.summary">{{ form.summary }}</div>
        </div>
        <div class="info-details">
          <van-cell-group inset>
            <van-cell title="性别" :value="form.gender || '未填写'" />
            <van-cell title="出生日期" :value="form.birthday || '未填写'" />
            <van-cell title="邮箱" :value="form.email || '未填写'" />
            <van-cell title="电话" :value="form.phone || '未填写'" />
            <van-cell title="地址" :value="form.address || '未填写'" />
          </van-cell-group>
        </div>
        <div class="info-actions">
          <van-button type="primary" size="small" block @click="handleEdit">
            编辑信息
          </van-button>
          <van-button type="danger" size="small" block plain @click="handleDelete">
            删除信息
          </van-button>
        </div>
      </div>

      <div v-else class="empty-state">
        <van-empty description="暂无个人信息">
          <van-button type="primary" size="small" @click="handleAdd">
            添加信息
          </van-button>
        </van-empty>
      </div>
    </van-pull-refresh>

    <!-- 编辑弹窗 -->
    <van-popup
      v-model="showEditPopup"
      position="right"
      class="edit-popup"
      :style="{ width: '100%', height: '100%' }"
    >
      <div class="popup-header">
        <van-icon name="arrow-left" @click="showEditPopup = false" />
        <span>{{ isEdit ? '编辑' : '新增' }}个人信息</span>
        <van-icon name="check" @click="handleSubmit" />
      </div>
      <van-form ref="form" class="popup-form">
        <van-field
          v-model="form.name"
          label="姓名"
          placeholder="请输入姓名"
          :rules="[{ required: true, message: '请输入姓名' }]"
        />
        <van-field name="gender" label="性别">
          <template #input>
            <van-radio-group v-model="form.gender" direction="horizontal">
              <van-radio name="男">男</van-radio>
              <van-radio name="女">女</van-radio>
            </van-radio-group>
          </template>
        </van-field>
        <van-field
          v-model="form.birthday"
          label="出生日期"
          placeholder="请输入出生日期"
        />
        <van-field
          v-model="form.email"
          label="邮箱"
          placeholder="请输入邮箱"
          :rules="[{ required: true, message: '请输入邮箱' }]"
        />
        <van-field
          v-model="form.phone"
          label="电话"
          placeholder="请输入电话"
        />
        <van-field
          v-model="form.address"
          label="地址"
          placeholder="请输入地址"
        />
        <van-field
          v-model="form.avatar"
          label="头像URL"
          placeholder="请输入头像URL"
        />
        <van-field
          v-model="form.summary"
          label="个人简介"
          type="textarea"
          rows="3"
          placeholder="请输入个人简介"
        />
      </van-form>
    </van-popup>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'

export default {
  name: 'MobilePersonalInfo',
  data() {
    return {
      showEditPopup: false,
      isEdit: false,
      refreshing: false,
      form: {
        name: '',
        gender: '',
        birthday: '',
        email: '',
        phone: '',
        address: '',
        avatar: '',
        summary: ''
      }
    }
  },
  computed: {
    ...mapState(['personalInfo']),
    hasData() {
      return this.personalInfo && this.personalInfo.name
    }
  },
  watch: {
    personalInfo: {
      handler(val) {
        if (val && val.name) {
          this.form = { ...val }
        }
      },
      immediate: true
    }
  },
  methods: {
    ...mapMutations(['SET_PERSONAL_INFO']),
    onRefresh() {
      setTimeout(() => {
        this.refreshing = false
      }, 500)
    },
    handleAdd() {
      this.isEdit = false
      this.form = {
        name: '',
        gender: '',
        birthday: '',
        email: '',
        phone: '',
        address: '',
        avatar: '',
        summary: ''
      }
      this.showEditPopup = true
    },
    handleEdit() {
      this.isEdit = true
      this.form = { ...this.personalInfo }
      this.showEditPopup = true
    },
    handleDelete() {
      this.$dialog.confirm({
        title: '确认删除',
        message: '确定要删除个人信息吗？',
        confirmButtonColor: '#f56c6c'
      }).then(() => {
        this.SET_PERSONAL_INFO({
          id: '',
          name: '',
          gender: '',
          birthday: '',
          email: '',
          phone: '',
          address: '',
          avatar: '',
          summary: ''
        })
        this.$toast.success('删除成功')
      }).catch(() => {})
    },
    handleSubmit() {
      this.$refs.form.validate().then(() => {
        this.SET_PERSONAL_INFO(this.form)
        this.showEditPopup = false
        this.$toast.success('保存成功')
      }).catch(() => {})
    }
  }
}
</script>

<style lang="scss" scoped>
.mobile-personal-info {
  .info-card {
    background: var(--white);
    border-radius: 8px;
    overflow: hidden;

    .info-avatar {
      width: 100%;
      height: 150px;
      background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
      display: flex;
      align-items: center;
      justify-content: center;

      img {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        object-fit: cover;
        border: 3px solid var(--white);
      }

      i {
        color: var(--white);
        opacity: 0.8;
      }
    }

    .info-content {
      padding: 16px;
      text-align: center;
      border-bottom: 1px solid var(--border-color);

      .info-name {
        font-size: 20px;
        font-weight: 600;
        margin-bottom: 8px;
      }

      .info-summary {
        font-size: 14px;
        color: #666;
      }
    }

    .info-details {
      margin: 0;
    }

    .info-actions {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
  }

  .empty-state {
    padding: 60px 0;
  }

  .edit-popup {
    .popup-header {
      height: 50px;
      background: var(--white);
      border-bottom: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 16px;

      i {
        font-size: 20px;
        color: var(--primary-color);
      }

      span {
        font-size: 16px;
        font-weight: 500;
      }
    }

    .popup-form {
      padding: 16px;
    }
  }
}
</style>
