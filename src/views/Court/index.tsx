import React, { useEffect, useState } from "react";
import { Button, message, Popconfirm, Select, Space, Table } from "antd";
import AddEditCourt from "./components/addEditCourt";
import { DeleteCourtListApi, GetCourtListApi } from "./common/services";

const Court = () => {
  // 定义表格数据
  const [dataSource, setDataSource] = useState([]);
  const [title, setTitle] = useState<string>("创建球场");
  const [isCourtVisible, setIsCourtVisible] = useState<boolean>(false);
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
      name: "新建球场",
    },
  ];

  const columns = [
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name',
    },
    // {
    //   title: '地址',
    //   dataIndex: 'address',
    //   key: 'address',
    // },
    {
      title: '总标准杆数',
      dataIndex: 'par',
      key: 'par',
    },
    {
      title: '球场长度',
      dataIndex: 'length',
      key: 'length',
    },
    {
      title:"所属赛事",
      key:"leagueName",
      dataIndex: "leagueName",
    },
    {
      title:"图片宽度",
      key:"imageWidth",
      dataIndex: "imageWidth",
    },
    {
      title:"图片高度",
      key:"imageHeight",
      dataIndex: "imageHeight",
    },
    {
      title:"缓存大小",
      key:"cacheSize",
      dataIndex: "cacheSize",
    },
    // {
    //   title: '类型',
    //   key: 'type',
    //   dataIndex: 'type',
    // },
    // {
    //   title: '坡度等级',
    //   dataIndex: 'slope',
    //   key: 'slope',
    // },
    {
      title: '备注',
      key: 'remark',
      dataIndex: 'remark',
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

  // 获取球场数据
  useEffect(() => {
    handleGetCourtList(pagination.current, pagination.pageSize);
  }, []);

  // 获取球场数据
  const handleGetCourtList = async (pageNum:number,pageSize:number) => {
    try {
      setLoading(true);
      const { data } = await GetCourtListApi({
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
      handleGetCourtList(pagination.current, pagination.pageSize);
      setPagination(pagination);
    };

  // 新建球场
  const handleCreatCourt = () => {
    setTitle("创建球场");
    setCurrentId(NaN)
    setIsCourtVisible(true);
  };

  // 修改弹窗状态
  const handleUpdateVisible = (value: boolean, type: string) => {
    setIsCourtVisible(value);
    handleGetCourtList(pagination.current, pagination.pageSize);
  };

  // 編輯
  const handleEdit=(id:number)=>{
    setTitle("编辑球场");
    setCurrentId(id)
    setIsCourtVisible(true);
  }

  // 刪除
  const handleDelate=async(id:number)=>{
    // console.log(selectedRowKeys,'---')
    try{
       await DeleteCourtListApi([id])
       message.success('删除成功')
       handleGetCourtList(pagination.current, pagination.pageSize);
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
        title={title}
        handleUpdateVisible={handleUpdateVisible}
      />
    </>
  );
};

export default Court;
