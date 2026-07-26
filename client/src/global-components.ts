import { type App } from 'vue';

import SvgIcon from './components/atoms/SvgIcon/SvgIcon.vue';
import Expand from './components/atoms/Expand/Expand.vue';

export default function registerGlobalComponents(app: App) {
  app.component('SvgIcon', SvgIcon);
  app.component('Expand', Expand);
}