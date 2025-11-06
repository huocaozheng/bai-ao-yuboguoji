<template>
  <div class="contact-page">
    <div class="hero-section">
      <div class="container">
        <h1>联系我们</h1>
        <p>随时为您提供专业的医疗咨询和服务支持</p>
      </div>
    </div>
    
    <div class="container">
      <div class="contact-content">
        <div class="contact-info">
          <h2>联系方式</h2>
          
          <div class="info-item">
            <div class="info-icon">📍</div>
            <div class="info-text">
              <h3>浦东总院</h3>
              <p>上海市浦东新区世纪大道100号</p>
              <p>邮编：200120</p>
            </div>
          </div>
          
          <div class="info-item">
            <div class="info-icon">📍</div>
            <div class="info-text">
              <h3>静安分院</h3>
              <p>上海市静安区南京西路1266号</p>
              <p>邮编：200040</p>
            </div>
          </div>
          
          <div class="info-item">
            <div class="info-icon">📞</div>
            <div class="info-text">
              <h3>预约热线</h3>
              <p>400-888-9999</p>
              <p>工作时间：周一至周日 8:00-20:00</p>
            </div>
          </div>
          
          <div class="info-item">
            <div class="info-icon">✉️</div>
            <div class="info-text">
              <h3>电子邮箱</h3>
              <p>contact@yubo-international.com</p>
              <p>service@yubo-international.com</p>
            </div>
          </div>
          
          <div class="info-item">
            <div class="info-icon">⏰</div>
            <div class="info-text">
              <h3>服务时间</h3>
              <p>门诊：周一至周五 8:00-17:30</p>
              <p>周六至周日 8:30-16:30</p>
              <p>急诊：24小时服务</p>
            </div>
          </div>
          
          <div class="social-links">
            <h3>关注我们</h3>
            <div class="social-icons">
              <a href="#" class="social-icon">微信</a>
              <a href="#" class="social-icon">微博</a>
              <a href="#" class="social-icon">抖音</a>
              <a href="#" class="social-icon">视频号</a>
            </div>
          </div>
        </div>
        
        <div class="contact-form">
          <h2>在线咨询</h2>
          <form @submit.prevent="submitForm">
            <div class="form-group">
              <label for="name">姓名</label>
              <input type="text" id="name" v-model="formData.name" required placeholder="请输入您的姓名">
            </div>
            
            <div class="form-group">
              <label for="phone">联系电话</label>
              <input type="tel" id="phone" v-model="formData.phone" required placeholder="请输入您的手机号码">
            </div>
            
            <div class="form-group">
              <label for="email">电子邮箱</label>
              <input type="email" id="email" v-model="formData.email" placeholder="请输入您的电子邮箱（选填）">
            </div>
            
            <div class="form-group">
              <label for="subject">咨询主题</label>
              <select id="subject" v-model="formData.subject" required>
                <option value="">请选择咨询主题</option>
                <option value="appointment">预约咨询</option>
                <option value="service">服务咨询</option>
                <option value="doctor">医生咨询</option>
                <option value="payment">费用咨询</option>
                <option value="other">其他问题</option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="message">咨询内容</label>
              <textarea id="message" v-model="formData.message" rows="5" required placeholder="请详细描述您的问题或需求"></textarea>
            </div>
            
            <div class="form-group checkbox-group">
              <input type="checkbox" id="privacy" v-model="formData.privacy" required>
              <label for="privacy">我已阅读并同意<a href="#">《隐私政策》</a>，允许医院处理我的个人信息。</label>
            </div>
            
            <button type="submit" class="btn-submit" :disabled="!isFormValid">提交咨询</button>
          </form>
        </div>
      </div>
      
      <div class="map-section">
        <h2>医院位置</h2>
        <div class="map-tabs">
          <button class="map-tab" :class="{ active: activeMap === 'main' }" @click="activeMap = 'main'">浦东总院</button>
          <button class="map-tab" :class="{ active: activeMap === 'branch' }" @click="activeMap = 'branch'">静安分院</button>
        </div>
        
        <div class="map-container">
          <div v-if="activeMap === 'main'" class="map-placeholder">
            <p>浦东总院地图位置</p>
            <p>地址：上海市浦东新区世纪大道100号</p>
          </div>
          <div v-else class="map-placeholder">
            <p>静安分院地图位置</p>
            <p>地址：上海市静安区南京西路1266号</p>
          </div>
        </div>
      </div>
      
      <div class="faq-section">
        <h2>常见问题</h2>
        <div class="faq-items">
          <div class="faq-item" v-for="(faq, index) in faqs" :key="index" @click="toggleFaq(index)">
            <div class="faq-header">
              <h3>{{ faq.question }}</h3>
              <span class="faq-toggle">{{ faq.expanded ? '−' : '+' }}</span>
            </div>
            <div v-if="faq.expanded" class="faq-answer">
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactView',
  data() {
    return {
      formData: {
        name: '',
        phone: '',
        email: '',
        subject: '',
        message: '',
        privacy: false
      },
      activeMap: 'main',
      faqs: [
        {
          question: '如何预约门诊？',
          answer: '您可以通过我们的官方网站在线预约系统、拨打预约热线400-888-9999或关注我们的微信公众号进行预约。预约时请提供患者姓名、联系电话、预约科室和日期等信息。',
          expanded: false
        },
        {
          question: '预约后可以取消或修改时间吗？',
          answer: '是的，您可以提前24小时取消或修改预约。取消或修改可通过原预约渠道操作，或直接拨打预约热线进行处理。如需当天取消，请至少提前2小时，以免影响您的预约记录。',
          expanded: false
        },
        {
          question: '就诊时需要携带哪些证件？',
          answer: '首次就诊请携带有效身份证件（身份证、护照等）和医保卡（如有）。复诊时请携带就诊卡或提供就诊号。如代他人就诊，请同时携带患者本人和您的有效身份证件。',
          expanded: false
        },
        {
          question: '医院是否支持医保？',
          answer: '是的，我院是医保定点医疗机构，支持上海市城镇职工医保、城乡居民医保等多种医保支付方式。具体医保政策请咨询前台或客服热线。',
          expanded: false
        },
        {
          question: '如何查询检查报告？',
          answer: '您可以通过我院官方网站、微信公众号或自助机查询检查报告。一般检查报告在检查完成后1-3个工作日内出具，特殊检查可能需要更长时间。',
          expanded: false
        }
      ]
    }
  },
  computed: {
    isFormValid() {
      return this.formData.name && 
             this.formData.phone && 
             this.formData.subject && 
             this.formData.message && 
             this.formData.privacy &&
             /^1[3456789]\d{9}$/.test(this.formData.phone)
    }
  },
  methods: {
    submitForm() {
      if (!this.isFormValid) return
      
      console.log('表单数据:', this.formData)
      
      // 这里可以添加API调用来提交表单
      
      // 显示提交成功提示
      alert('您的咨询已提交成功，我们会尽快与您联系！')
      
      // 重置表单
      this.formData = {
        name: '',
        phone: '',
        email: '',
        subject: '',
        message: '',
        privacy: false
      }
    },
    toggleFaq(index) {
      this.faqs[index].expanded = !this.faqs[index].expanded
    }
  }
}
</script>

