import { Button, Select, Table, Tabs } from "antd";
import { text } from "node:stream/consumers";
import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";
import { GetScheduleList, PostGetRankList } from "./common/services";
import './index.css';
import { useLocation, useNavigate } from 'react-router-dom';

const Statistics = () => {
  const navigate = useNavigate();
  const [dataSource, setDataSource] = useState([]);
  const [scheduleList, setScheduleList] = useState([]);
  const [scheduleId, setScheduleId] = useState<any>(null);
  const [isPlayingImg, setIsPlayingImg] = useState(false);
  const { leagueId } = useParams();
  const intervalIdRef = useRef<NodeJS.Timeout | null>(null); // 使用 useRef 保存 intervalId

  const columns: any = [
    {
      title: '排名',
      dataIndex: 'leagueRank',
      key: 'leagueRank',
      align: 'center',
    },
    {
      title: '姓名',
      dataIndex: 'playerName',
      key: 'playerName',
      align: 'left',
      width: 100
    },
    {
      title: '总分',
      dataIndex: 'totalScore',
      key: 'totalScore',
      align: 'center',
      render: (_, record) => (
        <div style={{ color: 'red' }}>{record.totalScore}</div>
      ),
    },
    {
      title: '进度',
      dataIndex: 'holeStatus',
      key: 'holeStatus',
      align: 'center',
    },
    {
      title: '今天成绩',
      dataIndex: 'todayScore',
      key: 'todayScore',
      align: 'center',
    },
  ];

  useEffect(() => {
    handleGetScheduleList();

    return () => {
      // 清除定时器
      if (intervalIdRef.current) {
        clearInterval(intervalIdRef.current);
      }
    };
  }, []);

  const handleGetScheduleList = async () => {
    try {
      setScheduleId(null);
      const { status, data } = await GetScheduleList({ id: leagueId });
      if (status === 200) {
        setScheduleList(data);
        const currentDate = new Date();
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;
        const day = currentDate.getDate();
        let leagueId1 = localStorage.getItem('scheduleId')
        let scheduleId1 = localStorage.getItem('scheduleId')
        if (leagueId === leagueId && scheduleId1) {
          handleGetRankList(Number(scheduleId1));
          setScheduleId(Number(scheduleId1));
        } else {
          let tip = 0;
          data.forEach((item: any) => {
            let date = item.startTime.split(" ")[0];
            if (date === `${year}-${month}-${day}`) {
              setScheduleId(item.id);
              handleGetRankList(item.id);
              tip = 1;
            }
          });
          if (tip === 0) {
            setScheduleId(data[0].id);
            handleGetRankList(data[0].id);
          }
        }

      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleGetRankList = async (schedleId2: any) => {
    try {
      setDataSource([]);
      if (intervalIdRef.current) {
        clearInterval(intervalIdRef.current);
      }
      localStorage.setItem('leagueId', JSON.stringify(leagueId)); // 存储对象或数字
      const { status, data } = await PostGetRankList({ leagueId, scheduleId: schedleId2 });
      if (status === 200) {
        const countMap = {}; // 用来记录每个值的出现次数

        data.playerAllData = data.playerAllData.map((item) => {
          let todayScore = item.todayScore
          let totalScore = item.totalScore
          if (item.todayScore > 0) {
            todayScore = "+" + item.todayScore
          } else if (item.todayScore < 0) {
            // todayScore="-"+item.todayScore
          } else if (item.todayScore === 0) {
            todayScore = "E"
          }
          if (item.totalScore > 0) {
            totalScore = "+" + item.totalScore
          } else if (item.totalScore < 0) {
            // totalScore="-"+item.totalScore
          } else if (item.totalScore === 0) {
            totalScore = "E"
          }

          const value = item.leagueRank;
          // 每个数字都加上 'T' 前缀
          countMap[value] = (countMap[value] || 0) + 1;

          // 只要出现次数大于 1，都加上 'T' 前缀
          if (item.leagueRank) {
            return { ...item, todayScore: todayScore, totalScore: totalScore, leagueRank: countMap[value] > 1 || countMap[value] === 1 && data.playerAllData.some(i => i.leagueRank === value && i !== item) ? `T${value}` : value };
          } else {
            return { ...item, todayScore: todayScore, totalScore: totalScore, leagueRank: '' }
          }

        });


        setDataSource(data.playerAllData);
      }

      // 设置新的定时器并保存到 useRef
      intervalIdRef.current = setInterval(async () => {
        const { status, data } = await PostGetRankList({ leagueId, scheduleId: schedleId2 });
        if (status === 200) {
          const countMap = {}; // 用来记录每个值的出现次数

          data.playerAllData = data.playerAllData.map((item) => {
            let todayScore = item.todayScore
            let totalScore = item.totalScore
            if (item.todayScore > 0) {
              todayScore = "+" + item.todayScore
            } else if (item.todayScore < 0) {
              // todayScore="-"+item.todayScore
            } else if (item.todayScore === 0) {
              todayScore = "E"
            }
            if (item.totalScore > 0) {
              totalScore = "+" + item.totalScore
            } else if (item.totalScore < 0) {
              // totalScore="-"+item.totalScore
            } else if (item.totalScore === 0) {
              totalScore = "E"
            }

            const value = item.leagueRank;
            // 每个数字都加上 'T' 前缀
            countMap[value] = (countMap[value] || 0) + 1;

            // 只要出现次数大于 1，都加上 'T' 前缀
            if (item.leagueRank) {
              return { ...item, todayScore: todayScore, totalScore: totalScore, leagueRank: countMap[value] > 1 || countMap[value] === 1 && data.playerAllData.some(i => i.leagueRank === value && i !== item) ? `T${value}` : value };
            } else {
              return { ...item, todayScore: todayScore, totalScore: totalScore, leagueRank: '' }
            }
          });

          setDataSource(data.playerAllData);
        }
      }, 60000);

    } catch (error) {
      console.log(error);
    }
  };

  const handleSelectSchedule = (id: any) => {
    if (intervalIdRef.current) {
      clearInterval(intervalIdRef.current);
    }
    setScheduleId(id); // 设置新的 scheduleId
    localStorage.setItem('scheduleId', JSON.stringify(id)); // 存储对象或数字
    handleGetRankList(id);
  };

  const handlePlayingTime = () => {
    setIsPlayingImg(true)
  }

  const handleClosePlayingTime = () => {
    setIsPlayingImg(false)
  }

  const onRowClick = (record: any, rowIndex: any) => {
    console.log('点击行的数据:', record);
    navigate(`/ranks/Details/${leagueId}`, {
      state: { record: record },
    });
  };


  return (
    <>
      <Warp>
        <div className="selected_div">
          <Select
            defaultValue="海南高尔夫精英赛"
            style={{ width: '65%', textAlign: 'center' }}
            options={[{ value: '海南高尔夫精英赛', label: '海南高尔夫精英赛' }]}
          />
          <Button style={{ width: '25%' }}>高阶数据</Button>
        </div>
        <div className="tabs_div" style={{ height: '45px', display: 'flex', justifyContent: 'space-between', color: '#333', alignItems: 'center', padding: '0 20px', lineHeight: '45px', background: '#EEEEEE' }}>

          <Tabs
            onChange={handleSelectSchedule}
            activeKey={scheduleId}
            type="card"
            items={scheduleList.map((item: any, i) => {
              const id = item.id;
              return {
                label: `${item.name}`,
                key: id,
              };
            })}
          />


          {/* <div style={{ float: 'right', background: '#fff', height: '38px', color: 'rgb(71 109 255)', padding: '0 5px', borderRadius: '5px', fontWeight: 'bold', }} onClick={() => handlePlayingTime()}>出场时间</div> */}
        </div>
        <div style={{ fontWeight: 'bold' }}>
          <Table
            columns={columns}
            dataSource={dataSource}
            scroll={{ y: window.innerHeight - 100 }}
            pagination={false}
            onRow={(record, rowIndex) => ({
              onClick: () => onRowClick(record, rowIndex),
            })} />
        </div>

        {isPlayingImg ? <img onClick={() => handleClosePlayingTime()} style={{ width: '100%', position: 'absolute', top: '0' }} src="../../../image/playingTime.jpg" alt="" /> : ''}

        {/* <img onClick={() => handleClosePlayingTime()} style={{ width:'100%', position: 'absolute',top:'0'}} src="../../../image/playingTime.jpg" alt="" /> */}
      </Warp>
    </>
  );
};

export default Statistics;

const Warp = styled.div`
  width: 100%;
  height: 100%;
  background: #f5f2f2;
  font-family: 'Courier New', Courier, monospace;
`;
