import { Button, Form, Input, Modal, Select, Space, Table, TableProps } from "antd"
import { useState } from 'react';

const Schedule=()=>{
  // 定义表格数据
  const [dataSource,setDataSource]=useState([])
  const [title,setTitle]=useState<string>('创建赛程')
  const [isScheduleVisible, setIsScheduleVisible] = useState<boolean>(false)
  const [proScheduleForm] = Form.useForm()

  const buttonList=[
    {
      type: 'create',
      name: '新建赛程'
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
      title: '比赛轮次',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: '赛程时间',
      dataIndex: 'scheduleTime',
      key: 'scheduleTime',
    },
    {
      title: '开始时间',
      dataIndex: 'startTime',
      key: 'startTime',
    },
    {
      title: '结束时间',
      dataIndex: 'endTime',
      key: 'endTime',
    },
 
    {
      title: '赛程状态',
      key: 'scheduleState',
      dataIndex: 'scheduleState',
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

  // 新建赛程
  const handleCreatSchedule=()=>{

  }

  // 创建/编辑 确定
  const handleScheduleOk=()=>{

  }

  // 取消
  const handleCancel=()=>{

  }

  // 查询
  const handleSearch=()=>{

  }



  
  return(
    <>
          <Space>
        {buttonList.map((item, index) => (
          <Button onClick={handleCreatSchedule} type="primary" key={index}>
            {item.name}
          </Button>
        ))}

        <Select
          style={{ width: 300 }}
          showSearch
          placeholder="赛程名称"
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
    {/* 创建赛程 */}
    <Modal
        title={title}
        visible={isScheduleVisible}
        destroyOnClose
        onOk={() => {
          proScheduleForm
            .validateFields()
            .then(values => {
              proScheduleForm.resetFields()
              handleScheduleOk(values)
            })
            .catch(info => {
              console.log('Validate Failed:', info)
            })
        }}
        onCancel={handleCancel}>
        <Form
          form={proScheduleForm}
          name="formProgram"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          autoComplete="off">
          <Form.Item label="节目名称" name="episodeName" rules={[{ required: true, message: '请输入节目名称' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="封面" name="cover">
            <Input />
          </Form.Item>
          <Form.Item label="推流地址" name="streamUrl">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    <Table columns={columns} dataSource={dataSource} />
    </>
  )
}
export default Schedule