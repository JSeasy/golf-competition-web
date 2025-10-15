import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import App from './App.tsx'
import './index.css'
import store, { persistor } from './store';
import { persistStore } from 'redux-persist/es/persistStore';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    
    <Provider store={store}>
      <PersistGate persistor={persistor}></PersistGate>
    <App />
    </Provider>
  </React.StrictMode>,
)
