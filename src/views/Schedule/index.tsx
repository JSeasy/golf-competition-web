import { useEffect, useState } from "react";
import { Button, message, Popconfirm, Select, Space, Table } from "antd";
import AddEditSchedule from "./components/addEditSchedule";
import { DeleteScheduleListApi, GetScheduleListApi, GetLockScheduleApi } from "./common/services";
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';


const Schedule = () => {
  // 定义表格数据
  const [dataSource, setDataSource] = useState([]);
  const [title, setTitle] = useState<string>("创建赛程");
  const [isScheduleVisible, setIsScheduleVisible] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [currentId, setCurrentId] = useState<any>(NaN)
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [loading, setLoading] = useState(false);

  const buttonList = [
    {
      type: "create",
      name: "新建赛程",
    },
  ];

  const columns = [
    {
      title: '赛程名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '所属赛事',
      key: 'leagueName',
      dataIndex: 'leagueName',
    },
    {
      title: '球场',
      key: 'courseName',
      dataIndex: 'courseName',
    },
    // {
    //   title: '地点',
    //   dataIndex: 'address',
    //   key: 'address',
    // },
    // {
    //   title: '比赛轮次',
    //   dataIndex: 'round',
    //   key: 'round',
    // },
    // {
    //   title: '赛程时间',
    //   dataIndex: 'date',
    //   key: 'date',
    // },
    {
      title: '开始时间',
      dataIndex: 'startTime',
      key: 'startTime',
    },
    // {
    //   title: '结束时间',
    //   dataIndex: 'endTime',
    //   key: 'endTime',
    // },

    // {
    //   title: '赛程状态',
    //   key: 'status',
    //   dataIndex: 'status',
    // },
    {
      title: '备注',
      key: 'remark',
      dataIndex: 'remark',
    },
    {
      title: "操作",
      key: "action",
      render: (_: any, record: any) => (
        <Space size="middle">
          <Link to={`/sort/${record.id}`}>编辑人员出场顺序</Link>
          <Link to={`/hole/${record.id}/${record.leagueId}/${record.courseId}`}>进入球洞管理</Link>
          <a onClick={() => handleEdit(record.id)}>编辑</a>
          <Popconfirm title="警告" description="是否删除？" onConfirm={() => handleDelate(record.id)}>
            <a type="primary">删除</a>
          </Popconfirm>
          {
            record.isLock === 1 ? <a onClick={() => handleIsLocking(record.id, 0)}>锁定</a> : <a onClick={() => handleIsLocking(record.id, 1)}>解除锁定</a>
          }
          <a onClick={() => {
            navigate('/mobilePhone', {
              state: { leagueId: record.leagueId, scheduleId: record.id },
            });
          }}>注册</a>

        </Space>
      ),
    },
  ];

  // 获取赛程数据
  useEffect(() => {
    handleGetScheduleList(pagination.current, pagination.pageSize);
  }, []);

  // 获取赛程数据
  const handleGetScheduleList = async (pageNum: number, pageSize: number) => {
    try {
      setLoading(true);
      const { data } = await GetScheduleListApi({
        pageNum: pageNum,// 当前页码，从1开始 
        pageSize: pageSize, // 每页显示记录数
      });
      setDataSource(data.list);
      setPagination({
        current: data.pageNum,
        pageSize: data.pageSize,
        total: data.total
      })
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  // 分页
  const handleTableChange = (pagination: any) => {
    handleGetScheduleList(pagination.current, pagination.pageSize);
    setPagination(pagination);
  };

  // 新建赛程
  const handleCreatSchedule = () => {
    setTitle("创建赛程");
    setCurrentId(NaN)
    setIsScheduleVisible(true);
  };

  // 修改弹窗状态
  const handleUpdateVisible = (value: boolean, type: string) => {
    setIsScheduleVisible(value);
    handleGetScheduleList(pagination.current, pagination.pageSize);
  };

  // 編輯
  const handleEdit = (id: number) => {
    setTitle("编辑赛程");
    setCurrentId(id)
    setIsScheduleVisible(true);
  }

  // 刪除
  const handleDelate = async (id: number) => {
    // console.log(selectedRowKeys,'---')
    try {
      await DeleteScheduleListApi([id])
      message.success('删除成功')
      handleGetScheduleList(pagination.current, pagination.pageSize);
    } catch (error) {
      console.log(error)
    }

  }




  const onSelectChange = (selectedRowKeys: string[]) => {
    setSelectedRowKeys(selectedRowKeys);
  };

  const rowSelection: any = {
    selectedRowKeys,
    onChange: onSelectChange,
  };



  const handleIsLocking = async (id: number, isLock: number) => {
    const { status } = await GetLockScheduleApi({ id, isLock })
    if (status === 200) {
      isLock === 0 ? message.success('锁定成功') : message.success('解锁成功')
      handleGetScheduleList(pagination.current, pagination.pageSize);
    }
  }

  return (
    <>
      <Space>
        {buttonList.map((item, index) => (
          <Button onClick={handleCreatSchedule} type="primary" key={index}>
            {item.name}
          </Button>
        ))}
        {/* <Select
          style={{ width: 300 }}
          showSearch
          placeholder="赛程名称"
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

      <AddEditSchedule
        isScheduleVisible={isScheduleVisible}
        id={currentId}
        title={title}
        handleUpdateVisible={handleUpdateVisible}
      />
    </>
  );
};

export default Schedule;