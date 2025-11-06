<template>
  <div class="services-page">
    <div class="hero-section">
      <div class="container">
        <h1>我们的服务</h1>
        <p>专业的医疗服务，全方位呵护您的健康</p>
      </div>
    </div>
    
    <div class="container">
      <div class="service-categories">
        <div class="category-tab" v-for="category in categories" :key="category.id" 
             :class="{ active: activeCategory === category.id }" 
             @click="activeCategory = category.id">
          {{ category.name }}
        </div>
      </div>
      
      <div class="services-content">
        <div class="service-card" v-for="service in filteredServices" :key="service.id">
          <div class="service-icon">{{ service.icon }}</div>
          <h3>{{ service.name }}</h3>
          <p>{{ service.description }}</p>
          <div class="service-details">
            <div class="detail-item" v-for="detail in service.details" :key="detail.name">
              <strong>{{ detail.name }}:</strong> {{ detail.value }}
            </div>
          </div>
          <router-link :to="'/appointment?service=' + service.id" class="btn-appointment">立即预约</router-link>
        </div>
      </div>
      
      <div class="services-highlights">
        <h2>我们的服务特色</h2>
        <div class="highlights-grid">
          <div class="highlight-item">
            <div class="highlight-icon">👨‍⚕️</div>
            <h3>专业医师团队</h3>
            <p>拥有国内外知名专家和经验丰富的医师团队，为您提供专业的医疗服务。</p>
          </div>
          <div class="highlight-item">
            <div class="highlight-icon">🏥</div>
            <h3>先进设备</h3>
            <p>引进国际先进医疗设备，确保检查和治疗的准确性和安全性。</p>
          </div>
          <div class="highlight-item">
            <div class="highlight-icon">⏱️</div>
            <h3>高效服务</h3>
            <p>预约制就诊，减少等待时间，提供高效便捷的医疗服务体验。</p>
          </div>
          <div class="highlight-item">
            <div class="highlight-icon">🔒</div>
            <h3>隐私保护</h3>
            <p>严格的患者隐私保护机制，确保您的个人信息和健康数据安全。</p>
          </div>
        </div>
      </div>
      
      <div class="service-process">
        <h2>我们的服务流程</h2>
        <div class="process-steps">
          <div class="process-step" v-for="(step, index) in processSteps" :key="index">
            <div class="step-number">{{ index + 1 }}</div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ServicesView',
  data() {
    return {
      activeCategory: 1,
      categories: [
        { id: 1, name: '常规体检' },
        { id: 2, name: '专科医疗' },
        { id: 3, name: '健康管理' },
        { id: 4, name: '国际医疗' }
      ],
      services: [
        {
          id: 1,
          categoryId: 1,
          name: '全面体检套餐',
          icon: '📋',
          description: '全面的健康检查，包含多项检测项目，适合各年龄段人群定期体检',
          details: [
            { name: '检查项目', value: '基础检查、血液检查、影像检查、心电图等' },
            { name: '预约时长', value: '半天' },
            { name: '适合人群', value: '成人、中老年人' },
            { name: '价格区间', value: '¥1,280 - ¥2,980' }
          ]
        },
        {
          id: 2,
          categoryId: 1,
          name: '精英体检套餐',
          icon: '💼',
          description: '为商务人士定制的高效体检方案，提供快速预约和报告解读',
          details: [
            { name: '检查项目', value: '全面体检项目 + 肿瘤标志物筛查' },
            { name: '预约时长', value: '3小时' },
            { name: '适合人群', value: '商务人士、高压工作者' },
            { name: '价格区间', value: '¥3,680 - ¥5,980' }
          ]
        },
        {
          id: 3,
          categoryId: 2,
          name: '心脏健康评估',
          icon: '❤️',
          description: '针对心脏功能的专业评估，包括心脏超声、动态心电图等检查',
          details: [
            { name: '检查项目', value: '心电图、心脏超声、血液检查' },
            { name: '预约时长', value: '2小时' },
            { name: '适合人群', value: '心脏疾病风险人群' },
            { name: '价格区间', value: '¥2,180 - ¥3,880' }
          ]
        },
        {
          id: 4,
          categoryId: 2,
          name: '消化内镜检查',
          icon: '🔍',
          description: '使用先进内镜技术进行消化系统检查，包括胃镜和肠镜',
          details: [
            { name: '检查项目', value: '胃镜检查、肠镜检查、病理分析' },
            { name: '预约时长', value: '半天' },
            { name: '适合人群', value: '40岁以上、消化系统不适者' },
            { name: '价格区间', value: '¥2,580 - ¥4,280' }
          ]
        },
        {
          id: 5,
          categoryId: 3,
          name: '健康管理计划',
          icon: '📊',
          description: '个性化的健康管理方案，包含定期体检、健康指导和追踪服务',
          details: [
            { name: '服务内容', value: '年度体检、健康评估、生活方式指导' },
            { name: '服务周期', value: '1年' },
            { name: '适合人群', value: '注重健康管理的人群' },
            { name: '价格区间', value: '¥6,800 - ¥12,800' }
          ]
        },
        {
          id: 6,
          categoryId: 3,
          name: '慢病管理服务',
          icon: '💊',
          description: '针对高血压、糖尿病等慢性疾病的专业管理服务',
          details: [
            { name: '服务内容', value: '定期监测、用药指导、生活方式干预' },
            { name: '服务周期', value: '3个月/6个月/1年' },
            { name: '适合人群', value: '慢性病患者' },
            { name: '价格区间', value: '¥4,200 - ¥9,800' }
          ]
        },
        {
          id: 7,
          categoryId: 4,
          name: '国际医疗咨询',
          icon: '🌏',
          description: '提供国际医疗咨询和转诊服务，对接全球顶级医疗机构',
          details: [
            { name: '服务内容', value: '远程会诊、病历翻译、国际转诊' },
            { name: '语言支持', value: '英语、日语、韩语' },
            { name: '适合人群', value: '需要国际医疗服务的患者' },
            { name: '价格区间', value: '¥3,800起' }
          ]
        },
        {
          id: 8,
          categoryId: 4,
          name: 'VIP医疗服务',
          icon: '⭐',
          description: '提供专属VIP医疗服务，包括私人医生、优先就诊等特权',
          details: [
            { name: '服务内容', value: '私人医生、24小时咨询、绿色通道' },
            { name: '服务周期', value: '1年' },
            { name: '适合人群', value: '高净值人士' },
            { name: '价格区间', value: '¥18,800起' }
          ]
        }
      ],
      processSteps: [
        {
          title: '在线预约',
          description: '通过官网或电话预约您需要的服务，选择合适的时间和地点'
        },
        {
          title: '专业评估',
          description: '我们的医护人员会为您进行初步评估，了解您的健康需求'
        },
        {
          title: '服务提供',
          description: '由专业医师团队为您提供高质量的医疗服务，确保您的健康需求得到满足'
        },
        {
          title: '健康跟踪',
          description: '服务后提供健康报告解读和跟踪服务，为您的健康保驾护航'
        }
      ]
    }
  },
  computed: {
    filteredServices() {
      return this.services.filter(service => service.categoryId === this.activeCategory)
    }
  }
}
</script>

