<template>
  <div class="skill-certificate">
    <div class="module-header">
      <el-button type="primary" icon="el-icon-plus" @click="handleAdd">
        新增技能/证书
      </el-button>
      <el-radio-group v-model="filterType" style="margin-left: 16px">
        <el-radio-button label="">全部</el-radio-button>
        <el-radio-button label="skill">技能</el-radio-button>
        <el-radio-button label="certificate">证书</el-radio-button>
      </el-radio-group>
    </div>

    <div v-if="filteredList.length > 0" class="skill-list">
      <el-card
        v-for="item in filteredList"
        :key="item.id"
        class="skill-item"
        shadow="hover"
      >
        <div class="item-header">
          <div class="item-info">
            <div class="item-name">
              <i :class="item.type === 'skill' ? 'el-icon-star-off' : 'el-icon-trophy'"></i>
              <span>{{ item.name }}</span>
              <el-tag :type="item.type === 'skill' ? 'success' : 'warning'" size="small">
                {{ item.type === 'skill' ? '技能' : '证书' }}
              </el-tag>
            </div>
          </div>
          <div class="item-actions">
            <el-button type="text" icon="el-icon-edit" @click="handleEdit(item)">
              编辑
            </el-button>
            <el-button type="text" icon="el-icon-delete" class="delete-btn" @click="handleDelete(item.id)">
              删除
            </el-button>
          </div>
        </div>
        <div class="item-body">
          <div class="item-row" v-if="item.level">
            <span class="label">等级：</span>
            <span class="value">{{ item.level }}</span>
          </div>
          <div class="item-row" v-if="item.issuer">
            <span class="label">颁发机构：</span>
            <span class="value">{{ item.issuer }}</span>
          </div>
          <div class="item-row" v-if="item.issueDate">
            <span class="label">获得日期：</span>
            <span class="value">{{ formatDate(item.issueDate) }}</span>
          </div>
          <div class="item-row" v-if="item.description">
            <span class="label">描述：</span>
            <span class="value">{{ item.description }}</span>
          </div>
        </div>
      </el-card>
    </div>

    <div v-else class="empty-state">
      <i class="el-icon-trophy"></i>
      <p>暂无技能或证书</p>
      <el-button type="primary" @click="handleAdd">添加技能/证书</el-button>
    </div>

    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form ref="form" :model="form" label-width="100px" :rules="rules">
        <el-form-item label="类型" prop="type">
          <el-radio-group v-model="form.type">
            <el-radio label="skill">技能</el-radio>
            <el-radio label="certificate">证书</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入技能或证书名称"></el-input>
        </el-form-item>
        <el-form-item label="等级" prop="level">
          <el-input v-model="form.level" placeholder="请输入等级"></el-input>
        </el-form-item>
        <el-form-item label="颁发机构" prop="issuer">
          <el-input v-model="form.issuer" placeholder="请输入颁发机构"></el-input>
        </el-form-item>
        <el-form-item label="获得日期" prop="issueDate">
          <el-date-picker
            v-model="form.issueDate"
            type="month"
            placeholder="选择获得日期"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="请输入描述"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'

export default {
  name: 'SkillCertificate',
  data() {
    return {
      filterType: '',
      dialogVisible: false,
      dialogTitle: '新增技能/证书',
      isEdit: false,
      form: {
        name: '',
        type: 'skill',
        level: '',
        issueDate: '',
        issuer: '',
        description: ''
      },
      rules: {
        name: [{ required: true, message: '请输入名称', trigger: 'blur' }],
        type: [{ required: true, message: '请选择类型', trigger: 'change' }]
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
    formatDate(date) {
      if (!date) return ''
      if (typeof date === 'string') return date
      const d = new Date(date)
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    },
    handleAdd() {
      this.isEdit = false
      this.dialogTitle = '新增技能/证书'
      this.form = {
        name: '',
        type: 'skill',
        level: '',
        issueDate: '',
        issuer: '',
        description: ''
      }
      this.dialogVisible = true
    },
    handleEdit(item) {
      this.isEdit = true
      this.dialogTitle = '编辑技能/证书'
      this.form = { ...item }
      this.dialogVisible = true
    },
    handleDelete(id) {
      this.$confirm('确定要删除这条技能/证书吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.DELETE_SKILL_CERTIFICATE(id)
        this.$message.success('删除成功')
      }).catch(() => {})
    },
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            this.UPDATE_SKILL_CERTIFICATE(this.form)
          } else {
            this.ADD_SKILL_CERTIFICATE(this.form)
          }
          this.dialogVisible = false
          this.$message.success('保存成功')
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.skill-certificate {
  .module-header {
    margin-bottom: 24px;
    display: flex;
    align-items: center;
  }

  .skill-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 16px;
  }

  .skill-item {
    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      .item-info {
        .item-name {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 18px;
          font-weight: 600;
          color: var(--primary-color);

          i {
            font-size: 22px;
          }
        }
      }

      .item-actions {
        display: flex;
        gap: 8px;

        .delete-btn {
          color: #f56c6c;
        }
      }
    }

    .item-body {
      .item-row {
        display: flex;
        margin-bottom: 8px;
        font-size: 14px;

        .label {
          color: #666;
          min-width: 80px;
        }

        .value {
          color: var(--text-color);
        }
      }
    }
  }

  .empty-state {
    text-align: center;
    padding: 60px 20px;
    color: #999;

    i {
      font-size: 64px;
      margin-bottom: 16px;
    }

    p {
      margin-bottom: 24px;
      font-size: 16px;
    }
  }
}
</style>
