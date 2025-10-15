import { DatePicker, Form, Input, message, Modal, Select } from "antd";
import { GetByLeagueIdGroupApi, GetUserIdListApi, PostAddUserListApi, PostUpdateUserApi } from "../common/services";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { getMatchList } from "@/store/match";
import { encryptAES, decryptAES } from "../../../utils/aes";

type TProps = {
  isUserVisible: boolean;
  id: string;
  title: string;
  handleUpdateVisible: (value: boolean, type: string) => void;
};

const AddEditUser = ({ isUserVisible, id, title, handleUpdateVisible }: TProps) => {
  const [proUserForm] = Form.useForm();
  const [groupList, setGroupList] = useState([]);
  const [isGroupVisible, setIsGroupVisible] = useState(true); // 控制“关联分组”字段显示/隐藏
  const [isHoleVisible, setIsHoleVisible] = useState(true); // 控制“绑定洞号”字段显示/隐藏
  const dispatch = useAppDispatch();
  const [isDisabled, setIsDisabled] = useState(false);
  const userStore = useAppSelector((state) => state.match);
const hole=[
  {value:1,label:1},
  {value:2,label:2},
  {value:3,label:3},
  {value:4,label:4},
  {value:5,label:5},
  {value:6,label:6},
  {value:7,label:7},
  {value:8,label:8},
  {value:9,label:9},
  {value:10,label:10},
  {value:11,label:11},
  {value:12,label:12},
  {value:13,label:13},
  {value:14,label:14},
  {value:15,label:15},
  {value:16,label:16},
  {value:17,label:17},
  {value:18,label:18}
]
  useEffect(() => {
    dispatch(getMatchList());
  }, [dispatch]);

  useEffect(() => {
    proUserForm.resetFields();
    setIsDisabled(false);
    setIsGroupVisible(true);
    setIsHoleVisible(true);
    if (id) {
      setIsDisabled(true);
      initFormData();
    }
  }, [isUserVisible]);

  // 回显表单数据
  const initFormData = async () => {
    try {
      const { status, data, msg } = await GetUserIdListApi({ id });
      if (status !== 200) {
        return message.error(msg);
      }
      const userName = await decryptAES(data.userName);
      proUserForm.setFieldsValue({
        ...data,
        userName,
      });
      setIsGroupVisible(data.role === 26263443 || data.role === 26262304 || data.role ===264135913 || data.role === 65865298 ); 
      setIsHoleVisible(data.role === 26267843); 
      handleMatchChange(data.leagueId);
    } catch (error) {
      console.log(error);
    }
  };

  // 创建/编辑 确定
  const handleUserOk = async (value: any) => {
    try {
      const userName = await encryptAES(value.userName);
      const password = await encryptAES(value.password);
      const { status, msg } = id
        ? await PostUpdateUserApi({ ...value, userName, password, id })
        : await PostAddUserListApi({ ...value, userName, password });
      if (status !== 200) {
        message.error(msg);
        return;
      }
      id ? message.success("编辑成功") : message.success("创建成功");
      id ? handleUpdateVisible(false, "edit") : handleUpdateVisible(false, "add");
    } catch (error) {
      console.log(error);
    }
  };

  // 取消
  const handleCancel = () => {
    handleUpdateVisible(false, "");
  };

  const handleLabel = (payload: any) => {
    const object: any = [];
    for (let i = 0; i < payload?.length; i++) {
      object.push({
        label: payload[i].name,
        value: payload[i].id,
      });
    }
    return object;
  };

  const handleMatchChange = async (value: any) => {
    try {
      const { status, data } = await GetByLeagueIdGroupApi({
        pageSize: 1000,
        pageNum: 1,
        leagueId: value,
      });
      if (status === 200) {
        setGroupList(handleLabel(data.list));
      }
    } catch (error) {
      console.log(error);
    }
  };

  // 监听表单值变化
  const handleValuesChange = (changedValues: any) => {
    console.log(changedValues,'888')
    if (changedValues.role !== undefined) {
      setIsGroupVisible(changedValues.role === 26263443 || changedValues.role === 26262304 ||changedValues.role===264135913|| changedValues.role === 65865298); // 当角色为球洞录入人员时隐藏关联分组
      setIsHoleVisible(changedValues.role === 26267843); 
    }
  };

  return (
    <>
      <Modal
        title={title}
        visible={isUserVisible}
        destroyOnClose
        onOk={() => {
          proUserForm
            .validateFields()
            .then((values) => {
              proUserForm.resetFields();
              handleUserOk(values);
            })
            .catch((info) => {
              console.log("Validate Failed:", info);
            });
        }}
        onCancel={handleCancel}
      >
        <Form
          form={proUserForm}
          name="formProgram"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          autoComplete="off"
          onValuesChange={handleValuesChange} // 监听表单值变化
        >
          <Form.Item label="名称" name="userName" rules={[{ required: true, message: "请输入赛事名称" }]}>
            <Input />
          </Form.Item>
          <Form.Item label="密码" name="password" rules={[{ required: true, message: "请输入赛事名称" }]}>
            <Input />
          </Form.Item>
          <Form.Item label="关联赛事" name="leagueId" rules={[{ required: true, message: "请选择赛事" }]}>
            <Select style={{ width: 392 }} onChange={handleMatchChange} options={userStore.matchList} />
          </Form.Item>
          <Form.Item label="角色" name="role" rules={[{ required: true, message: "请选择角色" }]}>
            <Select
              style={{ width: 392 }}
              options={[
                { value: 16626298, label: "管理员" },
                { value: 62651595, label: "后台管理员" },
                { value: 65865298, label: "球员录入管理员"},
                { value: 26263443, label: "标准录入人员(球童)" },
                { value: 26262304, label: "简易录入人员(球童)" },
                { value:264135913,label:"简易版逐杆录入(球童)"},
                { value: 26267843, label: "果岭录入人员(球童)" },
                { value: 64134621, label: "球洞录入人员" },
              ]}
            />
          </Form.Item>
          {/* {isHoleVisible && (
          <Form.Item label="绑定洞号" name="holeNum" rules={[{ required: true, message: "请选择洞号" }]}>
            <Select
              style={{ width: 392 }}
              options={hole}
            />
          </Form.Item>
           )} */}
          {(isGroupVisible || isHoleVisible) && (
            <Form.Item label="关联分组" name="groupId" rules={[{ required: true, message: "请选择组别" }]}>
              <Select style={{ width: 392 }} options={groupList} />
            </Form.Item>
          )}
          <Form.Item label="备注" name="remark">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default AddEditUser;
