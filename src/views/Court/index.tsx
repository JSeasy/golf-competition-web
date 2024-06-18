import { Button, Form, Input, Modal, Select, Space, Table, TableProps } from "antd"
import { useState } from 'react';
import AddEditCourt from "./components/addEditCourt";

const Court=()=>{
  // 定义表格数据
  const [dataSource,setDataSource]=useState([])
  const [title,setTitle]=useState<string>('创建球场')
  const [isCourtVisible, setIsCourtVisible] = useState<boolean>(false)
  

  const buttonList=[
    {
      type: 'create',
      name: '新建球场'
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
      title: '地址',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: '类型',
      key: 'type',
      dataIndex: 'type',
    },
    {
      title: '球洞数量',
      dataIndex: 'num',
      key: 'num',
    },
    {
      title: '球场长度',
      dataIndex: 'length',
      key: 'length',
    },
    {
      title: '球场评分',
      dataIndex: 'grade',
      key: 'grade',
    },
    {
      title: '坡度等级',
      dataIndex: 'level',
      key: 'level',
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
  const handleCreatCourt=()=>{
    setTitle("创建球场")
    setIsCourtVisible(true)
  }



  // 查询
  const handleSearch=()=>{

  }

  // 修改弹窗状态
  const handleUpdateVisible=(value:boolean,type:string)=>{
    setIsCourtVisible(value)
  }



  
  return(
    <>
          <Space>
        {buttonList.map((item, index) => (
          <Button onClick={handleCreatCourt} type="primary" key={index}>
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

    <AddEditCourt isCourtVisible={isCourtVisible} title={title}  handleUpdateVisible={handleUpdateVisible}/>
    </>
  )
}
export default Court