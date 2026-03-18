import { configureStore, combineReducers } from '@reduxjs/toolkit'
import { persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { userReducer } from './user/userSlice'
import { quizReducer } from './quiz/quizSlice'
import { questionReducer } from './question/questionSlice'

const rootPersistConfig = {
  key: 'root',
  storage,
  whitelist: ['user'], // only persist user state (auth)
}

const rootReducer = combineReducers({
  user: userReducer,
  quiz: quizReducer,
  question: questionReducer,
})

const persistedReducer = persistReducer(rootPersistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
  devTools: import.meta.env.MODE !== 'production',
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
