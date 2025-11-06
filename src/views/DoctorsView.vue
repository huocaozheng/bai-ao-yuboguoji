<template>
  <div class="doctors-page">
    <div class="hero-section">
      <div class="container">
        <h1>我们的医生团队</h1>
        <p>专业的医疗团队，为您的健康保驾护航</p>
      </div>
    </div>
    
    <div class="container">
      <div class="filter-section">
        <div class="filter-group">
          <label for="departmentFilter">科室筛选：</label>
          <select id="departmentFilter" v-model="selectedDepartment" @change="filterDoctors">
            <option value="all">全部科室</option>
            <option v-for="dept in departments" :key="dept.id" :value="dept.id">{{ dept.name }}</option>
          </select>
        </div>
        <div class="filter-group">
          <label for="titleFilter">职称筛选：</label>
          <select id="titleFilter" v-model="selectedTitle" @change="filterDoctors">
            <option value="all">全部职称</option>
            <option value="主任医师">主任医师</option>
            <option value="副主任医师">副主任医师</option>
            <option value="主治医师">主治医师</option>
            <option value="住院医师">住院医师</option>
          </select>
        </div>
      </div>
      
      <div class="doctors-grid">
        <div class="doctor-card" v-for="doctor in filteredDoctors" :key="doctor.id">
          <div class="doctor-avatar">{{ doctor.avatar }}</div>
          <div class="doctor-info">
            <h3>{{ doctor.name }}</h3>
            <div class="doctor-meta">
              <span class="title">{{ doctor.title }}</span>
              <span class="department">{{ doctor.department }}</span>
            </div>
            <p class="specialty">专长：{{ doctor.specialty }}</p>
            <div class="doctor-details">
              <div class="detail">
                <span class="label">学历背景：</span>
                <span class="value">{{ doctor.education }}</span>
              </div>
              <div class="detail">
                <span class="label">工作经验：</span>
                <span class="value">{{ doctor.experience }}年</span>
              </div>
              <div class="detail">
                <span class="label">擅长技术：</span>
                <span class="value">{{ doctor.skills }}</span>
              </div>
            </div>
            <div class="doctor-actions">
              <button class="btn-detail" @click="showDoctorDetail(doctor)">查看详情</button>
              <router-link :to="'/appointment?doctor=' + doctor.id" class="btn-appointment">立即预约</router-link>
            </div>
          </div>
        </div>
      </div>
      
      <div v-if="filteredDoctors.length === 0" class="no-results">
        暂无符合条件的医生，请尝试其他筛选条件。
      </div>
    </div>
    
    <!-- 医生详情弹窗 -->
    <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
      <div class="modal-content">
        <div class="modal-header">
          <h2>{{ selectedDoctor.name }} 医生详情</h2>
          <button class="close-btn" @click="closeModal">×</button>
        </div>
        <div class="modal-body">
          <div class="doctor-modal-info">
            <div class="modal-avatar">{{ selectedDoctor.avatar }}</div>
            <div class="modal-meta">
              <h3>{{ selectedDoctor.name }}</h3>
              <div class="meta-tags">
                <span class="title">{{ selectedDoctor.title }}</span>
                <span class="department">{{ selectedDoctor.department }}</span>
              </div>
            </div>
          </div>
          
          <div class="modal-section">
            <h4>专业专长</h4>
            <p>{{ selectedDoctor.specialty }}</p>
          </div>
          
          <div class="modal-section">
            <h4>个人简介</h4>
            <p>{{ selectedDoctor.bio }}</p>
          </div>
          
          <div class="modal-section">
            <h4>教育背景</h4>
            <p>{{ selectedDoctor.education }}</p>
          </div>
          
          <div class="modal-section">
            <h4>工作经历</h4>
            <p>{{ selectedDoctor.experienceDetail }}</p>
          </div>
          
          <div class="modal-section">
            <h4>出诊信息</h4>
            <div class="schedule-info">
              <div class="schedule-item" v-for="schedule in selectedDoctor.schedule" :key="schedule.day">
                <span class="day">{{ schedule.day }}：</span>
                <span class="time">{{ schedule.time }}</span>
                <span class="location">{{ schedule.location }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <router-link :to="'/appointment?doctor=' + selectedDoctor.id" class="btn-modal-appointment">立即预约</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DoctorsView',
  data() {
    return {
      selectedDepartment: 'all',
      selectedTitle: 'all',
      showModal: false,
      selectedDoctor: null,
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
          departmentId: 1,
          specialty: '心血管疾病、高血压、冠心病、心律失常',
          education: '北京医科大学博士，哈佛医学院访问学者',
          experience: 20,
          skills: '冠状动脉介入治疗、心律失常射频消融术',
          bio: '张医生是心血管领域的知名专家，拥有丰富的临床经验和深厚的学术背景。曾在北京协和医院工作15年，擅长各种心血管疾病的诊断和治疗，特别是复杂冠心病和心律失常的治疗。',
          experienceDetail: '曾在北京大学第一医院心内科工作5年，北京协和医院心内科工作15年，担任心内科副主任。主持多项国家级科研项目，发表SCI论文30余篇。',
          schedule: [
            { day: '周一', time: '上午 8:00-12:00', location: '浦东总院 心内科门诊' },
            { day: '周三', time: '下午 14:00-17:00', location: '静安分院 专家门诊' },
            { day: '周五', time: '上午 8:00-12:00', location: '浦东总院 特需门诊' }
          ]
        },
        {
          id: 2,
          name: '李医生',
          avatar: '👨‍⚕️',
          title: '副主任医师',
          department: '外科',
          departmentId: 2,
          specialty: '普通外科、微创手术、腹腔镜手术',
          education: '上海交通大学医学院硕士，日本东京医科齿科大学进修',
          experience: 15,
          skills: '腹腔镜胆囊切除术、腹腔镜阑尾切除术、消化道肿瘤微创手术',
          bio: '李医生专注于腹腔镜微创手术领域，拥有丰富的临床经验。曾赴日本进修腹腔镜技术，擅长各类普外科疾病的微创治疗，尤其在消化道肿瘤微创手术方面有独到见解。',
          experienceDetail: '上海交通大学医学院附属瑞金医院普外科工作10年，后加入羽铂国际医疗，担任普外科副主任。参与多项腹腔镜微创手术技术创新与推广工作。',
          schedule: [
            { day: '周二', time: '全天 8:00-17:00', location: '浦东总院 普外科门诊' },
            { day: '周四', time: '上午 8:00-12:00', location: '静安分院 外科专家门诊' },
            { day: '周六', time: '上午 8:00-12:00', location: '浦东总院 特需门诊' }
          ]
        },
        {
          id: 3,
          name: '王医生',
          avatar: '👩‍⚕️',
          title: '主任医师',
          department: '妇产科',
          departmentId: 3,
          specialty: '产科、高危妊娠、产前诊断、生殖内分泌',
          education: '复旦大学上海医学院博士，美国梅奥诊所访问学者',
          experience: 18,
          skills: '高危妊娠管理、产前诊断、辅助生殖技术',
          bio: '王医生是妇产科领域的知名专家，在产科和生殖内分泌方面有丰富的临床经验。曾在美国梅奥诊所进修，擅长高危妊娠的管理和产前诊断，在辅助生殖技术方面也有较深造诣。',
          experienceDetail: '复旦大学附属妇产科医院工作12年，担任产科副主任，后加入羽铂国际医疗。主持多项妇产科领域国家级科研项目，发表学术论文40余篇。',
          schedule: [
            { day: '周一', time: '下午 14:00-17:00', location: '静安分院 产科专家门诊' },
            { day: '周三', time: '全天 8:00-17:00', location: '浦东总院 妇产科门诊' },
            { day: '周五', time: '下午 14:00-17:00', location: '浦东总院 特需门诊' }
          ]
        },
        {
          id: 4,
          name: '陈医生',
          avatar: '👨‍⚕️',
          title: '主任医师',
          department: '儿科',
          departmentId: 4,
          specialty: '儿童呼吸系统疾病、哮喘、免疫性疾病',
          education: '首都医科大学博士，德国慕尼黑大学医学院进修',
          experience: 16,
          skills: '儿童哮喘规范化治疗、呼吸系统疾病诊治、免疫功能评估',
          bio: '陈医生专注于儿童呼吸系统疾病的诊治，尤其在儿童哮喘和免疫性疾病方面有丰富的临床经验。曾赴德国进修，对儿童呼吸系统疾病的诊治有独到见解。',
          experienceDetail: '首都医科大学附属北京儿童医院工作10年，担任呼吸科副主任，后加入羽铂国际医疗。参与制定多项儿童呼吸系统疾病诊疗指南。',
          schedule: [
            { day: '周二', time: '全天 8:00-17:00', location: '浦东总院 儿科门诊' },
            { day: '周四', time: '下午 14:00-17:00', location: '静安分院 儿科专家门诊' },
            { day: '周日', time: '上午 8:00-12:00', location: '浦东总院 特需门诊' }
          ]
        },
        {
          id: 5,
          name: '刘医生',
          avatar: '👩‍⚕️',
          title: '副主任医师',
          department: '眼科',
          departmentId: 5,
          specialty: '白内障、青光眼、视网膜疾病、角膜病',
          education: '中山大学医学院博士，新加坡国立大学眼科中心进修',
          experience: 14,
          skills: '白内障超声乳化术、青光眼手术、角膜移植手术',
          bio: '刘医生是眼科领域的专家，在白内障、青光眼和视网膜疾病的诊治方面有丰富经验。曾赴新加坡进修，擅长各类眼科手术，尤其是白内障超声乳化术。',
          experienceDetail: '中山大学附属第一医院眼科工作8年，后加入羽铂国际医疗，担任眼科副主任。在国内外核心期刊发表论文20余篇，参与编写眼科专著两部。',
          schedule: [
            { day: '周一', time: '全天 8:00-17:00', location: '静安分院 眼科门诊' },
            { day: '周三', time: '上午 8:00-12:00', location: '浦东总院 眼科专家门诊' },
            { day: '周六', time: '上午 8:00-12:00', location: '静安分院 特需门诊' }
          ]
        },
        {
          id: 6,
          name: '赵医生',
          avatar: '👨‍⚕️',
          title: '主任医师',
          department: '口腔科',
          departmentId: 6,
          specialty: '种植牙、牙齿矫正、口腔颌面外科',
          education: '上海交通大学口腔医学院博士，美国哈佛大学牙科学院访问学者',
          experience: 17,
          skills: '口腔种植修复、隐形正畸、复杂根管治疗',
          bio: '赵医生是口腔医学领域的知名专家，在口腔种植和牙齿矫正方面有丰富经验。曾在美国哈佛大学牙科学院进修，擅长各类口腔修复和正畸治疗。',
          experienceDetail: '上海交通大学医学院附属第九人民医院口腔科工作12年，担任口腔种植科副主任，后加入羽铂国际医疗。在国内外核心期刊发表论文30余篇，拥有多项口腔种植技术专利。',
          schedule: [
            { day: '周二', time: '下午 14:00-17:00', location: '浦东总院 口腔科门诊' },
            { day: '周四', time: '全天 8:00-17:00', location: '静安分院 口腔专家门诊' },
            { day: '周六', time: '下午 14:00-17:00', location: '浦东总院 特需门诊' }
          ]
        }
      ]
    }
  },
  computed: {
    filteredDoctors() {
      let result = this.doctors
      
      if (this.selectedDepartment !== 'all') {
        result = result.filter(doctor => doctor.departmentId === parseInt(this.selectedDepartment))
      }
      
      if (this.selectedTitle !== 'all') {
        result = result.filter(doctor => doctor.title === this.selectedTitle)
      }
      
      return result
    }
  },
  methods: {
    filterDoctors() {
      // 筛选逻辑通过computed属性处理
    },
    showDoctorDetail(doctor) {
      this.selectedDoctor = doctor
      this.showModal = true
      // 阻止页面滚动
      document.body.style.overflow = 'hidden'
    },
    closeModal() {
      this.showModal = false
      // 恢复页面滚动
      document.body.style.overflow = 'auto'
    }
  }
}
</script>

