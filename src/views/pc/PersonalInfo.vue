<template>
  <div class="personal-info">
    <div class="module-header">
      <el-button type="primary" icon="el-icon-plus" @click="handleAdd">
        新增信息
      </el-button>
    </div>

    <div v-if="hasData" class="info-card">
      <div class="info-avatar">
        <img v-if="form.avatar" :src="form.avatar" alt="头像" />
        <i v-else class="el-icon-user-solid"></i>
      </div>
      <div class="info-content">
        <div class="info-row">
          <span class="label">姓名：</span>
          <span class="value">{{ form.name || '未填写' }}</span>
        </div>
        <div class="info-row">
          <span class="label">性别：</span>
          <span class="value">{{ form.gender || '未填写' }}</span>
        </div>
        <div class="info-row">
          <span class="label">出生日期：</span>
          <span class="value">{{ form.birthday || '未填写' }}</span>
        </div>
        <div class="info-row">
          <span class="label">邮箱：</span>
          <span class="value">{{ form.email || '未填写' }}</span>
        </div>
        <div class="info-row">
          <span class="label">电话：</span>
          <span class="value">{{ form.phone || '未填写' }}</span>
        </div>
        <div class="info-row">
          <span class="label">地址：</span>
          <span class="value">{{ form.address || '未填写' }}</span>
        </div>
        <div class="info-row">
          <span class="label">个人简介：</span>
          <span class="value">{{ form.summary || '未填写' }}</span>
        </div>
      </div>
      <div class="info-actions">
        <el-button type="primary" icon="el-icon-edit" size="small" @click="handleEdit">
          编辑
        </el-button>
        <el-button type="danger" icon="el-icon-delete" size="small" @click="handleDelete">
          删除
        </el-button>
      </div>
    </div>

    <div v-else class="empty-state">
      <i class="el-icon-user"></i>
      <p>暂无个人信息</p>
      <el-button type="primary" @click="handleAdd">添加个人信息</el-button>
    </div>

    <!-- 表单弹窗 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form ref="form" :model="form" label-width="100px" :rules="rules">
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入姓名"></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="form.gender">
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="出生日期" prop="birthday">
          <el-date-picker
            v-model="form.birthday"
            type="date"
            placeholder="选择日期"
            style="width: 100%"
          ></el-date-picker>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="请输入邮箱"></el-input>
        </el-form-item>
        <el-form-item label="电话" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入电话"></el-input>
        </el-form-item>
        <el-form-item label="地址" prop="address">
          <el-input v-model="form.address" placeholder="请输入地址"></el-input>
        </el-form-item>
        <el-form-item label="头像URL" prop="avatar">
          <el-input v-model="form.avatar" placeholder="请输入头像URL"></el-input>
        </el-form-item>
        <el-form-item label="个人简介" prop="summary">
          <el-input
            v-model="form.summary"
            type="textarea"
            :rows="3"
            placeholder="请输入个人简介"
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
  name: 'PersonalInfo',
  data() {
    return {
      dialogVisible: false,
      dialogTitle: '新增个人信息',
      isEdit: false,
      form: {
        name: '',
        gender: '',
        birthday: '',
        email: '',
        phone: '',
        address: '',
        avatar: '',
        summary: ''
      },
      rules: {
        name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
        email: [
          { required: true, message: '请输入邮箱', trigger: 'blur' },
          { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
        ]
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
    handleAdd() {
      this.isEdit = false
      this.dialogTitle = '新增个人信息'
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
      this.dialogVisible = true
    },
    handleEdit() {
      this.isEdit = true
      this.dialogTitle = '编辑个人信息'
      this.form = { ...this.personalInfo }
      this.dialogVisible = true
    },
    handleDelete() {
      this.$confirm('确定要删除个人信息吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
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
        this.$message.success('删除成功')
      }).catch(() => {})
    },
    handleSubmit() {
      this.$refs.form.validate(valid => {
        if (valid) {
          this.SET_PERSONAL_INFO(this.form)
          this.dialogVisible = false
          this.$message.success('保存成功')
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.personal-info {
  .module-header {
    margin-bottom: 24px;
  }

  .info-card {
    background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
    border-radius: 12px;
    padding: 32px;
    display: flex;
    gap: 32px;

    .info-avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: var(--white);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      i {
        font-size: 48px;
        color: var(--border-color);
      }
    }

    .info-content {
      flex: 1;

      .info-row {
        display: flex;
        margin-bottom: 12px;
        font-size: 15px;

        .label {
          color: #666;
          min-width: 80px;
        }

        .value {
          color: var(--text-color);
        }
      }
    }

    .info-actions {
      display: flex;
      flex-direction: column;
      gap: 12px;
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
