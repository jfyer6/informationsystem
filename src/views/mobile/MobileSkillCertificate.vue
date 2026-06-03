<template>
  <div class="mobile-skill-certificate">
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <div class="module-header">
        <van-button type="primary" size="small" icon="plus" @click="handleAdd">
          新增
        </van-button>
        <van-tabs v-model="filterType" shrink>
          <van-tab title="全部" name=""></van-tab>
          <van-tab title="技能" name="skill"></van-tab>
          <van-tab title="证书" name="certificate"></van-tab>
        </van-tabs>
      </div>

      <div v-if="filteredList.length > 0" class="skill-list">
        <van-card
          v-for="item in filteredList"
          :key="item.id"
          class="skill-item"
        >
          <template #title>
            <div class="item-title">
              <van-icon :name="item.type === 'skill' ? 'medal-o' : 'award-o'" />
              <span>{{ item.name }}</span>
              <van-tag :type="item.type === 'skill' ? 'success' : 'warning'" size="small">
                {{ item.type === 'skill' ? '技能' : '证书' }}
              </van-tag>
            </div>
          </template>
          <template #desc>
            <div class="item-info">
              <div class="info-row" v-if="item.level">
                <span>等级：</span>
                <span>{{ item.level }}</span>
              </div>
              <div class="info-row" v-if="item.issuer">
                <span>机构：</span>
                <span>{{ item.issuer }}</span>
              </div>
              <div class="info-row" v-if="item.issueDate">
                <span>获得日期：</span>
                <span>{{ item.issueDate }}</span>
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
        <van-empty description="暂无技能或证书">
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
        <span>{{ isEdit ? '编辑' : '新增' }}技能/证书</span>
        <van-icon name="check" @click="handleSubmit" />
      </div>
      <van-form ref="form" class="popup-form">
        <van-field name="type" label="类型">
          <template #input>
            <van-radio-group v-model="form.type" direction="horizontal">
              <van-radio name="skill">技能</van-radio>
              <van-radio name="certificate">证书</van-radio>
            </van-radio-group>
          </template>
        </van-field>
        <van-field
          v-model="form.name"
          label="名称"
          placeholder="请输入名称"
          :rules="[{ required: true, message: '请输入名称' }]"
        />
        <van-field
          v-model="form.level"
          label="等级"
          placeholder="如：精通、熟练"
        />
        <van-field
          v-model="form.issuer"
          label="颁发机构"
          placeholder="请输入颁发机构"
        />
        <van-field
          v-model="form.issueDate"
          label="获得日期"
          placeholder="如：2024-01"
        />
        <van-field
          v-model="form.description"
          label="描述"
          type="textarea"
          rows="3"
          placeholder="请输入描述"
        />
      </van-form>
    </van-popup>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'

export default {
  name: 'MobileSkillCertificate',
  data() {
    return {
      filterType: '',
      showEditPopup: false,
      isEdit: false,
      refreshing: false,
      form: {
        name: '',
        type: 'skill',
        level: '',
        issueDate: '',
        issuer: '',
        description: ''
      }
    }
  },
  computed: {
    ...mapState(['skillCertificateList']),
    filteredList() {
      if (!this.filterType) return this.skillCertificateList
      return this.skillCertificateList.filter(item => item.type === this.filterType)
    }
  },
  methods: {
    ...mapMutations(['ADD_SKILL_CERTIFICATE', 'UPDATE_SKILL_CERTIFICATE', 'DELETE_SKILL_CERTIFICATE']),
    onRefresh() {
      setTimeout(() => {
        this.refreshing = false
      }, 500)
    },
    handleAdd() {
      this.isEdit = false
      this.form = {
        name: '',
        type: 'skill',
        level: '',
        issueDate: '',
        issuer: '',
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
        message: '确定要删除这条技能/证书吗？'
      }).then(() => {
        this.DELETE_SKILL_CERTIFICATE(id)
        this.$toast.success('删除成功')
      }).catch(() => {})
    },
    handleSubmit() {
      if (!this.form.name) {
        this.$toast.fail('请输入名称')
        return
      }
      if (this.isEdit) {
        this.UPDATE_SKILL_CERTIFICATE(this.form)
      } else {
        this.ADD_SKILL_CERTIFICATE(this.form)
      }
      this.showEditPopup = false
      this.$toast.success('保存成功')
    }
  }
}
</script>

<style lang="scss" scoped>
.mobile-skill-certificate {
  .module-header {
    margin-bottom: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .skill-list {
    .skill-item {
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
            min-width: 60px;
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
