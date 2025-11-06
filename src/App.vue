<template>
  <div class="app-container">
    <!-- 顶部导航栏 -->
    <header class="app-header">
      <div class="container">
        <div class="header-content">
          <div class="logo">
            <router-link to="/">羽铂国际</router-link>
          </div>
          <nav class="nav-menu">
            <router-link to="/" class="nav-link">首页</router-link>
            <router-link to="/about" class="nav-link">关于我们</router-link>
            <router-link to="/services" class="nav-link">服务项目</router-link>
            <router-link to="/doctors" class="nav-link">医生团队</router-link>
            <router-link to="/appointment" class="nav-link appointment-btn">立即预约</router-link>
            <router-link to="/contact" class="nav-link">联系我们</router-link>
          </nav>
          <button class="menu-toggle" @click="toggleMenu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>

    <!-- 移动端菜单 -->
    <div class="mobile-menu" v-if="isMenuOpen">
      <router-link to="/" class="mobile-nav-link" @click="closeMenu">首页</router-link>
      <router-link to="/about" class="mobile-nav-link" @click="closeMenu">关于我们</router-link>
      <router-link to="/services" class="mobile-nav-link" @click="closeMenu">服务项目</router-link>
      <router-link to="/doctors" class="mobile-nav-link" @click="closeMenu">医生团队</router-link>
      <router-link to="/appointment" class="mobile-nav-link mobile-appointment-btn" @click="closeMenu">立即预约</router-link>
      <router-link to="/contact" class="mobile-nav-link" @click="closeMenu">联系我们</router-link>
    </div>

    <!-- 主要内容区 -->
    <main class="app-main">
      <router-view />
    </main>

    <!-- 页脚 -->
    <footer class="app-footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-col">
            <h3>羽铂国际</h3>
            <p>专注提供高质量的医疗健康服务，为您的健康保驾护航。</p>
          </div>
          <div class="footer-col">
            <h4>快速链接</h4>
            <ul>
              <li><router-link to="/">首页</router-link></li>
              <li><router-link to="/about">关于我们</router-link></li>
              <li><router-link to="/services">服务项目</router-link></li>
              <li><router-link to="/doctors">医生团队</router-link></li>
              <li><router-link to="/contact">联系我们</router-link></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>联系我们</h4>
            <p>电话：400-123-4567</p>
            <p>邮箱：contact@yubomedical.com</p>
            <p>地址：上海市浦东新区张江高科技园区</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; {{ new Date().getFullYear() }} 羽铂国际. 保留所有权利.</p>
        </div>
      </div>
    </footer>

    <!-- 客服对话按钮 -->
    <button class="customer-service-btn" @click="openCustomerService">
      <i class="chat-icon">💬</i>
    </button>

    <!-- 客服对话窗口 -->
    <div class="customer-service-window" v-if="isCustomerServiceOpen">
      <div class="chat-header">
        <h3>在线客服</h3>
        <button class="close-btn" @click="closeCustomerService">×</button>
      </div>
      <div class="chat-messages">
        <div class="message bot-message">
          <p>您好，我是羽铂国际的在线客服，请问有什么可以帮助您的？</p>
        </div>
        <div v-for="(msg, index) in chatMessages" :key="index" :class="['message', msg.type === 'user' ? 'user-message' : 'bot-message']">
          <p>{{ msg.content }}</p>
        </div>
      </div>
      <div class="chat-input">
        <input type="text" v-model="userInput" @keyup.enter="sendMessage" placeholder="请输入您的问题..." />
        <button @click="sendMessage">发送</button>
      </div>
    </div>
  </div>
</template>

<script>
import './assets/styles/responsive.css'

export default {
  name: 'App',
  data() {
    return {
      appTitle: import.meta.env.VITE_APP_TITLE || '羽铂国际',
      isMenuOpen: false,
      isCustomerServiceOpen: false,
      userInput: '',
      chatMessages: [],
      windowWidth: window.innerWidth
    }
  },
  mounted() {
    window.addEventListener('resize', this.handleResize)
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize)
  },
  methods: {
    handleResize() {
      this.windowWidth = window.innerWidth
    },
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen
    },
    closeMenu() {
      this.isMenuOpen = false
    },
    openCustomerService() {
      this.isCustomerServiceOpen = true
    },
    closeCustomerService() {
      this.isCustomerServiceOpen = false
    },
    sendMessage() {
      if (this.userInput.trim()) {
        this.chatMessages.push({
          type: 'user',
          content: this.userInput.trim()
        })
        
        // 简单的机器人回复模拟
        setTimeout(() => {
          this.chatMessages.push({
            type: 'bot',
            content: '感谢您的咨询，我们的专业团队会尽快为您提供帮助。如需预约，请点击上方的"立即预约"按钮。'
          })
        }, 500)
        
        this.userInput = ''
      }
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Microsoft YaHei', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #333;
  line-height: 1.6;
  font-size: 16px;
}

/* 确保基础HTML元素响应式 */
h1, h2, h3, h4, h5, h6 {
  line-height: 1.2;
  margin-bottom: 0.5em;
}

/* 确保图片和媒体响应式 */
img, video {
  max-width: 100%;
  height: auto;
}

