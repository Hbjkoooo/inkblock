import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// 样式加载顺序很重要:
// 1. tokens.css — 设计 token 变量(全局)
// 2. app.css — 应用 UI(顶栏、按钮等)+ tailwind
// 3. templates.css — 4 套模板,只在 .tpl-doc 容器内生效
import './styles/tokens.css';
import './styles/app.css';
import './styles/templates.css';
import './styles/editor.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
