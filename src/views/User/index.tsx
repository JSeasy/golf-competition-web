import React, { useEffect, useState } from "react";
import { Button, message, Popconfirm, Select, Space, Table } from "antd";
import AddEditUser from "./components/addEditUser";
import { DeleteUserListApi, GetUserListApi, GetRelieveLockApi } from "./common/services";
import { encryptAES, decryptAES } from '../../utils/aes';
const User = () => {
  // 定义表格数据
  const [dataSource, setDataSource] = useState([]);
  const [title, setTitle] = useState<string>("创建用户");
  const [isUserVisible, setIsUserVisible] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [currentId, setCurrentId] = useState<number>(NaN)
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [loading, setLoading] = useState(false);

  const buttonList = [
    {
      type: "create",
      name: "新建用户",
    },
  ];
  const roleMapping = {
    16626298: '管理员',
    62651595: '后台管理员',
    65865298: "球员录入管理员",
    26263443: "标准录入人员(球童)",
    26262304: "简易录入人员(球童)",
    26267843: "果岭录入人员(球童)",
    264135913:"简易版逐杆录入(球童)",
    64134621: "球洞录入人员",
  };
 
  const columns = [
    {
      title: "名称",
      dataIndex: "userName",
      key: "userName",
    },
    {
      title: "密码",
      dataIndex: "password",
      key: "password",
    },
    {
      title: "所属赛事",
      dataIndex: "leagueName",
      key: "leagueName",
    },

    {
      title: "所属组别",
      dataIndex: "groupName",
      key: "groupName",
    },
    // {
    //   title: "关联洞号",
    //   dataIndex: "holeNum",
    //   key: "holeNum",
    // },
    {
      title: "角色",
      dataIndex: "role",
      key: "role",
      render: (role) => roleMapping[role] || ''
    },
    {
      title: "备注",
      key: "remark",
      dataIndex: "remark",
    },
    {
      title: "操作",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <a onClick={() => handleEdit(record.id)}>编辑</a>
          {/* <a onClick={() => handleDelate(record)}>删除</a> */}
          <Popconfirm title="警告" description="是否删除？" onConfirm={() => handleDelate(record.id)}>
            {/* <Button danger>删除</Button> */}
            <a type="primary">删除</a>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // 获取用户数据
  useEffect(() => {
    handleGetUserList(pagination.current, pagination.pageSize);
  }, []);

  // 获取用户数据
  const handleGetUserList = async (pageNum: number, pageSize: number) => {
    try {
      setLoading(true);
      const { data } = await GetUserListApi({
        pageNum,// 当前页码，从1开始 
        pageSize, // 每页显示记录数
      });
      const decryptedList: any = [];

      for (const item of data.list) {
        const decryptedUserName = await decryptAES(item.userName);
        decryptedList.push({ ...item, userName: decryptedUserName });
      }
      setDataSource(decryptedList);
      setPagination({
        current: data.pageNum,
        pageSize: data.pageSize,
        total: data.total
      })
      setLoading(false);
    } catch (error) {
      console.log(error, '999');
    }
  };

  // 分页
  const handleTableChange = (pagination: any) => {
    handleGetUserList(pagination.current, pagination.pageSize);
    setPagination(pagination);
  };

  // 新建用户
  const handleCreatUser = () => {
    setTitle("创建用户");
    setCurrentId(NaN)
    setIsUserVisible(true);
  };

  const relieveLock = async () => {
    try {
      const { data } = await GetRelieveLockApi()
      message.success(data)
    } catch (error) {
      console.log(error);
    }
  }

  // 修改弹窗状态
  const handleUpdateVisible = (value: boolean, type: string) => {
    setIsUserVisible(value);
    handleGetUserList(pagination.current, pagination.pageSize);
  };

  // 編輯
  const handleEdit = (id: number) => {
    setTitle("编辑用户");
    setCurrentId(id)
    setIsUserVisible(true);
  }

  // 刪除
  const handleDelate = async (id: number) => {
    // console.log(selectedRowKeys,'---')
    try {
      await DeleteUserListApi([id])
      message.success('删除成功')
      handleGetUserList(pagination.current, pagination.pageSize);
    } catch (error) {
      console.log(error)
    }

  }




  const onSelectChange = (selectedRowKeys: string[]) => {
    setSelectedRowKeys(selectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  return (
    <>
      <Space>
        {buttonList.map((item, index) => (
          <Button onClick={handleCreatUser} type="primary" key={index}>
            {item.name}
          </Button>
        ))}
        <Button onClick={relieveLock} type="primary" >
          解除锁定
        </Button>
        {/* <Select
          style={{ width: 300 }}
          showSearch
          placeholder="用户名称"
          optionFilterProp="children"
          onChange={() => {}}
          options={[
            { value: "jack", label: "Jack" },
            { value: "lucy", label: "Lucy" },
            { value: "Yiminghe", label: "yiminghe" },
            { value: "disabled", label: "Disabled", disabled: true },
          ]}
        /> */}
      </Space>

      <Table
        columns={columns}
        dataSource={dataSource}
        rowSelection={rowSelection}
        rowKey={(record) => record.id}
        pagination={pagination}
        loading={loading}
        onChange={handleTableChange}
      />

      <AddEditUser
        isUserVisible={isUserVisible}
        id={currentId}
        title={title}
        handleUpdateVisible={handleUpdateVisible}
      />
    </>
  );
};

export default User;
