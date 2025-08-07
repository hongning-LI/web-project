import React, { useEffect } from "react";
import { Table, Button, Space } from "antd";
import { observer } from "mobx-react-lite";
import { useStore } from "../../store/root.tsx";
import type { User } from "../../store/userStore";

const UserPage = () => {
  const { userStore } = useStore();
  
  useEffect(() => {
    userStore.fetchUserList();
  }, [userStore]);

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "姓名",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "角色",
      dataIndex: "role",
      key: "role",
    },
    {
      title: "邮箱",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "操作",
      key: "action",
      render: (_: any, record: User) => (
        <Space size="middle">
          <Button type="link">编辑</Button>
          <Button type="link" danger>删除</Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <h1>用户管理</h1>
      <Button type="primary" style={{ marginBottom: 16 }}>
        添加用户
      </Button>
      <Table 
        columns={columns} 
        dataSource={userStore.userList} 
        rowKey="id" 
      />
    </div>
  );
};

export default observer(UserPage);