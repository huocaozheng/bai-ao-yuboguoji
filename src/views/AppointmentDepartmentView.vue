<template>
  <div class="department-appointment-page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/appointment">预约首页</router-link> &gt; 
        <span v-if="selectedClinic">选择科室</span>
        <span v-else>
          <router-link to="/appointment/clinic">选择门诊</router-link> &gt; 选择科室
        </span>
      </div>
      
      <h1>选择科室</h1>
      <p class="subtitle">请选择您需要就诊的科室</p>
      
      <div v-if="selectedClinic" class="selected-clinic-info">
        <strong>已选择门诊：</strong>{{ selectedClinic.name }}
      </div>
      
      <div class="departments-grid">
        <div 
          class="department-card" 
          v-for="department in departments" 
          :key="department.id" 
          @click="selectDepartment(department)"
          :aria-label="`选择${department.name}`"
          role="button"
          tabindex="0"
          @keydown.enter="selectDepartment(department)"
          @keydown.space.prevent="selectDepartment(department)"
        >
          <div class="department-icon">{{ department.icon }}</div>
          <h3>{{ department.name }}</h3>
          <p>{{ department.description }}</p>
          <div class="doctor-count">医生数量：{{ department.doctorCount }}人</div>
        </div>
      </div>
      
      <div class="actions">
        <router-link v-if="selectedClinic" to="/appointment/clinic" class="btn-back">返回选择门诊</router-link>
        <router-link v-else to="/appointment" class="btn-back">返回预约首页</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppointmentDepartmentView',
  data() {
    return {
      departments: [
        {
          id: 1,
          name: '内科',
          icon: '🫀',
          description: '提供呼吸系统、心血管、消化系统等内科疾病的诊断和治疗',
          doctorCount: 15
        },
        {
          id: 2,
          name: '外科',
          icon: '🔪',
          description: '开展各类外科手术，包括微创手术和传统手术',
          doctorCount: 12
        },
        {
          id: 3,
          name: '妇产科',
          icon: '🤰',
          description: '提供妇科疾病诊疗、产前检查和分娩服务',
          doctorCount: 10
        },
        {
          id: 4,
          name: '儿科',
          icon: '👶',
          description: '专注于婴幼儿和青少年的健康保健和疾病治疗',
          doctorCount: 8
        },
        {
          id: 5,
          name: '眼科',
          icon: '👁️',
          description: '提供视力检查、验光配镜和各类眼科疾病的诊疗',
          doctorCount: 6
        },
        {
          id: 6,
          name: '口腔科',
          icon: '🦷',
          description: '提供口腔健康检查、牙齿修复和口腔疾病治疗',
          doctorCount: 9
        },
        {
          id: 7,
          name: '皮肤科',
          icon: '🩹',
          description: '诊断和治疗各类皮肤疾病，包括过敏、感染和肿瘤',
          doctorCount: 7
        },
        {
          id: 8,
          name: '中医科',
          icon: '🌿',
          description: '提供中医诊疗、推拿按摩和中药调理服务',
          doctorCount: 8
        }
      ],
      selectedClinic: null
    }
  },
  mounted() {
    // 从会话存储中获取已选择的门诊信息
    const clinicData = sessionStorage.getItem('selectedClinic')
    if (clinicData) {
      this.selectedClinic = JSON.parse(clinicData)
    }
    
    // 检查URL参数中是否有科室ID
    const departmentId = this.$route.query.id
    if (departmentId) {
      const department = this.departments.find(dept => dept.id === parseInt(departmentId))
      if (department) {
        this.selectDepartment(department)
      }
    }
  },
  methods: {
    selectDepartment(department) {
      // 存储选择的科室信息到会话存储
      sessionStorage.setItem('selectedDepartment', JSON.stringify(department))
      // 跳转到选择医生页面
      this.$router.push('/appointment/doctor')
    }
  }
}
</script>

<style scoped>
.department-appointment-page {
  padding: clamp(40px, 10vw, 60px) 0;
  background-color: #f8f9fa;
}

