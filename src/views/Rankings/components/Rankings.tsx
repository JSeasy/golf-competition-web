
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GetPlayerAllDataApi } from "../common/services";
import "./Ranking.less";
import { Button } from "antd";
import {
  VerticalAlignTopOutlined,
  VerticalAlignMiddleOutlined
} from '@ant-design/icons';

const Rankings = () => {

  const location = useLocation();
  const [dataList, setDataList] = useState<any>();
  const [tatalPage, setTatalPage] = useState(1);
  const [pageNum, setPageNum] = useState(1);
  const { leagueId, scheduleId, row } = location.state || {};
  const [idSortFlag, setIdSortFlag] = useState(false)
  const [gradeSortFlag, setGradeSortFlag] = useState(false)
  const [gradeSortCut, setGradeSortCut] = useState(true)
  const [rankingList, setRankingList] = useState([])
  const [stickyRow, setStickyRow] = useState(null);
  const [stickyColumnIndex, setStickyColumnIndex] = useState(null);

  useEffect(() => {
    handleGetDataList()
  }, [])

  const handleGetDataList = async () => {
    try {
      const { status, data } = await GetPlayerAllDataApi({
        leagueId: leagueId,
        scheduleId: scheduleId,
      });
      if (status === 200) {
        console.log(data);

        // data["list"] = data.pageInfo.list;
        setDataList(data.playerAllData);
        setRankingList(data.playerAllData)
        setTatalPage(data.pageInfo.totalItems);
      }
    } catch (error) {
      console.log(error);
    }
  };

  //排名排序
  const dateListIdSortFun = () => {
    setGradeSortCut(true)
    setRankingList((prevDataList: any) => {
      if (!Array.isArray(prevDataList)) {
        console.error('prevDataList 不是数组类型');
        return prevDataList;
      }
      // 复制一份原数组，避免直接修改原数组
      // 根据 isAscending 状态决定排序方式
      const sortedData = [...prevDataList].sort((a, b) => {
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
        if (idSortFlag) {
          return rankA - rankB;
        } else {
          return rankB - rankA;
        }
      });
      // 切换排序顺序
      setIdSortFlag(!idSortFlag);
      return sortedData;
    });
  };
  //组排序
  const dateListgradeSortFun = () => {
    setGradeSortCut(false)
    setRankingList((prevDataList: any) => {
      if (!Array.isArray(prevDataList)) {
        console.error('prevDataList 不是数组类型');
        return prevDataList
      }
      // 复制一份原数组，避免直接修改原数组
      const sortedData = [...prevDataList].sort((a, b) => {
        if (gradeSortFlag) {
          return b.groupId - a.groupId;
        } else {
          return a.groupId - b.groupId;
        }
      });
      // 切换排序顺序
      setGradeSortFlag(!gradeSortFlag);
      return sortedData;
    });
  }

  //吸顶动画
  const topFloatFun = (item: any, index: any) => {
    const newList = [...rankingList];
    const selectedRow = newList.splice(index, 1)[0];
    newList.unshift(selectedRow);
    console.log(item);
    setStickyColumnIndex(item.playerId)
    setRankingList(newList);
    setStickyRow(selectedRow);
    // 一段时间后移除吸顶效果
    // setTimeout(() => {
    //   setStickyRow(null);
    // }, 300);
  };

  //取消置顶
  const cancelTopFloat = () => {
    if (stickyRow) {
      const newList = [...rankingList];
      const topRowIndex = newList.findIndex(row => row === stickyRow);
      // 使用初始列表来查找原始位置
      const originalIndex = dataList.findIndex(row => row === stickyRow);

      // 移除置顶行
      const topRow = newList.splice(topRowIndex, 1)[0];
      // 将其插入到原来的位置
      newList.splice(originalIndex, 0, topRow);

      setRankingList(newList);
      setStickyColumnIndex(null);
      setStickyRow(null);
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center">
        <div style={{ padding: "20px", boxSizing: "border-box" }}>
          <div className="title">
            <div className="back">
              <img
                style={{ width: '40px' }}
                src="https://s1.4sai.com/src/img/png/ab/abe31e8bd8af44d5bfbbabeaab5333e3.png?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=1735488000&token=1srnZGLKZ0Aqlz6dk7yF4SkiYf4eP-YrEOdM1sob:N6La9-b0yK3plRm95udBRigP7YU="
                alt=""
              // onClick={() => handleback()}
              />
            </div>
            {/* {dataList?.leagueName} */}
          </div>
          <div className="statistical-content">
            <div className="statistical-rankings">
              <table className="statistics-table">
                <thead>
                  <tr>
                    <th style={{ height: "80px" }} rowSpan={2}>
                      排行榜
                      <div className="top-sort">
                        <Button onClick={dateListIdSortFun}>排名排序</Button>
                        <Button onClick={dateListgradeSortFun}>组排序</Button>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rankingList ? (
                    rankingList?.map((item: any, index: number) => (
                      <tr key={index} className={stickyRow === item ? 'sticky-row' : ''}>
                        <td
                          className="rankings"
                        // className={`rankings ${stickyColumnIndex === index ? 'sticky-column' : ''}`}
                        >
                          <span style={{ marginRight: "20px", color: "#526377" }}>
                            {item.leagueRank}
                          </span>
                          <img
                            style={{
                              width: "26px",
                              verticalAlign: "sub",
                              marginRight: "10px",
                            }}
                            src={item.nationalFlag}
                          />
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
                          <span style={{ float: "right", color: "rgb(8 152 19)" }}

                          >
                            {
                              item.playerId === stickyColumnIndex ? <VerticalAlignMiddleOutlined onClick={() => cancelTopFloat()} /> : <VerticalAlignTopOutlined onClick={() => topFloatFun(item, index)} />
                            }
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

          </div>
        </div>
      </div>
    </>
  )
}
export default Rankings;