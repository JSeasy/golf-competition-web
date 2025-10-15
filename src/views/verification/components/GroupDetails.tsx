
import { Button, Carousel, Drawer, Empty } from "antd";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GetPerformanceApi, GetPerformanceTitleApi } from "../common/services";
import "./Statistics.css";


const GroupDetails = ({ groupFlag, groupId, onGroupFlagChange, refurbish, key }: any) => {
  const navigate = useNavigate();
  const [dataList, setDataList] = useState<any>();
  const [standardData, setStandardData] = useState<any>();
  const location = useLocation();
  const [pageNum, setPageNum] = useState(1);
  const { leagueId, scheduleId, row } = location.state || {};
  const [loadingFlag, setLoadingFlag] = useState(false)

  useEffect(() => {
    if (!leagueId || !scheduleId) {
      navigate("/statistics");
    }
    let intervalId: any = null
    if (groupId) {
      setLoadingFlag(false)
      handleGetStandardData();
      handleGetDataList();
      intervalId = setInterval(() => {
        handleGetStandardData();
        handleGetDataList();
      }, refurbish);
    }

    return () => {
      clearInterval(intervalId);
    };

  }, [groupFlag, groupId, refurbish, key]);


  // 获取18洞的标准杆数据
  const handleGetStandardData = async () => {
    try {
      const { status, data } = await GetPerformanceTitleApi({
        leagueId: leagueId,
        scheduleId: scheduleId,
      });
      if (status === 200) {
        data.map = Object.values(data.map)
        setStandardData(data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const handleGetDataList = async () => {
    try {
      const { status, data } = await GetPerformanceApi({
        leagueId: leagueId,
        scheduleId: scheduleId,
        groupId: groupId,
      });
      if (status === 200) {
        const newDataList = data.map((item: any) => {
          return {
            ...item,
            map: Object.values(item.map),
          };
        })
        setDataList(newDataList);
        setLoadingFlag(true)
      }
    } catch (error) {
      console.log(error);
    }
  };





  const onClose = () => {
    onGroupFlagChange(false);
  };


  return (
    <>
      <div style={{ boxSizing: "border-box", width: '100%', height: '100%' }}>
        {/* <Drawer
          title={''}
          placement="right"
          size={'large'}
          onClose={onClose}
          open={groupFlag}
          width={1000}

        > */}
        {
          loadingFlag ?
            <div className="statistical-content">
              <div className="statistical-achievements" style={{ overflow: 'auto' }}>
                <table className="statistics-table" style={{ height: '40%' }}>
                  <thead>
                    <tr>
                      <th rowSpan={2} style={{ width: "5%" }}>组</th>
                      <th rowSpan={2} style={{ width: '10%' }}>球员</th>
                      <th rowSpan={2} style={{width:"5%"}}>排名</th>
                      <th rowSpan={2} style={{ width: "5%" }}>当前洞</th>
                      <th rowSpan={2} style={{ width: "5%" }}>完成杆</th>
                      {standardData?.map.map((item: any, index: number) =>
                        index < 9 ? <th key={index}>{index + 1}</th> : null
                      )}
                      <th>OUT</th>
                      {standardData?.map.map((item: any, index: number) =>
                        index >= 9 ? <th key={index}>{index + 1}</th> : null
                      )}
                      <th>IN</th>
                      {/* <th rowSpan={2}>当天成绩</th> */}
                      <th rowSpan={2}>总成绩</th>
                    </tr>
                    <tr>
                      {standardData?.map.map((item: any, index: number) =>
                        index < 9 ? (
                          <th className="holeNumber" key={index}>
                            {item}
                          </th>
                        ) : null
                      )}
                      <th className="holeNumber">{standardData?.out}</th>
                      {standardData?.map.map((item: any, index: number) =>
                        index >= 9 ? (
                          <th className="holeNumber" key={index}>
                            {item}
                          </th>
                        ) : null
                      )}
                      <th className="holeNumber">{standardData?.in}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataList && dataList.length > 0 ? (
                      dataList.map((item: any, index: number) => {
                        return (
                          <tr key={index}>
                            {index === 0 ? <td rowSpan={dataList.length} >
                              {item.groupName}
                            </td> : ''}


                            <td className="playerName" style={{minWidth:'150px',maxWidth:'150px',overflow: 'auto', textAlign: 'left' }}>
                              {item.playerName}
                              {/* {!item.status ? ' (已退赛)' : ''} */}
                            </td>
                            <td>{item.totalRank}</td>
                            <td>{item.currentHole}</td>
                            <td>{item.currentStrokes}</td>
                            {item.map &&
                              item.map.map((i: any, index1: number) => {
                                console.log(item.oldMap, index1);

                                const className = index1 < 9
                                  ? (standardData?.map[index1] - i == 1 ? 'birdie' : standardData?.map[index1] - i == -2 ? 'eagle' : standardData?.map[index1] - i == -1 ? 'pars' : standardData?.map[index1] - i >= 1 && i != 0 ? 'bogies' : i == 0 ? 'holeScore' : 'holeScore')
                                  : null;
                                return className ? (
                                  <td className={className} key={index1}>
                                    <span className="contrast" style={{ display: item.oldMap[index1 + 1] == 0 ? 'none' : '' }}>{item.oldMap[index1 + 1]}</span>
                                    {i}
                                  </td>
                                ) : null;
                              })}
                            <td className="out-in">{item.out}</td>
                            {item.map &&
                              item.map.map((i: any, index1: number) => {

                                const className = index1 >= 9
                                  ? (standardData?.map[index1] - i == 1 ? 'birdie' : standardData?.map[index1] - i == -2 ? 'eagle' : standardData?.map[index1] - i == -1 ? 'pars' : standardData?.map[index1] - i >= 1 && i != 0 ? 'bogies' : i == 0 ? 'holeScore' : 'holeScore')
                                  : null;
                                return className ? (
                                  <td className={className} key={index1}>
                                    <span className="contrast" style={{ display: item.oldMap[index1 + 1] == 0 ? 'none' : '' }}>{item.oldMap[index1 + 1]}</span>
                                    {i}
                                  </td>
                                ) : null;
                              })}
                            <td className="out-in">{item.in}</td>
                            {/* <td>{item.todayScore}</td> */}
                            <td className="totalScore">{item.totalScore}</td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={29}>暂无数据</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div> : <Empty />}
        {/* </Drawer> */}

      </div>

    </>
  );
};

export default GroupDetails;