<style scoped>
.doctors-page {
  padding-bottom: 80px;
}

.hero-section {
  background: linear-gradient(rgba(26, 82, 118, 0.9), rgba(26, 82, 118, 0.8)), url('../assets/images/doctors-hero.jpg');
  background-size: cover;
  background-position: center;
  color: white;
  padding: 100px 0;
  text-align: center;
}

.hero-section h1 {
  font-size: 48px;
  margin-bottom: 20px;
}

.hero-section p {
  font-size: 20px;
  opacity: 0.9;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.filter-section {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin: 50px 0;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-group label {
  color: #333;
  font-weight: 500;
}

.filter-group select {
  padding: 10px 20px;
  border: 1px solid #ddd;
  border-radius: 5px;
  background-color: white;
  color: #333;
  font-size: 14px;
  cursor: pointer;
}

.doctors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
  gap: 40px;
}

.doctor-card {
  background-color: white;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  padding: 30px;
  display: flex;
  gap: 25px;
  transition: transform 0.3s, box-shadow 0.3s;
}

.doctor-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
}

.doctor-avatar {
  font-size: 100px;
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
  border-radius: 50%;
}

.doctor-info {
  flex: 1;
}

.doctor-info h3 {
  color: #1a5276;
  font-size: 28px;
  margin-bottom: 10px;
}

