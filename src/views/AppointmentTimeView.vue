<template>
  <div class="appointment-time-page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/appointment">预约首页</router-link> &gt; 
        <router-link to="/appointment/clinic">选择门诊</router-link> &gt; 
        <router-link to="/appointment/department">选择科室</router-link> &gt; 
        <router-link to="/appointment/doctor">选择医生</router-link> &gt; 选择时间
      </div>
      
      <h1>选择预约时间</h1>
      <p class="subtitle">请为您选择的医生选择合适的预约时间</p>
      
      <div class="selected-info-card">
        <div v-if="selectedClinic" class="info-item">
          <strong>门诊：</strong>{{ selectedClinic.name }}
        </div>
        <div v-if="selectedDepartment" class="info-item">
          <strong>科室：</strong>{{ selectedDepartment.name }}
        </div>
        <div v-if="selectedDoctor" class="info-item">
          <strong>医生：</strong>{{ selectedDoctor.name }} {{ selectedDoctor.title }}
        </div>
      </div>
      
      <div class="date-selection">
        <h3>选择日期</h3>
        <div class="date-grid">
          <div 
            v-for="date in availableDates" 
            :key="date.date"
            class="date-item"
            :class="{ active: selectedDate === date.date }"
            @click="selectDate(date.date)"
            role="button"
            tabindex="0"
            @keydown.enter="selectDate(date.date)"
            @keydown.space.prevent="selectDate(date.date)"
            :aria-label="`选择${date.weekday} ${date.day}号`"
          >
            <div class="date-weekday">{{ date.weekday }}</div>
            <div class="date-day">{{ date.day }}</div>
          </div>
        </div>
      </div>
      
      <div class="time-selection">
        <h3>选择时间</h3>
        <div class="time-filter">
          <button 
            class="filter-btn" 
            :class="{ active: selectedTimeSlot === 'morning' }"
            @click="selectedTimeSlot = 'morning'"
            aria-pressed="selectedTimeSlot === 'morning'"
            :aria-label="'选择上午时段'"
          >
            上午
          </button>
          <button 
            class="filter-btn" 
            :class="{ active: selectedTimeSlot === 'afternoon' }"
            @click="selectedTimeSlot = 'afternoon'"
            aria-pressed="selectedTimeSlot === 'afternoon'"
            :aria-label="'选择下午时段'"
          >
            下午
          </button>
          <button 
            class="filter-btn" 
            :class="{ active: selectedTimeSlot === 'evening' }"
            @click="selectedTimeSlot = 'evening'"
            aria-pressed="selectedTimeSlot === 'evening'"
            :aria-label="'选择晚上时段'"
          >
            晚上
          </button>
        </div>
        
        <div class="time-grid">
          <button 
            v-for="time in filteredTimeSlots" 
            :key="time.time"
            class="time-slot"
            :class="{ 
              disabled: !time.available,
              selected: selectedTime === time.time
            }"
            :disabled="!time.available"
            @click="selectTime(time.time)"
            :aria-label="`选择${time.time}时间段`"
            :aria-disabled="!time.available"
          >
            {{ time.time }}
          </button>
        </div>
      </div>
      
      <div v-if="selectedDate && selectedTime" class="appointment-form">
        <h3>填写预约信息</h3>
        <form @submit.prevent="submitAppointment">
          <div class="form-group">
            <label for="patientName">患者姓名</label>
            <input type="text" id="patientName" v-model="patientInfo.name" required placeholder="请输入您的姓名">
          </div>
          <div class="form-group">
            <label for="patientPhone">联系电话</label>
            <input type="tel" id="patientPhone" v-model="patientInfo.phone" required placeholder="请输入您的手机号码">
          </div>
          <div class="form-group">
            <label for="patientId">身份证号</label>
            <input type="text" id="patientId" v-model="patientInfo.idNumber" required placeholder="请输入您的身份证号码">
          </div>
          <div class="form-group">
            <label for="symptoms">症状描述</label>
            <textarea id="symptoms" v-model="patientInfo.symptoms" rows="3" placeholder="请简要描述您的症状或就诊需求"></textarea>
          </div>
          
          <div class="appointment-summary">
            <h4>预约信息确认</h4>
            <ul>
              <li><strong>门诊：</strong>{{ selectedClinic?.name }}</li>
              <li><strong>科室：</strong>{{ selectedDepartment?.name }}</li>
              <li><strong>医生：</strong>{{ selectedDoctor?.name }} {{ selectedDoctor?.title }}</li>
              <li><strong>日期：</strong>{{ formatSelectedDate(selectedDate) }}</li>
              <li><strong>时间：</strong>{{ selectedTime }}</li>
            </ul>
          </div>
          
          <div class="form-actions">
            <router-link to="/appointment/doctor" class="btn-back">返回选择医生</router-link>
            <button type="submit" class="btn-submit" :disabled="!isFormValid">确认预约</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppointmentTimeView',
  data() {
    return {
      selectedClinic: null,
      selectedDepartment: null,
      selectedDoctor: null,
      selectedDate: null,
      selectedTime: null,
      selectedTimeSlot: 'morning',
      availableDates: [
        { date: this.getDateString(1), weekday: '周一', day: this.getDayOfMonth(1) },
        { date: this.getDateString(2), weekday: '周二', day: this.getDayOfMonth(2) },
        { date: this.getDateString(3), weekday: '周三', day: this.getDayOfMonth(3) },
        { date: this.getDateString(4), weekday: '周四', day: this.getDayOfMonth(4) },
        { date: this.getDateString(5), weekday: '周五', day: this.getDayOfMonth(5) },
        { date: this.getDateString(6), weekday: '周六', day: this.getDayOfMonth(6) },
        { date: this.getDateString(7), weekday: '周日', day: this.getDayOfMonth(7) }
      ],
      timeSlots: {
        morning: [
          { time: '08:30', available: true },
          { time: '09:00', available: false },
          { time: '09:30', available: true },
          { time: '10:00', available: true },
          { time: '10:30', available: false },
          { time: '11:00', available: true },
          { time: '11:30', available: true }
        ],
        afternoon: [
          { time: '13:30', available: true },
          { time: '14:00', available: true },
          { time: '14:30', available: false },
          { time: '15:00', available: true },
          { time: '15:30', available: true },
          { time: '16:00', available: false },
          { time: '16:30', available: true },
          { time: '17:00', available: true }
        ],
        evening: [
          { time: '17:30', available: false },
          { time: '18:00', available: true },
          { time: '18:30', available: true },
          { time: '19:00', available: true },
          { time: '19:30', available: false },
          { time: '20:00', available: true }
        ]
      },
      patientInfo: {
        name: '',
        phone: '',
        idNumber: '',
        symptoms: ''
      }
    }
  },
  computed: {
    filteredTimeSlots() {
      return this.timeSlots[this.selectedTimeSlot] || []
    },
    isFormValid() {
      return this.patientInfo.name && 
             this.patientInfo.phone && 
             this.patientInfo.idNumber &&
             /^1[3456789]\d{9}$/.test(this.patientInfo.phone)
    }
  },
  mounted() {
    // 从会话存储中获取已选择的门诊、科室和医生信息
    const clinicData = sessionStorage.getItem('selectedClinic')
    const departmentData = sessionStorage.getItem('selectedDepartment')
    const doctorData = sessionStorage.getItem('selectedDoctor')
    
    if (clinicData) {
      this.selectedClinic = JSON.parse(clinicData)
    }
    
    if (departmentData) {
      this.selectedDepartment = JSON.parse(departmentData)
    }
    
    if (doctorData) {
      this.selectedDoctor = JSON.parse(doctorData)
    }
    
    // 默认选择明天的日期
    this.selectedDate = this.getDateString(1)
  },
  methods: {
    getDateString(daysFromNow) {
      const date = new Date()
      date.setDate(date.getDate() + daysFromNow)
      return date.toISOString().split('T')[0] // YYYY-MM-DD 格式
    },
    getDayOfMonth(daysFromNow) {
      const date = new Date()
      date.setDate(date.getDate() + daysFromNow)
      return date.getDate()
    },
    selectDate(date) {
      this.selectedDate = date
      // 重置已选择的时间
      this.selectedTime = null
    },
    selectTime(time) {
      this.selectedTime = time
    },
    formatSelectedDate(dateString) {
      if (!dateString) return ''
      const date = new Date(dateString)
      return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
    },
    submitAppointment() {
      if (!this.isFormValid) return
      
      // 构建完整的预约信息
      const appointmentData = {
        clinic: this.selectedClinic,
        department: this.selectedDepartment,
        doctor: this.selectedDoctor,
        date: this.selectedDate,
        time: this.selectedTime,
        patient: this.patientInfo
      }
      
      // 这里可以添加API调用来提交预约
      console.log('预约信息:', appointmentData)
      
      // 存储预约信息到会话存储，用于成功页面显示
      sessionStorage.setItem('appointmentData', JSON.stringify(appointmentData))
      
      // 清空选择信息，以便下次预约
      sessionStorage.removeItem('selectedClinic')
      sessionStorage.removeItem('selectedDepartment')
      sessionStorage.removeItem('selectedDoctor')
      
      // 跳转到预约成功页面
      this.$router.push('/appointment/success')
    }
  }
}
</script>

