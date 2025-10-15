import React, { useEffect, useState } from "react";
import { Button, message, Popconfirm, Select, Space, Table } from "antd";
import AddEditGroup from "./components/addEditGroup";
import { DeleteGroupListApi, GetGroupListApi } from "./common/services";

const Group = () => {
  // 定义表格数据
  const [dataSource, setDataSource] = useState([]);
  const [title, setTitle] = useState<string>("创建分组");
  const [isGroupVisible, setIsGroupVisible] = useState<boolean>(false);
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
      name: "新建分组",
    },
  ];

  const columns = [
    {
      title: "名称",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "所属赛事",
      dataIndex: "leagueName",
      key: "leagueName",
    },
    // {
    //   title: "分组日期",
    //   dataIndex: "date",
    //   key: "date",
    // },
    {
      title: "是否焦点组",
      dataIndex: "isFocus",
      key: "isFocus",
      render: (gender) => (gender === 1 ? "是" : gender === 0 ? "否" : ""),
    },
    {
      title: "击打顺序",
      dataIndex: "order",
      key: "order",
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

  // 获取分组数据
  useEffect(() => {
    handleGetGroupList(pagination.current, pagination.pageSize);
  }, []);

  // 获取分组数据
  const handleGetGroupList = async (pageNum:number,pageSize:number) => {
    try {
      setLoading(true);
      const { data } = await GetGroupListApi({
        pageNum,// 当前页码，从1开始 
        pageSize, // 每页显示记录数
      });
      setDataSource(data.list);
      setPagination({
        current: data.pageNum,
        pageSize: data.pageSize,
        total:data.total
      })
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

    // 分页
    const handleTableChange = (pagination:any) => {
      handleGetGroupList(pagination.current, pagination.pageSize);
      setPagination(pagination);
    };

  // 新建分组
  const handleCreatGroup = () => {
    setTitle("创建分组");
    setCurrentId(NaN)
    setIsGroupVisible(true);
  };

  // 修改弹窗状态
  const handleUpdateVisible = (value: boolean, type: string) => {
    setIsGroupVisible(value);
    handleGetGroupList(pagination.current, pagination.pageSize);
  };

  // 編輯
  const handleEdit=(id:number)=>{
    setTitle("编辑分组");
    setCurrentId(id)
    setIsGroupVisible(true);
  }

  // 刪除
  const handleDelate=async(id:number)=>{
    // console.log(selectedRowKeys,'---')
    try{
       await DeleteGroupListApi([id])
       message.success('删除成功')
       handleGetGroupList(pagination.current, pagination.pageSize);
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
          <Button onClick={handleCreatGroup} type="primary" key={index}>
            {item.name}
          </Button>
        ))}
        {/* <Select
          style={{ width: 300 }}
          showSearch
          placeholder="分组名称"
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

      <AddEditGroup
        isGroupVisible={isGroupVisible}
        id={currentId}
        title={title}
        handleUpdateVisible={handleUpdateVisible}
      />
    </>
  );
};

export default Group;
