import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ConfigProvider } from 'antd';
import ruRU from 'antd/lib/locale/ru_RU';
import Main from './main';
import theme from '@styles/theme';
import '@styles/main.scss';
import 'virtual:uno.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider locale={ruRU} theme={theme}>
      <Main />
    </ConfigProvider>
  </StrictMode>
);
