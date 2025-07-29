import { DatePicker, Form, Input, message, Modal, Select, SelectProps, InputNumber } from "antd"
import second from 'first'
import { GetByPlayerNameApi, PostAddTeamManagementApi, PostUpdateCourtApi, GetObjNameListApi, PostUpdateTeamManagementApi } from "../common/services"
import { useEffect, useState } from 'react';
import dayjs from "dayjs";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { getMatchList } from "@/store/match";


type TProps = {
  isCourtVisible: boolean
  id: string
  title: string
  editData: {},
  handleUpdateVisible: (value: boolean, type: string) => void
}
let timeout: ReturnType<typeof setTimeout> | null;
let currentValue: string;

const AddEditCourt = ({ isCourtVisible, id, title, handleUpdateVisible, editData }: TProps) => {
  const [proCourtForm] = Form.useForm()
  const dispatch = useAppDispatch();
  const [isDisabled, setIsDisabled] = useState(false)
  const userStore = useAppSelector((state) => state.match);

  const [nameData, setSearchData] = useState<SelectProps['options']>([]);
  const [dtoNameData, setDtoNameDatahData] = useState<SelectProps['options']>([]);
  const [leaderName, setValueName] = useState<string>();
  const [leaderId, setValue] = useState<string>();
  const [dtoListData, setDtoListData] = useState<string>();




  useEffect(() => {
    dispatch(getMatchList())
  }, [dispatch])
  useEffect(() => {
    proCourtForm.resetFields()

    setIsDisabled(false)
    if (isCourtVisible) {
      GetByPlayerNameApi({ pageSize: 1000, pageNum: 1 })
        .then(({ data }) => {
          console.log("data", data.list)
          setDtoNameDatahData(data.list)
        });
    }
    if (id && isCourtVisible) {
      initFormData()
      setIsDisabled(true)
    }
  }, [isCourtVisible])
  // 回显from表单数据
  const initFormData = async () => {
    console.log("nameData", editData)
    fetchData(editData.leaderName, setSearchData);
    setValueName(editData.leaderName)
    let newdto = []
    let newDtoList = []
    editData.dtoList.map((item)=>{
      newdto.push(item.playerId)
      newDtoList.push({
        value: item.playerId,
        label: item.playerName,
      })
    })
    handleDtoChange(newdto, newDtoList)
    editData.dtoList = newdto

    proCourtForm.setFieldsValue({
      ...editData,
    })
  }

  // 创建/编辑 确定
  const handleCourtOk = async (value: any) => {
    try {
      dtoListData.map((oitem)=>{
        oitem.teamName = value.name || ''
      })
      const { status } = id ? await PostUpdateTeamManagementApi({ ...value, leaderName: leaderName, id, dtoList: dtoListData }) : await PostAddTeamManagementApi({ ...value, leaderName: leaderName, dtoList: dtoListData })
      if (status !== 200) {
        message.error('操作失败')
        return
      }
      id ? message.success('编辑成功') : message.success('创建成功')
      id ? handleUpdateVisible(false, 'edit') : handleUpdateVisible(false, 'add')
    } catch (error) {
      console.log(error)
    }
  }

  // 取消
  const handleCancel = () => {
    setSearchData([])
    handleUpdateVisible(false, '')
  }

  // 领队搜索
  const handleSearch = async (newValue: string) => {
    console.log("搜索", newValue)
    fetchData(newValue, setSearchData);
  };

  // 选择领队
  const handleChange = (newValue: string, option: { value: any; label: any; } | { value: any; label: any; }[] | undefined) => {
    setValueName(option.label);
    setValue(option.value);
  };

  // 选择队员
  const handleDtoChange = (newValue: string, option: { value: any; label: any; } | { value: any; label: any; }[] | undefined) => {
    console.log("oooooo", newValue, option, proCourtForm.getFieldsValue().name)
    let list = []
    option.map((item) => {
      list.push({
        teamId: editData.id || '',
        teamName: proCourtForm.getFieldsValue().name || '',
        playerId: item.value || '',
        playerName: item.label || '',
      })
    })
    setDtoListData(list)
  };


  // 领队搜索
  const fetchData = (value: string, callback: (data: { value: string; text: string }[]) => void) => {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
    currentValue = value;

    const fake = () => {
      GetObjNameListApi({ name: value })
        .then(({ data }) => {
          if (currentValue === value) {
            console.log("resultresult", data)
            callback(data);
          }
        });
    };
    if (value) {
      timeout = setTimeout(fake, 300);
    } else {
      callback([]);
    }
  };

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
          <Form.Item label="队伍名称" name="name" rules={[{ required: true, message: '请输入队伍中文名称' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="英文名称" name="enName" rules={[{ required: true, message: '请输入队伍英文名称' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="队伍编号" name="code">
            <Input />
          </Form.Item>
          <Form.Item label="队伍人数" name="memberCount" rules={[{ required: true, message: '请输入队伍人数' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="领队姓名" name="leaderId">
            <Select
              showSearch
              value={leaderId}
              defaultActiveFirstOption={false}
              suffixIcon={null}
              filterOption={false}
              onSearch={handleSearch}
              onChange={(value, option) =>
                handleChange(value, option)
              }
              notFoundContent={null}
              options={(nameData || []).map((d) => ({
                value: d.id,
                label: d.name,
              }))}
            />
          </Form.Item>
          <Form.Item label="队员姓名" name="dtoList">
            <Select
              optionFilterProp="label"
              mode="multiple"
              allowClear
              onChange={(value, option) =>
                handleDtoChange(value, option)
              }
              options={(dtoNameData || []).map((d) => ({
                value: d.id,
                label: d.name,
              }))}
            />
          </Form.Item>
          <Form.Item label="队伍简介" name="description"  >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}

export default AddEditCourt