import { makeAutoObservable } from 'mobx';

export interface Role {
  id: number;
  name: string;
  permissions: string[];
}

class RoleStore {
  roleList: Role[] = [];
  date: Date = new Date();
  
  constructor() {
    makeAutoObservable(this);
  }
  
  setRoleList(roles: Role[]) {
    this.roleList = roles;
  }
  
  // 模拟获取角色列表
  fetchRoleList() {
    // 这里可以替换为实际的API调用
    const mockRoles: Role[] = [
      { id: 1, name: '管理员', permissions: ['all'] },
      { id: 2, name: '编辑', permissions: ['edit', 'view'] },
      { id: 3, name: '用户', permissions: ['view'] },
    ];
    
    this.setRoleList(mockRoles);
  }
}

export default new RoleStore();