<style scoped>
.contact-page {
  padding-bottom: 80px;
}

.hero-section {
  background: linear-gradient(rgba(26, 82, 118, 0.9), rgba(26, 82, 118, 0.8)), url('../assets/images/contact-hero.jpg');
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

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  margin: 60px 0;
}

.contact-info h2,
.contact-form h2 {
  color: #1a5276;
  font-size: 32px;
  margin-bottom: 30px;
}

.info-item {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
}

.info-icon {
  font-size: 30px;
  flex-shrink: 0;
  margin-top: 5px;
}

.info-text h3 {
  color: #333;
  font-size: 20px;
  margin-bottom: 8px;
}

.info-text p {
  color: #666;
  margin-bottom: 5px;
  line-height: 1.6;
}

.social-links {
  margin-top: 40px;
}

.social-links h3 {
  color: #333;
  font-size: 20px;
  margin-bottom: 15px;
}

.social-icons {
  display: flex;
  gap: 15px;
}

.social-icon {
  display: inline-block;
  background-color: #3498db;
  color: white;
  padding: 10px 20px;
  border-radius: 30px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s;
}

.social-icon:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
}

.contact-form {
  background-color: white;
  border-radius: 15px;
  padding: 40px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3498db;
}

.checkbox-group {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.checkbox-group input[type="checkbox"] {
  width: auto;
  margin-top: 3px;
}

.checkbox-group label {
  margin: 0;
  color: #666;
  font-weight: normal;
}

.checkbox-group a {
  color: #3498db;
  text-decoration: none;
}

.checkbox-group a:hover {
  text-decoration: underline;
}

.btn-submit {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 30px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  width: 100%;
}

.btn-submit:hover:not(:disabled) {
  background-color: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);
}

.btn-submit:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
}

.map-section {
  margin: 80px 0;
}

.map-section h2 {
  color: #1a5276;
  font-size: 32px;
  text-align: center;
  margin-bottom: 30px;
}

.map-tabs {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 20px;
}

.map-tab {
  padding: 12px 30px;
  border: 2px solid #e0e0e0;
  background-color: white;
  color: #666;
  border-radius: 30px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.map-tab:hover {
  border-color: #3498db;
}

.map-tab.active {
  border-color: #3498db;
  background-color: #3498db;
  color: white;
}

.map-container {
  height: 400px;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.map-placeholder {
  width: 100%;
  height: 100%;
  background-color: #f8f9fa;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #666;
  font-size: 18px;
  text-align: center;
}

.faq-section {
  margin: 80px 0;
}

.faq-section h2 {
  color: #1a5276;
  font-size: 32px;
  text-align: center;
  margin-bottom: 40px;
}

.faq-items {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  border-bottom: 1px solid #e0e0e0;
  cursor: pointer;
}

.faq-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
}

.faq-header h3 {
  color: #333;
  font-size: 18px;
  margin: 0;
}

.faq-toggle {
  font-size: 24px;
  color: #3498db;
  font-weight: bold;
}

.faq-answer {
  color: #666;
  line-height: 1.8;
  padding-bottom: 20px;
}

@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 36px;
  }
  
  .hero-section p {
    font-size: 18px;
  }
  
  .contact-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .contact-form {
    padding: 30px 20px;
  }
  
  .info-item {
    flex-direction: column;
    gap: 10px;
  }
  
  .social-icons {
    flex-wrap: wrap;
  }
  
  .map-container {
    height: 300px;
  }
  
  .map-tabs {
    flex-direction: column;
  }
  
  .map-tab {
    width: 100%;
  }
}
</style>