<style scoped>
.appointment-time-page {
  padding: clamp(40px, 10vw, 60px) 0;
  background-color: #f8f9fa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 clamp(15px, 5vw, 20px);
}

.breadcrumb {
  color: #666;
  margin-bottom: clamp(15px, 3vw, 20px);
  font-size: clamp(14px, 2vw, 16px);
}

.breadcrumb a {
  color: #3498db;
  text-decoration: none;
  transition: color 0.3s;
}

.breadcrumb a:hover, .breadcrumb a:focus {
  text-decoration: underline;
  color: #2980b9;
}

.breadcrumb a:focus {
  outline: 2px solid #3498db;
  outline-offset: 2px;
  border-radius: 2px;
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
  margin-bottom: clamp(25px, 5vw, 30px);
}

.selected-info-card {
  background-color: white;
  border-radius: 10px;
  padding: clamp(15px, 4vw, 20px);
  margin-bottom: clamp(25px, 5vw, 30px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-wrap: wrap;
  gap: clamp(10px, 3vw, 20px);
}

.info-item {
  color: #333;
  font-size: clamp(14px, 2vw, 16px);
}

.date-selection, .time-selection {
  background-color: white;
  border-radius: 10px;
  padding: clamp(20px, 5vw, 25px);
  margin-bottom: clamp(25px, 5vw, 30px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

h3 {
  color: #1a5276;
  font-size: clamp(1.25rem, 4vw, 1.5rem);
  margin-bottom: clamp(15px, 4vw, 20px);
}

.date-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100px, 18vw), 1fr));
  gap: clamp(10px, 3vw, 15px);
}

