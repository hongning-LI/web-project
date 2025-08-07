import { makeAutoObservable } from 'mobx';

export interface User {
  id: number;
  name: string;
  role: string;
  email: string;
}

class UserStore {
  userList: User[] = [];
  
  constructor() {
    makeAutoObservable(this);
  }
  
  setUserList(users: User[]) {
    this.userList = users;
  }
  
  // 模拟获取用户列表
  fetchUserList() {
    // 这里可以替换为实际的API调用
    const mockUsers: User[] = [
      { id: 1, name: '张三', role: '管理员', email: 'zhangsan@example.com' },
      { id: 2, name: '李四', role: '编辑', email: 'lisi@example.com' },
      { id: 3, name: '王五', role: '用户', email: 'wangwu@example.com' },
    ];
    
    this.setUserList(mockUsers);
  }
}

export default new UserStore();