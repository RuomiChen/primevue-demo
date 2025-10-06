import Aura from '@primeuix/themes/aura';
import PrimeVue from 'primevue/config';
import { createApp } from 'vue';
import App from './App.vue';
import './index.css';
import { router } from './router';
createApp(App).use(router).use(PrimeVue, {
    theme: {
        preset: Aura
    }
}).mount('#root');