.date-item {
  padding: clamp(10px, 3vw, 15px);
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
}

.date-item:hover, .date-item:focus {
  border-color: #3498db;
}

.date-item.active {
  border-color: #3498db;
  background-color: #e3f2fd;
  color: #1a5276;
  font-weight: bold;
}

.date-weekday {
  font-size: clamp(12px, 2vw, 14px);
  margin-bottom: 6px;
}

.date-day {
  font-size: clamp(18px, 4vw, 24px);
  font-weight: bold;
}

.time-filter {
  display: flex;
  gap: clamp(10px, 3vw, 15px);
  margin-bottom: clamp(15px, 4vw, 20px);
  flex-wrap: wrap;
}

.filter-btn {
  flex: 1 1 80px;
  padding: clamp(10px, 3vw, 12px);
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  background-color: white;
  color: #666;
  font-size: clamp(14px, 2vw, 16px);
  cursor: pointer;
  transition: all 0.3s;
  min-width: 0;
}

.filter-btn:hover, .filter-btn:focus {
  border-color: #3498db;
}

.filter-btn:focus {
  outline: 2px solid #3498db;
  outline-offset: 2px;
}

.filter-btn.active {
  border-color: #3498db;
  background-color: #3498db;
  color: white;
}

.time-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(80px, 25vw), 1fr));
  gap: clamp(10px, 3vw, 15px);
}

.time-slot {
  padding: clamp(10px, 3vw, 12px);
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  background-color: white;
  color: #333;
  font-size: clamp(14px, 2vw, 16px);
  cursor: pointer;
  transition: all 0.3s;
  text-align: center;
}

.time-slot:hover:not(.disabled), .time-slot:focus:not(.disabled) {
  border-color: #3498db;
}

.time-slot:focus {
  outline: 2px solid #3498db;
  outline-offset: 2px;
}

.time-slot.selected {
  border-color: #3498db;
  background-color: #3498db;
  color: white;
}

.time-slot.disabled {
  background-color: #f5f5f5;
  color: #999;
  cursor: not-allowed;
}

