<template>
  <div class="clinic-appointment-page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/appointment">预约首页</router-link> &gt; 选择门诊
      </div>
      
      <h1>选择门诊</h1>
      <p class="subtitle">请选择您需要就诊的门诊地点</p>
      
      <div class="clinics-grid">
        <div 
          class="clinic-card" 
          v-for="clinic in clinics" 
          :key="clinic.id" 
          @click="selectClinic(clinic)"
          :aria-label="`选择${clinic.name}门诊`"
          role="button"
          tabindex="0"
          @keydown.enter="selectClinic(clinic)"
          @keydown.space.prevent="selectClinic(clinic)"
        >
          <div class="clinic-header">
            <h3>{{ clinic.name }}</h3>
            <span class="status" :class="clinic.status">{{ clinic.status === 'open' ? '营业中' : '已休息' }}</span>
          </div>
          <div class="clinic-info">
            <p><i class="icon">📍</i> {{ clinic.address }}</p>
            <p><i class="icon">⏰</i> {{ clinic.businessHours }}</p>
            <p><i class="icon">☎️</i> {{ clinic.phone }}</p>
          </div>
          <div class="clinic-features">
            <span v-for="feature in clinic.features" :key="feature" class="feature-tag">{{ feature }}</span>
          </div>
        </div>
      </div>
      
      <div class="actions">
        <router-link to="/appointment" class="btn-back">返回预约首页</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppointmentClinicView',
  data() {
    return {
      clinics: [
        {
          id: 1,
          name: '羽铂国际医疗中心（浦东总院）',
          address: '上海市浦东新区张江高科技园区科苑路88号',
          businessHours: '周一至周日 8:00-20:00',
          phone: '021-58888888',
          status: 'open',
          features: ['24小时急诊', '免费停车', 'VIP服务']
        },
        {
          id: 2,
          name: '羽铂国际医疗中心（静安分院）',
          address: '上海市静安区南京西路1266号恒隆广场46楼',
          businessHours: '周一至周五 9:00-19:00，周六至周日 9:00-17:00',
          phone: '021-57777777',
          status: 'open',
          features: ['高端体检', '专家门诊', '多语言服务']
        },
        {
          id: 3,
          name: '羽铂国际医疗中心（徐汇分院）',
          address: '上海市徐汇区淮海中路1000号',
          businessHours: '周一至周五 8:30-18:30，周六 9:00-16:00',
          phone: '021-56666666',
          status: 'close',
          features: ['专科诊疗', '康复中心', '中医服务']
        },
        {
          id: 4,
          name: '羽铂国际医疗中心（长宁分院）',
          address: '上海市长宁区娄山关路88号',
          businessHours: '周一至周日 8:00-20:00',
          phone: '021-55555555',
          status: 'open',
          features: ['儿童保健', '产科中心', '疫苗接种']
        }
      ]
    }
  },
  methods: {
    selectClinic(clinic) {
      // 存储选择的门诊信息到会话存储
      sessionStorage.setItem('selectedClinic', JSON.stringify(clinic))
      // 跳转到选择科室页面
      this.$router.push('/appointment/department')
    }
  }
}
</script>

<style scoped>
.clinic-appointment-page {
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
  margin-bottom: 40px;
}

.clinics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  gap: clamp(20px, 5vw, 30px);
  margin-bottom: 40px;
}

.clinic-card {
  background-color: white;
  padding: clamp(20px, 4vw, 30px);
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s, outline 0.3s;
  position: relative;
}

.clinic-card:hover,
.clinic-card:focus {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  outline: 2px solid #3498db;
}

.clinic-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: clamp(15px, 3vw, 20px);
  flex-wrap: wrap;
  gap: 10px;
}

.clinic-header h3 {
  color: #1a5276;
  margin: 0;
  font-size: clamp(1.125rem, 3vw, 1.5rem);
  flex: 1;
}

.status {
  padding: 5px 12px;
  border-radius: 20px;
  font-size: clamp(12px, 2vw, 14px);
  font-weight: 500;
  white-space: nowrap;
}

.status.open {
  background-color: #d4edda;
  color: #155724;
}

.status.close {
  background-color: #f8d7da;
  color: #721c24;
}

.clinic-info {
  margin-bottom: clamp(15px, 3vw, 20px);
}

.clinic-info p {
  margin-bottom: clamp(8px, 2vw, 10px);
  color: #666;
  display: flex;
  align-items: flex-start;
  font-size: clamp(14px, 2vw, 16px);
  line-height: 1.5;
}

.icon {
  margin-right: 10px;
  font-size: clamp(16px, 3vw, 18px);
  flex-shrink: 0;
}

.clinic-features {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.feature-tag {
  background-color: #e3f2fd;
  color: #1a5276;
  padding: 4px 12px;
  border-radius: 15px;
  font-size: clamp(11px, 2vw, 12px);
  white-space: nowrap;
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
  .clinics-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .clinic-card {
    padding: 15px;
  }
  
  .clinic-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .clinic-info p {
    font-size: 14px;
  }
  
  .icon {
    font-size: 16px;
  }
}

/* 中等屏幕手机 (376px - 480px) */
@media (min-width: 376px) and (max-width: 480px) {
  .clinic-card {
    padding: 20px;
  }
  
  .clinic-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}

/* 平板设备 (769px - 992px) */
@media (min-width: 769px) and (max-width: 992px) {
  .clinics-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 优化触摸设备体验 */
@media (hover: none) and (pointer: coarse) {
  .clinic-card:hover {
    transform: none;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
  
  .clinic-card:active {
    transform: scale(0.98);
  }
  
  .breadcrumb a:hover {
    text-decoration: none;
  }
  
  .btn-back:hover {
    background-color: #6c757d;
  }
}

/* 打印样式 */
@media print {
  .clinic-appointment-page {
    background-color: white;
  }
  
  .clinic-card {
    border: 1px solid #ddd;
    break-inside: avoid;
  }
  
  .btn-back {
    display: none;
  }
}

/* 无障碍支持 */
.clinic-card:focus-visible {
  outline: 2px solid #3498db;
  outline-offset: 2px;
}
</style>