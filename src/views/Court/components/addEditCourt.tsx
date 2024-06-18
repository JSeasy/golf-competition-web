import { Form, Input, Modal } from "antd"

type TProps = {
  isCourtVisible: boolean
  title: string
  handleUpdateVisible: (value: boolean, type: string) => void
}

const AddEditCourt=({ isCourtVisible, title,  handleUpdateVisible }: TProps)=>{
  const [proCourtForm] = Form.useForm()

    // 创建/编辑 确定
    const handleCourtOk=(value:any)=>{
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
        visible={isCourtVisible}
        destroyOnClose
        onOk={() => {
          proCourtForm
            .validateFields()
            .then(values => {
              proCourtForm.resetFields()
              handleCourtOk(values)
            })
            .catch(info => {
              console.log('Validate Failed:', info)
            })
        }}
        onCancel={handleCancel}>
        <Form
          form={proCourtForm}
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

export default AddEditCourt