<template>
  <div class="doctor-appointment-page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/appointment">预约首页</router-link> &gt; 
        <router-link to="/appointment/clinic">选择门诊</router-link> &gt; 
        <router-link to="/appointment/department">选择科室</router-link> &gt; 选择医生
      </div>
      
      <h1>选择医生</h1>
      <p class="subtitle">请选择您需要预约的医生</p>
      
      <div class="selected-info">
        <div v-if="selectedClinic" class="selected-item">
          <strong>已选择门诊：</strong>{{ selectedClinic.name }}
        </div>
        <div v-if="selectedDepartment" class="selected-item">
          <strong>已选择科室：</strong>{{ selectedDepartment.name }}
        </div>
      </div>
      
      <div class="filter-section">
        <label for="departmentFilter">按科室筛选：</label>
        <select 
          id="departmentFilter" 
          v-model="selectedDepartmentFilter" 
          @change="filterDoctors"
          aria-label="选择科室进行筛选"
        >
          <option value="all">全部科室</option>
          <option v-for="dept in departments" :key="dept.id" :value="dept.id">{{ dept.name }}</option>
        </select>
      </div>
      
      <div class="doctors-grid">
        <div 
          class="doctor-card" 
          v-for="doctor in filteredDoctors" 
          :key="doctor.id" 
          @click="selectDoctor(doctor)"
          :aria-label="`选择${doctor.name}医生`"
          role="button"
          tabindex="0"
          @keydown.enter="selectDoctor(doctor)"
          @keydown.space.prevent="selectDoctor(doctor)"
        >
          <div class="doctor-avatar">
            {{ doctor.avatar }}
          </div>
          <div class="doctor-details">
            <div class="doctor-header">
              <h3>{{ doctor.name }}</h3>
              <span class="title">{{ doctor.title }}</span>
            </div>
            <p class="department">{{ doctor.department }}</p>
            <p class="specialty">专长：{{ doctor.specialty }}</p>
            <div class="doctor-stats">
              <span class="stat">{{ doctor.experience }}年经验</span>
              <span class="stat">好评率 {{ doctor.rating }}%</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="actions">
        <router-link to="/appointment/department" class="btn-back">返回选择科室</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppointmentDoctorView',
  data() {
    return {
      selectedClinic: null,
      selectedDepartment: null,
      selectedDepartmentFilter: 'all',
      departments: [
        { id: 1, name: '内科' },
        { id: 2, name: '外科' },
        { id: 3, name: '妇产科' },
        { id: 4, name: '儿科' },
        { id: 5, name: '眼科' },
        { id: 6, name: '口腔科' },
        { id: 7, name: '皮肤科' },
        { id: 8, name: '中医科' }
      ],
      doctors: [
        {
          id: 1,
          name: '张医生',
          avatar: '👨‍⚕️',
          title: '主任医师',
          department: '内科',
          specialty: '心血管疾病、高血压、冠心病',
          experience: 20,
          rating: 98
        },
        {
          id: 2,
          name: '李医生',
          avatar: '👨‍⚕️',
          title: '副主任医师',
          department: '外科',
          specialty: '普通外科、微创手术',
          experience: 15,
          rating: 96
        },
        {
          id: 3,
          name: '王医生',
          avatar: '👩‍⚕️',
          title: '主任医师',
          department: '妇产科',
          specialty: '产科、高危妊娠、产前诊断',
          experience: 18,
          rating: 99
        },
        {
          id: 4,
          name: '陈医生',
          avatar: '👨‍⚕️',
          title: '主任医师',
          department: '儿科',
          specialty: '儿童呼吸系统疾病、哮喘',
          experience: 16,
          rating: 97
        },
        {
          id: 5,
          name: '刘医生',
          avatar: '👩‍⚕️',
          title: '副主任医师',
          department: '眼科',
          specialty: '白内障、青光眼、视网膜疾病',
          experience: 14,
          rating: 95
        },
        {
          id: 6,
          name: '赵医生',
          avatar: '👨‍⚕️',
          title: '主任医师',
          department: '口腔科',
          specialty: '种植牙、牙齿矫正',
          experience: 17,
          rating: 98
        },
        {
          id: 7,
          name: '黄医生',
          avatar: '👨‍⚕️',
          title: '副主任医师',
          department: '皮肤科',
          specialty: '过敏性皮肤病、银屑病',
          experience: 13,
          rating: 96
        },
        {
          id: 8,
          name: '周医生',
          avatar: '👩‍⚕️',
          title: '主任医师',
          department: '中医科',
          specialty: '中医内科、针灸、中药调理',
          experience: 22,
          rating: 99
        }
      ]
    }
  },
  computed: {
    filteredDoctors() {
      if (this.selectedDepartmentFilter === 'all') {
        return this.doctors
      }
      const departmentName = this.departments.find(dept => dept.id === parseInt(this.selectedDepartmentFilter))?.name
      return this.doctors.filter(doctor => doctor.department === departmentName)
    }
  },
  mounted() {
    // 从会话存储中获取已选择的门诊和科室信息
    const clinicData = sessionStorage.getItem('selectedClinic')
    const departmentData = sessionStorage.getItem('selectedDepartment')
    
    if (clinicData) {
      this.selectedClinic = JSON.parse(clinicData)
    }
    
    if (departmentData) {
      this.selectedDepartment = JSON.parse(departmentData)
      // 如果已经选择了科室，自动设置筛选器
      this.selectedDepartmentFilter = this.selectedDepartment.id
    }
    
    // 检查URL参数中是否有医生ID
    const doctorId = this.$route.query.id
    if (doctorId) {
      const doctor = this.doctors.find(doc => doc.id === parseInt(doctorId))
      if (doctor) {
        this.selectDoctor(doctor)
      }
    }
  },
  methods: {
    filterDoctors() {
      // 筛选医生的逻辑通过computed属性处理
    },
    selectDoctor(doctor) {
      // 存储选择的医生信息到会话存储
      sessionStorage.setItem('selectedDoctor', JSON.stringify(doctor))
      // 跳转到选择时间页面
      this.$router.push('/appointment/time')
    }
  }
}
</script>

