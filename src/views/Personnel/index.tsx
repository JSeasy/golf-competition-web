import { Button, Form, Input, Modal, Select, Space, Table, TableProps } from "antd"
import { useState } from 'react';
import AddEditPersonnel from "./components/addEditPersonnel";

const Personnel=()=>{
  // 定义表格数据
  const [dataSource,setDataSource]=useState([])
  const [title,setTitle]=useState<string>('添加人员')
  const [isPersonnelVisible, setIsPersonnelVisible] = useState<boolean>(false)
  

  const buttonList=[
    {
      type: 'create',
      name: '新建人员'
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
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <a>{text}</a>,
    },
   
    {
      title: '照片',
      dataIndex: 'photo',
      key: 'photo',
    },
    {
      title: '性别',
      dataIndex: 'sex',
      key: 'sex',
    },
    {
      title: '年龄',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: '国籍',
      dataIndex: 'nationality',
      key: 'nationality',
    },
    {
      title: '选手介绍',
      key: 'introduction',
      dataIndex: 'introduction',
    },
    {
      title: '省份',
      key: 'province',
      dataIndex: 'province',
    },
    {
      title: '中高协赛季排名',
      key: 'ranking',
      dataIndex: 'ranking',
    },
    {
      title: '出生日期',
      key: 'dateBirth',
      dataIndex: 'dateBirth',
    },
    {
      title: '联系方式',
      key: 'phone',
      dataIndex: 'phone',
    },
    {
      title: '所属俱乐部',
      key: 'club',
      dataIndex: 'club',
    },
    {
      title: '职业状态',
      key: 'state',
      dataIndex: 'state',
    },
    {
      title: '世界排名',
      key: 'worldRanking',
      dataIndex: 'worldRanking',
    },
    {
      title: '参赛次数',
      key: 'entriesNumber',
      dataIndex: 'entriesNumber',
    },
    {
      title: '奖项记录',
      key: 'awardRecord',
      dataIndex: 'awardRecord',
    },
    {
      title: '平均杆数',
      key: 'averageShots',
      dataIndex: 'averageShots',
    },
    {
      title: '总奖金',
      key: 'bonus',
      dataIndex: 'bonus',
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
  const handleCreatPersonnel=()=>{
    setTitle("添加人员")
    setIsPersonnelVisible(true)
  }



  // 查询
  const handleSearch=()=>{

  }

  // 修改弹窗状态
  const handleUpdateVisible=(value:boolean,type:string)=>{
    setIsPersonnelVisible(value)
  }



  
  return(
    <>
          <Space>
        {buttonList.map((item, index) => (
          <Button onClick={handleCreatPersonnel} type="primary" key={index}>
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

    <AddEditPersonnel isPersonnelVisible={isPersonnelVisible} title={title}  handleUpdateVisible={handleUpdateVisible}/>
    </>
  )
}
export default Personnel