import { Button, Form, Input, Modal, Select, Space, Table, TableProps } from "antd"
import { useState } from 'react';
import AddEditMatch from "./components/addEditMatch";

const Match=()=>{
  // 定义表格数据
  const [dataSource,setDataSource]=useState([])
  const [title,setTitle]=useState<string>('创建赛事')
  const [isMatchVisible, setIsMatchVisible] = useState<boolean>(false)
  

  const buttonList=[
    {
      type: 'create',
      name: '新建赛事'
    }
  ]

  interface DataType {
    key: string;
    name: string;
    age: number;
    address: string;
    tags: string[];
  }
  
  const columns: TableProps<DataType>['columns'] = [
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <a>{text}</a>,
    },
   
    {
      title: '地点',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: '开始日期',
      dataIndex: 'startTime',
      key: 'startTime',
    },
    {
      title: '结束日期',
      dataIndex: 'endTime',
      key: 'endTime',
    },
    {
      title: '截止日期',
      dataIndex: 'expirationTime',
      key: 'expirationTime',
    },
    {
      title: '比赛类型',
      key: 'type',
      dataIndex: 'type',
    },
    {
      title: '主办方',
      key: 'sponsor',
      dataIndex: 'sponsor',
    },
    {
      title: '赞助商',
      key: 'support',
      dataIndex: 'support',
    },
    {
      title: '备注',
      key: 'remarks',
      dataIndex: 'remarks',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <a>编辑 {record.name}</a>
          <a>删除</a>
        </Space>
      ),
    },
  ];

  // 新建赛事
  const handleCreatMatch=()=>{
    setTitle("创建赛事")
    setIsMatchVisible(true)
  }



  // 查询
  const handleSearch=()=>{

  }

  // 修改弹窗状态
  const handleUpdateVisible=(value:boolean,type:string)=>{
    setIsMatchVisible(value)
  }



  
  return(
    <>
          <Space>
        {buttonList.map((item, index) => (
          <Button onClick={handleCreatMatch} type="primary" key={index}>
            {item.name}
          </Button>
        ))}

        <Select
          style={{ width: 300 }}
          showSearch
          placeholder="赛事名称"
          optionFilterProp="children"
          onChange={handleSearch}
          options={[
            { value: 'jack', label: 'Jack' },
            { value: 'lucy', label: 'Lucy' },
            { value: 'Yiminghe', label: 'yiminghe' },
            { value: 'disabled', label: 'Disabled', disabled: true },
          ]}
          >
        </Select>
      </Space>

    <Table columns={columns} dataSource={dataSource} />

    <AddEditMatch isMatchVisible={isMatchVisible} title={title}  handleUpdateVisible={handleUpdateVisible}/>
    </>
  )
}
export default Match