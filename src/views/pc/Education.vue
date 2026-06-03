<template>
  <div class="education">
    <div class="module-header">
      <el-button type="primary" icon="el-icon-plus" @click="handleAdd">
        新增教育经历
      </el-button>
    </div>

    <div v-if="educationList.length > 0" class="education-list">
      <el-card
        v-for="item in educationList"
        :key="item.id"
        class="education-item"
        shadow="hover"
      >
        <div class="item-header">
          <div class="item-school">
            <i class="el-icon-collection"></i>
            <span>{{ item.school }}</span>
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
            <span class="label">学历：</span>
            <span class="value">{{ item.degree || '未填写' }}</span>
          </div>
          <div class="item-row">
            <span class="label">专业：</span>
            <span class="value">{{ item.major || '未填写' }}</span>
          </div>
          <div class="item-row">
            <span class="label">时间：</span>
            <span class="value">{{ formatDate(item.startDate) }} - {{ formatDate(item.endDate) }}</span>
          </div>
          <div class="item-row" v-if="item.description">
            <span class="label">描述：</span>
            <span class="value">{{ item.description }}</span>
          </div>
        </div>
      </el-card>
    </div>

    <div v-else class="empty-state">
      <i class="el-icon-collection"></i>
      <p>暂无教育经历</p>
      <el-button type="primary" @click="handleAdd">添加教育经历</el-button>
    </div>

    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form ref="form" :model="form" label-width="100px" :rules="rules">
        <el-form-item label="学校名称" prop="school">
          <el-input v-model="form.school" placeholder="请输入学校名称"></el-input>
        </el-form-item>
        <el-form-item label="学历" prop="degree">
          <el-select v-model="form.degree" placeholder="请选择学历" style="width: 100%">
            <el-option label="博士" value="博士"></el-option>
            <el-option label="硕士" value="硕士"></el-option>
            <el-option label="本科" value="本科"></el-option>
            <el-option label="大专" value="大专"></el-option>
            <el-option label="高中" value="高中"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="专业" prop="major">
          <el-input v-model="form.major" placeholder="请输入专业"></el-input>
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
  name: 'Education',
  data() {
    return {
      dialogVisible: false,
      dialogTitle: '新增教育经历',
      isEdit: false,
      form: {
        school: '',
        degree: '',
        major: '',
        startDate: '',
        endDate: '',
        description: ''
      },
      rules: {
        school: [{ required: true, message: '请输入学校名称', trigger: 'blur' }],
        degree: [{ required: true, message: '请选择学历', trigger: 'change' }]
      }
    }
  },
  computed: {
    ...mapState(['educationList'])
  },
  methods: {
    ...mapMutations(['ADD_EDUCATION', 'UPDATE_EDUCATION', 'DELETE_EDUCATION']),
    formatDate(date) {
      if (!date) return '至今'
      if (typeof date === 'string') return date
      const d = new Date(date)
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    },
    handleAdd() {
      this.isEdit = false
      this.dialogTitle = '新增教育经历'
      this.form = {
        school: '',
        degree: '',
        major: '',
        startDate: '',
        endDate: '',
        description: ''
      }
      this.dialogVisible = true
    },
    handleEdit(item) {
      this.isEdit = true
      this.dialogTitle = '编辑教育经历'
      this.form = { ...item }
      this.dialogVisible = true
    },
    handleDelete(id) {
      this.$confirm('确定要删除这条教育经历吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.DELETE_EDUCATION(id)
        this.$message.success('删除成功')
      }).catch(() => {})
    },
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (valid) {
          if (this.isEdit) {
            this.UPDATE_EDUCATION(this.form)
          } else {
            this.ADD_EDUCATION(this.form)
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
.education {
  .module-header {
    margin-bottom: 24px;
  }

  .education-list {
    display: grid;
    gap: 16px;
  }

  .education-item {
    border-left: 4px solid var(--primary-color);

    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;

      .item-school {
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
          min-width: 60px;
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
