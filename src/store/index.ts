import { configureStore ,combineReducers} from '@reduxjs/toolkit'
import { persistReducer, persistStore } from 'redux-persist';
import storage from 'redux-persist/lib/storage'

import BreadcrumbReducer from './breadcrumb'
import MenuReducer from './menu'
import testReducer from './test'
import userReducer from './user'
import matchReducer from './match'

// 组合所有 reducers 成为一个根 reducer
const rootReducer = combineReducers({
  test: testReducer,
  user: userReducer,
  menu: MenuReducer,
  breadcrumb: BreadcrumbReducer,
  match:matchReducer
});

// 配置 persist
const persistConfig = {
  key: 'root',
  storage,
} 

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer
})

// 创建 persistor
export const persistor = persistStore(store);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch

export default store
