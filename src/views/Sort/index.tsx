import React, { useEffect, useState } from 'react';
import { Table, InputNumber, Space, Button, Select, message, Input, Popconfirm } from 'antd';
import { GetScheduleIdListApi, PostUpdateOrderpi, UpdateScheduleStatus,DeleteScheduleWithdraw } from '../Schedule/common/services';
import { useNavigate, useParams } from 'react-router-dom';

const Sort = () => {
  // 初始化平面化的 player 数据
  const [players, setPlayers] = useState([]);
  const [data, setData] = useState<any>([]);
  const { id } = useParams();
  const navigate = useNavigate();


  useEffect(() => {
    handleGetStaffAndPlayers()
  }, [])
  const handleGetStaffAndPlayers = async () => {
    try {
      const { status, data } = await GetScheduleIdListApi({
        scheduleId: String(id),
      });
      if (status === 200) {
        setData(data.group)
        const arr: any = []
        data.group.forEach((item) => {
          item.playerIds.forEach((i) => {
            arr.push({
              groupId: item.groupId,
              groupName: item.groupName,
              playerId: i.playerId,
              playerName: i.playerName,
              orderNum: i.orderNum,
              playerStatus: i.playerStatus,
              totalRank: i.totalRank,
            })
          })
        })
        console.log(arr, 'arr')
        setPlayers(arr)
      }
    } catch (error) {
      console.log(error);
    }
  }

  // 更新 orderNum
  const handleOrderChange = (value, playerId) => {
    const updatedPlayers = players.map((player) => {
      return player.playerId === playerId ? { ...player, orderNum: value } : player
    });
    setPlayers(updatedPlayers);
  };

  // 点击保存按钮后排序
  const handleSave = async () => {
    // 按照新的 orderNum 排序
    const sortedPlayers = [...players].sort((a, b) => a.orderNum - b.orderNum);
    console.log(sortedPlayers)
    // 按顺序重新设置 orderNum
    sortedPlayers.forEach((player, index) => {
      // player.orderNum = index + 1
      player.scheduleId = id
    });
    const uniqueValues = new Set(sortedPlayers.map(item => item['orderNum']));
    if (uniqueValues.size < sortedPlayers.length) {
      alert("排序不能重复")
      return
    }

    setPlayers(sortedPlayers);

    const { status } = await PostUpdateOrderpi(sortedPlayers)
    if (status === 200) {
      message.success("保存成功")
    }
  };

  // 重新构建嵌套结构
  const groupByGroupId = () => {
    const groupedData = players.reduce((acc, player) => {
      const { groupId, playerId, orderNum } = player;
      if (!acc[groupId]) acc[groupId] = { groupId, playerIds: [] };
      acc[groupId].playerIds.push({ playerId, orderNum });
      return acc;
    }, {});
    return Object.values(groupedData);
  };

  const handleGroupChange = (value, playerId, record) => {
    const updatedPlayers = players.map(player =>
      player.playerId === playerId ? { ...player, groupId: value } : player
    );
    record.groupId = value
    setPlayers(updatedPlayers);
    setTimeout(() => {
      handleEnterPress(playerId);
    }, 500);
  };

  const getStatusFun = async (value, playerId) => {
    try {
      const { data, status } = await UpdateScheduleStatus({
        playerId: playerId,
        scheduleId: id,
        status: value
      })
      if (status == 200) {
        message.success("保存成功")
      } else {
        message.error("保存失败")
      }
    } catch (error) {
      console.log(error);
    }
  }


  //修改排名
    // 更新 orderNum
    const handleTotalRankChange = (value, playerId) => {
      const updatedPlayers = players.map((player) => {
        return player.playerId === playerId ? { ...player, totalRank: value } : player
      });
      setPlayers(updatedPlayers);
    };
  const handleEnterPress =  async (playerId:number) => {

    const sortedPlayers = [...players].sort((a, b) => a.orderNum - b.orderNum);
    // 按顺序重新设置 orderNum
    sortedPlayers.forEach((player, index) => {
      // player.orderNum = index + 1
      player.scheduleId = id
     
   
    });
    const uniqueValues = new Set(sortedPlayers.map(item => item['orderNum']));
    if (uniqueValues.size < sortedPlayers.length) {
      alert("排序不能重复")
      return
    }

    setPlayers(sortedPlayers);
    console.log(sortedPlayers)
    let arr=sortedPlayers.filter((item) => item.playerId === playerId)
    console.log(arr)

    const { status } = await PostUpdateOrderpi(arr)
    if (status === 200) {
      message.success("保存成功")
    }
  }

  // 刪除
  const handleDelate=async(playerId:number)=>{
    try{
        const {status}=await DeleteScheduleWithdraw({ playerId: playerId,  scheduleId: Number(id) })
        if(status===200){
          message.success('删除成功')
           handleGetStaffAndPlayers()
        }

    }catch(error){
      console.log(error)
    }
  
  }


  // 表格列设置
  const columns = [
    // {
    //   title: '组',
    //   dataIndex: 'groupName',
    //   key: 'groupName',
    // },
    {
      title: '球员',
      dataIndex: 'playerName',
      key: 'playerName',
    },
    {
      title: 'Order Number',
      dataIndex: 'orderNum',
      key: 'orderNum',
      render: (text, record) => (
        <InputNumber
          min={1}
          value={record.orderNum}
          onChange={(value) => handleOrderChange(value, record.playerId)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              // 在这里处理回车事件
              console.log('Enter pressed for player:', record.playerId);
              // 你可以在这里调用其他函数或执行其他操作
              handleEnterPress(record.playerId);
            }
          }}
        />
      ),
    },
    {
      title: '组',
      dataIndex: 'groupId',
      key: 'groupId',
      render: (text, record, index) => {
        const obj = {
          children: (
            <Select
              defaultValue={record.groupId}
              style={{ width: 120 }}
              onChange={(value) => handleGroupChange(value, record.playerId, record)}
              options={data.length ? data.map((item) => {
                return { value: item.groupId, label: item.groupName, }
              }) : []}
            />
          ),
          props: {},
        };
        return obj;
      },
    },
    {
      title: '状态',
      dataIndex: 'playerStatus',
      key: 'playerStatus',
      render: (text, record, index) => {
        const obj = {
          children: (
            <Select
              defaultValue={record.playerStatus}
              style={{ width: 120 }}
              onChange={(value) => getStatusFun(value, record.playerId)}
              options={
                [{ label: "正常状态", value: 'competing' },
                { label: "淘汰-MC", value: 'MC' },
                { label: "弃赛-WD", value: 'WD' },
                { label: "中途退赛-RTD", value: 'RTD' },
                { label: "取消资格-DQ", value: 'DQ' },
                ]
              }
            />
          ),
          props: {},
        };
        return obj;
      },
    },
    {
      title: '排名',
      dataIndex: 'totalRank',
      key: 'totalRank',
      render: (text, record) => (
        <InputNumber
          min={1}
          value={record.totalRank}
          onChange={(value) => handleTotalRankChange(value, record.playerId)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              // 在这里处理回车事件
              console.log('Enter pressed for player:', record.playerId);
              // 你可以在这里调用其他函数或执行其他操作
              handleEnterPress(record.playerId);
            }
          }}
        />
      ),
    },
       {
      title: "操作",
      key: "action",
      render: (_, record:any) => (
        <Space size="middle">
          <Popconfirm title="警告" description="是否删除？" onConfirm={() => handleDelate(record.playerId)}>
            <a type="primary">删除</a>
          </Popconfirm>  
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Space style={{ marginTop: 16 }}>
        <Button type="primary" onClick={() => navigate(-1)} style={{ marginRight: "30px" }}>返回赛程</Button>
        <Button type="primary" onClick={handleSave} >保存顺序</Button>

      </Space>

      <Table
        columns={columns}
        dataSource={players}
        rowKey="playerId"
        pagination={false}
        scroll={{ y: 700 }} // 设置纵向滚动高度
      />
    </div>
  );
};

export default Sort;
