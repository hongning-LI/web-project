import React, { createContext, useContext } from 'react';
import userStore from './userStore';
import roleStore from './roleStore';

// 创建根store，包含所有子store
class RootStore {
  userStore: typeof userStore;
  roleStore: typeof roleStore;

  constructor() {
    this.userStore = userStore;
    this.roleStore = roleStore;
  }
}

// 创建一个根store实例
const rootStore = new RootStore();

// 创建React Context
const StoreContext = createContext<RootStore | null>(null);

// 创建Provider组件
export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <StoreContext.Provider value={rootStore}>
      {children}
    </StoreContext.Provider>
  );
};

// 创建自定义Hook，用于在组件中获取store
export const useStore = () => {
  const context = useContext(StoreContext);
  if (context === null) {
    throw new Error('useStore必须在StoreProvider内部使用');
  }
  return context;
};

// 导出根store实例，可以直接使用
export default rootStore;