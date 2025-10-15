import { Tabs } from 'antd';
import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import './Details.less'
import { GetScheduleList, getHoleData, getPlayerDetail } from "../common/services";
import { useLocation, useNavigate } from 'react-router-dom';


const RankDetails = () => {


    const intervalIdRef = useRef<NodeJS.Timeout | null>(null); // 使用 useRef 保存 intervalId
    const [scheduleId, setScheduleId] = useState<any>(null);
    const [scheduleList, setScheduleList] = useState([]);
    const { leagueId } = useParams();
    const [playerList, setPlayerList] = useState<any>([])
    const [holeList, setHoleList] = useState<any>([])
    const [totalData, setTotalData] = useState<any>([])
    const [playerStatistics, setPlayerStatistics] = useState<any>({})
    const location = useLocation()

    const handleSelectSchedule = (id: any) => {
        if (intervalIdRef.current) {
            clearInterval(intervalIdRef.current);
        }
        setScheduleId(id); // 设置新的 scheduleId
        localStorage.setItem('scheduleId', JSON.stringify(id)); // 存储对象或数字
        getTableList(id);
        getPlayerDetailFun(id)
    };

    useEffect(() => {
        handleGetScheduleList()
        console.log(location.state);

    }, [])

    const getPlayerDetailFun = async (scheduleId: any) => {
        try {
            const { data } = await getPlayerDetail({ leagueId: leagueId, playerId: location.state.record.playerId, scheduleId: scheduleId })
            let index = data.findIndex((item: any) => {
                return item.playerId === location.state.record.playerId
            })
            console.log(data);
            
            if (index !== -1) {
                setPlayerStatistics(data[index])
            }
        } catch (error) {
            console.log(error);
        }
    }

    const handleGetScheduleList = async () => {
        try {
            setScheduleId(null);
            const { status, data } = await GetScheduleList({ id: leagueId });
            if (status === 200) {
                setScheduleList(data);
                getTableList(data[0].id)
                getPlayerDetailFun(data[0].id)

                let scheduleId1 = localStorage.getItem('scheduleId')
                if (leagueId === leagueId && scheduleId1) {
                    // handleGetRankList(Number(scheduleId1));
                    setScheduleId(Number(scheduleId1));
                }
            }
        } catch (error) {
            console.log(error);
        }
    };

    const getTableList = async (scheduleId: any) => {
        try {

            const { data } = await getHoleData({ leagueId: leagueId, playerId: location.state.record.playerId, scheduleId: scheduleId })
            setPlayerList(data)
            setHoleList(data[0].holeDataList)
            setTotalData(data[0].totalData)
        } catch (error) {
            console.log(error);
        }
    }

    return <div className="main">
        <div className='playerInfo'>
            <div className='name_div'>
                {playerStatistics.playerName}
            </div>
            <div className='sex_div'>
                性别：{playerStatistics.sex === '0' ? '女' : '男'}
            </div>
        </div>
        <div className='scoreInfo'>
            <div className='scoreInfo-item'>
                <span>Rank</span>
                <div>{playerStatistics.leagueRank}</div>
            </div>
            <div className='scoreInfo-item'>
                <span>Tatal</span>
                <div>{playerStatistics.totalScore}</div>
            </div>
            <div className='scoreInfo-item'>
                <span>Today</span>
                <div>{playerStatistics.todayScore}</div>
            </div>
        </div>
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
        <div className="table-container">
            {/* 左侧固定的第一列  */}
            <div className="fixed-column left-column">
                <div className="table-header">
                    <div className="header-cell">球洞</div>
                    <div className="header-cell header-cell2">标准</div>
                </div>
                <div className="table-body">
                    {
                        playerList.map((item: any, index: number) => {
                            return <div className="body-cell" key={index}>
                                {/* {{item.playerName}}  */}
                                {/* <scroll-div scroll-x > */}
                                <div >{item.playerName}</div>
                                {/* </scroll-div> */}
                            </div>
                        })
                    }
                </div>
            </div>

            {/* 中间可滑动的内容（表头和表体）  */}
            <div className="scrollable-content" scroll-x="true" style={{ width: '50%', overflow: 'auto' }}>
                <div className="scrollable-inner">
                    {/* 表头 */}
                    <div className="table-header table-header-hole">
                        {
                            holeList.map((item: any, index: number) => {
                                return <div className="header-cell" key={index}>{item.holeNumber}</div>
                            })
                        }
                    </div>
                    <div className="table-header table-header-hole">
                        {
                            holeList.map((item: any, index: number) => {
                                return <div className="header-cell header-cell2" key={index} >{item.par}</div>
                            })
                        }

                    </div>

                    <div className="table-body">
                        {
                            playerList.map((item: any, index: number) => {
                                return <div className="table-row" key={item.playerId}>
                                    {
                                        item.holeDataList.map((v: any, i: number) => {
                                            return <div className="body-cell" style={{ background: `${item.playerId === item.playerId && item.holeNumber === item.holeNumber ? '#559E3A' : ''}`, color: `${item.playerId === item.playerId && item.holeNumber === item.holeNumber ? '#fff' : ''}` }}
                                                key={i}
                                            >
                                                {v.strokes || v.strokes == 0 ? v.strokes : ''}</div>
                                        })

                                    }
                                </div>
                                {/* 其他行可以依次添加 */ }
                            })

                        }
                    </div>
                </div>
            </div>

            {/* 右侧固定的最后一列  */}
            <div className="fixed-column right-column">
                <div className="table-header">
                    <div className="header-cell">合计</div>
                    <div className="header-cell header-cell2">{totalData.par}</div>
                </div>
                <div className="table-body">
                    {
                        playerList.map((item: any, index: number) => {
                            return <div className="body-cell" style={{ height: '110rpx' }}>{item.totalData.strokes}</div>
                        })
                    }
                </div>
            </div>
        </div>
    </div >
}

export default RankDetails