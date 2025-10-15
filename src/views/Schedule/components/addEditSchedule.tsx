import {
  Button,
  DatePicker,
  Form,
  Input,
  message,
  Modal,
  notification,
  Select,
  Space,
} from "antd";
import { useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";
import { RootState } from "@/store";
import { getMatchList, getPersonnelList } from "@/store/match";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import {
  GetByLeagueIdGroupApi,
  GetByLeagueIdPlayerApi,
  GetScheduleAsMatchListApi,
  GetScheduleIdListApi,
  GetSelectByLeagueIdApi,
  PostAddScheduleListApi,
  PostCupyScheduleListApi,
  PostUpdateScheduleApi,
} from "../common/services";
import { ignore } from "antd/lib/theme/useToken";
import type { NotificationArgsProps } from 'antd';
import * as React from "react";
import { cpuUsage } from "process";
import Schedule from './../index';

type NotificationPlacement = NotificationArgsProps['placement'];

const Context = React.createContext({ name: 'Default' });
type TProps = {
  isScheduleVisible: boolean;
  id: string;
  title: string;
  handleUpdateVisible: (value: boolean, type: string) => void;
};

const AddEditSchedule = ({
  isScheduleVisible,
  id,
  title,
  handleUpdateVisible,
}: TProps) => {
  const [proScheduleForm] = Form.useForm();
  const [options, setOptions] = useState<string[]>([]); // 记录已选人员
  const [playerList, setPlayerList] = useState<any>([]);
  const [optionsItem, setOptionsItem] = useState<any>([]);
  const [alphabetic, setAlphabetic] = useState<any>([]); // 记录已选人员
  const [isDisabled, setIsDisabled] = useState(false);
  const [courtList, setCourtList] = useState([]);
  const [scheduleId1,setScheduleId1]= useState<any>(null);
  const [leagueId, setLeagueId] = useState<any>();
  const [scheduleList, setScheduleList] = useState([]);
  const [api, contextHolder] = notification.useNotification();
  const [modalWidth, setModalWidth] = useState(600);
  const [personnelGroupList, setPersonnelGroupList] = useState([]);//从网页获取到的人员及分组
  const [playerEnNameList, setplayerEnNameList] = useState([]);//记录球员的英文名和id
  const dispatch = useAppDispatch();
  const userStore = useAppSelector((state) => state.match);

  useEffect(() => {
    dispatch(getMatchList());
  }, [dispatch]);

  useEffect(() => {
    proScheduleForm.resetFields();
    setModalWidth(600); 
    setIsDisabled(false);
    setCourtList([]);
    if (id) {
      setIsDisabled(true);
      initFormData();
    }
  }, [isScheduleVisible]); // 回显form表单数据

  const initFormData = async () => {
    try {
      const { status, data, msg } = await GetScheduleIdListApi({
        scheduleId: id,
      });
      if (status !== 200) {
        return message.error(msg);
      }
      handleSelectLeague(data.gfSchedule.leagueId, data);
    } catch (error) {
      console.log(error);
    }
  };

  // 自动创建分组信息
  // const handleAutomaticallyGroups=()=>{
  //   // 转换函数
  //   const nameToIdMap:any = {};
  //   playerEnNameList.forEach(item => {
  //     const name = item.enName.replace(/,/g, ' ').replace(/\s+/g, ' ').trim();
  //     nameToIdMap[name] = item.id;
  //   });

  //   let globalOrder = 1;

  //   const result:any = personnelGroupList.map((groupObj,index) => {
  //     const playerIds = groupObj.players.map(player => {
  //       const cleanName = player.name.replace(/,/g, ' ').replace(/\s+/g, ' ').trim();
  //       console.log(nameToIdMap,cleanName,'0000000')
  //       const playerId = nameToIdMap[cleanName] || null;

  //       return {
  //         playerId,
  //         orderNum: globalOrder++ // 全局递增
  //       };
  //     });

  //     return {
  //       groupId: alphabetic[index].id,
  //       playerIds
  //     };
  //   });
  //   return result
  // }

  const handleScheduleOk = async (value: any) => {
    const startTime = value.startTime.format("YYYY-MM-DD HH:mm:ss");
    const endTime = value.endTime?value.endTime.format("YYYY-MM-DD HH:mm:ss"):null;
    const group1 = value.group.filter((item: any) => {
      if(item.playerIds.length !== 0){
        return { groupId: item.groupId, playerIds: item.playerIds };
      }
    });
    let orderNum = 1;
    console.log(group1,'itemitemitem')
    const group = group1.map((group: any) => ({
      groupId: group.groupId,
      playerIds: group.playerIds.map((playerId:number) => ({
        playerId: playerId,
        orderNum: orderNum++
      }))
    }));
    console.log(group,'groupgroupgroup')
    const obj = id
      ? { gfSchedule: { ...value, id, startTime, endTime }, group }
      : { gfSchedule: { ...value, startTime, endTime }, group };
    delete obj.gfSchedule.group;

    try {
      const { status,data } = id
        ? await PostUpdateScheduleApi({ ...obj })
        : await PostAddScheduleListApi({ ...obj });
      if (status !== 200) {
        message.error("操作失败");
        return;
      }
      if(id){
        message.success("编辑成功")
      }else{
        const scheduleId2=data
        if(scheduleId1){
          handleCupy(scheduleId2)
        }

        message.success("创建成功")
        openNotification('top');
      }
      id
        ? handleUpdateVisible(false, "edit")
        : handleUpdateVisible(false, "add");
    } catch (error) {
      console.log(error);
    }
  };

  const handleCupy=async(scheduleId2:number)=>{
    await PostCupyScheduleListApi({scheduleId1:scheduleId1,scheduleId2:scheduleId2})
  }

  const openNotification = (placement: NotificationPlacement) => {
    api.info({
      message: `请及时添加球洞信息`,
      description: '',
      placement,
    });
  };

  const handleCancel = () => {
    handleUpdateVisible(false, "");
  };

  const handleSelectLeague = async (value: number, info:any) => {
    setScheduleId1(null)
    const groupRes = await GetByLeagueIdGroupApi({
      pageSize: 1000,
      pageNum: 1,
      leagueId: value,
    });
    const playerRes = await GetByLeagueIdPlayerApi({
      pageSize: 1000,
      pageNum: 1,
      leagueId: value,
    });
    setModalWidth(1800)
    setLeagueId(value);
    handleGetSelectByLeagueId(value);
    setOptions(handleLabel(playerRes.data.list));
    setPlayerList(handleLabel(playerRes.data.list));
  //   const arr2: {
  //     id: number;
  //     enName: string;
  // }[]=[]
  //   for(let i=0;i<playerRes.data.list.length;i++){
  //    const obj:{
  //     id: number;
  //     enName: string;
  //    }={
  //      id:playerRes.data.list[i].id,
  //      enName:playerRes.data.list[i].enName.replace(" ", ", "),
  //    }
  //    arr2.push(obj)
  //   }
  //   setplayerEnNameList(arr2)
    setAlphabetic(groupRes.data.list);
    console.log(JSON.stringify(groupRes.data.list) ,'{alphabetic[name]?.name}{alphabetic[name]?.name}');
    const length = groupRes.data.list.length;
    const arr = Array.from({ length }, () => []);
    setOptionsItem(arr);
    if (info.gfSchedule) {
      const idIndexMap = {};
      groupRes.data.list.forEach((item, index) => {
        idIndexMap[item.id] = index;
      });

      // 对 group 数组进行排序
      info.group.sort((a, b) => {
        return idIndexMap[a.groupId] - idIndexMap[b.groupId];
      });

      proScheduleForm.setFieldsValue({
        ...info.gfSchedule,
        startTime: dayjs(info.gfSchedule.startTime, "YYYY-MM-DD HH:mm:ss"),
        endTime: info.gfSchedule.endTime?dayjs(info.gfSchedule.endTime, "YYYY-MM-DD HH:mm:ss"):"",
        group: info.group
          ? info.group.map((item) => {
            const a:any=[]
            item.playerIds.forEach((i)=>{a.push(i.playerId)})
            return {
              groupId: item.groupId.toString(),
              playerIds: a,
            }
          })
          : [],
      });


      setTimeout(() => {
        const arr1 = info.group.map((item) => {
          const a:any=[]
          item.playerIds.forEach((i)=>{a.push(i.playerId)})
          return a;
        });
        const arr2 = arr1.map((group) =>{
         return handleLabel(playerRes.data.list).filter((item) => {
            if (group.includes(item.value)) {
              return item;
            }
          })
        }
        );
        setOptionsItem(arr2);
        const flatArray = arr2.flat();
        const uniqueFlatArray = Array.from(
          new Set(flatArray.map(JSON.stringify))
        ).map(JSON.parse);
        const resultArray = handleLabel(playerRes.data.list).filter(
          (mainItem) =>
            !uniqueFlatArray.some(
              (nestedItem) => nestedItem.value === mainItem.value
            )
        );
        console.log(resultArray, "resultArray");
        setOptions(resultArray);
      }, 500);
    } else {
      proScheduleForm.setFieldsValue({
        group: groupRes.data.list.map((item) => ({
          groupId: item.id.toString(),
          playerIds: [],
        })),
      });
    }

    const {data,status}=await GetScheduleAsMatchListApi({id:value})
    if(status===200){
      const arr=handleLabel(data)
      arr.unshift({label: '取消选择', value: ''})
      setScheduleList(arr)
    }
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

  const handleSelectPerson = (value, option, name) => {
    optionsItem[name] = option;
    setOptionsItem(optionsItem);
    const flatArray = optionsItem.flat();
    const uniqueFlatArray = Array.from(
      new Set(flatArray.map(JSON.stringify))
    ).map(JSON.parse);
    const resultArray = playerList.filter(
      (mainItem) =>
        !uniqueFlatArray.some(
          (nestedItem) => nestedItem.value === mainItem.value
        )
    );
    setTimeout(() => {
      setOptions(resultArray);
    }, 200);
  };

  // 获取球场信息
  const handleGetSelectByLeagueId = async (leagueId: any) => {
    const { data, status } = await GetSelectByLeagueIdApi({
      id: leagueId,
    });
    if (status === 200) {
      setCourtList(handleLabel(data));
      setPersonnelGroupList(JSON.parse(data[0].remark))
    }
  };

    // 选择要复用的赛程
    const handleSelectSchedule=(value:any)=>{
      setScheduleId1(value)
      console.log(value)
    }
  


  const contextValue = useMemo(() => ({ name: 'Ant Design' }), []);
  return (
    <>
      <Context.Provider value={contextValue}>
      {contextHolder}
      <Modal
        title={title}
        visible={isScheduleVisible}
        destroyOnClose
        onOk={() => {
          proScheduleForm
            .validateFields()
            .then((values) => {
              proScheduleForm.resetFields();
              handleScheduleOk(values);
            })
            .catch((info) => {
              console.log("Validate Failed:", info);
            });
        }}
        onCancel={() => {
          handleCancel(); 
        }}
        width={modalWidth}
        style={{height:"800px"}}
      >
        <Form
          form={proScheduleForm}
          name="formProgram"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          autoComplete="off"
        >
          <Space size={50}>
            <div style={{width:'500px'}}>
              <Form.Item
                label="赛程名称"
                name="name"
                rules={[{ required: true, message: "请输入赛程名称" }]}
              >
                <Input />
              </Form.Item>
              {/* <Form.Item
            label="地点"
            name="address"
            rules={[{ required: true, message: "请输入赛程地点" }]}
          >
            <Input />
          </Form.Item> */}
              <Form.Item
                label="关联赛事"
                name="leagueId"
                rules={[{ required: true, message: "请选择赛事" }]}
              >
                <Select
                  style={{ width: 417 }}
                  onChange={handleSelectLeague}
                  disabled={isDisabled}
                  options={userStore.matchList}
                />
              </Form.Item>
              <Form.Item
                label="球场"
                name="courseId"
                rules={[{ required: true, message: "请选择球场" }]}
              >
                <Select
                  style={{ width: 417 }}
                  // onChange={handleChange}
                  options={courtList}
                />
              </Form.Item>

              <Form.Item label="开始时间" name="startTime" rules={[{ required: true, message: "请选择开始时间" }]}>
                <DatePicker
                  showTime
                  format="YYYY-MM-DD HH:mm:ss"
                  onChange={(value, dateString) => {
                    console.log("Selected Time: ", value);
                    console.log("Formatted Selected Time: ", dateString);
                  }}
                />
              </Form.Item>
              <Form.Item label="结束时间" name="endTime">
                <DatePicker
                  showTime
                  format="YYYY-MM-DD HH:mm:ss"
                  onChange={(value, dateString) => {
                    console.log("Selected Time: ", value);
                    console.log("Formatted Selected Time: ", dateString);
                  }}
                />
              </Form.Item>
              <Form.Item label="赛程状态" name="status">
                <Select
                  style={{ width: 120 }}
                  options={[
                    { value: "0", label: "未开始" },
                    { value: "1", label: "进行中" },
                    { value: "2", label: "已结束" },
                  ]}
                />
              </Form.Item>
              <Form.Item label="复用赛程" name="scheduleId1">
                <Select
                  style={{ width: 120 }}
                  onChange={handleSelectSchedule}
                  options={scheduleList}
                />
              </Form.Item>
            </div>
            <div style={{width:'500px',height:'400px',overflow:'auto'}}>
            <Form.List name="group">
  {(fields, { add, remove }) => (
    <>
      {fields.map(({ key, name, ...restField }) => {
        // 获取整个 group 列表
        const groupList = proScheduleForm.getFieldValue("group") || [];

        // 当前这一项的 groupId
        const groupId = groupList[name]?.groupId;

        // 根据 groupId 去 alphabetic 中找对应的 name
        const groupName =
          alphabetic.find((item) => String(item.id) === String(groupId))?.name || "未知组";

        return (
          <Space
            key={key}
            style={{
              display: "flex",
              marginBottom: 8,
              marginLeft: 20,
            }}
            align="baseline"
          >
            <span style={{ display: "inline-block", width: "70px" }}>
              {groupName}
            </span>

            <Form.Item {...restField} name={[name, "playerIds"]}>
              <Select
                showSearch
                mode="multiple"
                allowClear
                optionFilterProp="label"
                style={{ width: "360px" }}
                placeholder="请选择人员"
                onChange={(value, option) =>
                  handleSelectPerson(value, option, name)
                }
                options={options}
              />
            </Form.Item>
          </Space>
        );
      })}
    </>
  )}
</Form.List>

            </div>
          </Space>
        </Form>
      </Modal>
      </Context.Provider>
    </>
  );
};

export default AddEditSchedule;