<style scoped>
.services-page {
  padding-bottom: 80px;
}

.hero-section {
  background: linear-gradient(rgba(26, 82, 118, 0.9), rgba(26, 82, 118, 0.8)), url('../assets/images/services-hero.jpg');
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

.service-categories {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin: 50px 0;
  flex-wrap: wrap;
}

.category-tab {
  padding: 15px 30px;
  border-radius: 30px;
  background-color: #f8f9fa;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
}

.category-tab:hover {
  background-color: #e3f2fd;
  color: #1a5276;
}

.category-tab.active {
  background-color: #3498db;
  color: white;
}

.services-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 30px;
  margin-bottom: 80px;
}

.service-card {
  background-color: white;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  padding: 30px;
  transition: transform 0.3s, box-shadow 0.3s;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
}

.service-icon {
  font-size: 60px;
  margin-bottom: 20px;
}

.service-card h3 {
  color: #1a5276;
  font-size: 24px;
  margin-bottom: 15px;
}

.service-card p {
  color: #666;
  margin-bottom: 20px;
  line-height: 1.6;
}

.service-details {
  background-color: #f8f9fa;
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 20px;
}

.detail-item {
  margin-bottom: 8px;
  font-size: 14px;
  color: #555;
}

.detail-item:last-child {
  margin-bottom: 0;
}

.btn-appointment {
  display: inline-block;
  background-color: #3498db;
  color: white;
  padding: 12px 25px;
  border-radius: 30px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s;
}

.btn-appointment:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
}

.services-highlights h2,
.service-process h2 {
  color: #1a5276;
  font-size: 32px;
  text-align: center;
  margin-bottom: 40px;
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 80px;
}

.highlight-item {
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}

.highlight-item:hover {
  transform: translateY(-5px);
}

.highlight-icon {
  font-size: 50px;
  margin-bottom: 20px;
}

.highlight-item h3 {
  color: #1a5276;
  font-size: 20px;
  margin-bottom: 15px;
}

.highlight-item p {
  color: #666;
  line-height: 1.6;
}

.process-steps {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  position: relative;
}

.process-steps::before {
  content: '';
  position: absolute;
  top: 40px;
  left: 50px;
  right: 50px;
  height: 3px;
  background-color: #3498db;
  z-index: -1;
}

.process-step {
  flex: 1;
  min-width: 200px;
  background-color: white;
  border-radius: 15px;
  padding: 30px 20px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  position: relative;
}

.step-number {
  width: 60px;
  height: 60px;
  background-color: #3498db;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
  margin: 0 auto 20px;
}

.process-step h3 {
  color: #1a5276;
  font-size: 18px;
  margin-bottom: 15px;
}

.process-step p {
  color: #666;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 36px;
  }
  
  .hero-section p {
    font-size: 18px;
  }
  
  .services-content {
    grid-template-columns: 1fr;
  }
  
  .service-categories {
    gap: 10px;
  }
  
  .category-tab {
    padding: 12px 20px;
    font-size: 14px;
  }
  
  .process-steps::before {
    display: none;
  }
  
  .process-steps {
    flex-direction: column;
  }
  
  .services-highlights h2,
  .service-process h2 {
    font-size: 28px;
  }
}
</style>