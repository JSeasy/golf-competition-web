import React, { useState, useEffect, useRef } from 'react';
import { Layout, List, message, Select, Space, Table, Input, Button } from 'antd';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { getMatchList } from '@/store/match';
import { GetByLeagueIdGroupApi, GetScheduleAsMatchListApi, GetStatisticalSeasonListApi, savePlayerDataApi } from './common/services';
import { autoBatchEnhancer } from '@reduxjs/toolkit';
import "./index.css";
import { getgroups } from 'node:process';

const { Header, Content, Sider } = Layout;

const SeasonModification = () => {
  const dispatch = useAppDispatch();
  const userStore = useAppSelector((state) => state.match);

  useEffect(() => {
    dispatch(getMatchList());
  }, [dispatch]);

  const [leagueId, setLeagueId] = useState<number>();
  const [schedule,setSchedule]=useState<number>();
  const playerIdRef = useRef<number | null>(null); // 创建一个ref来保存playerId
  const groupIdRef = useRef<number | null>(null);
  const scheduleRef = useRef<number | null>(null);
  const [scheduleList, setScheduleList] = useState([]);
  const [groupList, setGroupList] = useState([]);
  const [playerData, setPlayerData] = useState([]);
  const [originalDataSource,setOriginalDataSource] = useState([]);
  const [selectedPlayer, setSelectedPlayer] = useState<any>(null); // 当前选中的玩家
  const [isEditing, setIsEditing] = useState(false); // 控制编辑状态
  const [leagueData, setLeagueData] = useState<any>({}); // 外层赛事数据

  // 表格列配置
  const columns = [
    
    {
      title: '赛程数据',
      dataIndex: 'leagueValue',
      key: 'leagueValue',
      align:'center',
      render: (text: any, record: any,index: number) => (
        index!==0?(
        isEditing ? (
          <Input
            defaultValue={text}
            onChange={(e) => handleInputChange(e.target.value, 'leagueValue', record.marker1, true)} // 修改外层数据
          />
        ) : (
          text
        )):''
      ),
    },
    { title: '', dataIndex: 'label', key: 'label',align:'center',width:500,render: (text: any, record: any) => (
      <div style={{ color: '#333' ,fontWeight:'bold',fontSize:'18px'}}>{text}</div>
      
    ),},
    {
      title: '赛事数据',
      dataIndex: 'scheduleValue',
      key: 'scheduleValue',
      align:'center',
      render: (text: any, record: any) => (
        isEditing ? (
          <Input
            defaultValue={text}
            onChange={(e) => handleInputChange(e.target.value, 'scheduleValue', record.marker2, false)} // 修改赛程数据
          />
        ) : (
          text
        )
      ),
    },
  ];

  // 选择赛事
  const handleMatchChange = async (value: number) => {
    try {
      const { data, status } = await GetScheduleAsMatchListApi({ id: value });
      if (status === 200) {
        setScheduleList(handleLabel(data));
        setLeagueId(value);
      }
      const group = await GetByLeagueIdGroupApi({
        pageSize: 100,
        pageNum: 1,
        leagueId: value,
      });
      if(group.status===200){
        setGroupList(handleLabel(group.data.list))
      }
    } catch (error) {
      console.log(error);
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

  // 选择赛程
  const handleScheduleChange = async (value: number) => {
    scheduleRef.current=value
    setPlayerData([])
    setOriginalDataSource([])
    setSelectedPlayer(null)
    setLeagueData({
      // todayScore: '',
      // totalScore:'',
      // totalStrokes: '',
      // fairwayHit: '',
      // fairwayHitPer: '',
      // greensHit: '',
      // greensInPer: '',
      // fairAccurate: '',
      // parNum: '',
      // putts: '',
      // birdies: '',
      // eagles: '',
      // bogeys: ''
    })
    try {
      if (!leagueId) {
        message.error('请先选择赛事');
        return;
      }
      const { data, status } = await GetStatisticalSeasonListApi({
        leagueId: leagueId,
        scheduleId: value,
      });
      setSchedule(value)
      if (status === 200) {
        setOriginalDataSource(data)
        const data1=groupIdRef.current?data.filter((item: any) => Number(item.groupId) === Number(groupIdRef.current)):data
        setPlayerData(data1)
        if(data1.length){
          const selected = data1[0]
          console.log(selected)

          setSelectedPlayer(selected);
          setLeagueData(selected);
          playerIdRef.current = selected.playerId
        }
        
      }
    } catch (error) {
      console.log(error);
    }
  };

  // 点击姓名展示对应赛事和赛程数据
  const handlePlayerClick = (playerId: number|null,data:any) => {
    if(isEditing && !data){
      return
    }
    setIsEditing(false);
    playerIdRef.current = playerId; // 将playerId保存到ref中
    let selected:any={}
    if(data){
      selected= data.find((player: any) => player.playerId === playerId);
    }else{
      selected= playerData.find((player: any) => player.playerId === playerId);
    }
    setSelectedPlayer(selected);
    // 同时初始化外层数据
    // setLeagueData({
    //   // todayScore: selected.todayScore,
    //   // totalScore: selected.totalScore,
    //   // totalStrokes: selected.totalStrokes,
    //   // fairwayHit: selected.fairwayHit,
    //   // fairwayHitPer: selected.fairwayHitPer,
    //   // greensHit: selected.greensHit,
    //   // greensInPer: selected.greensInPer,
    //   // fairAccurate: selected.fairAccurate,
    //   // parNum: selected.parNum,
    //   // putts: selected.putts,
    //   // birdies: selected.birdies,
    //   // eagles: selected.eagles,
    //   // bogeys: selected.bogeys
    // });
    setLeagueData(selected)
  };

  // 更新选中的玩家数据（只修改选中的玩家数据）
  const handleInputChange = (value: string, field: string, label: string, isLeagueData: boolean) => {
    if (!selectedPlayer) return;

    if (isLeagueData) {
      // 修改外层赛事数据
      setLeagueData((prevData) => ({
        ...prevData,
        [label]: value, // 更新对应的外层数据
      }));
    } else {
      // 修改赛程数据，保持之前的修改
      setSelectedPlayer((prevPlayer: any) => {
        const updatedPlayer = { 
          ...prevPlayer, 
          leagueStatistics: { 
            ...prevPlayer.leagueStatistics, // 保留之前的赛程数据
            [label]: value, // 更新对应字段的赛程数据
          }
        };
        console.log(updatedPlayer,'------')
        return updatedPlayer; // 返回更新后的玩家数据
      });
    }
  };

  // 根据选中的玩家数据构造表格数据
  const getPlayerDetails = () => {
    if (!selectedPlayer) return [];

    const details = [
      {
        label: '排名',
        leagueValue: leagueData.leagueRank,
        scheduleValue: selectedPlayer.leagueStatistics.leagueRank,
        marker1:'todayScore',
        marker2:'todayScore'
      },
      {
        label: '今日得分',
        leagueValue: leagueData.todayScore,
        scheduleValue: selectedPlayer.leagueStatistics.todayScore,
        marker1:'todayScore',
        marker2:'todayScore'
      },
      {
        label: '总得分',
        leagueValue: leagueData.totalScore,
        scheduleValue: selectedPlayer.leagueStatistics.totalScore,
        marker1:'totalScore',
        marker2:'totalScore'
      },
      {
        label: '全部击打杆数',
        leagueValue: leagueData.totalStrokes,
        scheduleValue: selectedPlayer.leagueStatistics.totalStrokes,
        marker1:'totalStrokes',
        marker2:'totalStrokes'
      },
      {
        label: '上球道数',
        leagueValue: leagueData.fairwayHit,
        scheduleValue: selectedPlayer.leagueStatistics.fairwayHit,
        marker1:'fairwayHit',
        marker2:'fairwayHit'
      },
      {
        label: '上球道率',
        leagueValue: leagueData.fairwayHitPer,
        scheduleValue: selectedPlayer.leagueStatistics.fairwayHitPer,
        marker1:'fairwayHitPer',
        marker2:'fairwayHitPer'
      },
      {
        label: '标准杆上果岭',
        leagueValue: leagueData.greensHit,
        scheduleValue: selectedPlayer.leagueStatistics.greensInRegulation,
        marker1:'greensHit',
        marker2:'greensInRegulation'
      },
      {
        label: '上果岭率',
        leagueValue: leagueData.greensInPer,
        scheduleValue: selectedPlayer.leagueStatistics.greensInPer,
        marker1:'greensInPer',
        marker2:'greensInPer'
      },

      {
        label: '开球准确率',
        leagueValue: leagueData.fairAccurate,
        scheduleValue: selectedPlayer.leagueStatistics.drivingAccuracy,
        marker1:'fairAccurate',
        marker2:'drivingAccuracy'
      },
      {
        label: '开球距离',
        leagueValue: leagueData.drivingDistance,
        scheduleValue: selectedPlayer.leagueStatistics.drivingDistance,
        marker1:'drivingDistance',
        marker2:'drivingDistance'
      },
      {
        label: 'par数量',
        leagueValue: leagueData.parNum,
        scheduleValue: selectedPlayer.leagueStatistics.parNum,
        marker1:'parNum',
        marker2:'parNum'
      },
      {
        label: '平均推杆数',
        leagueValue: leagueData.puttsPer,
        scheduleValue: selectedPlayer.leagueStatistics.puttsPerRound,
        marker1:'puttsPer',
        marker2:'puttsPerRound'
      },
      {
        label: '小鸟球',
        leagueValue: leagueData.birdies,
        scheduleValue: selectedPlayer.leagueStatistics.birdies,
        marker1:'birdies',
        marker2:'birdies'
      },
      {
        label: '老鹰球',
        leagueValue: leagueData.eagles,
        scheduleValue: selectedPlayer.leagueStatistics.eagles,
        marker1:'eagles',
        marker2:'eagles'
      },
      {
        label: 'bogeys数',
        leagueValue: leagueData.bogeys,
        scheduleValue: selectedPlayer.leagueStatistics.bogeys,
        marker1:'bogeys',
        marker2:'bogeys'
      },
      {
        label: '三杆洞的平均杆数',
        leagueValue: leagueData.avgThreeParStroke,
        scheduleValue: selectedPlayer.leagueStatistics.avgThreeParStroke,
        marker1:'avgThreeParStroke',
        marker2:'avgThreeParStroke'
      },
      {
        label: '四杆洞的平均杆数',
        leagueValue: leagueData.avgFourParStroke,
        scheduleValue: selectedPlayer.leagueStatistics.avgFourParStroke,
        marker1:'avgFourParStroke', 
        marker2:'avgFourParStroke'
      },
      {
        label: '五杆洞的平均杆数',
        leagueValue: leagueData.avgFiveParStroke,
        scheduleValue: selectedPlayer.leagueStatistics.avgFiveParStroke,
        marker1:'avgFiveParStroke',
        marker2:'avgFiveParStroke'
      }
    ];
    return details;
  };

  // 保存选中玩家的数据
  const handleSave = async () => {
    if (!selectedPlayer) {
      message.error('没有选中玩家');
      return;
    }

    try {
      // 提交保存选中玩家的数据
      // const updatedPlayerData = {
      //   playerId: selectedPlayer.playerId,
      //   leagueData: {
      //     ...leagueData, // 使用外层的赛事数据
      //   },
      //   scheduleData: selectedPlayer.leagueStatistics, // 赛程数据
      // };

      const data=leagueData
      data.leagueStatistics=selectedPlayer.leagueStatistics
     const {status}= await savePlayerDataApi(data); // 调用保存的 API
     if(status===200){

      const { data, status } = await GetStatisticalSeasonListApi({
        leagueId: leagueId,
        scheduleId: schedule,
      });
      if (status === 200) {
         const data1=groupIdRef.current?data.filter((item: any) => Number(item.groupId) === Number(groupIdRef.current)):data
        setPlayerData(data1)
        setOriginalDataSource(data1)
        setIsEditing(false);
        message.success('保存成功');
        const playerId=playerIdRef.current
        handlePlayerClick(playerId,data1)

      }
     }

    } catch (error) {
      message.error('保存失败');
      console.log(error);
    }
  };

  // 切换编辑模式
  const toggleEditMode = () => {
    if (isEditing) {
      // 处于编辑状态，保存数据
      handleSave();
    }
    setIsEditing(!isEditing);
  };
  // 取消编辑
  const onCancel=async()=>{
    try{
      setIsEditing(false);
      const { data, status } = await GetStatisticalSeasonListApi({
        leagueId: leagueId,
        scheduleId: schedule,
      });
      if (status === 200) {
        const data1=groupIdRef.current?data.filter((item: any) => Number(item.groupId) === Number(groupIdRef.current)):data
        setPlayerData(data1)
        setOriginalDataSource(data1)
        setIsEditing(false);
        // message.success('保存成功');
        const playerId=playerIdRef.current
        handlePlayerClick(playerId,data1)
  
      }
    }catch(err){
      console.log(err)
    }

  }

   //选择组
   const handleGroupChange=async (value:number)=>{
    console.log(scheduleRef.current)
    if(!scheduleRef.current){
      message.error('请先选择赛程！')
      return 
    }  
    groupIdRef.current = value;
    // if(!playerData.length){
    //   message.error('请先选择赛事赛程！')
    // }
    handleScheduleChange(scheduleRef.current)
    // let newData:any = originalDataSource.filter((item: any) => Number(item.groupId) === Number(value));
    // console.log(newData)
    // setPlayerData(newData)
  }

      // 刷新数据
      const handleRefreshData=()=>{
        if(!scheduleRef.current){
          message.error('请先选择赛程！')
          return
        }
        handleScheduleChange(scheduleRef.current)
      }
  




  return (
    <Layout style={{ height: '100%',overflow:'hidden' }}>
      <Header style={{ padding: '10px', background: '#F5F5F5' }}>
        <Space>
          <span>赛事</span>
          <Select
            style={{ width: 250 }}
            onChange={handleMatchChange}
            options={userStore.matchList}
            placeholder="请选择赛事"
          />
          <span>赛程</span>
          <Select
            style={{ width: 250 }}
            onChange={handleScheduleChange}
            options={scheduleList}
            placeholder="请选择赛程"
          />
            <span>组</span>
        <Select
          style={{ width: 250 }}
          onChange={handleGroupChange}
          options={groupList}
        />
          
          

          <Button onClick={toggleEditMode}>{isEditing ? '保存' : '编辑'}</Button>
          {isEditing?<Button onClick={onCancel}>取消</Button>:''}

          <Button  type="primary"  style={{marginLeft:'50px'}} onClick={handleRefreshData}>刷新数据</Button>
        </Space>
      </Header>

      <Layout>
      <Sider width={200} style={{ background: '#fff', marginTop: '25px', height: '480', overflowY: 'auto' }}>
  <div style={{ maxHeight: 'calc(100vh - 64px)', overflowY: 'auto' }}>
    <List
      header={<div>请选择球员</div>}
      bordered
      dataSource={playerData.map((player) => ({
        id: player.playerId,
        name: player.playerName,
        currentRank: player.currentRank
      }))}
      renderItem={(item) => (
        <List.Item style={{
          cursor: 'pointer',
          color: selectedPlayer?.playerId === item.id ? '#1677FF' : '',
          backgroundColor: selectedPlayer?.playerId === item.id ? '#E6F4FF' : 'transparent',
        }} onClick={() => handlePlayerClick(item.id)}>
          <text style={{ marginRight: '30px' }}>{item.currentRank}</text> {item.name}
        </List.Item>
      )}
    />
  </div>
</Sider>

        <Layout style={{ height: '100%',padding: '20px' , overflowY: 'hidden'}}>
          <Content>
            <Table
              dataSource={getPlayerDetails()}
              columns={columns}
              pagination={false}
              rowKey="label"
              scroll={{ y: 620 }} 
            />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default SeasonModification;
