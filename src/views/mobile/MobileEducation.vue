<template>
  <div class="mobile-education">
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <div class="module-header">
        <van-button type="primary" size="small" icon="plus" @click="handleAdd">
          新增
        </van-button>
      </div>

      <div v-if="educationList.length > 0" class="education-list">
        <van-card
          v-for="item in educationList"
          :key="item.id"
          class="education-item"
        >
          <template #title>
            <div class="item-title">
              <van-icon name="passed" />
              <span>{{ item.school }}</span>
            </div>
          </template>
          <template #desc>
            <div class="item-info">
              <div class="info-row">
                <span>学历：</span>
                <span>{{ item.degree || '未填写' }}</span>
              </div>
              <div class="info-row">
                <span>专业：</span>
                <span>{{ item.major || '未填写' }}</span>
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
        <van-empty description="暂无教育经历">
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
        <span>{{ isEdit ? '编辑' : '新增' }}教育经历</span>
        <van-icon name="check" @click="handleSubmit" />
      </div>
      <van-form ref="form" class="popup-form">
        <van-field
          v-model="form.school"
          label="学校"
          placeholder="请输入学校名称"
          :rules="[{ required: true, message: '请输入学校名称' }]"
        />
        <van-field
          v-model="form.degree"
          label="学历"
          placeholder="请选择学历"
          @click="showDegreePicker = true"
          readonly
        />
        <van-field
          v-model="form.major"
          label="专业"
          placeholder="请输入专业"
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
          label="描述"
          type="textarea"
          rows="3"
          placeholder="请输入描述"
        />
      </van-form>
      <van-action-sheet
        v-model="showDegreePicker"
        :actions="degreeOptions"
        @select="handleDegreeSelect"
      />
    </van-popup>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'

export default {
  name: 'MobileEducation',
  data() {
    return {
      showEditPopup: false,
      showDegreePicker: false,
      isEdit: false,
      refreshing: false,
      form: {
        school: '',
        degree: '',
        major: '',
        startDate: '',
        endDate: '',
        description: ''
      },
      degreeOptions: [
        { name: '博士' },
        { name: '硕士' },
        { name: '本科' },
        { name: '大专' },
        { name: '高中' }
      ]
    }
  },
  computed: {
    ...mapState(['educationList'])
  },
  methods: {
    ...mapMutations(['ADD_EDUCATION', 'UPDATE_EDUCATION', 'DELETE_EDUCATION']),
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
        school: '',
        degree: '',
        major: '',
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
    handleDegreeSelect(action) {
      this.form.degree = action.name
      this.showDegreePicker = false
    },
    handleDelete(id) {
      this.$dialog.confirm({
        title: '确认删除',
        message: '确定要删除这条教育经历吗？'
      }).then(() => {
        this.DELETE_EDUCATION(id)
        this.$toast.success('删除成功')
      }).catch(() => {})
    },
    handleSubmit() {
      if (!this.form.school) {
        this.$toast.fail('请输入学校名称')
        return
      }
      if (this.isEdit) {
        this.UPDATE_EDUCATION(this.form)
      } else {
        this.ADD_EDUCATION(this.form)
      }
      this.showEditPopup = false
      this.$toast.success('保存成功')
    }
  }
}
</script>

<style lang="scss" scoped>
.mobile-education {
  .module-header {
    margin-bottom: 12px;
  }

  .education-list {
    .education-item {
      margin-bottom: 12px;
      border-radius: 8px;
      overflow: hidden;

      .item-title {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 16px;
        font-weight: 600;
        color: var(--primary-color);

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
