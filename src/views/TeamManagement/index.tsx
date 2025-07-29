import React, { useEffect, useState } from "react";
import { Button, message, Popconfirm, Select, Space, Table } from "antd";
import AddEditCourt from "./components/addEditTeamManagement";
import { GetCourtListApi, DeleteCourtTeamManagementApi } from "./common/services";

const TeamManagement = () => {
  // 定义表格数据
  const [dataSource, setDataSource] = useState([]);
  const [title, setTitle] = useState<string>("创建球场");
  const [isCourtVisible, setIsCourtVisible] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [currentId, setCurrentId] = useState<number>(NaN)
  const [editData, setEditData] = useState<object>({})
  
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [loading, setLoading] = useState(false);

  const buttonList = [
    {
      type: "create",
      name: "新建团队",
    },
  ];

  const columns = [
    {
      title: '队伍名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '英文名称',
      dataIndex: 'enName',
      key: 'enName',
    },
    {
      title: '队伍编号',
      dataIndex: 'code',
      key: 'code',
    },
    {
      title:"队伍人数",
      key:"memberCount",
      dataIndex: "memberCount",
    },
    {
      title: '领队姓名',
      key: 'leaderName',
      dataIndex: 'leaderName',
    },
    {
      title: '队伍简介',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '积分',
      key: 'points',
      dataIndex: 'points',
    },
    {
      title: '赛季排名',
      key: 'leagueRank',
      dataIndex: 'leagueRank',
    },
    {
      title: "操作",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <a onClick={() => handleEdit(record)}>编辑</a>
          {/* <a onClick={() => handleEdit(record)}>添加队员</a> */}
          {/* <a onClick={() => handleDelate(record)}>删除</a> */}
          <Popconfirm title="警告" description="是否删除？" onConfirm={() => handleDelate(record.id)}>
            {/* <Button danger>删除</Button> */}
            <a type="primary">删除</a>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // 获取球场数据
  useEffect(() => {
    handleGetTeamManagementList(pagination.current, pagination.pageSize);
  }, []);

  // 获取球场数据
  const handleGetTeamManagementList = async (pageNum:number,pageSize:number) => {
    try {
      setLoading(true);
      const { data } = await GetCourtListApi({
        pageNum,// 当前页码，从1开始 
        pageSize, // 每页显示记录数
      });
      setDataSource(data && data.list || []);
      setPagination({
        current: data && data.pageNum || 1,
        pageSize: data && data.pageSize || 10,
        total: data && data.total || 0
      })
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

    // 分页
    const handleTableChange = (pagination:any) => {
      handleGetTeamManagementList(pagination.current, pagination.pageSize);
      setPagination(pagination);
    };

  // 新建团队
  const handleCreatCourt = () => {
    setTitle("创建团队");
    setCurrentId(NaN)
    setIsCourtVisible(true);
  };

  // 修改弹窗状态
  const handleUpdateVisible = (value: boolean, type: string) => {
    setIsCourtVisible(value);
    handleGetTeamManagementList(pagination.current, pagination.pageSize);
  };

  // 編輯
  const handleEdit=(item: any)=>{
    setTitle("编辑团队");
    setCurrentId(item.id)
    setEditData(item)
    // console.log("item", item)
    setIsCourtVisible(true);
  }

  // 刪除
  const handleDelate=async(id:number)=>{
    // console.log(selectedRowKeys,'---')
    try{
       await DeleteCourtTeamManagementApi([id])
       message.success('删除成功')
       handleGetTeamManagementList(pagination.current, pagination.pageSize);
    }catch(error){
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
          <Button onClick={handleCreatCourt} type="primary" key={index}>
            {item.name}
          </Button>
        ))}
        {/* <Select
          style={{ width: 300 }}
          showSearch
          placeholder="球场名称"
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

      <AddEditCourt
        isCourtVisible={isCourtVisible}
        id={currentId}
        editData={editData}
        title={title}
        handleUpdateVisible={handleUpdateVisible}
      />
    </>
  );
};

export default TeamManagement;
