import { type AxioVitalAPI } from '../../preload/index';

declare global {
  interface Window {
    axiovital: AxioVitalAPI;
  }
}
