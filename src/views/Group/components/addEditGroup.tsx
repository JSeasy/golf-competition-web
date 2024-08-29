import { DatePicker, Form, Input, message, Modal, Select } from "antd"
import second from 'first'
import { GetGroupIdListApi, PostAddGroupListApi, PostUpdateGroupApi } from "../common/services"
import { useEffect, useState } from 'react';
import  dayjs from "dayjs";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { getMatchList } from "@/store/match";


type TProps = {
  isGroupVisible: boolean
  id:string
  title: string
  handleUpdateVisible: (value: boolean, type: string) => void
}

const AddEditGroup=({ isGroupVisible,id, title,  handleUpdateVisible }: TProps)=>{
  const [proGroupForm] = Form.useForm()
  const dispatch = useAppDispatch()
  const [isDisabled,setIsDisabled]=useState(false)
  const userStore = useAppSelector(state => state.match)
  useEffect(() => {
    dispatch(getMatchList())
  }, [dispatch])
  useEffect(()=>{
    proGroupForm.resetFields()
    setIsDisabled(false)
    if(id){
      setIsDisabled(true)
      initFormData()
    }
  },[isGroupVisible])
  // 回显from表单数据
  const initFormData = async () => {
    try {
      const { status, data, msg } = await GetGroupIdListApi({id})
      if (status !== 200) {
        return message.error(msg)
      }
      proGroupForm.setFieldsValue({
        ...data,
      })
    } catch (error) {
      console.log(error)
    }
  }

    // 创建/编辑 确定
    const handleGroupOk=async(value:any)=>{
      // let date=value.date.format('YYYY-MM-DD HH:mm:ss');
      if(!value.order){
        value.order=1
      }
      try {
        const { status } =id ? await PostUpdateGroupApi({ ...value,id }) : await PostAddGroupListApi({ ...value })
        if (status !== 200) {
          message.error('操作失败')
          return
        }
        id? message.success('编辑成功') : message.success('创建成功')
        id? handleUpdateVisible(false, 'edit') : handleUpdateVisible(false, 'add')
      } catch (error) {
        console.log(error)
      }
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
        visible={isGroupVisible}
        destroyOnClose
        onOk={() => {
          proGroupForm
            .validateFields()
            .then(values => {
              proGroupForm.resetFields()
              handleGroupOk(values)
            })
            .catch(info => {
              console.log('Validate Failed:', info)
            })
        }}
        onCancel={handleCancel}>
        <Form
          form={proGroupForm}
          name="formProgram"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          autoComplete="off">
          <Form.Item label="名称" name="name" rules={[{ required: true, message: '请输入赛事名称' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="关联赛事" name="leagueId"  rules={[{ required: true, message: '请选择赛事' }]}>
            <Select
                style={{ width: 392 }}
                // onChange={handleChange}
                disabled={isDisabled}
                options={userStore.matchList}
              />
          </Form.Item>
          <Form.Item label="击打顺序" name="order" >
            <Input placeholder="请输入击打顺序，默认为第一洞"/>
          </Form.Item>
          {/* <Form.Item label="分组时间" name="date">
            <DatePicker
              showTime
              format="YYYY-MM-DD HH:mm:ss"
              onChange={(value, dateString) => {
                console.log('Selected Time: ', value);
                console.log('Formatted Selected Time: ', dateString);
              }}
            />
          </Form.Item> */}
          <Form.Item label="备注" name="remark">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}

export default AddEditGroup