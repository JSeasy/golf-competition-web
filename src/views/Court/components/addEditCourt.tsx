import { DatePicker, Form, Input, message, Modal, Select } from "antd"
import second from 'first'
import { GetCourtIdListApi, PostAddCourtListApi, PostUpdateCourtApi } from "../common/services"
import { useEffect, useState } from 'react';
import dayjs from "dayjs";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { getMatchList } from "@/store/match";


type TProps = {
  isCourtVisible: boolean
  id: string
  title: string
  handleUpdateVisible: (value: boolean, type: string) => void
}

const AddEditCourt = ({ isCourtVisible, id, title, handleUpdateVisible }: TProps) => {
  const [proCourtForm] = Form.useForm()
  const dispatch = useAppDispatch();
  const [isDisabled, setIsDisabled] = useState(false)
  const userStore = useAppSelector((state) => state.match);
  useEffect(() => {
    dispatch(getMatchList())
  }, [dispatch])
  useEffect(() => {
    proCourtForm.resetFields()
    setIsDisabled(false)
    if (id) {
      initFormData()
      setIsDisabled(true)
    }
  }, [isCourtVisible])
  // 回显from表单数据
  const initFormData = async () => {
    try {
      const { status, data, msg } = await GetCourtIdListApi({ id })
      if (status !== 200) {
        return message.error(msg)
      }
      proCourtForm.setFieldsValue({
        ...data,
      })
    } catch (error) {
      console.log(error)
    }
  }

  // 创建/编辑 确定
  const handleCourtOk = async (value: any) => {
    try {
      const { status } = id ? await PostUpdateCourtApi({ ...value, id }) : await PostAddCourtListApi({ ...value })
      if (status !== 200) {
        message.error('操作失败')
        return
      }
      id ? message.success('编辑成功') : message.success('创建成功')
      id ? handleUpdateVisible(false, 'edit') : handleUpdateVisible(false, 'add')
    } catch (error) {
      console.log(error)
    }

    // handleUpdateVisible(false,"add")
  }

  // 取消
  const handleCancel = () => {
    handleUpdateVisible(false, '')
  }

  return (
    <>
      {/* 创建球场 */}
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
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 22 }}
          autoComplete="off">
          <Form.Item label="中文名称" name="name" rules={[{ required: true, message: '请输入球场中文名称' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="英文名称" name="enName" rules={[{ required: true, message: '请输入球场英文名称' }]}>
            <Input />
          </Form.Item>
          {/* <Form.Item label="地址" name="address"  rules={[{ required: true, message: '请输入球场地址' }]}>
            <Input />
          </Form.Item> */}
          <Form.Item
            label="关联赛事"
            name="leagueId"
            rules={[{ required: true, message: "请选择赛事" }]}
          >
            <Select
              // style={{ width: 392 }}
              disabled={isDisabled}
              options={userStore.matchList}
            />
          </Form.Item>
          <Form.Item label="球场长度" name="length"  >
            <Input />
          </Form.Item>
          <Form.Item label="总标准杆数" name="par"  >
            <Input />
          </Form.Item>
          <Form.Item label="左下角经纬度(lon,lat)" name="leftLongitude" rules={[{ required: true, message: "请输入左下角经纬度" }]}>
            <Input />
          </Form.Item>
          <Form.Item label="右上角经纬度(lon,lat)" name="rightLongitude" rules={[{ required: true, message: "请输入右上角经纬度" }]}>
            <Input />
          </Form.Item>
          <Form.Item label="图片宽度" name="imageWidth" rules={[{ required: true, message: "请输入图片宽度" }]}>
            <Input />
          </Form.Item>
          <Form.Item label="图片高度" name="imageHeight" rules={[{ required: true, message: "请输入图片高度" }]}>
            <Input />
          </Form.Item>
          <Form.Item label="缓存大小" name="cacheSize" rules={[{ required: true, message: "请输入缓存大小" }]}>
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

export default AddEditCourt