<style scoped>
.doctor-appointment-page {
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

.selected-info {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(10px, 2vw, 15px);
  margin-bottom: clamp(20px, 4vw, 30px);
}

.selected-item {
  background-color: #e3f2fd;
  padding: clamp(10px, 2vw, 12px) clamp(12px, 3vw, 15px);
  border-radius: 8px;
  color: #1a5276;
  font-size: clamp(13px, 2vw, 14px);
}

.filter-section {
  margin-bottom: clamp(20px, 4vw, 30px);
  display: flex;
  align-items: center;
  gap: clamp(8px, 2vw, 10px);
  flex-wrap: wrap;
}

.filter-section label {
  color: #333;
  font-weight: 500;
  font-size: clamp(14px, 2vw, 16px);
  white-space: nowrap;
}

.filter-section select {
  padding: clamp(8px, 2vw, 10px) clamp(12px, 3vw, 15px);
  border: 1px solid #ddd;
  border-radius: 5px;
  background-color: white;
  color: #333;
  font-size: clamp(14px, 2vw, 16px);
  cursor: pointer;
  min-width: 120px;
  flex: 1;
  max-width: 200px;
}

.filter-section select:focus {
  outline: 2px solid #3498db;
  border-color: #3498db;
}

.doctors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(350px, 100%), 1fr));
  gap: clamp(20px, 5vw, 30px);
  margin-bottom: 40px;
}

.doctor-card {
  background-color: white;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s, border-left 0.3s, outline 0.3s;
  display: flex;
  padding: clamp(15px, 4vw, 20px);
  align-items: center;
  gap: clamp(15px, 3vw, 20px);
  position: relative;
}

.doctor-card:hover,
.doctor-card:focus {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  border-left: 4px solid #3498db;
  outline: 2px solid #3498db;
}

.doctor-avatar {
  font-size: clamp(3rem, 10vw, 4rem);
  width: clamp(60px, 15vw, 80px);
  height: clamp(60px, 15vw, 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.doctor-details {
  flex: 1;
}

.doctor-header {
  display: flex;
  align-items: center;
  gap: clamp(10px, 2vw, 15px);
  margin-bottom: 8px;
  flex-wrap: wrap;
}

.doctor-header h3 {
  color: #1a5276;
  margin: 0;
  font-size: clamp(1.25rem, 3vw, 1.5rem);
}

.title {
  background-color: #3498db;
  color: white;
  padding: clamp(3px, 1vw, 5px) clamp(8px, 2vw, 10px);
  border-radius: 12px;
  font-size: clamp(11px, 2vw, 12px);
  white-space: nowrap;
}

.department {
  color: #3498db;
  font-weight: 500;
  margin-bottom: 8px;
  font-size: clamp(13px, 2vw, 14px);
}

.specialty {
  color: #666;
  margin-bottom: clamp(8px, 2vw, 12px);
  font-size: clamp(13px, 2vw, 14px);
  line-height: 1.5;
}

.doctor-stats {
  display: flex;
  gap: clamp(10px, 3vw, 20px);
  flex-wrap: wrap;
}

.stat {
  color: #888;
  font-size: clamp(11px, 2vw, 12px);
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
  .filter-section {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filter-section select {
    max-width: 100%;
  }
  
  .doctors-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .doctor-card {
    padding: 15px;
    flex-direction: column;
    text-align: center;
  }
  
  .doctor-avatar {
    font-size: 2.5rem;
    width: 60px;
    height: 60px;
  }
  
  .doctor-header {
    justify-content: center;
  }
  
  .doctor-stats {
    justify-content: center;
  }
}

/* 中等屏幕手机 (376px - 480px) */
@media (min-width: 376px) and (max-width: 480px) {
  .filter-section {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filter-section select {
    max-width: 100%;
  }
  
  .doctors-grid {
    grid-template-columns: 1fr;
  }
  
  .doctor-card {
    padding: 15px 20px;
  }
}

/* 平板设备 (769px - 992px) */
@media (min-width: 769px) and (max-width: 992px) {
  .doctors-grid {
    grid-template-columns: 1fr;
  }
}

/* 大屏幕设备 (993px - 1200px) */
@media (min-width: 993px) and (max-width: 1200px) {
  .doctors-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 优化触摸设备体验 */
@media (hover: none) and (pointer: coarse) {
  .doctor-card:hover {
    transform: none;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    border-left: none;
  }
  
  .doctor-card:active {
    transform: scale(0.98);
    border-left: 4px solid #3498db;
  }
  
  .breadcrumb a:hover {
    text-decoration: none;
  }
  
  .btn-back:hover {
    background-color: #6c757d;
  }
}

/* 无障碍支持 */
.doctor-card:focus-visible {
  outline: 2px solid #3498db;
  outline-offset: 2px;
  border-left: 4px solid #3498db;
}
</style>