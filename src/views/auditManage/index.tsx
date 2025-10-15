import { useEffect, useState } from "react";
import { Button, message, Popconfirm, Select, Space, Table } from "antd";
import { GetAuditListApi } from './common/index'
import { decryptAES } from '../../utils/aes';
import EditAudit from "./component/EditAudit";

const auditManage = () => {

    const [dataSource, setDataSource] = useState([]); //表格数据存储
    const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
    const [isAuditVisible, setIsAuditVisible] = useState<boolean>(false); // 控制弹框开关
    const [currentValue, setCurrentValue] = useState<any>(NaN)


    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0,
    });
    const [loading, setLoading] = useState(false);

    const columns = [
        {
            title: "用户",
            dataIndex: "userName",
            key: "userName",
        },
        {
            title: "密码",
            dataIndex: "password",
            key: "password",
        },
        {
            title: "电话",
            dataIndex: "phone",
            key: "phone",
        },
        {
            title: "所属赛程",
            dataIndex: "scheduleName",
            key: "scheduleName",
        },

        {
            title: "所属组别",
            dataIndex: "groupName",
            key: "groupName",
        },
        {
            title: "审核状态",
            key: "status",
            render: (_: any, record: any) => (
                <Space size="middle">
                    {record.status ? '是' : '否'}
                </Space>
            ),
        },
        {
            title: "操作",
            key: "action",
            render: (_: any, record: any) => (
                <Space size="middle">
                    <a onClick={() => handleEdit(record)}>编辑</a>
                    {/* <a onClick={() => handleDelate(record)}>删除</a> */}
                </Space>
            ),
        },
    ];

    const onSelectChange = (selectedRowKeys: string[]) => {
        setSelectedRowKeys(selectedRowKeys);
    };

    const rowSelection: any = {
        selectedRowKeys,
        onChange: onSelectChange,
    };

    const handleCreatAudit = () => {

    };

    useEffect(() => {
        handleGetAuditList(pagination.current, pagination.pageSize)
    }, [])


    // 获取审核列表数据
    const handleGetAuditList = async (pageNum: number, pageSize: number) => {
        try {
            setLoading(true);
            const { data } = await GetAuditListApi({
                pageNum,// 当前页码，从1开始 
                pageSize, // 每页显示记录数
            });
            let decryptedList: any = [];

            for (const item of data.list) {
                const decryptedUserName = decryptAES(item.username);
                const decryptedPassWord = decryptAES(item.password);
                console.log(decryptedUserName, decryptedPassWord);

                decryptedList.push({ ...item, userName: decryptedUserName, password: decryptedPassWord });
            }
            setDataSource(decryptedList);
            setPagination({
                current: data.pageNum,
                pageSize: data.pageSize,
                total: data.total
            })
            setLoading(false);
        } catch (error) {
            console.log(error, '999');
        }
    }

    // 分页
    const handleTableChange = (pagination: any) => {
        // handleGetUserList(pagination.current, pagination.pageSize);
        setPagination(pagination);
    };

    // 修改弹窗状态
    const handleUpdateVisible = (value: boolean, type: string) => {
        setIsAuditVisible(value);
        handleGetAuditList(pagination.current, pagination.pageSize);
    };

    // 編輯
    const handleEdit = (record: any) => {
        setCurrentValue(record)
        setIsAuditVisible(true);
    }

    return <>
        <Table
            columns={columns}
            dataSource={dataSource}
            rowSelection={rowSelection}
            rowKey={(record) => record.id}
            pagination={pagination}
            loading={loading}
            onChange={handleTableChange}
        />

        <EditAudit
            isAuditVisible={isAuditVisible}
            currentValue={currentValue}
            handleUpdateVisible={handleUpdateVisible}
        />
    </>
}

export default auditManage