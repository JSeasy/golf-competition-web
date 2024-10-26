import React, { useEffect, useRef, useState } from "react";
import { Button, Input, InputNumber, message, Popconfirm, Select, Space, Table } from "antd";
import {  GetByLeagueIdGroupApi, GetScheduleAsMatchListApi, GetStatisticalModifyListApi, UpdateStatisticalModifyListApi } from "./common/services";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { getMatchList } from "@/store/match";
import { type } from './../../utils/request';

const SeasonModification = () => {
  const dispatch = useAppDispatch()
  const userStore = useAppSelector(state => state.match)
  useEffect(() => {
    dispatch(getMatchList())
  }, [dispatch])
  // 定义表格数据
  const inputRefs:any = useRef({}); // 用来存储所有 Input 的 ref
  const [scheduleList, setScheduleList] = useState([]);
  const [leagueId, setLeagueId] = useState<number>();
  const [scheduleId, setScheduleId] = useState<any>(null);
  const [groupId, setGroupId] = useState<any>();
  const groupIdRef = useRef();
  const [groupList,setGroupList]=useState([]);
  const [dataSource, setDataSource] = useState([]);
  const [originalDataSource,setRriginalDataSource] = useState([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [columnsList,setColumnsList]=useState<any>([]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 100,
    total: 0,
  });
  const [loading, setLoading] = useState(false);

  const buttonList = [
    {
      type: "create",
      name: "新建排名",
    },
  ];
  let arr1=[]
  let arr2=[]
  for(let i=1;i<10;i++){
    arr1.push(
      {
        title: i,
        children: [
          {
            title: '0',
            dataIndex: i,
            key: i,
          },
  
        ],
        dataIndex: i,
        key: i,
      }
    )
    arr2.push(
      {
        title: i+9,
        children: [
          {
            title: '0',
            dataIndex: i+9,
            key: i+9,
          },
        ],
      }
    )
  }

  const columns = [
    {
      title: "Rank",
      dataIndex: "leagueRank",
      key: "leagueRank",
    },
    {
      title: '球洞 Hole',
      width:80,
      children: [
        {
          title: '标准杆 Par',
          dataIndex: 'age',
          key: 'age',
        },

      ],
    },
    ...arr1,
    {
      title: 'OUT',
      children: [
        {
          title: '0',
          dataIndex: 'out',
          key: 'out',
        },

      ],
    },
    ...arr2,
    // {
    //   title: "分组日期",
    //   dataIndex: "date",
    //   key: "date",
    // },
    {
      title: 'IN',
      children: [
        {
          title: '0',
          dataIndex: 'in',
          key: 'in',
        },
      ],
    },
  ];

  // 获取分组数据
  useEffect(() => {
 
  }, []);



  // 編輯
  const handleEdit=(item:any)=>{
        // 使用 setState 的回调函数确保最新的状态
        setDataSource((prevDataSource) => {
  
          const index = prevDataSource.findIndex((i: any) => i.playerId === item.playerId);
      
          if (index !== -1) {
            // 打印并查看找到的索引和当前的 dataSource
            console.log('编辑的行数据:', prevDataSource[index]);
      
            // 这里可以执行对找到的项进行的操作
            let newDataSource:any = prevDataSource.map((i: any) => {
              i.isProhibited=true
              if (i.playerId === item.playerId) {
                // 更新 isUpdate 状态为 true
                return { ...i, isUpdate: true,isProhibited:false };
              }
              return i;
            });
      
            // 设置新的 dataSource
            setDataSource(newDataSource);
      
            // 返回新的数据源（可以根据需要在此处进一步操作）
            return newDataSource;
          }
          return prevDataSource;
        });

  }

  // 保存
  const handleSave = async (record: any) => {
    let obj:any={}
    try {
      // 使用函数式更新获取最新的 dataSource
      setDataSource((prevDataSource) => {
        const updatedDataSource = prevDataSource.map((record: any,index:number) => {
          if (record.isUpdate) {
            const updatedRecord = { ...record };
            console.log(index)
            
            record.holeDataList.forEach((hole) => {
              const holeNumber = hole.holeNumber;
              const inputValue = inputRefs.current[holeNumber]?.input.value;
              if (inputValue !== undefined) {
                updatedRecord[holeNumber] = inputValue;
              }
            });
  
            updatedRecord.isUpdate = false;
            obj=updatedRecord
            return updatedRecord;
          }
          record.isProhibited=false
          return record;
        });
        obj.holeDataList.forEach((item:any)=>{
          item.strokes=obj[item.holeNumber]
          item.leagueId=leagueId
          item.scheduleId=obj.scheduleId
          item.playerId=obj.playerId
          item.playerName=obj.playerName
          item.holeNum=item.holeNumber
          delete item['score'];
        })
        

        return updatedDataSource; // 返回新的数据源
      });
  
      handleScheduleChange(obj.holeDataList[0].scheduleId)
      // 假设您有一个更新 API 进行保存
      const newHoleDataList = obj.holeDataList.filter((item:any) => {
        return item.strokes || item.strokes=='0'
      });
      const {data,status}=await UpdateStatisticalModifyListApi(newHoleDataList)
      if(status===200){
        message.success('修改成功');
        handleScheduleChange(obj.holeDataList[0].scheduleId)
      }else{
        handleScheduleChange(obj.holeDataList[0].scheduleId)
        
      }

    } catch (error) {
      console.error('保存失败:', error);
      message.error('保存失败，请重试');
    }
  };
  const handlecancel=(item:any)=>{
    setDataSource((prevDataSource) => {
      const index = prevDataSource.findIndex((i: any) => i.playerId === item.playerId);
  
      if (index !== -1) {
        // 打印并查看找到的索引和当前的 dataSource
        console.log('编辑的行数据:', prevDataSource[index]);
  
        // 这里可以执行对找到的项进行的操作
        let newDataSource:any = prevDataSource.map((i: any) => {
          if (i.playerId === item.playerId) {
            // 更新 isUpdate 状态为 true
            return { ...i, isUpdate: false };
          }
          i.isProhibited=false
          return i;
        });
  
        // 设置新的 dataSource
        setDataSource(newDataSource);
  
        // 返回新的数据源（可以根据需要在此处进一步操作）
        return newDataSource;
      }
      return prevDataSource;
    });

  }
  

 


 

  const onSelectChange = (selectedRowKeys: string[]) => {
    setSelectedRowKeys(selectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };


  // 选择赛事
  const handleMatchChange=async (value:number)=>{
    try{
      const {data,status}=await GetScheduleAsMatchListApi({id:value})
      if(status===200){
        setScheduleList(handleLabel(data))
        setLeagueId(value)
      }

      const group = await GetByLeagueIdGroupApi({
        pageSize: 100,
        pageNum: 1,
        leagueId: value,
      });
      if(group.status===200){
        setGroupList(handleLabel(group.data.list))
      }
    }catch(error){
      console.log(error)
    }
  }

// 选择赛程
  const handleScheduleChange=async(value:number)=>{

    setScheduleId(value)
    try{
      if(!leagueId){
        message.error('请先选择赛事')
      }

      const {data,status}=await GetStatisticalModifyListApi({leagueId:leagueId,scheduleId: value})

        if(status===200){ 
          setColumnsList([])
          setDataSource([])
          setRriginalDataSource([])
          let dataList:any=[]      
          if(data?.length){
            // let leagueScoreArr=[]
            let hole1:any=[]
            let hole2:any=[]
            for(let i=0;i<data[0].holeDataList.length;i++){
              if(i<9){
                hole1.push(
                  {
                    title: data[0].holeDataList[i].holeNumber,
                    children: [
                      {
                        title: data[0].holeDataList[i].par,
                        dataIndex: data[0].holeDataList[i].holeNumber,
                        key: data[0].holeDataList[i].holeNumber,
                        render: (_, record) => (
                          record.isUpdate?
                          <Input 
                          controls={false}
                    defaultValue={record[data[0].holeDataList[i].holeNumber]}
                    ref={(input) => (inputRefs.current[data[0].holeDataList[i].holeNumber] = input)}
                    onKeyUp={() => handleInputChange(data[0].holeDataList[i].holeNumber)} 
                    placeholder=""
                    maxLength={16}
                    style={{padding:'0',width:'50px'}}
                  />:
                  record[data[0].holeDataList[i].holeNumber]
                        ),
                      },
                    ],
                  }
                )
              }
  
              if(i>=9){
                hole2.push(
                  {
                    title: data[0].holeDataList[i].holeNumber,
                    children: [
                      {
                        title: data[0].holeDataList[i].par,
                        dataIndex: data[0].holeDataList[i].holeNumber,
                        key: data[0].holeDataList[i].holeNumber,
                        render: (_, record) => (
                          record.isUpdate?
                          <Input
                          controls={false}
                          defaultValue={record[data[0].holeDataList[i].holeNumber]}
                          ref={(input) => (inputRefs.current[data[0].holeDataList[i].holeNumber] = input)}
                          onKeyUp={() => handleInputChange(data[0].holeDataList[i].holeNumber)} 
                          placeholder=""
                          maxLength={16}
                          style={{padding:'0',width:'50px'}}
                        />:
                        record[data[0].holeDataList[i].holeNumber]
                        ),
                      },
                    ],
                  }
                )
              }
            }
            // for(let i=0;i<data[0].leagueScore.length;i++){
            //   leagueScoreArr.push(
            //     {
            //       title: data[0].leagueScore[i].scheduleShortName,
            //       children: [
            //         {
            //           title: data[0].leagueScore[i].par,
            //                 dataIndex: data[0].leagueScore[i].scheduleShortName,
            //                 key: data[0].leagueScore[i].scheduleShortName,
            //         },
            //       ],
            //     }
            //   )
            // }
            setColumnsList([
              {
                title: "Rank",
                dataIndex: "leagueRank",
                key: "leagueRank",
              },
              {
                title: '球洞 Hole',
                children: [
                  {
                    title: '标准杆 Par',
                    dataIndex: 'playerName',
                    key: 'playerName',
                    width:100,
                    render: (_, record) => (
                      record.isUpdate?
                      record.playerName +'(strokes)':
                    record.playerName
                    ),
                  },
          
                ],
              },
              ...hole1,
              {
                title: 'OUT',
                children: [
                  {
                    title: data[0].outData.par,
                    dataIndex: 'out',
                    key: 'out',
                  },
          
                ],
              },
              ...hole2,
              {
                title: 'IN',
                children: [
                  {
                    title: data[0].inData.par,
                    dataIndex: 'in',
                    key: 'in',
                  },
          
                ],
              },
              // ...leagueScoreArr
              ,{
              title: "操作",
              key: "action",
              width:100,
              render: (_, record) => (
                <Space size="middle">
                  {!record.isUpdate?<a  style={{
    pointerEvents: record.isProhibited ? 'none' : 'auto',}}   onClick={() => handleEdit(record)}>编辑</a>:
                  <div><a onClick={() => handleSave(record)}>保存</a> <a onClick={() => handlecancel(record)}>取消</a></div>}
                </Space>
              ),
            }])
            data.forEach((item:any)=>{
              let holeScore:any={}
              let leagueScoreList:any={}
              item.holeDataList.forEach((i:any) => {
                // console.log(i)
                leagueScoreList[`${i.holeNumber}`] = i.strokes?`${i.strokes}`:''
              });
              item.leagueScore.forEach((y:any) => {
                holeScore[`${y.scheduleShortName}`] = `${y.strokeS}`
              });
              dataList.push({
                leagueRank:item.leagueRank,
                playerName:item.playerName,
                out:item.outData.strokes?item.outData.strokes:'',
                in:item.inData.strokes?item.inData.strokes:'',
                ...holeScore,
                ...leagueScoreList,
                leagueScore:item.leagueScore?item.leagueScore:'',
                holeDataList:item.holeDataList,
                playerId:item.playerId,
                scheduleId:item.scheduleId,
                isUpdate:false,
                isProhibited:false,
                groupId:item.groupId
              })
            })
            console.log(dataList)
            
            setRriginalDataSource(dataList)
            if(groupIdRef.current){
              let newData:any = dataList.filter((item: any) => Number(item.groupId) === Number(groupIdRef.current));
              setDataSource(newData)
              return
            }

            setDataSource(dataList)
            
          }
        }
     
    }catch(error){
      console.log(error)
    }
  }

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

  const handleInputChange=(holeNumber:any)=>{
    const inputValue:any = inputRefs.current[holeNumber].input.value; // 获取当前输入框的值
    console.log(holeNumber,inputValue)
  }

    //选择组
    const handleGroupChange=async (value:number)=>{
      if(!value){
        return 
      }
      groupIdRef.current = value;
      setGroupId(value)
      // console.log(value,dataSource)
      if(!dataSource.length){
        message.error('请先选择赛事赛程！')
      }
      let newData:any = originalDataSource.filter((item: any) => Number(item.groupId) === Number(value));
      console.log(newData)
      setDataSource(newData)

    }
    // 刷新数据
    const handleRefreshData=()=>{
      if(!scheduleId){
        message.error('请先选择赛程！')
        return
      }
      handleScheduleChange(scheduleId)
    }

  
  return (
    <>
      <Space style={{margin:'30px 0'}}>
        <text>赛事</text>
        <Select
          style={{ width: 392 }}
          onChange={handleMatchChange}
          options={userStore.matchList}
        />

        <text>赛程</text>
        <Select
          style={{ width: 392 }}
          onChange={handleScheduleChange}
          options={scheduleList}
        />

        <text>组</text>
        <Select
          style={{ width: 392 }}
          onChange={handleGroupChange}
          options={groupList}
        />

        <Button type="primary"  onClick={handleRefreshData}>刷新数据</Button>
      </Space>
      

      
     

      {/* <Table
        columns={columnsList.length?columnsList:columns}
        dataSource={dataSource}
        rowSelection={rowSelection}
        rowKey={(record) => record.id}
        pagination={pagination}
        loading={loading}
      /> */}

<Table
        columns={columnsList.length?columnsList:columns}
        scroll={{ y: 500 }} // 设置纵向滚动高度
        dataSource={dataSource}
        // rowKey={(record) => record.id}
        pagination={pagination}
        loading={loading}
      /> 


    </>
  );
};

export default SeasonModification;
