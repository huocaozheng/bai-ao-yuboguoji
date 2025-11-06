<template>
  <div class="success-page">
    <div class="container">
      <div class="success-content">
        <div class="success-icon">✓</div>
        <h1>预约成功！</h1>
        <p class="success-message">感谢您的预约，我们已收到您的预约请求。</p>
        
        <div class="appointment-details">
          <h3>预约详情</h3>
          <div class="detail-row">
            <div class="detail-label">预约编号</div>
            <div class="detail-value">{{ appointmentNumber }}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">门诊</div>
            <div class="detail-value">{{ appointmentData.clinic?.name }}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">科室</div>
            <div class="detail-value">{{ appointmentData.department?.name }}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">医生</div>
            <div class="detail-value">{{ appointmentData.doctor?.name }} {{ appointmentData.doctor?.title }}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">预约日期</div>
            <div class="detail-value">{{ formatDate(appointmentData.date) }}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">预约时间</div>
            <div class="detail-value">{{ appointmentData.time }}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">患者姓名</div>
            <div class="detail-value">{{ appointmentData.patient?.name }}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">联系电话</div>
            <div class="detail-value">{{ appointmentData.patient?.phone }}</div>
          </div>
        </div>
        
        <div class="notice">
          <h3>就诊须知</h3>
          <ul>
            <li>请提前30分钟到达医院，凭预约编号到自助机上取号。</li>
            <li>就诊时请携带有效身份证件（身份证或护照）。</li>
            <li>如需取消或更改预约，请提前24小时操作。</li>
            <li>如有特殊情况，请及时联系我们：400-888-9999。</li>
            <li>我们已发送预约确认短信至您的手机，请查收。</li>
          </ul>
        </div>
        
        <div class="actions">
          <router-link 
            to="/" 
            class="btn-home"
            tabindex="0"
            @keydown.enter="$router.push('/')"
            @keydown.space.prevent="$router.push('/')"
            role="button"
            aria-label="返回首页"
          >返回首页</router-link>
          <router-link 
            to="/appointment" 
            class="btn-new-appointment"
            tabindex="0"
            @keydown.enter="$router.push('/appointment')"
            @keydown.space.prevent="$router.push('/appointment')"
            role="button"
            aria-label="预约其他服务"
          >预约其他服务</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppointmentSuccessView',
  data() {
    return {
      appointmentData: {},
      appointmentNumber: ''
    }
  },
  mounted() {
    // 从会话存储中获取预约信息
    const storedData = sessionStorage.getItem('appointmentData')
    
    if (storedData) {
      this.appointmentData = JSON.parse(storedData)
      // 生成一个模拟的预约编号
      this.appointmentNumber = this.generateAppointmentNumber()
    } else {
      // 如果没有预约信息，重定向到预约首页
      this.$router.replace('/appointment')
    }
    
    // 可以在这里添加发送确认邮件或短信的逻辑
    // sendConfirmationEmail(this.appointmentData)
    // sendConfirmationSMS(this.appointmentData)
  },
  methods: {
    formatDate(dateString) {
      if (!dateString) return ''
      const date = new Date(dateString)
      return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
    },
    generateAppointmentNumber() {
      // 生成一个格式为 YYYYMMDD-RANDOM 的预约编号
      const date = new Date()
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const random = String(Math.floor(Math.random() * 10000)).padStart(4, '0')
      
      return `${year}${month}${day}-${random}`
    }
  }
}
</script>

<style scoped>
.success-page {
  padding: clamp(40px, 10vw, 60px) 0;
  background-color: #f8f9fa;
  min-height: 80vh;
  display: flex;
  align-items: center;
}

.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 clamp(15px, 5vw, 20px);
}

