import App from './App.vue';
import './global.css';

$(async () => {
  // roll UI 不依赖 MVU stat_data,直接挂载即可。它本身会写入 stat_data。
  createApp(App).use(createPinia()).mount('#app');
});