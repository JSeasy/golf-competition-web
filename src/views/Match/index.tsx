import React, { useEffect, useState } from "react";
import { Button, message, Popconfirm, Select, Space, Table } from "antd";
import AddEditMatch from "./components/addEditMatch";
import { DeleteMatchListApi, GetMatchListApi } from "./common/services";

const Match = () => {
  // 定义表格数据
  const [dataSource, setDataSource] = useState([]);
  const [title, setTitle] = useState<string>("创建赛事");
  const [isMatchVisible, setIsMatchVisible] = useState<boolean>(false);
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
      name: "新建赛事",
    },
  ];

  const columns = [
    {
      title: "名称",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "地点",
      dataIndex: "location",
      key: "location",
    },
    {
      title: "开始日期",
      dataIndex: "startDate",
      key: "startDate",
    },
    {
      title: "结束日期",
      dataIndex: "endDate",
      key: "endDate",
    },
    {
      title: "报名截止日期",
      dataIndex: "regDeadline",
      key: "regDeadline",
    },
    {
      title: "比赛类型",
      key: "typeName",
      dataIndex: "typeName",
    },
    {
      title: "比赛状态",
      key: "leagueType",
      dataIndex: "leagueType",
      render: (status: number) =>{
        return(status === 1
          ? "未开始"
          : status === 2
          ? "进行中"
          : status === 3
          ? "直播中"
          : status === 4
          ? "已结束"
          : "")
      }

    },
    // {
    //   title: "主办方",
    //   key: "organizer",
    //   dataIndex: "organizer",
    // },
    // {
    //   title: "赞助商",
    //   key: "sponsor",
    //   dataIndex: "sponsor",
    // },
    {
      title: "比赛轮次",
      key: "round",
      dataIndex: "round",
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

  // 获取赛事数据
  useEffect(() => {
    handleGetMatchList(pagination.current, pagination.pageSize);
  }, []);

  // 获取赛事数据
  const handleGetMatchList = async (pageNum:number,pageSize:number) => {
    try {
      setLoading(true);
      const { data } = await GetMatchListApi({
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
      handleGetMatchList(pagination.current, pagination.pageSize);
      setPagination(pagination);
    };

  // 新建赛事
  const handleCreatMatch = () => {
    setTitle("创建赛事");
    setCurrentId(NaN)
    setIsMatchVisible(true);
  };

  // 修改弹窗状态
  const handleUpdateVisible = (value: boolean, type: string) => {
    setIsMatchVisible(value);
    handleGetMatchList(pagination.current, pagination.pageSize);
  };

  // 編輯
  const handleEdit=(id:number)=>{
    setTitle("编辑赛事");
    setCurrentId(id)
    setIsMatchVisible(true);
  }

  // 刪除
  const handleDelate=async(id:number)=>{
    // console.log(selectedRowKeys,'---')
    try{
       await DeleteMatchListApi([id])
       message.success('删除成功')
       handleGetMatchList(pagination.current, pagination.pageSize);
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
          <Button onClick={handleCreatMatch} type="primary" key={index}>
            {item.name}
          </Button>
        ))}
        {/* <Select
          style={{ width: 300 }}
          showSearch
          placeholder="赛事名称"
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

      <AddEditMatch
        isMatchVisible={isMatchVisible}
        id={currentId}
        title={title}
        handleUpdateVisible={handleUpdateVisible}
      />
    </>
  );
};

export default Match;
