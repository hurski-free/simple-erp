import { createApp } from 'vue';
import './style.scss';

import App from './App.vue';

import registerGlobalComponents from './global-components';
import prepareStore from './stores';
import { setupAxios } from './api/axios';
import bootAuth from './boot/auth';
import setupRouterGuard from './router/router.guard';

import router from './router/index';
import i18n from './i18n';

const app = createApp(App)
registerGlobalComponents(app)

async function bootstrap() {
  prepareStore(app)
  setupAxios()
  setupRouterGuard();

  await bootAuth();

  app.use(router)

  // mount app after all is ready
  app
    .use(i18n)
    .mount('#app');
}

bootstrap();