.breadcrumb {
  color: #666;
  margin-bottom: 20px;
  font-size: clamp(12px, 2vw, 14px);
}

.breadcrumb a {
  color: #3498db;
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

h1 {
  color: #1a5276;
  font-size: clamp(1.75rem, 5vw, 2.5rem);
  margin-bottom: 15px;
  line-height: 1.2;
}

.subtitle {
  color: #666;
  font-size: clamp(1rem, 2vw, 1.25rem);
  margin-bottom: 20px;
}

.selected-clinic-info {
  background-color: #e3f2fd;
  padding: clamp(12px, 3vw, 15px);
  border-radius: 8px;
  margin-bottom: clamp(20px, 4vw, 30px);
  color: #1a5276;
  font-size: clamp(14px, 2vw, 16px);
}

.departments-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  gap: clamp(15px, 4vw, 25px);
  margin-bottom: 40px;
}

.department-card {
  background-color: white;
  padding: clamp(25px, 4vw, 30px);
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s, border-top 0.3s, outline 0.3s;
  text-align: center;
  position: relative;
}

.department-card:hover,
.department-card:focus {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  border-top: 3px solid #3498db;
  outline: 2px solid #3498db;
}

.department-icon {
  font-size: clamp(2.5rem, 8vw, 3rem);
  margin-bottom: clamp(15px, 3vw, 20px);
}

.department-card h3 {
  color: #1a5276;
  margin-bottom: clamp(10px, 2vw, 15px);
  font-size: clamp(1.25rem, 3vw, 1.5rem);
}

.department-card p {
  color: #666;
  margin-bottom: clamp(10px, 2vw, 15px);
  line-height: 1.6;
  font-size: clamp(14px, 2vw, 16px);
  min-height: 48px;
}

.doctor-count {
  background-color: #f8f9fa;
  color: #666;
  padding: clamp(6px, 2vw, 8px) clamp(12px, 3vw, 15px);
  border-radius: 20px;
  font-size: clamp(11px, 2vw, 12px);
  display: inline-block;
}

.actions {
  text-align: center;
  margin-top: clamp(30px, 5vw, 40px);
}

.btn-back {
  display: inline-block;
  background-color: #6c757d;
  color: white;
  padding: clamp(10px, 3vw, 12px) clamp(20px, 5vw, 30px);
  border-radius: 30px;
  text-decoration: none;
  font-weight: 500;
  font-size: clamp(14px, 2vw, 16px);
  transition: background-color 0.3s;
  min-width: 120px;
  text-align: center;
}

.btn-back:hover {
  background-color: #5a6268;
}

/* 增强的响应式设计 */

/* 小屏幕手机 (320px - 375px) */
@media (max-width: 375px) {
  .departments-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .department-card {
    padding: 20px 15px;
  }
  
  .department-icon {
    font-size: 2.25rem;
  }
  
  .department-card p {
    font-size: 14px;
  }
}

/* 中等屏幕手机 (376px - 480px) */
@media (min-width: 376px) and (max-width: 480px) {
  .department-card {
    padding: 25px 20px;
  }
}

/* 平板设备 (769px - 992px) */
@media (min-width: 769px) and (max-width: 992px) {
  .departments-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 大屏幕设备 (993px - 1200px) */
@media (min-width: 993px) and (max-width: 1200px) {
  .departments-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* 优化触摸设备体验 */
@media (hover: none) and (pointer: coarse) {
  .department-card:hover {
    transform: none;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    border-top: none;
  }
  
  .department-card:active {
    transform: scale(0.98);
    border-top: 3px solid #3498db;
  }
  
  .breadcrumb a:hover {
    text-decoration: none;
  }
  
  .btn-back:hover {
    background-color: #6c757d;
  }
}

/* 无障碍支持 */
.department-card:focus-visible {
  outline: 2px solid #3498db;
  outline-offset: 2px;
  border-top: 3px solid #3498db;
}
</style>