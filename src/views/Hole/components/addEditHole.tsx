import { DatePicker, Form, Input, message, Modal, Select } from "antd"
import second from 'first'
import { GetHoleIdListApi, PostAddHoleListApi, PostUpdateHoleApi } from "../common/services"
import { useEffect, useState } from 'react';
import  dayjs from "dayjs";


type TProps = {
  isHoleVisible: boolean
  id:string
  leagueId:string
  scheduleId:string
  title: string
  courtList:any
  courseId:any
  handleUpdateVisible: (value: boolean, type: string) => void
}

const AddEditHole=({ isHoleVisible,id,leagueId,scheduleId ,title, courtList,courseId, handleUpdateVisible }: TProps)=>{
  const [proHoleForm] = Form.useForm()
  useEffect(()=>{
    proHoleForm.resetFields()
    if(id){
      initFormData()
    }
  },[isHoleVisible])
  // 回显from表单数据
  const initFormData = async () => {
    try {
      const { status, data, msg } = await GetHoleIdListApi({id})
      if (status !== 200) {
        return message.error(msg)
      }
      proHoleForm.setFieldsValue({
        ...data,
      })
    } catch (error) {
      console.log(error)
    }
  }

    // 创建/编辑 确定
    const handleHoleOk=async(value:any)=>{
      try {
        const { status } =id ? await PostUpdateHoleApi({ ...value,id, leagueId,scheduleId,courseId}) : await PostAddHoleListApi({ ...value , leagueId,scheduleId,courseId})
        if (status !== 200) {
          message.error('操作失败')
          return
        }
        id? message.success('编辑成功') : message.success('创建成功')
        id? handleUpdateVisible(false, 'edit') : handleUpdateVisible(false, 'add')
      } catch (error) {
        console.log(error)
      }
      
      // handleUpdateVisible(false,"add")
    }
  
    // 取消
    const handleCancel=()=>{
      handleUpdateVisible(false,'')
    }

  return (
    <>
        {/* 创建球洞 */}
        <Modal
        title={title}
        visible={isHoleVisible}
        destroyOnClose
        onOk={() => {
          proHoleForm
            .validateFields()
            .then(values => {
              proHoleForm.resetFields()
              handleHoleOk(values)
            })
            .catch(info => {
              console.log('Validate Failed:', info)
            })
        }}
        onCancel={handleCancel}>
        <Form
          form={proHoleForm}
          name="formProgram"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          autoComplete="off">
          <Form.Item label="洞号" name="holeNumber" rules={[{ required: true, message: '请输入洞号' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="标准杆" name="par" rules={[{ required: true, message: '请输入标准杆' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="标准码数" name="teeToGreenDistance" rules={[{ required: true, message: '请输入标准码数' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="红发球台" name="redDistance">
            <Input />
          </Form.Item>
          <Form.Item label="绿发球台" name="greenDistance">
            <Input />
          </Form.Item>
          <Form.Item label="蓝发球台" name="blueDistance">
            <Input />
          </Form.Item>
          <Form.Item label="白发球台" name="whiteDistance">
            <Input />
          </Form.Item>
          <Form.Item label="黄发球台" name="yellowDistance">
            <Input />
          </Form.Item>
          <Form.Item label="金发球台" name="goldDistance">
            <Input />
          </Form.Item>
          <Form.Item label="黑发球台" name="blackDistance">
            <Input />
          </Form.Item>
          {/* <Form.Item label="球场" name="courseId">
            <Select
              style={{ width: 120 }}
              // onChange={handleChange}
              options={courtList}
            />
          </Form.Item> */}
          {/* <Form.Item label="球洞长度" name="length">
            <Input />
          </Form.Item> */}
          <Form.Item label="坡度等级" name="slope">
            <Input />
          </Form.Item>
          <Form.Item label="难度等级" name="holeDifficulty">
            <Input />
          </Form.Item>
          <Form.Item label="旗位" name="flagPosition">
            <Input />
          </Form.Item>
          <Form.Item label="备注" name="remark">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}

export default AddEditHole