import { type DefineComponent } from 'vue';

import SvgIcon from './components/atoms/SvgIcon/SvgIcon.vue';
import Expand from './components/atoms/Expand/Expand.vue';

declare module 'vue' {
  export interface GlobalComponents {
    SvgIcon: typeof SvgIcon;
    Expand: typeof Expand;
  }
}