.doctor-meta {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
}

.title {
  background-color: #3498db;
  color: white;
  padding: 4px 12px;
  border-radius: 15px;
  font-size: 14px;
}

.department {
  background-color: #2ecc71;
  color: white;
  padding: 4px 12px;
  border-radius: 15px;
  font-size: 14px;
}

.specialty {
  color: #666;
  margin-bottom: 20px;
  line-height: 1.6;
}

.doctor-details {
  margin-bottom: 20px;
}

.detail {
  margin-bottom: 8px;
  font-size: 14px;
  color: #555;
}

.detail .label {
  font-weight: 500;
  color: #333;
}

.doctor-actions {
  display: flex;
  gap: 15px;
}

.btn-detail, .btn-appointment {
  padding: 10px 20px;
  border-radius: 30px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
  font-size: 14px;
}

.btn-detail {
  background-color: #f8f9fa;
  color: #1a5276;
  border: 2px solid #3498db;
}

.btn-detail:hover {
  background-color: #3498db;
  color: white;
}

.btn-appointment {
  background-color: #3498db;
  color: white;
}

.btn-appointment:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
}

.no-results {
  text-align: center;
  color: #666;
  font-size: 18px;
  padding: 50px;
  background-color: #f8f9fa;
  border-radius: 10px;
  margin-top: 40px;
}

