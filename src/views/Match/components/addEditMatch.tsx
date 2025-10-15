import { DatePicker, Form, Input, message, Modal, Radio, RadioChangeEvent, Select } from "antd"
import second from 'first'
import { GetMatchIdListApi, PostAddMatchListApi, PostUpdateMatchApi, GetMatchTypeApi } from "../common/services"
import { useEffect, useState } from 'react';
import dayjs from "dayjs";


type TProps = {
  isMatchVisible: boolean
  id: string
  title: string
  handleUpdateVisible: (value: boolean, type: string) => void
}

const AddEditMatch = ({ isMatchVisible, id, title, handleUpdateVisible }: TProps) => {
  const [proMatchForm] = Form.useForm()
  const [matchTypeList, setMatchTypeList] = useState([])
  useEffect(() => {
    proMatchForm.resetFields()
    getMatchTypeList()
    proMatchForm.setFieldsValue({
      switchSatellite: 0
    })
    if (id) {
      initFormData()
    }
  }, [isMatchVisible])

  // 获取比赛类型的数据
  const getMatchTypeList = async () => {
    try {
      const { status, data } = await GetMatchTypeApi({ type: 2 })
      if (status === 200) {
        console.log(handleLabel(data), 'handleLabel(data)')
        const arr = handleLabel(data)
        // arr.unshift({label: '取消选择', value: ''})
        // console.log(arr)

        setMatchTypeList(arr)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const handleLabel = (payload: any) => {
    const object: any = [];
    for (let i = 0; i < payload?.length; i++) {
      object.push({
        label: payload[i].value,
        value: payload[i].id,
      });
    }
    return object;
  };
  // 回显from表单数据
  const initFormData = async () => {
    try {
      const { status, data, msg } = await GetMatchIdListApi({ id })
      if (status !== 200) {
        return message.error(msg)
      }
      console.log(data, 'data')
      proMatchForm.setFieldsValue({
        ...data,
        startDate: dayjs(data.startDate, "YYYY-MM-DD HH:mm:ss"),
        endDate: data.endDate ? dayjs(data.endDate, "YYYY-MM-DD HH:mm:ss") : "",
        // regDeadline: data.regDeadline?dayjs(data.regDeadline, "YYYY-MM-DD HH:mm:ss"):"",
      })
    } catch (error) {
      console.log(error)
    }
  }

  // 创建/编辑 确定
  const handleMatchOk = async (value: any) => {
    const startDate = value.startDate.format('YYYY-MM-DD HH:mm:ss');
    const endDate = value.endDate ? value.endDate.format('YYYY-MM-DD HH:mm:ss') : null;
    // let regDeadline=value.regDeadline?value.regDeadline.format('YYYY-MM-DD HH:mm:ss'):null;
    try {
      const { status } = id ? await PostUpdateMatchApi({ ...value, id, startDate, endDate }) : await PostAddMatchListApi({ ...value, startDate, endDate })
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
      {/* 创建赛事 */}
      <Modal
        title={title}
        visible={isMatchVisible}
        destroyOnClose
        onOk={() => {
          proMatchForm
            .validateFields()
            .then(values => {
              proMatchForm.resetFields()
              handleMatchOk(values)
            })
            .catch(info => {
              console.log('Validate Failed:', info)
            })
        }}
        onCancel={handleCancel}>
        <Form
          form={proMatchForm}
          name="formProgram"
          labelCol={{ span: 5 }}
          wrapperCol={{ span: 19 }}
          initialValues={{ leagueType: 1 }}
          autoComplete="off">
          <Form.Item label="中文名称" name="name" rules={[{ required: true, message: '请输入赛事中文名称' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="英文名称" name="enName" rules={[{ required: true, message: '请输入赛事英文名称' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="地点" name="location" rules={[{ required: true, message: '请输入赛事地点' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="地点英文名称" name="remark" rules={[{ required: true, message: '请输入赛事地点英文名称' }]}>
            <Input />
          </Form.Item>
          {/* <Form.Item label="比赛类型" name="type">
            <Select
              style={{ width: 375 }}
              // onChange={handleChange}
              options={matchTypeList}
            />
          </Form.Item> */}
          <Form.Item name="switchSatellite" label="选择定位方式">
            <Radio.Group value={1}>
              <Radio value={1}>卡定位</Radio>
              <Radio value={0}>地图定位</Radio>
            </Radio.Group>
          </Form.Item>
          {/* <Form.Item label="报名截止日期" name="regDeadline">
          <DatePicker
              showTime
              format="YYYY-MM-DD HH:mm:ss"
              onChange={(value, dateString) => {
                console.log('Selected Time: ', value);
                console.log('Formatted Selected Time: ', dateString);
              }}
              // onOk={onOk}
            />
          </Form.Item> */}
          <Form.Item label="开始时间" name="startDate" rules={[{ required: true, message: '请选择开始时间' }]}>
            <DatePicker
              showTime
              format="YYYY-MM-DD HH:mm:ss"
              onChange={(value, dateString) => {
                console.log('Selected Time: ', value);
                console.log('Formatted Selected Time: ', dateString);
              }}
            // onOk={onOk}
            />
          </Form.Item>
          <Form.Item label="结束时间" name="endDate">
            <DatePicker
              showTime
              format="YYYY-MM-DD HH:mm:ss"
              onChange={(value, dateString) => {
                console.log('Selected Time: ', value);
                console.log('Formatted Selected Time: ', dateString);
              }}
            // onOk={onOk}
            />
          </Form.Item>
          <Form.Item label="比赛状态" name="leagueType" rules={[{ required: true, message: '请选择比赛状态' }]}>
            <Select
              style={{ width: 120 }}
              defaultValue={1}
              options={[
                { value: 1, label: "未开始" },
                { value: 2, label: "进行中" },
                { value: 3, label: "直播中" },
                { value: 4, label: "已结束" },
              ]}
            />
          </Form.Item>

          {/* <Form.Item label="主办方" name="organizer">
            <Input />
          </Form.Item>
          <Form.Item label="赞助商" name="sponsor">
            <Input />
          </Form.Item> */}
          <Form.Item label="比赛轮次" name="round">
            <Input />
          </Form.Item>
          <Form.Item label="公告" name="weather">
            <Input/>
          </Form.Item>
          <Form.Item label="备注" name="remark">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}

export default AddEditMatch