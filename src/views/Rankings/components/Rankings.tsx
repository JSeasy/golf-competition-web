
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GetPlayerAllDataApi } from "../common/services";
import "./Ranking.less";
import { Button, Select } from "antd";
import {
  VerticalAlignTopOutlined,
  VerticalAlignMiddleOutlined
} from '@ant-design/icons';
import GroupDetails from './GroupDetails'

const Rankings = () => {

  const location = useLocation();
  const [dataList, setDataList] = useState<any>();
  const [tatalPage, setTatalPage] = useState(1);
  const [pageNum, setPageNum] = useState(1);
  const { leagueId, scheduleId, row } = location.state || {};
  const idSortFlag = useRef(true)
  const gradeSortFlag = useRef(true)
  const [gradeSortCut, setGradeSortCut] = useState(true)
  const [rankingList, setRankingList] = useState<any>([])
  const [stickyRows, setStickyRows] = useState<{ [playerId: number]: boolean }>({});
  const [stickyRow, setStickyRow] = useState(null);
  const [stickyColumnIndex, setStickyColumnIndex] = useState(null);
  const [groupFlag, setGroupFlag] = useState(false);
  const [groupId, setGroupId] = useState(null)
  const [refurbish, setRefurbish] = useState(5000)
  const [sortRule, setSortRule] = useState('排名')

  const topFloatList = useRef<any>([])

  useEffect(() => {
    handleGetDataList(1)
  }, [])

  const handleGetDataList = async (type: number) => {
    try {
      const { status, data } = await GetPlayerAllDataApi({
        leagueId: leagueId,
        scheduleId: scheduleId,
      });
      if (status === 200) {

        // data["list"] = data.pageInfo.list;
        setDataList(data.playerAllData);
        if (type) {
          setGroupId(data.playerAllData[0].groupId)
        }
        // setRankingList(dataListRanking(data.playerAllData))
        // setTatalPage(data.pageInfo.totalItems);

        if (sortRule == '排名') {
          setRankingList(dataListRanking(data.playerAllData))
        } else if (sortRule == '组') {
          setRankingList(dataListGrade(data.playerAllData))
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  //排名排序
  const dateListIdSortFun = () => {
    // setGradeSortCut(true)
    idSortFlag.current = !idSortFlag.current

    setSortRule('排名')
    setRankingList(dataListRanking(rankingList))
  };

  const dataListRanking = (data: any) => {

    // 复制一份原数组，避免直接修改原数组
    // 根据 isAscending 状态决定排序方式
    const sortedData = [...data].sort((a, b) => {
      const rankA = a.leagueRank;
      const rankB = b.leagueRank;

      // 如果 a 的 leagueRank 为 null，b 的 leagueRank 不为 null，将 a 排在 b 后面
      if (rankA === null && rankB !== null) {
        return 1;
      }
      // 如果 b 的 leagueRank 为 null，a 的 leagueRank 不为 null，将 b 排在 a 后面
      if (rankB === null && rankA !== null) {
        return -1;
      }
      // 如果 a 和 b 的 leagueRank 都为 null，保持相对顺序
      if (rankA === null && rankB === null) {
        return 0;
      }

      // 正常排序逻辑
      if (idSortFlag.current) {
        return rankA - rankB;
      } else {
        return rankB - rankA;
      }
    });

    let newTopFloatList: any[] = [];
    let newSortedData: any[] = [];
    sortedData.forEach((item) => {
      const match = topFloatList.current.find((topItem) => topItem.playerId === item.playerId);
      if (match) {
        newTopFloatList.push(item);
      } else {
        newSortedData.push(item);
      }
    });
    console.log(newTopFloatList, topFloatList, '123');
    // 更新 topFloatList 状态
    topFloatList.current = newTopFloatList
    return newSortedData;
  }

  //组排序
  const dateListgradeSortFun = () => {
    // setGradeSortCut(false)
    gradeSortFlag.current = !gradeSortFlag.current;
    setSortRule('组')
    setRankingList(dataListGrade(rankingList))
    // 切换排序顺序
  }

  const dataListGrade = (data: any) => {
    if (!Array.isArray(data)) {
      console.error('prevDataList 不是数组类型');
      return data
    }
    // 复制一份原数组，避免直接修改原数组
    const sortedData = [...data].sort((a, b) => {
      if (gradeSortFlag.current) {
        return a.groupId - b.groupId;
      } else {
        return b.groupId - a.groupId;
      }
    });
    let newTopFloatList: any[] = [];
    let newSortedData: any[] = [];
    sortedData.forEach((item) => {
      const match = topFloatList.current.find((topItem) => topItem.playerId === item.playerId);
      if (match) {
        newTopFloatList.push(item);
      } else {
        newSortedData.push(item);
      }
    });
    console.log(newTopFloatList, topFloatList, '123');
    // 更新 topFloatList 状态
    topFloatList.current = newTopFloatList
    return newSortedData;

  }

  //吸顶动画
  const topFloatFun = (item: any, index: number) => {
    const newTopFloatList = [...topFloatList.current, item];
    topFloatList.current = newTopFloatList
    const newRankingList = rankingList.filter((_: any, i: any) => i !== index);
    setRankingList(newRankingList);

    console.log(topFloatList);

  };


  // 取消置顶
  const cancelTopFloat = (playerId: number) => {
    // 从 topFloatList 中移除该元素
    const newTopFloatList = topFloatList.current.filter((item: any) => item.playerId !== playerId);
    topFloatList.current = newTopFloatList

    setStickyRows((prevStickyRows) => {
      const newStickyRows = { ...prevStickyRows };
      delete newStickyRows[playerId];
      return newStickyRows;
    });

    // 找到该元素在 dataList 中的原始位置
    const originalIndex = dataList.findIndex((row: any) => row.playerId === playerId);
    if (originalIndex === -1) {
      console.error(`未在 dataList 中找到 playerId 为 ${playerId} 的元素`);
      return;
    }

    const newList = [...dataList];
    const topRowIndex = newList.findIndex((row: any) => row.playerId === playerId);
    console.log(topRowIndex);

    if (topRowIndex !== -1) {
      const topRow = newList.splice(topRowIndex, 1)[0];
      newList.splice(originalIndex, 0, topRow);
    }
    if (sortRule == '排名') {
      setRankingList(dataListRanking(newList))
    } else if (sortRule == '组') {
      setRankingList(dataListGrade(newList))
    }
  };

  const handleGroupFlagChange = (newFlag: any) => {
    setGroupFlag(newFlag);
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      handleGetDataList();
    }, refurbish);

    // 组件卸载时清除定时器
    return () => {
      clearInterval(intervalId);
    };
  }, [refurbish, sortRule])

  return (
    <>
      <div className="flex flex-col items-center justify-center" style={{ height: '97%' }}>
        <div style={{ padding: "10px 20px", boxSizing: "border-box", height: '100%' }}>
          <div className="statistical-content">
            <div className="statistical-rankings">
              <table className="statistics-table rankingListDiv">
                <thead>
                  <tr>
                    <th style={{ height: "80px" }} rowSpan={2}>
                      <div className="top-refresh">
                        <Button onClick={handleGetDataList}>手动刷新</Button>
                        <Select
                          style={{ width: '80px' }}
                          defaultValue={'5s'}
                          options={[
                            { value: '3000', label: '3s' },
                            { value: '5000', label: '5s' },
                            { value: '10000', label: '10s' }
                          ]}
                          onChange={(value) => {
                            setRefurbish(value)
                          }}
                        />
                      </div>
                      排行榜
                      <div className="top-sort">
                        <Button onClick={dateListIdSortFun}>排名排序</Button>
                        <Button onClick={dateListgradeSortFun}>组排序</Button>
                      </div>
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {
                    topFloatList.current.length ?
                      <tr className="topFloatDiv" >
                        {
                          topFloatList.current.map((item: any, index: number) => {
                            return <tr key={item.playerId} className={stickyRows[item.playerId] ? 'sticky-row' : ''}
                              onClick={() => {
                                setGroupFlag(true)
                                setGroupId(item.groupId)
                              }}
                            >
                              <td
                                className="rankings"
                              >
                                <span style={{ marginRight: "20px", color: "#526377" }}>
                                  {item.leagueRank}
                                </span>
                                {/* <img
                                  style={{
                                    width: "26px",
                                    verticalAlign: "sub",
                                    marginRight: "10px",
                                  }}
                                  src={item.nationalFlag}
                                /> */}
                                {
                                  gradeSortCut ? <span>
                                    {item.playerName}
                                    <span style={{ color: '#3370FF' }}>(
                                      {
                                        item.groupName
                                      }
                                      )</span>
                                  </span> : <span style={{ color: '#3370FF' }}>
                                    ({item.groupName})
                                    <span style={{ color: '#000' }}>
                                      {
                                        item.playerName
                                      }
                                    </span>
                                  </span>
                                }
                                <span style={{ float: "right", color: "rgb(8 152 19)", marginLeft: '10px' }}
                                  onClick={(event) => {
                                    event.stopPropagation()
                                  }}
                                >
                                  <VerticalAlignMiddleOutlined onClick={() => cancelTopFloat(item.playerId)} />
                                </span>
                                <span
                                  style={{ float: "right", color: "rgb(8 152 19)" }}
                                >
                                  {item.totalScore}
                                </span>
                              </td>
                            </tr>
                          })
                        }
                      </tr>
                      :
                      <>
                      </>
                  }
                  {rankingList ? (
                    rankingList?.map((item: any, index: number) => (
                      <tr key={index} className={stickyRows[item.playerId] ? 'sticky-row' : ''}
                        onClick={() => {
                          setGroupFlag(true)
                          setGroupId(item.groupId)
                        }}
                      >
                        <td
                          className="rankings"
                        >
                          <span style={{ marginRight: "20px", color: "#526377" }}>
                            {item.leagueRank}
                          </span>
                          {/* <img
                            style={{
                              width: "26px",
                              verticalAlign: "sub",
                              marginRight: "10px",
                            }}
                            src={item.nationalFlag}
                          /> */}
                          {
                            gradeSortCut ? <span>
                              {item.playerName}
                              <span style={{ color: '#3370FF' }}>(
                                {
                                  item.groupName
                                }
                                )</span>
                            </span> : <span style={{ color: '#3370FF' }}>
                              ({item.groupName})
                              <span style={{ color: '#000' }}>
                                {
                                  item.playerName
                                }
                              </span>
                            </span>
                          }
                          <span style={{ float: "right", color: "rgb(8 152 19)", marginLeft: '10px' }}
                            onClick={(event) => {
                              event.stopPropagation()
                            }}
                          >
                            <VerticalAlignTopOutlined onClick={() => topFloatFun(item, index)} />
                          </span>
                          <span
                            style={{ float: "right", color: "rgb(8 152 19)" }}
                          >
                            {item.totalScore}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4}>暂无数据</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <GroupDetails
              groupFlag={groupFlag}
              groupId={groupId}
              onGroupFlagChange={handleGroupFlagChange}
            />
          </div>
        </div>
      </div >
      <>

      </>
    </>
  )
}
export default Rankings;