.appointment-form {
  background-color: white;
  border-radius: 10px;
  padding: clamp(20px, 5vw, 25px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.form-group {
  margin-bottom: clamp(15px, 4vw, 20px);
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
  font-size: clamp(14px, 2vw, 16px);
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: clamp(10px, 3vw, 12px);
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: clamp(14px, 2vw, 16px);
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3498db;
}

.appointment-summary {
  background-color: #f8f9fa;
  border-radius: 8px;
  padding: clamp(15px, 4vw, 20px);
  margin: clamp(20px, 5vw, 25px) 0;
}

.appointment-summary h4 {
  color: #1a5276;
  margin-top: 0;
  margin-bottom: 15px;
  font-size: clamp(1.1rem, 3vw, 1.25rem);
}

.appointment-summary ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.appointment-summary li {
  margin-bottom: clamp(8px, 2vw, 10px);
  color: #555;
  font-size: clamp(14px, 2vw, 15px);
}

.form-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: clamp(25px, 5vw, 30px);
  gap: clamp(15px, 3vw, 20px);
}

.btn-back, .btn-submit {
  padding: clamp(10px, 3vw, 12px) clamp(20px, 6vw, 30px);
  border-radius: 30px;
  font-weight: 500;
  font-size: clamp(14px, 2vw, 16px);
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-back {
  background-color: #6c757d;
  color: white;
}

.btn-back:hover, .btn-back:focus {
  background-color: #5a6268;
}

.btn-back:focus {
  outline: 2px solid #5a6268;
  outline-offset: 2px;
}

.btn-submit {
  background-color: #3498db;
  color: white;
  min-width: 120px;
}

.btn-submit:hover:not(:disabled) {
  background-color: #2980b9;
}

.btn-submit:focus {
  outline: 2px solid #2980b9;
  outline-offset: 2px;
}

.btn-submit:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
}

/* 增强的响应式设计 */

/* 小屏幕手机 (320px - 375px) */
@media (max-width: 375px) {
  .container {
    padding: 0 15px;
  }
  
  .date-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
  }
  
  .date-item {
    padding: 10px 5px;
  }
  
  .date-day {
    font-size: 1.25rem;
  }
  
  .time-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  
  .time-slot {
    padding: 8px 5px;
    font-size: 14px;
  }
  
  .form-actions {
    flex-direction: column;
    gap: 15px;
  }
  
  .btn-back, .btn-submit {
    width: 100%;
    padding: 12px;
  }
}

/* 中等屏幕手机 (376px - 480px) */
@media (min-width: 376px) and (max-width: 480px) {
  .date-grid {
    grid-template-columns: repeat(5, 1fr);
  }
  
  .time-grid {
    grid-template-columns: repeat(4, 1fr);
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .btn-back, .btn-submit {
    width: 100%;
  }
}

/* 平板设备 (769px - 992px) */
@media (min-width: 769px) and (max-width: 992px) {
  .date-grid {
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  }
  
  .time-grid {
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
  }
}

/* 大屏幕设备 (993px+) */
@media (min-width: 993px) {
  .date-grid {
    grid-template-columns: repeat(7, 1fr);
  }
}

/* 优化触摸设备体验 */
@media (hover: none) and (pointer: coarse) {
  .date-item:hover {
    border-color: #e0e0e0;
  }
  
  .date-item:active:not(.active) {
    transform: scale(0.97);
  }
  
  .filter-btn:hover {
    border-color: #e0e0e0;
  }
  
  .filter-btn:active:not(.active) {
    transform: scale(0.97);
  }
  
  .time-slot:hover:not(.disabled) {
    border-color: #e0e0e0;
  }
  
  .time-slot:active:not(.disabled):not(.selected) {
    transform: scale(0.97);
  }
  
  .btn-back:hover {
    background-color: #6c757d;
  }
  
  .btn-back:active {
    transform: scale(0.97);
  }
  
  .btn-submit:hover:not(:disabled) {
    background-color: #3498db;
  }
  
  .btn-submit:active:not(:disabled) {
    transform: scale(0.97);
  }
}

/* 无障碍支持 */
.date-item:focus-visible,
.filter-btn:focus-visible,
.time-slot:focus-visible,
.btn-back:focus-visible,
.btn-submit:focus-visible {
  outline: 2px solid #3498db;
  outline-offset: 2px;
}

/* 打印样式 */
@media print {
  .appointment-time-page {
    background-color: white;
  }
  
  .date-selection,
  .time-selection,
  .appointment-form {
    break-inside: avoid;
    box-shadow: none;
    border: 1px solid #ddd;
  }
  
  .btn-back,
  .btn-submit {
    display: none;
  }
}
</style>