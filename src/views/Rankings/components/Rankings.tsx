
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GetPlayerAllDataApi, GetEventOneHole, GetEventCheck } from "../common/services";
import "./Ranking.less";
import { Button, Modal, Select, notification, Space, Collapse } from "antd";
import SplitPane from 'react-split-pane';
import {
  VerticalAlignTopOutlined,
  VerticalAlignMiddleOutlined
} from '@ant-design/icons';
import GroupDetails from './GroupDetails'

const { Option } = Select
const { Panel } = Collapse
const api = notification;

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
  const [refurbish, setRefurbish] = useState<any>(5000)
  const [sortRule, setSortRule] = useState('排名')
  const intervalId = useRef<any>(null)

  const topFloatList = useRef<any>([])

  const [showTableArr, setShowTableArr] = useState<any>([])
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortedRankingList, setsortedRankingList] = useState<any>([])

  const [api, contextHolder] = notification.useNotification();
  const itemMap = useRef(new Map()); // 存储 key 到 item 的映射
  const [messageList, setMessageList] = useState<any>([])
  const [refreshKey, setRefreshKey] = useState(0);

  // const openNotification = (item: any) => {
  //   const key = `open${item.id}`;
  //   itemMap.current.set(key, item); // 保存映射关系

  //   const btn = (
  //     <Space>
  //       <Button type="primary" size="small" onClick={() => handleConfirm(key)}>
  //         Confirm
  //       </Button>
  //     </Space>
  //   );
  //   api.open({
  //     message: <div style={{ color: 'red' }}>提示</div>,
  //     description:
  //       `${item.description}`,
  //     btn,
  //     key,
  //     duration: 0,
  //   });
  // };

  const handleConfirm = async (key: string) => {
    const item: any = itemMap.current.get(key);
    if (item) {
      const { status } = await GetEventCheck({ id: item.id })
    }
    api.destroy(key); // 关闭通知
  };


  useEffect(() => {
    handleGetDataList(1)
    // messageAlertFun()
  }, [])



  const messageAlertFun = async () => {
    try {
      const { data, status } = await GetEventOneHole({ scheduleId })

      if (status == 200) {
        setMessageList(data)
        data.map((item: any, index: number) => {
          openNotification(item)
        })
      }

    } catch (error) {
      console.log(error);

    }
  }

  const handleGetDataList = async (type?: number) => {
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
        YourComponent(data.playerAllData)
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
    setGradeSortCut(true)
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

    const newTopFloatList: any[] = [];
    const newSortedData: any[] = [];
    sortedData.forEach((item) => {
      const match = topFloatList.current.find((topItem: any) => topItem.playerId === item.playerId);
      if (match) {
        newTopFloatList.push(item);
      } else {
        newSortedData.push(item);
      }
    });
    // console.log(sortedData, topFloatList.current, '123');
    // 更新 topFloatList 状态
    topFloatList.current = newTopFloatList
    return newSortedData;
  }

  //组排序
  const dateListgradeSortFun = () => {
    setGradeSortCut(false)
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
      // 第一步：比较 groupId
      let groupIdResult;
      if (gradeSortFlag.current) {
        groupIdResult = a.groupId - b.groupId; // 升序
      } else {
        groupIdResult = b.groupId - a.groupId; // 降序
      }

      // 如果 groupId 相同，则比较 orderNum
      if (groupIdResult === 0) {
        if (gradeSortFlag.current) {
          return a.orderNum - b.orderNum; // groupId 相同时，orderNum 升序
        } else {
          return b.orderNum - a.orderNum; // groupId 相同时，orderNum 降序
        }
      }

      return groupIdResult;
    });
    console.log(sortedData);

    const newTopFloatList: any[] = [];
    const newSortedData: any[] = [];
    sortedData.forEach((item) => {
      const match = topFloatList.current.find((topItem: any) => topItem.playerId === item.playerId);
      if (match) {
        newTopFloatList.push(item);
      } else {
        newSortedData.push(item);
      }
    });
    // console.log(data, topFloatList, '123');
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

    // 先清除现有的定时器
    clearInterval(intervalId.current);

    // 重新设置定时器
    intervalId.current = setInterval(() => {
      handleGetDataList();
      // messageAlertFun()
    }, refurbish);

    console.log(refurbish, sortRule);

    // 组件卸载时清除定时器
    return () => {
      clearInterval(intervalId.current);
    };
  }, [refurbish, sortRule]);

  const uniqueGroupIds = new Set();

  const handleChange = (value: string) => {
    setShowTableArr(value);
    const filteredList = rankingList?.filter((item: any) =>
      showTableArr.some((showItem: any) => showItem === item.groupId)
    );
    // 如果需要更新 rankingList，这里可以设置状态
    // setRankingList(filteredList); 
    // 注意：这里不会触发定时器，因为没有修改 refurbish 或 sortRule
  };

  const YourComponent = (rankingList: any) => {
    // 去重操作
    const uniqueRankingList = Array.from(
      new Map(rankingList.map((item: any) => [item.groupId, item])).values()
    );
    // 排序操作
    const sortedRankingList = uniqueRankingList.sort((a: any, b: any) => a.groupId - b.groupId);
    setsortedRankingList(sortedRankingList)
  };

  const [leftWidth, setLeftWidth] = useState('30%');
  const [rightWidth, setRightWidth] = useState('70%');
  const dragRef = useRef<HTMLDivElement>(null);

  const handleDragStart = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    const startX = e.clientX;
    const startLeftWidth = parseFloat(leftWidth);
    const startRightWidth = parseFloat(rightWidth);

    const handleDragMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      const newLeftWidth = startLeftWidth + (dx / window.innerWidth) * 100;
      const newRightWidth = startRightWidth - (dx / window.innerWidth) * 100;

      // 限制最小宽度
      if (newLeftWidth >= 10 && newRightWidth >= 10) {
        setLeftWidth(`${newLeftWidth}%`);
        setRightWidth(`${newRightWidth}%`);
      }
    };

    const handleDragEnd = () => {
      document.removeEventListener('mousemove', handleDragMove);
      document.removeEventListener('mouseup', handleDragEnd);
    };

    document.addEventListener('mousemove', handleDragMove);
    document.addEventListener('mouseup', handleDragEnd);
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center" style={{ height: '97%' }}>
        {contextHolder}
        <div style={{ padding: "10px 20px", boxSizing: "border-box", height: '100%' }}>
          <div className="statistical-content">

            <div className="statistical-rankings" style={{ width: leftWidth, backgroundColor: '#f0f0f0', overflow: 'auto' }}>
              <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div className="statusDiv">
                  <Button onClick={dateListIdSortFun}>排名排序</Button>
                  <Button onClick={dateListgradeSortFun}>组排序</Button>
                </div>
                <table className="statistics-table rankingListDiv">
                  <thead>
                    {/* <tr>
                      <th style={{ height: "80px" }} rowSpan={2}>
                        排行榜
                      </th>
                    </tr> */}
                  </thead>

                  <tbody>
                    {
                      topFloatList.current.length ?
                        <tr className="topFloatDiv">
                          {
                            topFloatList.current.map((item: any, index: number) => {
                              return <tr key={item.playerId} className={stickyRows[item.playerId] ? 'sticky-row' : ''}
                                onClick={() => {
                                  setGroupFlag(true)
                                  setGroupId(item.groupId)
                                  setIsModalOpen(true)
                                }}
                              >
                                <td
                                  className="rankings"
                                  style={{ display: 'flex', alignItems: 'center', padding: '10px', height: 'auto' }}
                                >
                                  <span style={{ marginRight: "20px", color: "#526377", width: '5%' }}>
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
                                    gradeSortCut ?
                                      <div style={{ display: 'flex', width: '40%' }}>
                                        <div style={{ display: 'inline-block', width: '60%' }}>
                                          {item.playerName}
                                        </div>
                                        <div style={{ color: '#3370FF', width: '40%' }}>(
                                          {
                                            item.groupName
                                          }
                                          )</div>
                                      </div> :
                                      <div style={{ color: '#3370FF', width: '40%' }}>
                                        <div style={{ display: 'inline-block', width: '40%' }}>
                                          ({item.groupName})
                                        </div>
                                        <div style={{ display: 'inline-block', width: '60%', color: '#000' }}>
                                          {
                                            item.playerName
                                          }
                                        </div>
                                      </div>
                                  }
                                  <div style={{ width: '20%', display: 'flex' }}>
                                    <div style={{ width: "50%", color: '#526377', marginLeft: '10px' }}>
                                      洞:
                                      {
                                        item.currentHoleNumber
                                      }
                                    </div>
                                    <div style={{ width: '50%', marginLeft: '10px' }}>
                                      杆:
                                      {
                                        item.currentStrokes
                                      }
                                    </div>
                                  </div>
                                  <div style={{ width: '20%', display: 'flex', justifyContent: 'space-around' }}>
                                    <span
                                      style={{ color: "rgb(8 152 19)" }}
                                    >
                                      {item.totalScore}
                                    </span>
                                    <span
                                      style={{ color: "rgb(8 152 19)" }}
                                    >
                                      {item.todayScore}
                                    </span>
                                  </div>
                                  <span style={{ float: "right", color: "rgb(8 152 19)", marginLeft: '10px' }}
                                    onClick={(event) => {
                                      event.stopPropagation()
                                    }}
                                  >
                                    <VerticalAlignMiddleOutlined onClick={() => cancelTopFloat(item.playerId)} />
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
                            setIsModalOpen(true)
                          }}
                        >
                          <td
                            className="rankings"
                            style={{ display: 'flex', alignItems: 'center', padding: '10px', height: 'auto' }}
                          >
                            <span style={{ marginRight: "20px", color: "#526377", width: '5%', textAlign: 'center' }}>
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
                            <div style={{ color: '#3370FF', width: '40%' }}>
                              <div style={{ display: 'inline-block', width: '30%', }}>
                                ({item.groupName})
                              </div>
                              <div style={{ display: 'inline-block', width: '70%', color: '#000', wordWrap: 'break-word', overflowWrap: 'break-word' }}>
                                {
                                  item.playerName
                                }
                              </div>
                            </div>
                            <div style={{ width: '20%', display: 'flex' }}>
                              <div style={{ width: "50%", color: '#526377', marginLeft: '10px' }}>
                                洞:
                                {
                                  item.currentHoleNumber
                                }
                              </div>
                              <div style={{ width: '50%', marginLeft: '10px' }}>
                                杆:
                                {
                                  item.currentStrokes
                                }
                              </div>
                            </div>
                            <div style={{ width: '20%', display: 'flex', justifyContent: 'space-around' }}>
                              <span
                                style={{ color: "rgb(8 152 19)" }}
                              >
                                {item.totalScore}
                              </span>
                              <span
                                style={{ color: "rgb(8 152 19)" }}
                              >
                                {item.todayScore}
                              </span>
                            </div>
                            <span style={{ color: "rgb(8 152 19)", marginLeft: '10px' }}
                              onClick={(event) => {
                                event.stopPropagation()
                              }}
                            >
                              <VerticalAlignTopOutlined onClick={() => topFloatFun(item, index)} />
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
              <div>
                <Modal width={1000} open={isModalOpen} onOk={() => {
                  setIsModalOpen(true)
                }} onCancel={() => {
                  setIsModalOpen(false)
                }}
                  footer={null}
                >
                  <GroupDetails
                    groupFlag={groupFlag}
                    groupId={groupId}
                    refurbish={refurbish}
                    onGroupFlagChange={handleGroupFlagChange}
                  />
                </Modal>
              </div>
            </div>
            <div
              style={{ cursor: 'col-resize', width: '5px', backgroundColor: '#ccc' }}
              onMouseDown={handleDragStart}
            />
            <div style={{ flex: 1, backgroundColor: '#fff', overflow: 'auto' }}>
              <div style={{ width: '100%', padding: '10px 0px' }}>
                <div>
                  <Space size={10}>
                    <Button onClick={() => {
                      handleGetDataList()
                      setRefreshKey(prevKey => prevKey + 1);
                    }}>手动刷新</Button>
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
                  </Space>
                </div>
                <Select
                  mode="multiple"
                  style={{ width: '100%' }}
                  placeholder="Please select"
                  title="选择组"
                  onChange={handleChange}
                >
                  {sortedRankingList.map((v: any, i: number) => (
                    <Option key={i} value={v.groupId}>
                      {v.groupName}
                    </Option>
                  ))}
                </Select>
              </div>
              <div style={{ height: '90%', overflowX: 'auto', overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
                {
                  rankingList && showTableArr
                    ? (() => {
                      const uniqueGroupIds = new Set();
                      // 筛选出符合条件且去重后的元素
                      const filteredRankingList = sortedRankingList
                        .filter((v: any) => showTableArr.some((item: any) => item === v.groupId))
                        .filter((v: any) => {
                          if (!uniqueGroupIds.has(v.groupId)) {
                            uniqueGroupIds.add(v.groupId);
                            return true;
                          }
                          return false;
                        });

                      // 按照 showTableArr 中的顺序排序
                      const sortedByShowTableArr = showTableArr
                        .map((groupId: any) =>
                          filteredRankingList.find((item: any) => item.groupId === groupId)
                        )
                        .filter((item: any) => item !== undefined);

                      return sortedByShowTableArr.map((v: any, i: number) => (
                        <div key={v.groupId}>
                          <GroupDetails
                            groupFlag={groupFlag}
                            groupId={v.groupId}
                            refurbish={refurbish}
                            onGroupFlagChange={handleGroupFlagChange}
                            key={refreshKey}
                          />
                        </div>
                      ));
                    })()
                    : null
                }
              </div>
            </div>
          </div>
        </div>
      </div >
      <>

      </>
    </>
  )
}
export default Rankings;