/* 模态框样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background-color: white;
  border-radius: 15px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.modal-header {
  padding: 25px 30px;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h2 {
  color: #1a5276;
  margin: 0;
  font-size: 24px;
}

.close-btn {
  background: none;
  border: none;
  font-size: 30px;
  cursor: pointer;
  color: #666;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s;
}

.close-btn:hover {
  background-color: #f0f0f0;
  color: #333;
}

.modal-body {
  padding: 30px;
}

.doctor-modal-info {
  display: flex;
  gap: 30px;
  align-items: center;
  margin-bottom: 30px;
}

.modal-avatar {
  font-size: 150px;
  width: 180px;
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
  border-radius: 50%;
}

.modal-meta h3 {
  color: #1a5276;
  font-size: 32px;
  margin-bottom: 15px;
}

.meta-tags {
  display: flex;
  gap: 15px;
}

.modal-section {
  margin-bottom: 30px;
}

.modal-section h4 {
  color: #333;
  font-size: 20px;
  margin-bottom: 15px;
}

.modal-section p {
  color: #666;
  line-height: 1.8;
}

.schedule-info {
  background-color: #f8f9fa;
  border-radius: 10px;
  padding: 20px;
}

.schedule-item {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 12px;
  font-size: 15px;
}

.schedule-item:last-child {
  margin-bottom: 0;
}

.schedule-item .day {
  font-weight: 600;
  color: #1a5276;
  min-width: 50px;
}

.schedule-item .time {
  color: #3498db;
  font-weight: 500;
}

.schedule-item .location {
  color: #666;
}

.modal-footer {
  padding: 20px 30px;
  border-top: 1px solid #e0e0e0;
  text-align: center;
}

.btn-modal-appointment {
  display: inline-block;
  background-color: #3498db;
  color: white;
  padding: 15px 40px;
  border-radius: 30px;
  text-decoration: none;
  font-weight: 600;
  font-size: 16px;
  transition: all 0.3s;
}

.btn-modal-appointment:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);
}

@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 36px;
  }
  
  .hero-section p {
    font-size: 18px;
  }
  
  .filter-section {
    flex-direction: column;
    gap: 15px;
  }
  
  .doctors-grid {
    grid-template-columns: 1fr;
  }
  
  .doctor-card {
    flex-direction: column;
    text-align: center;
    align-items: center;
  }
  
  .doctor-avatar {
    font-size: 80px;
    width: 100px;
    height: 100px;
  }
  
  .doctor-actions {
    justify-content: center;
  }
  
  .doctor-modal-info {
    flex-direction: column;
    text-align: center;
  }
  
  .modal-avatar {
    font-size: 100px;
    width: 120px;
    height: 120px;
  }
  
  .modal-header h2 {
    font-size: 20px;
  }
  
  .meta-tags {
    justify-content: center;
  }
  
  .schedule-item {
    flex-direction: column;
    text-align: center;
    gap: 5px;
  }
}
</style>