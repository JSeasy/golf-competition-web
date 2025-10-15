import {
  Col,
  DatePicker,
  Form,
  GetProp,
  Input,
  message,
  Modal,
  Row,
  Select,
  Upload,
  UploadProps,
} from "antd";
import second from "first";
import {
  GetPersonnelIdListApi,
  PostAddPersonnelListApi,
  PostUpdatePersonnelApi,
  GetSelectByLeagueIdApi,
  GetMatchTypeApi,
} from "../common/services";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { LoadingOutlined, PlusOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { getMatchList } from "@/store/match";

type TProps = {
  isPersonnelVisible: boolean;
  id: string;
  title: string;
  handleUpdateVisible: (value: boolean, type: string) => void;
};

const AddEditPersonnel = ({
  isPersonnelVisible,
  id,
  title,
  handleUpdateVisible,
}: TProps) => {
  const [proPersonnelForm] = Form.useForm();
  const dispatch = useAppDispatch();
  const userStore = useAppSelector((state) => state.match);
  const [playerList, setPlayerList] = useState([]);
  const [typeList, setTypeList] = useState([]);
  const [statusList, setStatusList] = useState([]);
  const [isShowPlayer, setIsShowPlayer] = useState();
  const [isDisabled,setIsDisabled]=useState(false)
  useEffect(() => {
    dispatch(getMatchList());
  }, [dispatch]);
  useEffect(() => {
    proPersonnelForm.resetFields();
    getTypeOrStatus()
    setIsDisabled(false)
    if (id) {
      initFormData();
      setIsDisabled(true)
    }
  }, [isPersonnelVisible]);

  // 获取类型和职业状态
  const getTypeOrStatus =async()=>{
    try{
      // const res1=await GetMatchTypeApi({type:3})
      // if(res1.status===200){
      //   setTypeList(handleLabel(res1.data,true))
      // }
      const res2=await GetMatchTypeApi({type:4})
      if(res2.status===200){
        setStatusList(handleLabel(res2.data,true))
      }
    } catch (error) {
      console.log(error);
    }
  };
  // 回显from表单数据
  const initFormData = async () => {
    try {
      const { status, data, msg } = await GetPersonnelIdListApi({ id });
      if (status !== 200) {
        return message.error(msg);
      }
      // handleChangeMatch(data.leagueId)
      // handleChangePersonnerType(data.type)
      proPersonnelForm.setFieldsValue({
        ...data,
      });

    } catch (error) {
      console.log(error);
    }
  };

  // 创建/编辑 确定
  const handlePersonnelOk = async (value: any) => {
    console.log(value,'===')
    try {
      const { status } = id
        ? await PostUpdatePersonnelApi({ ...value, id })
        : await PostAddPersonnelListApi({ ...value });
      if (status !== 200) {
        message.error("操作失败");
        return;
      }
      id ? message.success("编辑成功") : message.success("创建成功");
      id
        ? handleUpdateVisible(false, "edit")
        : handleUpdateVisible(false, "add");
    } catch (error) {
      console.log(error);
    }

    // handleUpdateVisible(false,"add")
  };

  // 取消
  const handleCancel = () => {
    handleUpdateVisible(false, "");
  };

  // 图片上传
  const getBase64 = (img: File, callback: (url: string) => void) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => callback(reader.result as string));
    reader.readAsDataURL(img);
  };

  const beforeUpload = (file: File) => {
    const isJpgOrPng = file.type === "image/jpeg" || file.type === "image/png";
    if (!isJpgOrPng) {
      message.error("You can only upload JPG/PNG file!");
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error("Image must smaller than 2MB!");
    }
    return isJpgOrPng && isLt2M;
  };
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>();

  const handleChange: UploadProps["onChange"] = (info) => {
    if (info.file.status === "uploading") {
      setLoading(true);
      return;
    }
    if (info.file.status === "done") {
      // Get this url from response in real world.
      getBase64(info.file.originFileObj as File, (url) => {
        setLoading(false);
        setImageUrl(url);
      });
    }
  };
  const uploadButton = (
    <button style={{ border: 0, background: "none" }} type="button">
      {loading ? <LoadingOutlined /> : <PlusOutlined />}
      <div style={{ marginTop: 8 }}>Upload</div>
    </button>
  );

  // // 选择赛事
  // const handleChangeMatch = async (value: number) => {
  //   try {
  //     const { data, status } = await GetSelectByLeagueIdApi({
  //       leagueId: value,
  //     });
  //     if (status === 200) {
  //       setPlayerList(handleLabel(data.list,false));
  //     }
  
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };
  const handleLabel = (payload: any,type:boolean) => {
    const object: any = [];
    for (let i = 0; i < payload?.length; i++) {
      object.push({
        label: type?payload[i].value:payload[i].name,
        value: payload[i].id,
      });
    }
    return object;
  };
  // // 选择类型
  // const handleChangePersonnerType=(value:number)=>{
  //   setIsShowPlayer(value)
  // }


   // 自定义手机号校验规则
   const validatePhoneNumber = (_, value) => {
    const phoneRegEx = /^[1]([3-9])[0-9]{9}$/;
    if (!value) {
      // return Promise.reject(new Error('请输入手机号'));
      return Promise.resolve();
    } else if (!phoneRegEx.test(value)) {
      return Promise.reject(new Error('请输入有效的手机号'));
    } else {
      return Promise.resolve();
    }
  };
  
  return (
    <>
      {/* 创建球员 */}
      <Modal
        title={title}
        visible={isPersonnelVisible}
        destroyOnClose
        onOk={() => {
          proPersonnelForm
            .validateFields()
            .then((values) => {
              proPersonnelForm.resetFields();
              handlePersonnelOk(values);
            })
            .catch((info) => {
              console.log("Validate Failed:", info);
            });
        }}
        onCancel={handleCancel}
      >
        <Form
          form={proPersonnelForm}
          name="formProgram"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          autoComplete="off"
        >
          <Form.Item
            label="名称"
            name="name"
            rules={[{ required: true, message: "请输入球员名称" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="英文名"
            name="enName"
          >
            <Input />
          </Form.Item>
          {/* <Form.Item label="照片" name="photo"  >
            <Upload
              name="avatar"
              listType="picture-card"
              className="avatar-uploader"
              showUploadList={false}
              action={`${import.meta.env.VITE_API_URL}/player/uploadPlayerImage`}
              beforeUpload={beforeUpload}
              onChange={handleChange}
            >
              {imageUrl ? <img src={imageUrl} alt="avatar" style={{ width: '100%' }} /> : uploadButton}
            </Upload>
          </Form.Item> */}
          <Form.Item
            label="性别"
            name="gender"
            
          >
            <Select
              style={{ width: 120 }}
              // onChange={handleChange}
              options={[
                { value: "1", label: "男" },
                { value: "0", label: "女" },
              ]}
            />
          </Form.Item>
          <Form.Item
            label="年龄"
            name="age"
           
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="国籍"
            name="country"
            rules={[{ required: true, message: "请输入球员国籍" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item label="省份" name="province">
            <Input />
          </Form.Item>
          {/* <Form.Item label="联系方式" name="phone" rules={[
            {
              validator: validatePhoneNumber,
            },
          ]}>
            <Input />
          </Form.Item> */}
          <Form.Item
            label="关联赛事"
            name="leagueId"
          >
            <Select
              style={{ width: 392 }}
              disabled={isDisabled}
              // onChange={handleChangeMatch}
              options={userStore.matchList}状态
            />
          </Form.Item>
          {/* <Row style={{ marginLeft: "40px" }}>
            <Col span={11}>
              <Form.Item label="类型" name="type">
                <Select
                  style={{ width: 120, marginLeft: "5px" }}
                  onChange={handleChangePersonnerType}
                  options={typeList}
                />
              </Form.Item>
            </Col>
            {isShowPlayer===25 && <Col span={13}>
              <Form.Item label="球员" name="pid">
                <Select
                  style={{ width: 120, marginLeft: "5px" }}
                  showSearch
                  placeholder=""
                  optionFilterProp="label"
                  // onChange={onChange}
                  // onSearch={onSearch}
                  options={playerList}
                />
              </Form.Item>
            </Col>}
            
          </Row> */}
             <Form.Item label="设备号" name="deviceId">
            <Input />
          </Form.Item>
          <Form.Item label="所属俱乐部" name="club">
            <Input />
          </Form.Item>
          <Form.Item label="职业状态" name="status">
            <Select
              style={{ width: 120 }}
              // onChange={handleChange}
              options={statusList}
            />
          </Form.Item>
          <Form.Item label="备注" name="remark">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default AddEditPersonnel;