/* 确保表单元素响应式 */
input, textarea, select {
  font-family: inherit;
  font-size: inherit;
}

/* 确保表格响应式 */
table {
  width: 100%;
  border-collapse: collapse;
}

/* 滚动条样式优化 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* 使用响应式容器类 */

.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

/* 头部导航 */
.app-header {
  background-color: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 0;
}

.logo {
  font-size: 24px;
  font-weight: bold;
}

.logo a {
  color: #1a5276;
  text-decoration: none;
}

.nav-menu {
  display: flex;
  gap: 30px;
}

.nav-link {
  color: #333;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-link:hover {
  color: #3498db;
}

.appointment-btn {
  background-color: #3498db;
  color: white;
  padding: 8px 20px;
  border-radius: 20px;
}

.appointment-btn:hover {
  background-color: #2980b9;
  color: white;
}

.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 30px;
  height: 21px;
  cursor: pointer;
  background: none;
  border: none;
}

.menu-toggle span {
  width: 100%;
  height: 3px;
  background-color: #333;
  transition: all 0.3s ease;
}

/* 移动端菜单 */
.mobile-menu {
  position: fixed;
  top: 70px;
  left: 0;
  width: 100%;
  background-color: white;
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
  z-index: 999;
  padding: 20px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.mobile-nav-link {
  color: #333;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
}

.mobile-appointment-btn {
  background-color: #3498db;
  color: white;
  padding: 8px 20px;
  border-radius: 20px;
  margin-top: 10px;
}

/* 主内容区 */
.app-main {
  flex: 1;
}

/* 页脚 */
.app-footer {
  background-color: #1a5276;
  color: white;
  padding: 40px 0;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
}

.footer-col h3, .footer-col h4 {
  margin-bottom: 15px;
}

.footer-col ul {
  list-style: none;
}

.footer-col ul li {
  margin-bottom: 10px;
}

.footer-col a {
  color: #aed6f1;
  text-decoration: none;
  transition: color 0.3s;
}

.footer-col a:hover {
  color: white;
}

.footer-bottom {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

/* 客服对话按钮 */
.customer-service-btn {
  position: fixed;
  right: 30px;
  bottom: 30px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: #3498db;
  color: white;
  border: none;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s;
  z-index: 998;
}

.customer-service-btn:hover {
  transform: scale(1.1);
}

/* 客服对话窗口 */
.customer-service-window {
  position: fixed;
  right: 30px;
  bottom: 100px;
  width: 350px;
  max-height: 500px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  z-index: 999;
}

.chat-header {
  background-color: #3498db;
  color: white;
  padding: 15px;
  border-radius: 10px 10px 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chat-header h3 {
  margin: 0;
  font-size: 18px;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chat-messages {
  flex: 1;
  padding: 15px;
  overflow-y: auto;
  max-height: 350px;
}

.message {
  margin-bottom: 15px;
  padding: 10px 15px;
  border-radius: 18px;
  max-width: 80%;
}

.bot-message {
  background-color: #f1f1f1;
  align-self: flex-start;
  margin-right: auto;
}

.user-message {
  background-color: #3498db;
  color: white;
  align-self: flex-end;
  margin-left: auto;
}

.chat-input {
  padding: 15px;
  border-top: 1px solid #eee;
  display: flex;
  gap: 10px;
}

.chat-input input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 20px;
  outline: none;
}

.chat-input button {
  padding: 10px 20px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}

.chat-input button:hover {
  background-color: #2980b9;
}

/* 响应式设计优化 */
/* 小屏幕手机 */
@media (max-width: 375px) {
  .nav-menu {
    display: none;
  }
  
  .menu-toggle {
    display: flex;
  }
  
  .customer-service-window {
    width: 95%;
    right: 2.5%;
    left: 2.5%;
    bottom: 80px;
    max-height: 400px;
  }
  
  .customer-service-btn {
    right: 20px;
    bottom: 20px;
    width: 50px;
    height: 50px;
    font-size: 20px;
  }
  
  .logo {
    font-size: 20px;
  }
  
  .header-content {
    padding: 10px 0;
  }
}

/* 中等屏幕手机 */
@media (min-width: 376px) and (max-width: 768px) {
  .nav-menu {
    display: none;
  }
  
  .menu-toggle {
    display: flex;
  }
  
  .customer-service-window {
    width: 90%;
    right: 5%;
    left: 5%;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}

/* 平板设备 */
@media (min-width: 769px) and (max-width: 992px) {
  .nav-menu {
    gap: 20px;
  }
  
  .nav-link {
    font-size: 15px;
  }
  
  .footer-content {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 大屏幕设备 */
@media (min-width: 993px) and (max-width: 1200px) {
  .container {
    max-width: 960px;
  }
}

/* 超大屏幕设备 */
@media (min-width: 1201px) {
  .container {
    max-width: 1140px;
  }
}

/* 优化触摸设备体验 */
@media (hover: none) and (pointer: coarse) {
  .nav-link:hover {
    color: inherit;
  }
  
  .customer-service-btn:hover {
    transform: none;
  }
  
  .btn-primary:hover,
  .btn-secondary:hover {
    background-color: inherit;
    color: inherit;
  }
}
</style>
