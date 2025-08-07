import React, { useEffect } from "react";
import { Table, Button, Space, Tag } from "antd";
import { observer } from "mobx-react-lite";
import { useStore } from "../../store/root.tsx";
import type { Role } from "../../store/roleStore";

const Roles = () => {
  const { roleStore } = useStore();
  const { date } = roleStore;
  useEffect(() => {
    roleStore.fetchRoleList();
  }, [roleStore]);

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "角色名称",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "权限",
      dataIndex: "permissions",
      key: "permissions",
      render: (permissions: string[]) => (
        <>
          {permissions.map((permission: string) => (
            <Tag color="blue" key={permission}>
              {permission}
            </Tag>
          ))}
        </>
      ),
    },
    {
      title: "操作",
      key: "action",
      render: (_: any, record: Role) => (
        <Space size="middle">
          <Button type="link">编辑</Button>
          <Button type="link" danger>删除</Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <h1>角色管理</h1>
      <p>{date instanceof Date ? date.toLocaleString() : date}</p>
      <Button type="primary" style={{ marginBottom: 16 }}>
        添加角色
      </Button>
      <Table 
        columns={columns} 
        dataSource={roleStore.roleList} 
        rowKey="id" 
      />
    </div>
  );
};

export default observer(Roles);