<template>
  <div class="mobile-work-experience">
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <div class="module-header">
        <van-button type="primary" size="small" icon="plus" @click="handleAdd">
          新增
        </van-button>
      </div>

      <div v-if="workExperienceList.length > 0" class="experience-list">
        <van-card
          v-for="item in workExperienceList"
          :key="item.id"
          class="experience-item"
        >
          <template #title>
            <div class="item-title">
              <van-icon name="bag-o" />
              <span>{{ item.position }}</span>
            </div>
          </template>
          <template #desc>
            <div class="item-info">
              <div class="info-row">
                <span>公司：</span>
                <span>{{ item.company || '未填写' }}</span>
              </div>
              <div class="info-row">
                <span>时间：</span>
                <span>{{ formatDate(item.startDate) }} - {{ formatDate(item.endDate) }}</span>
              </div>
              <div class="info-row" v-if="item.description">
                <span>描述：</span>
                <span>{{ item.description }}</span>
              </div>
            </div>
          </template>
          <template #footer>
            <van-button size="small" @click="handleEdit(item)">编辑</van-button>
            <van-button size="small" type="danger" plain @click="handleDelete(item.id)">删除</van-button>
          </template>
        </van-card>
      </div>

      <div v-else class="empty-state">
        <van-empty description="暂无工作经历">
          <van-button type="primary" size="small" @click="handleAdd">
            添加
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
        <span>{{ isEdit ? '编辑' : '新增' }}工作经历</span>
        <van-icon name="check" @click="handleSubmit" />
      </div>
      <van-form ref="form" class="popup-form">
        <van-field
          v-model="form.company"
          label="公司"
          placeholder="请输入公司名称"
          :rules="[{ required: true, message: '请输入公司名称' }]"
        />
        <van-field
          v-model="form.position"
          label="职位"
          placeholder="请输入职位"
          :rules="[{ required: true, message: '请输入职位' }]"
        />
        <van-field
          v-model="form.startDate"
          label="开始时间"
          placeholder="如：2020-09"
        />
        <van-field
          v-model="form.endDate"
          label="结束时间"
          placeholder="如：2024-06"
        />
        <van-field
          v-model="form.description"
          label="工作描述"
          type="textarea"
          rows="4"
          placeholder="请输入工作描述"
        />
      </van-form>
    </van-popup>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'

export default {
  name: 'MobileWorkExperience',
  data() {
    return {
      showEditPopup: false,
      isEdit: false,
      refreshing: false,
      form: {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: ''
      }
    }
  },
  computed: {
    ...mapState(['workExperienceList'])
  },
  methods: {
    ...mapMutations(['ADD_WORK_EXPERIENCE', 'UPDATE_WORK_EXPERIENCE', 'DELETE_WORK_EXPERIENCE']),
    formatDate(date) {
      if (!date) return '至今'
      return date
    },
    onRefresh() {
      setTimeout(() => {
        this.refreshing = false
      }, 500)
    },
    handleAdd() {
      this.isEdit = false
      this.form = {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: ''
      }
      this.showEditPopup = true
    },
    handleEdit(item) {
      this.isEdit = true
      this.form = { ...item }
      this.showEditPopup = true
    },
    handleDelete(id) {
      this.$dialog.confirm({
        title: '确认删除',
        message: '确定要删除这条工作经历吗？'
      }).then(() => {
        this.DELETE_WORK_EXPERIENCE(id)
        this.$toast.success('删除成功')
      }).catch(() => {})
    },
    handleSubmit() {
      if (!this.form.company) {
        this.$toast.fail('请输入公司名称')
        return
      }
      if (!this.form.position) {
        this.$toast.fail('请输入职位')
        return
      }
      if (this.isEdit) {
        this.UPDATE_WORK_EXPERIENCE(this.form)
      } else {
        this.ADD_WORK_EXPERIENCE(this.form)
      }
      this.showEditPopup = false
      this.$toast.success('保存成功')
    }
  }
}
</script>

<style lang="scss" scoped>
.mobile-work-experience {
  .module-header {
    margin-bottom: 12px;
  }

  .experience-list {
    .experience-item {
      margin-bottom: 12px;
      border-radius: 8px;
      overflow: hidden;

      .item-title {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 16px;
        font-weight: 600;
        color: var(--secondary-color);

        i {
          font-size: 18px;
        }
      }

      .item-info {
        .info-row {
          display: flex;
          margin-bottom: 4px;
          font-size: 13px;

          span:first-child {
            color: #666;
            min-width: 50px;
          }

          span:last-child {
            color: var(--text-color);
          }
        }
      }

      ::v-deep .van-card__footer {
        margin-top: 12px;
      }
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
