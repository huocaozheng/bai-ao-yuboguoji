<template>
  <div class="appointment-page">
    <div class="container">
      <h1>在线预约</h1>
      <p class="subtitle">请选择您需要的预约方式，我们将为您提供专业的医疗服务</p>
      
      <div class="appointment-options">
        <div 
          class="option-card" 
          @click="goToClinicAppointment"
          :aria-label="按门诊预约"
          role="button"
          tabindex="0"
          @keydown.enter="goToClinicAppointment"
          @keydown.space.prevent="goToClinicAppointment"
        >
          <div class="option-icon">🏥</div>
          <h3>按门诊预约</h3>
          <p>选择您附近的门诊进行预约就诊</p>
          <div class="arrow">→</div>
        </div>
        
        <div 
          class="option-card" 
          @click="goToDepartmentAppointment"
          :aria-label="按科室预约"
          role="button"
          tabindex="0"
          @keydown.enter="goToDepartmentAppointment"
          @keydown.space.prevent="goToDepartmentAppointment"
        >
          <div class="option-icon">🩺</div>
          <h3>按科室预约</h3>
          <p>根据您需要的科室进行专业预约</p>
          <div class="arrow">→</div>
        </div>
        
        <div 
          class="option-card" 
          @click="goToDoctorAppointment"
          :aria-label="按医生预约"
          role="button"
          tabindex="0"
          @keydown.enter="goToDoctorAppointment"
          @keydown.space.prevent="goToDoctorAppointment"
        >
          <div class="option-icon">👨‍⚕️</div>
          <h3>按医生预约</h3>
          <p>选择您信任的医生进行精准预约</p>
          <div class="arrow">→</div>
        </div>
      </div>
      
      <div class="appointment-info">
        <h3>预约须知</h3>
        <ul>
          <li>预约成功后，请携带有效证件按时就诊</li>
          <li>如需取消预约，请提前2小时操作，避免影响您的预约信用</li>
          <li>初诊患者请提前15分钟到达，填写基本信息</li>
          <li>复诊患者请携带既往病历资料</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppointmentView',
  methods: {
    goToClinicAppointment() {
      this.$router.push('/appointment/clinic')
    },
    goToDepartmentAppointment() {
      this.$router.push('/appointment/department')
    },
    goToDoctorAppointment() {
      this.$router.push('/appointment/doctor')
    }
  }
}
</script>

<style scoped>
.appointment-page {
  padding: clamp(40px, 10vw, 60px) 0;
  background-color: #f8f9fa;
}

h1 {
  text-align: center;
  color: #1a5276;
  font-size: clamp(2rem, 6vw, 3rem);
  margin-bottom: 15px;
  line-height: 1.2;
}

.subtitle {
  text-align: center;
  color: #666;
  font-size: clamp(1rem, 3vw, 1.25rem);
  margin-bottom: clamp(30px, 8vw, 50px);
}

.appointment-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: clamp(20px, 5vw, 30px);
  margin-bottom: clamp(40px, 10vw, 60px);
}

.option-card {
  background-color: white;
  padding: clamp(30px, 6vw, 40px) clamp(15px, 4vw, 20px);
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s, outline 0.3s;
  position: relative;
  overflow: hidden;
}

.option-card:hover,
.option-card:focus {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
  outline: 2px solid #3498db;
}

.option-card:hover::before,
.option-card:focus::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 5px;
  background: linear-gradient(90deg, #3498db, #2980b9);
}

.option-icon {
  font-size: clamp(3rem, 10vw, 4rem);
  margin-bottom: clamp(15px, 4vw, 20px);
}

.option-card h3 {
  color: #1a5276;
  margin-bottom: clamp(10px, 3vw, 15px);
  font-size: clamp(1.25rem, 4vw, 1.5rem);
}

.option-card p {
  color: #666;
  margin-bottom: clamp(15px, 4vw, 20px);
  line-height: 1.6;
  font-size: clamp(14px, 2vw, 16px);
}

.arrow {
  font-size: clamp(1.25rem, 4vw, 1.5rem);
  color: #3498db;
  font-weight: bold;
}

.appointment-info {
  background-color: white;
  padding: clamp(25px, 5vw, 30px);
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.appointment-info h3 {
  color: #1a5276;
  margin-bottom: clamp(15px, 4vw, 20px);
  font-size: clamp(1.25rem, 4vw, 1.5rem);
}

.appointment-info ul {
  list-style: none;
  padding: 0;
}

.appointment-info li {
  position: relative;
  padding-left: 25px;
  margin-bottom: clamp(10px, 3vw, 15px);
  color: #666;
  line-height: 1.6;
  font-size: clamp(14px, 2vw, 16px);
}

.appointment-info li::before {
  content: '•';
  color: #3498db;
  font-size: 20px;
  position: absolute;
  left: 0;
  top: -2px;
}

/* 增强的响应式设计 */

/* 小屏幕手机 (320px - 375px) */
@media (max-width: 375px) {
  .appointment-options {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .option-card {
    padding: 25px 15px;
  }
  
  .option-icon {
    font-size: 2.5rem;
  }
  
  .appointment-info {
    padding: 20px 15px;
  }
  
  .appointment-info li {
    padding-left: 20px;
  }
}

/* 中等屏幕手机 (376px - 480px) */
@media (min-width: 376px) and (max-width: 480px) {
  .option-card {
    padding: 30px 15px;
  }
}

/* 平板设备 (769px - 992px) */
@media (min-width: 769px) and (max-width: 992px) {
  .appointment-options {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* 优化触摸设备体验 */
@media (hover: none) and (pointer: coarse) {
  .option-card:hover {
    transform: none;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
  
  .option-card:hover::before {
    content: none;
  }
  
  .option-card:active {
    transform: scale(0.98);
  }
  
  .option-card:focus {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
    outline: 2px solid #3498db;
  }
  
  .option-card:focus::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 5px;
    background: linear-gradient(90deg, #3498db, #2980b9);
  }
}

/* 无障碍支持 */
.option-card:focus-visible {
  outline: 2px solid #3498db;
  outline-offset: 2px;
}

/* 打印样式 */
@media print {
  .appointment-page {
    background-color: white;
  }
  
  .option-card {
    border: 1px solid #ddd;
    break-inside: avoid;
  }
}
</style>