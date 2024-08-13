import { DatePicker, Form, Input, message, Modal, Select } from "antd"
import second from 'first'
import { GetUserIdListApi, PostAddUserListApi, PostUpdateUserApi } from "../common/services"
import { useEffect, useState } from 'react';
import  dayjs from "dayjs";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { getMatchList } from "@/store/match";


type TProps = {
  isUserVisible: boolean
  id:string
  title: string
  handleUpdateVisible: (value: boolean, type: string) => void
}

const AddEditUser=({ isUserVisible,id, title,  handleUpdateVisible }: TProps)=>{
  const [proUserForm] = Form.useForm()
  const dispatch = useAppDispatch()
  const [isDisabled,setIsDisabled]=useState(false)
  const userStore = useAppSelector(state => state.match)
  useEffect(() => {
    dispatch(getMatchList())
  }, [dispatch])
  useEffect(()=>{
    proUserForm.resetFields()
    setIsDisabled(false)
    if(id){
      setIsDisabled(true)
      initFormData()
    }
  },[isUserVisible])
  // 回显from表单数据
  const initFormData = async () => {
    try {
      const { status, data, msg } = await GetUserIdListApi({id})
      if (status !== 200) {
        return message.error(msg)
      }
      proUserForm.setFieldsValue({
        ...data,
        // date: dayjs(data.date, "YYYY-MM-DD HH:mm:ss")
      })
    } catch (error) {
      console.log(error)
    }
  }

    // 创建/编辑 确定
    const handleUserOk=async(value:any)=>{
      try {
        const { status ,msg} =id ? await PostUpdateUserApi({ ...value,id }) : await PostAddUserListApi({ ...value })
        if (status !== 200) {
          message.error(msg)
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
        {/* 创建赛事 */}
        <Modal
        title={title}
        visible={isUserVisible}
        destroyOnClose
        onOk={() => {
          proUserForm
            .validateFields()
            .then(values => {
              proUserForm.resetFields()
              handleUserOk(values)
            })
            .catch(info => {
              console.log('Validate Failed:', info)
            })
        }}
        onCancel={handleCancel}>
        <Form
          form={proUserForm}
          name="formProgram"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          autoComplete="off">
          <Form.Item label="名称" name="userName" rules={[{ required: true, message: '请输入赛事名称' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="密码" name="password" rules={[{ required: true, message: '请输入赛事名称' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="关联赛事" name="leagueId"  rules={[{ required: true, message: '请选择赛事' }]}>
            <Select
                style={{ width: 120 }}
                // onChange={handleChange}
                options={userStore.matchList}
              />
          </Form.Item>
          <Form.Item label="角色" name="role"  rules={[{ required: true, message: '请选择角色' }]}>
            <Select
                style={{ width: 120 }}
                // onChange={handleChange}
                options={[
                  { value: 1, label: '管理员' },
                  { value: 2, label: '后台管理员' },
                  { value: 3, label: '球员录入人员(球童)' },
                  { value: 4, label: '球洞录入人员'},
                ]}
              />
          </Form.Item>
          <Form.Item label="备注" name="remark">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}

export default AddEditUser