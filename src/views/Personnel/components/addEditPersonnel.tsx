import { Form, Input, Modal } from "antd"

type TProps = {
  isPersonnelVisible: boolean
  title: string
  handleUpdateVisible: (value: boolean, type: string) => void
}

const AddEditPersonnel=({ isPersonnelVisible, title,  handleUpdateVisible }: TProps)=>{
  const [proPersonnelForm] = Form.useForm()

    // 创建/编辑 确定
    const handlePersonnelOk=(value:any)=>{
      handleUpdateVisible(false,"add")
    }
  
    // 取消
    const handleCancel=()=>{
      handleUpdateVisible(false,'')
    }

  return (
    <>
        {/* 创建赛事 */}
        <Modal
        title={title}
        visible={isPersonnelVisible}
        destroyOnClose
        onOk={() => {
          proPersonnelForm
            .validateFields()
            .then(values => {
              proPersonnelForm.resetFields()
              handlePersonnelOk(values)
            })
            .catch(info => {
              console.log('Validate Failed:', info)
            })
        }}
        onCancel={handleCancel}>
        <Form
          form={proPersonnelForm}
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
    </>
  )
}

export default AddEditPersonnel