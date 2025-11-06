<template>
  <div class="home">
    <!-- 英雄区域 -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1>专注医疗，呵护健康</h1>
          <p>羽铂国际提供专业的医疗服务，拥有一流的医生团队和先进的医疗设备，为您的健康保驾护航。</p>
          <div class="hero-buttons">
            <router-link to="/appointment" class="btn-primary">立即预约</router-link>
            <router-link to="/services" class="btn-secondary">了解服务</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- 服务特色 -->
    <section class="features">
      <div class="container">
        <h2>我们的服务特色</h2>
        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-icon">👨‍⚕️</div>
            <h3>专业团队</h3>
            <p>汇聚国内外顶尖医疗专家，提供专业的诊断和治疗方案</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🏥</div>
            <h3>先进设备</h3>
            <p>引进国际先进医疗设备，确保诊断精准和治疗效果</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">⏱️</div>
            <h3>高效服务</h3>
            <p>优化就诊流程，提供快捷高效的医疗服务体验</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">❤️</div>
            <h3>贴心护理</h3>
            <p>全程贴心护理服务，让您感受家一般的温暖</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 特色科室 -->
    <section class="departments">
      <div class="container">
        <h2>特色科室</h2>
        <div class="departments-grid">
          <div class="department-item" v-for="dept in departments" :key="dept.id">
            <div class="department-content">
              <h3>{{ dept.name }}</h3>
              <p>{{ dept.description }}</p>
              <router-link :to="'/appointment/department?id=' + dept.id" class="btn-link">预约咨询</router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 医生团队预览 -->
    <section class="doctors-preview">
      <div class="container">
        <div class="section-header">
          <h2>医生团队</h2>
          <router-link to="/doctors" class="view-all">查看全部 →</router-link>
        </div>
        <div class="doctors-grid">
          <div class="doctor-card" v-for="doctor in doctorsPreview" :key="doctor.id">
            <div class="doctor-info">
              <h3>{{ doctor.name }}</h3>
              <p class="doctor-title">{{ doctor.title }}</p>
              <p class="doctor-department">{{ doctor.department }}</p>
              <router-link :to="'/appointment/doctor?id=' + doctor.id" class="btn-link">立即预约</router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 预约提示 -->
    <section class="appointment-cta">
      <div class="container">
        <div class="cta-content">
          <h2>预约就诊，轻松便捷</h2>
          <p>在线预约系统让您足不出户即可完成挂号，节省您的宝贵时间</p>
          <router-link to="/appointment" class="btn-primary">立即预约</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
  data() {
    return {
      departments: [
        {
          id: 1,
          name: '内科',
          description: '提供呼吸系统、心血管、消化系统等内科疾病的诊断和治疗'
        },
        {
          id: 2,
          name: '外科',
          description: '开展各类外科手术，包括微创手术和传统手术'
        },
        {
          id: 3,
          name: '妇产科',
          description: '提供妇科疾病诊疗、产前检查和分娩服务'
        },
        {
          id: 4,
          name: '儿科',
          description: '专注于婴幼儿和青少年的健康保健和疾病治疗'
        }
      ],
      doctorsPreview: [
        {
          id: 1,
          name: '张医生',
          title: '主任医师',
          department: '内科'
        },
        {
          id: 2,
          name: '李医生',
          title: '副主任医师',
          department: '外科'
        },
        {
          id: 3,
          name: '王医生',
          title: '主任医师',
          department: '妇产科'
        }
      ]
    }
  }
}
</script>

<style scoped>
/* 英雄区域 */
.hero {
  background: linear-gradient(135deg, #1a5276 0%, #3498db 100%);
  color: white;
  padding: 100px 0;
  text-align: center;
}

.hero-content h1 {
  font-size: 48px;
  margin-bottom: 20px;
  color: white;
}

.hero-content p {
  font-size: 20px;
  margin-bottom: 30px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  color: rgba(255, 255, 255, 0.9);
}

.hero-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
}

/* 服务特色 */
.features {
  padding: 80px 0;
  background-color: #f8f9fa;
}

.features h2 {
  text-align: center;
  margin-bottom: 50px;
  color: #1a5276;
  font-size: 36px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.feature-item {
  background-color: white;
  padding: 30px;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 20px;
}

.feature-item h3 {
  color: #1a5276;
  margin-bottom: 15px;
  font-size: 20px;
}

.feature-item p {
  color: #666;
  line-height: 1.6;
}

/* 特色科室 */
.departments {
  padding: 80px 0;
}

.departments h2 {
  text-align: center;
  margin-bottom: 50px;
  color: #1a5276;
  font-size: 36px;
}

.departments-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.department-item {
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  height: 200px;
  position: relative;
  background-size: cover;
  background-position: center;
  background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url('https://picsum.photos/id/237/800/400');
}

.department-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px;
  color: white;
}

.department-content h3 {
  margin-bottom: 10px;
  font-size: 22px;
}

.department-content p {
  margin-bottom: 15px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
}

/* 医生团队预览 */
.doctors-preview {
  padding: 60px 0;
  background-color: #f8f9fa;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
  gap: 20px;
}

.section-header h2 {
  color: #1a5276;
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  margin: 0;
}

.view-all {
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
}

.view-all:hover {
  text-decoration: underline;
}

.doctors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.doctor-card {
  background-color: white;
  padding: 30px;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.doctor-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.doctor-info h3 {
  color: #1a5276;
  margin-bottom: 5px;
  font-size: 20px;
}

.doctor-title {
  color: #3498db;
  font-weight: 500;
  margin-bottom: 5px;
}

.doctor-department {
  color: #666;
  margin-bottom: 15px;
}

/* 预约提示 */
.appointment-cta {
  background: linear-gradient(135deg, #1a5276 0%, #3498db 100%);
  color: white;
  padding: 80px 0;
  text-align: center;
}

.cta-content h2 {
  margin-bottom: 20px;
  color: white;
  font-size: 36px;
}

.cta-content p {
  margin-bottom: 30px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  color: rgba(255, 255, 255, 0.9);
  font-size: 18px;
}

/* 按钮样式 */
.btn-primary {
  background-color: white;
  color: #1a5276;
  padding: 12px 30px;
  border-radius: 30px;
  text-decoration: none;
  font-weight: 500;
  font-size: 16px;
  transition: background-color 0.3s, color 0.3s;
}

.btn-primary:hover {
  background-color: #f1f1f1;
}

.btn-secondary {
  background-color: transparent;
  color: white;
  padding: 12px 30px;
  border: 2px solid white;
  border-radius: 30px;
  text-decoration: none;
  font-weight: 500;
  font-size: 16px;
  transition: background-color 0.3s, color 0.3s;
}

.btn-secondary:hover {
  background-color: white;
  color: #1a5276;
}

.btn-link {
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
  display: inline-block;
  margin-top: 15px;
}

.btn-link:hover {
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 36px;
  }
  
  .hero-content p {
    font-size: 16px;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .section-header {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
  
  .features h2,
  .departments h2,
  .section-header h2,
  .cta-content h2 {
    font-size: 28px;
  }
}
</style>