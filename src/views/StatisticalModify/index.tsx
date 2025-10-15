import React, { useEffect, useRef, useState } from "react";
import { Button, Input, InputNumber, message, Modal, Popconfirm, Select, Space, Table } from "antd";
import { GetByLeagueIdGroupApi, GetScheduleAsMatchListApi, GetStatisticalModifyListApi, UpdateStatisticalModifyListApi, DdelelteScoreAndRankApi, getUnificationDataApi } from "./common/services";
import { useAppDispatch, useAppSelector } from "@/hooks/useStore";
import { getMatchList } from "@/store/match";
import styled from 'styled-components';
import { type } from './../../utils/request';
import { CloseCircleOutlined } from '@ant-design/icons'; // 导入具体图标
import type { PopconfirmProps } from 'antd';

const { Option } = Select

interface NumericInputProps {
  style: React.CSSProperties;
  value: string;
  onChange: (value: string) => void;
}

const SeasonModification = (props: NumericInputProps) => {
  const { value, onChange } = props;
  const dispatch = useAppDispatch()
  const userStore = useAppSelector(state => state.match)
  useEffect(() => {
    dispatch(getMatchList())
  }, [dispatch])
  // 定义表格数据
  const inputRefs: any = useRef({}); // 用来存储所有 Input 的 ref
  const [scheduleList, setScheduleList] = useState([]);
  const [leagueId, setLeagueId] = useState<number>();
  const [scheduleId, setScheduleId] = useState<any>(null);
  const [groupId, setGroupId] = useState<any>();
  const groupIdRef = useRef();
  const [groupList, setGroupList] = useState([]);
  const [dataSource, setDataSource] = useState<any>([]);
  const [originalDataSource, setRriginalDataSource] = useState([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [columnsList, setColumnsList] = useState<any>([]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 100,
    total: 0,
  });
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [delGroupNumber, setDelGroupNumber] = useState()

  const buttonList = [
    {
      type: "create",
      name: "新建排名",
    },
  ];
  const arr1 = []
  const arr2 = []
  for (let i = 1; i < 10; i++) {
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
        title: i + 9,
        children: [
          {
            title: '0',
            dataIndex: i + 9,
            key: i + 9,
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
      width: 80,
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
  const handleEdit = (item: any) => {
    // 使用 setState 的回调函数确保最新的状态
    setDataSource((prevDataSource) => {

      const index = prevDataSource.findIndex((i: any) => i.playerId === item.playerId);

      if (index !== -1) {
        // 打印并查看找到的索引和当前的 dataSource
        console.log('编辑的行数据:', prevDataSource[index]);

        // 这里可以执行对找到的项进行的操作
        const newDataSource: any = prevDataSource.map((i: any) => {
          i.isProhibited = true
          if (i.playerId === item.playerId) {
            // 更新 isUpdate 状态为 true
            return { ...i, isUpdate: true, isProhibited: false };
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
    let obj: any = {}
    try {
      // 使用函数式更新获取最新的 dataSource
      setDataSource((prevDataSource) => {
        const updatedDataSource = prevDataSource.map((record: any, index: number) => {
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
            obj = updatedRecord
            return updatedRecord;
          }
          record.isProhibited = false
          return record;
        });
        obj.holeDataList.forEach((item: any) => {
          item.strokes = obj[item.holeNumber]
          item.leagueId = leagueId
          item.scheduleId = obj.scheduleId
          item.playerId = obj.playerId
          item.playerName = obj.playerName
          item.holeNum = item.holeNumber
          item.userType = 1
          delete item['score'];
        })


        return updatedDataSource; // 返回新的数据源
      });

      handleScheduleChange(obj.holeDataList[0].scheduleId, pagination.current, pagination.pageSize)
      // 假设您有一个更新 API 进行保存
      const newHoleDataList = obj.holeDataList.filter((item: any) => {
        return item.strokes || item.strokes == '0'
      });
      const { data, status } = await UpdateStatisticalModifyListApi(newHoleDataList)
      if (status === 200) {
        message.success('修改成功');
        handleScheduleChange(obj.holeDataList[0].scheduleId, pagination.current, pagination.pageSize)
      } else {
        handleScheduleChange(obj.holeDataList[0].scheduleId, pagination.current, pagination.pageSize)

      }

    } catch (error) {
      console.error('保存失败:', error);
      message.error('保存失败，请重试');
    }
  };
  const handlecancel = (item: any) => {
    setDataSource((prevDataSource) => {
      const index = prevDataSource.findIndex((i: any) => i.playerId === item.playerId);

      if (index !== -1) {
        // 打印并查看找到的索引和当前的 dataSource
        console.log('编辑的行数据:', prevDataSource[index]);

        // 这里可以执行对找到的项进行的操作
        const newDataSource: any = prevDataSource.map((i: any) => {
          if (i.playerId === item.playerId) {
            // 更新 isUpdate 状态为 true
            return { ...i, isUpdate: false };
          }
          i.isProhibited = false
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
  const handleMatchChange = async (value: number) => {
    try {
      const { data, status } = await GetScheduleAsMatchListApi({ id: value })
      if (status === 200) {
        setScheduleList(handleLabel(data))
        setLeagueId(value)
      }

      const group = await GetByLeagueIdGroupApi({
        pageSize: 100,
        pageNum: 1,
        leagueId: value,
      });
      if (group.status === 200) {
        setGroupList(handleLabel(group.data.list))
      }
    } catch (error) {
      console.log(error)
    }
  }

  // 选择赛程
  const handleScheduleChange = async (value: number, pageNum: number, pageSize: number) => {
    console.log(pagination, pageNum, pageSize)
    // if(!pageNum){
    //   pageNum=pagination.current
    //   pageSize= pagination.pageSize
    // }
    // console.log(pageNum,pageSize,'------')

    setScheduleId(value)
    try {
      if (!leagueId) {
        message.error('请先选择赛事')
      }

      const { data, status } = await GetStatisticalModifyListApi({ leagueId: leagueId, scheduleId: value, pageNum: pageSize ? pageNum : pagination.current, pageSize: pageSize ? pageSize : pagination.pageSize })

      if (status === 200) {
        setColumnsList([])
        setDataSource([])
        setRriginalDataSource([])
        const dataList: any = []
        if (data?.length) {
          // let leagueScoreArr=[]
          const hole1: any = []
          const hole2: any = []
          for (let i = 0; i < data[0].holeDataList.length; i++) {
            if (i < 9) {
              hole1.push(
                {
                  title: <div style={{ textAlign: 'center' }}>{data[0].holeDataList[i].holeNumber}</div>,
                  children: [
                    {
                      title: <div style={{ color: '#22b204', textAlign: 'center' }}>{data[0].holeDataList[i].par}</div>,
                      dataIndex: data[0].holeDataList[i].holeNumber,
                      key: data[0].holeDataList[i].holeNumber,
                      render: (_, record) => (
                        record.isUpdate ?
                          <Input
                            controls={false}
                            defaultValue={record[data[0].holeDataList[i].holeNumber]}
                            ref={(input) => (inputRefs.current[data[0].holeDataList[i].holeNumber] = input)}
                            onKeyUp={() => handleInputChange(data[0].holeDataList[i].holeNumber)}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder=""
                            maxLength={16}
                            style={{ padding: '0', width: '50px' }}
                            suffix={
                              record[data[0].holeDataList[i].holeNumber] ? (
                                <Popconfirm
                                  onConfirm={() => confirmDel(record, data[0]?.holeDataList[i]?.holeNumber)}
                                  onCancel={cancel}
                                  okText="Yes"
                                  cancelText="No" title={undefined}
                                >
                                  <CloseCircleOutlined
                                    // onClick={() => handleClear(record, data[0].holeDataList[i].holeNumber)}
                                    style={{ cursor: 'pointer', marginLeft: 8, color: '#999' }}
                                  /></Popconfirm>
                              ) : null
                            }
                          /> :
                          <div style={{ backgroundColor: getBgColor(record[data[0].holeDataList[i].holeNumber], data[0].holeDataList[i].par), textAlign: 'center', color: getColor(record[data[0].holeDataList[i].holeNumber], data[0].holeDataList[i].par) }}>{record[data[0].holeDataList[i].holeNumber]}</div>

                      ),
                    },
                  ],
                }
              )
            }

            if (i >= 9) {
              hole2.push(
                {
                  title: <div style={{ textAlign: 'center' }}>{data[0].holeDataList[i].holeNumber}</div>,
                  children: [
                    {
                      title: <div style={{ color: '#22b204', textAlign: 'center' }}>{data[0].holeDataList[i].par}</div>,
                      dataIndex: data[0].holeDataList[i].holeNumber,
                      key: data[0].holeDataList[i].holeNumber,
                      render: (_, record) => (
                        record.isUpdate ?
                          <Input
                            controls={false}
                            defaultValue={record[data[0].holeDataList[i].holeNumber]}
                            ref={(input) => (inputRefs.current[data[0].holeDataList[i].holeNumber] = input)}
                            onKeyUp={() => handleInputChange(data[0].holeDataList[i].holeNumber)}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder=""
                            maxLength={16}
                            style={{ padding: '0', width: '50px' }}
                            suffix={
                              record[data[0].holeDataList[i].holeNumber] ? (
                                <Popconfirm
                                  onConfirm={() => confirmDel(record, data[0]?.holeDataList[i]?.holeNumber)}
                                  onCancel={cancel}
                                  okText="Yes"
                                  cancelText="No" title={undefined}
                                >
                                  <CloseCircleOutlined
                                    // onClick={() => handleClear(record, data[0].holeDataList[i].holeNumber)}
                                    style={{ cursor: 'pointer', marginLeft: 8, color: '#999' }}
                                  /></Popconfirm>
                              ) : null
                            }
                          /> :
                          <div style={{ backgroundColor: getBgColor(record[data[0].holeDataList[i].holeNumber], data[0].holeDataList[i].par), textAlign: 'center', color: getColor(record[data[0].holeDataList[i].holeNumber], data[0].holeDataList[i].par) }}>{record[data[0].holeDataList[i].holeNumber]}</div>
                      ),
                    },
                  ],
                }
              )
            }
          }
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
                  width: 100,
                  render: (_, record) => (
                    record.isUpdate ?
                      record.playerName + '(strokes)' :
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
                  render: (text, record) => (
                    <div style={{ fontWeight: 'bold' }}>{text}</div>
                  ),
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
                  render: (text, record) => (
                    <div style={{ fontWeight: 'bold' }}>{text}</div>
                  ),
                },

              ],
            },
            // ...leagueScoreArr
            , {
              title: "操作",
              key: "action",
              width: 100,
              render: (_, record) => (
                <Space size="middle">
                  {!record.isUpdate ? <a style={{
                    pointerEvents: record.isProhibited ? 'none' : 'auto',
                  }} onClick={() => handleEdit(record)}>编辑</a> :
                    <div><a onClick={() => handleSave(record)}>保存</a> <a onClick={() => handlecancel(record)}>取消</a></div>}
                </Space>
              ),
            }])
          data.forEach((item: any) => {
            const holeScore: any = {}
            const leagueScoreList: any = {}
            item.holeDataList.forEach((i: any) => {
              // console.log(i)
              leagueScoreList[`${i.holeNumber}`] = i.strokes ? `${i.strokes}` : ''
            });
            item.leagueScore.forEach((y: any) => {
              holeScore[`${y.scheduleShortName}`] = `${y.strokeS}`
            });
            dataList.push({
              leagueRank: item.leagueRank,
              playerName: item.playerName,
              out: item.outData.strokes ? item.outData.strokes : '',
              in: item.inData.strokes ? item.inData.strokes : '',
              ...holeScore,
              ...leagueScoreList,
              leagueScore: item.leagueScore ? item.leagueScore : '',
              holeDataList: item.holeDataList,
              playerId: item.playerId,
              scheduleId: item.scheduleId,
              isUpdate: false,
              isProhibited: false,
              groupId: item.groupId
            })
          })
          console.log(dataList)

          setRriginalDataSource(dataList)
          if (groupIdRef.current) {
            const newData: any = dataList.filter((item: any) => Number(item.groupId) === Number(groupIdRef.current));
            setDataSource(newData)
            return
          }

          setDataSource(dataList)
          setPagination({
            current: data.pageNum,
            pageSize: data.pageSize,
            total: data.total
          })
        }
      }

    } catch (error) {
      console.log(error)
    }
  }

  const confirmDel = async (record: any, holeNumber: any) => {
    console.log(holeNumber, record.playerId, leagueId, record.scheduleId)
    const { status } = await DdelelteScoreAndRankApi([{
      "leagueId": leagueId,
      "scheduleId": record.scheduleId,
      "playerId": record.playerId,
      "holeNum": holeNumber,
      "strokes": -1
    }])
    if (status == 200) {
      message.success('Click on Yes');
      handleScheduleChange(record.scheduleId, pagination.current, pagination.pageSize)
    }
  };

  const cancel: PopconfirmProps['onCancel'] = (e) => {
    // console.log(e);
    // message.error('Click on No');
  };

  // 背景颜色设置
  const getBgColor = (value: number, par: number) => {
    if (Number(value) === Number(par) - 2) return '#FEFF54';
    if (Number(value) === Number(par) + 2) return '#8795AE';
    return '';
  };
  const getColor = (value: number, par: number) => {
    if (Number(value) === Number(par) - 1 || Number(value) === Number(par) - 2) return '#DC1B20';
    if (Number(value) === Number(par)) return '#333';
    if (Number(value) === Number(par) + 1) return '#2D68FE';
    if (Number(value) === Number(par) + 2) return '#fff';
    return '';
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

  const handleInputChange = (holeNumber: any) => {
    const inputValue: any = inputRefs.current[holeNumber].input.value; // 获取当前输入框的值
    console.log(holeNumber, inputValue)
  }
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value: inputValue } = e.target;
    const reg = /^-?\d*(\.\d*)?$/;
    if (reg.test(inputValue) || inputValue === '' || inputValue === '-') {
      onChange(inputValue);
    }
  };

  // '.' at the end or only '-' in the input box.
  const handleBlur = () => {
    let valueTemp = value;
    if (value.charAt(value.length - 1) === '.' || value === '-') {
      valueTemp = value.slice(0, -1);
    }
    onChange(valueTemp.replace(/0*(\d+)/, '$1'));
  };

  //选择组
  const handleGroupChange = async (value: number) => {
    if (!value) {
      return
    }
    groupIdRef.current = value;
    setGroupId(value)
    // console.log(value,dataSource)
    if (!dataSource.length) {
      message.error('请先选择赛事赛程！')
    }
    const newData: any = originalDataSource.filter((item: any) => Number(item.groupId) === Number(value));
    console.log(newData)
    setDataSource(newData)

  }
  // 刷新数据
  const handleRefreshData = () => {
    if (!scheduleId) {
      message.error('请先选择赛程！')
      return
    }
    handleScheduleChange(scheduleId, pagination.current, pagination.pageSize)
  }

  //一键删除
  const delClickOneData = async () => {

    if (!groupId) {
      message.error('请先选择组！')
      return
    }

    if (!delGroupNumber) {
      message.error('请选择要删除的组号！')
      return
    }

    const newArray: any = [];

    dataSource.forEach((record: any) => {
      const item = {
        "leagueId": leagueId,
        "scheduleId": record.scheduleId,
        "playerId": record.playerId,
        "holeNum": delGroupNumber,
        "strokes": -1
      };
      newArray.push(item);
    });
    const { status } = await DdelelteScoreAndRankApi(newArray)

    if (status == 200) {
      setIsModalOpen(false)
      handleScheduleChange(scheduleId, pagination.current, pagination.pageSize)
    }

  }

  const synchronousDataFun = async () => {
    if (!scheduleId) {
      message.error('请先选择赛程！')
      return
    }
    try {
      const { status, data } = await getUnificationDataApi({ scheduleId })
      if (status == 200) {
        message.success(data)
      } else {
        message.error(data)
      }
    } catch (error) {
      console.log(error);
    }
  }

  // 分页
  const handleTableChange = (pagination: any) => {
    handleScheduleChange(scheduleId, pagination.current, pagination.pageSize)
    setPagination(pagination);
  };


  return (
    <>
      <Space style={{ margin: '10px 0', width: '100%' }}>
        <text>赛事</text>
        <Select
          style={{ width: 200 }}
          onChange={handleMatchChange}
          options={userStore.matchList}
        />

        <text>赛程</text>
        <Select
          style={{ width: 100 }}
          onChange={handleScheduleChange}
          options={scheduleList}
        />

        <text>组</text>
        <Select
          style={{ width: 100 }}
          onChange={handleGroupChange}
          options={groupList}
        />

        <Button type="primary" onClick={handleRefreshData}>刷新数据</Button>
        <Button type="primary" onClick={() => {
          if (!groupId) {
            message.error('请先选择组！')
            return
          }
          setIsModalOpen(true);
        }}>一键删除</Button>
        <Button type="primary" onClick={synchronousDataFun}>同步数据</Button>
      </Space>
      <Tips >
        <div className="table-tips"><span >Eagle/-</span> <span >Birdie</span> <span>Par</span> <span>Bogey</span> <span >DBogey/+</span></div>
      </Tips>


      <Modal
        title="请选择删除的洞"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={delClickOneData}
        onCancel={() => { setIsModalOpen(false) }}
      >
        <Select style={{ width: '200px' }} onChange={(e) => {
          setDelGroupNumber(e)
        }}>
          {
            dataSource[0]?.holeDataList.map((item: any, index: number) => {
              return <Option value={item.holeNumber}>{item.holeNumber}</Option>
            })
          }
        </Select>
      </Modal>



      {/* <Table
        columns={columnsList.length?columnsList:columns}
        dataSource={dataSource}
        rowSelection={rowSelection}
        rowKey={(record) => record.id}
        pagination={pagination}
        loading={loading}
      /> */}

      <Table
        columns={columnsList.length ? columnsList : columns}
        scroll={{ y: 500 }} // 设置纵向滚动高度
        dataSource={dataSource}
        // rowKey={(record) => record.id}
        pagination={pagination}
        loading={loading}
        onChange={handleTableChange}
      />


    </>
  );
};

export default SeasonModification;

const Tips = styled.div`
  position: relative;
  width: 100%;
  height: 38px;
  background: #fff;
  .table-tips{
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  text-align: center;
}
.table-tips span{
  display: flex;
    align-items: center;
    justify-content: center;
}
.table-tips span:first-child {
    color: #ab0304;
    background: #feff54;
}
.table-tips span:nth-child(2) {
    color: #ed8384;
}
.table-tips span:nth-child(3) {
  border-right: 1px solid #eee;
    border-bottom: 1px solid #eee;
    padding: 8px 0;
}
.table-tips span:nth-child(4) {
  color: #2d68fe
}
.table-tips span:nth-child(5) {
  color: #fff;
  background-color: #8795ae;
}



`;