.success-content {
  background-color: white;
  border-radius: 15px;
  padding: clamp(30px, 8vw, 50px);
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.success-icon {
  background-color: #2ecc71;
  color: white;
  width: clamp(80px, 15vw, 100px);
  height: clamp(80px, 15vw, 100px);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(3rem, 10vw, 3.75rem);
  margin: 0 auto clamp(20px, 5vw, 30px);
}

h1 {
  color: #2ecc71;
  font-size: clamp(2rem, 6vw, 2.625rem);
  margin-bottom: clamp(15px, 4vw, 20px);
  line-height: 1.2;
}

.success-message {
  color: #666;
  font-size: clamp(1rem, 3vw, 1.125rem);
  margin-bottom: clamp(30px, 8vw, 40px);
  line-height: 1.6;
}

.appointment-details {
  background-color: #f8f9fa;
  border-radius: 10px;
  padding: clamp(20px, 5vw, 30px);
  margin-bottom: clamp(25px, 5vw, 30px);
  text-align: left;
}

.appointment-details h3 {
  color: #1a5276;
  font-size: clamp(1.25rem, 4vw, 1.5rem);
  margin-top: 0;
  margin-bottom: clamp(20px, 5vw, 25px);
  text-align: center;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: clamp(10px, 3vw, 12px) 0;
  border-bottom: 1px solid #e0e0e0;
  align-items: center;
}

.detail-row:last-child {
  border-bottom: none;
}

.detail-label {
  color: #666;
  font-weight: 500;
  font-size: clamp(14px, 2vw, 16px);
}

.detail-value {
  color: #333;
  font-weight: 600;
  font-size: clamp(14px, 2vw, 16px);
  text-align: right;
  word-break: break-word;
  max-width: 60%;
}

.notice {
  background-color: #fff3cd;
  border: 1px solid #ffeaa7;
  border-radius: 10px;
  padding: clamp(20px, 5vw, 25px);
  margin-bottom: clamp(30px, 8vw, 40px);
  text-align: left;
}

.notice h3 {
  color: #856404;
  font-size: clamp(1.1rem, 3vw, 1.25rem);
  margin-top: 0;
  margin-bottom: clamp(15px, 4vw, 20px);
}

.notice ul {
  padding-left: 20px;
  margin: 0;
}

.notice li {
  color: #856404;
  margin-bottom: clamp(8px, 2vw, 10px);
  line-height: 1.6;
  font-size: clamp(14px, 2vw, 16px);
}

.notice li:last-child {
  margin-bottom: 0;
}

.actions {
  display: flex;
  gap: clamp(15px, 4vw, 20px);
  justify-content: center;
  flex-wrap: wrap;
}

.btn-home, .btn-new-appointment {
  padding: clamp(12px, 3vw, 15px) clamp(20px, 6vw, 30px);
  border-radius: 30px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s;
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(14px, 2vw, 16px);
  min-width: 150px;
  cursor: pointer;
}

.btn-home {
  background-color: #6c757d;
  color: white;
}

.btn-home:hover, .btn-home:focus {
  background-color: #5a6268;
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(108, 117, 125, 0.3);
}

.btn-home:focus {
  outline: 2px solid #5a6268;
  outline-offset: 2px;
}

.btn-new-appointment {
  background-color: #3498db;
  color: white;
}

.btn-new-appointment:hover, .btn-new-appointment:focus {
  background-color: #2980b9;
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
}

.btn-new-appointment:focus {
  outline: 2px solid #2980b9;
  outline-offset: 2px;
}

/* 增强的响应式设计 */

/* 小屏幕手机 (320px - 375px) */
@media (max-width: 375px) {
  .container {
    padding: 0 15px;
  }
  
  .success-content {
    padding: 25px 15px;
  }
  
  .detail-row {
    flex-direction: column;
    gap: 5px;
    align-items: flex-start;
  }
  
  .detail-value {
    text-align: left;
    max-width: 100%;
  }
  
  .actions {
    flex-direction: column;
  }
  
  .btn-home, .btn-new-appointment {
    width: 100%;
    min-width: unset;
  }
  
  .notice ul {
    padding-left: 15px;
  }
}

/* 中等屏幕手机 (376px - 480px) */
@media (min-width: 376px) and (max-width: 480px) {
  .detail-row {
    flex-direction: column;
    gap: 5px;
    align-items: flex-start;
  }
  
  .detail-value {
    text-align: left;
    max-width: 100%;
  }
  
  .actions {
    flex-direction: column;
  }
  
  .btn-home, .btn-new-appointment {
    width: 100%;
    min-width: unset;
  }
}

/* 平板设备 (769px - 992px) */
@media (min-width: 769px) and (max-width: 992px) {
  .detail-value {
    max-width: 55%;
  }
}

/* 优化触摸设备体验 */
@media (hover: none) and (pointer: coarse) {
  .btn-home:hover {
    background-color: #6c757d;
    transform: none;
    box-shadow: none;
  }
  
  .btn-home:active {
    transform: scale(0.97);
  }
  
  .btn-new-appointment:hover {
    background-color: #3498db;
    transform: none;
    box-shadow: none;
  }
  
  .btn-new-appointment:active {
    transform: scale(0.97);
  }
}

/* 无障碍支持 */
.btn-home:focus-visible,
.btn-new-appointment:focus-visible {
  outline: 2px solid #3498db;
  outline-offset: 2px;
}

/* 打印样式 */
@media print {
  .success-page {
    background-color: white;
  }
  
  .success-content {
    box-shadow: none;
    border: 1px solid #ddd;
    break-inside: avoid;
  }
  
  .btn-home,
  .btn-new-appointment {
    display: none;
  }
  
  .notice {
    background-color: transparent;
    border: 1px solid #ddd;
  }
  
  .notice h3,
  .notice li {
    color: #333;
  }
}

</style>