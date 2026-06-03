<template>
  <div class="work-experience">
    <div class="module-header">
      <el-button type="primary" icon="el-icon-plus" @click="handleAdd">
        新增工作经历
      </el-button>
    </div>

    <div v-if="workExperienceList.length > 0" class="experience-list">
      <el-card
        v-for="item in workExperienceList"
        :key="item.id"
        class="experience-item"
        shadow="hover"
      >
        <div class="item-header">
          <div class="item-info">
            <div class="item-position">
              <i class="el-icon-suitcase"></i>
              <span>{{ item.position }}</span>
            </div>
            <div class="item-company">
              <i class="el-icon-building"></i>
              <span>{{ item.company }}</span>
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
          <div class="item-row">
            <span class="label">时间：</span>
            <span class="value">{{ formatDate(item.startDate) }} - {{ formatDate(item.endDate) }}</span>
          </div>
          <div class="item-row" v-if="item.description">
            <span class="label">工作描述：</span>
            <span class="value">{{ item.description }}</span>
          </div>
        </div>
      </el-card>
    </div>

    <div v-else class="empty-state">
      <i class="el-icon-suitcase"></i>
      <p>暂无工作经历</p>
      <el-button type="primary" @click="handleAdd">添加工作经历</el-button>
    </div>

    <!-- 表单弹窗 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form ref="form" :model="form" label-width="100px" :rules="rules">
        <el-form-item label="公司名称" prop="company">
          <el-input v-model="form.company" placeholder="请输入公司名称"></el-input>
        </el-form-item>
        <el-form-item label="职位" prop="position">
          <el-input v-model="form.position" placeholder="请输入职位"></el-input>
        </el-form-item>
        <el-form-item label="开始时间" prop="startDate">
          <el-date-picker
            v-model="form.startDate"
            type="month"
            placeholder="选择开始时间"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="结束时间" prop="endDate">
          <el-date-picker
            v-model="form.endDate"
            type="month"
            placeholder="选择结束时间"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="工作描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="4"
            placeholder="请输入工作描述"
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
  name: 'WorkExperience',
  data() {
    return {
      dialogVisible: false,
      dialogTitle: '新增工作经历',
      isEdit: false,
      form: {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: ''
      },
      rules: {
        company: [{ required: true, message: '请输入公司名称', trigger: 'blur' }],
        position: [{ required: true, message: '请输入职位', trigger: 'blur' }]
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
      if (typeof date === 'string') return date
      const d = new Date(date)
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    },
    handleAdd() {
      this.isEdit = false
      this.dialogTitle = '新增工作经历'
      this.form = {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: ''
      }
      this.dialogVisible = true
    },
    handleEdit(item) {
      this.isEdit = true
      this.dialogTitle = '编辑工作经历'
      this.form = { ...item }
      this.dialogVisible = true
    },
    handleDelete(id) {
      this.$confirm('确定要删除这条工作经历吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.DELETE_WORK_EXPERIENCE(id)
        this.$message.success('删除成功')
      }).catch(() => {})
    },
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            this.UPDATE_WORK_EXPERIENCE(this.form)
          } else {
            this.ADD_WORK_EXPERIENCE(this.form)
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
.work-experience {
  .module-header {
    margin-bottom: 24px;
  }

  .experience-list {
    display: grid;
    gap: 16px;
  }

  .experience-item {
    border-left: 4px solid var(--secondary-color);

    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 16px;

      .item-info {
        .item-position {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 18px;
          font-weight: 600;
          color: var(--secondary-color);
          margin-bottom: 8px;

          i {
            font-size: 20px;
          }
        }

        .item-company {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 15px;
          color: #666;

          i {
            font-size: 18px;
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
