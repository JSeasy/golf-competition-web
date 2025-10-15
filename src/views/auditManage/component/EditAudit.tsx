import { Form, Input, message, Modal, Radio, Select } from "antd";
import { useEffect, useState } from "react";
import { GetScheduleIdListApi, UpdateAuditListApi } from "../common/index";
import { encryptAES, decryptAES } from "../../../utils/aes";


type TProps = {
    isAuditVisible: boolean;
    currentValue: any;
    handleUpdateVisible: (value: boolean, type: string) => void;
};

const EditAudit = ({ isAuditVisible, currentValue, handleUpdateVisible }: TProps) => {
    const [proUserForm] = Form.useForm();
    const [groupList, setGroupList] = useState([]) // 存储组的列表

    useEffect(() => {
        proUserForm.resetFields();
        if (currentValue) {
            initFormData()
        }
    }, [isAuditVisible])

    // 表单数据回显
    const initFormData = async () => {
        const username = decryptAES(currentValue.username)
        proUserForm.setFieldsValue({
            ...currentValue,
            username,
        });
    }

    useEffect(() => {
        getScheduleIdListFun()
    }, [])

    //获取赛程
    const getScheduleIdListFun = async () => {
        try {
            const { status, data, msg } = await GetScheduleIdListApi({
                scheduleId: '7',
            });
            if (status !== 200) {
                return message.error(msg);
            }
            setGroupList(data?.group.map((v: any, i: number) => {
                return { value: v.groupId, label: v.groupName }
            }))
        } catch (error) {
            console.log(error);
        }
    }

    // 点击确定
    const handleUserOk = async (values: any) => {
        console.log(values);

        try {
            const username = encryptAES(values.username)
            const password = encryptAES(values.password)
            const { status, msg } = await UpdateAuditListApi({
                ...values, username, password, leagueId: currentValue.leagueId,
                role: currentValue.role, id: currentValue.id
            })
            if (status !== 200) {
                message.error(msg)
                return
            }
            message.success('编辑成功')
            handleUpdateVisible(false, "");
        } catch (error) {
            console.log(error);
        }
    }

    // 点击取消
    const handleCancel = () => {
        handleUpdateVisible(false, "");
    };

    return <>
        <Modal
            title="编辑"
            visible={isAuditVisible}
            destroyOnClose
            onOk={() => {
                proUserForm
                    .validateFields()
                    .then((values) => {
                        proUserForm.resetFields();
                        handleUserOk(values);
                    })
                    .catch((info) => {
                        console.log("Validate Failed:", info);
                    });
            }}
            onCancel={handleCancel}
        >
            <Form
                form={proUserForm}
                name="formProgram"
                labelCol={{ span: 4 }}
                wrapperCol={{ span: 20 }}
                autoComplete="off"
            >
                <Form.Item label="用户" name="username" rules={[{ required: true, message: "请输入用户名" }]}>
                    <Input />
                </Form.Item>
                <Form.Item label="密码" name="password" rules={[{ required: true, message: "请输入密码" }]}>
                    <Input />
                </Form.Item>
                <Form.Item label="电话" name="phone" rules={[{ required: true, message: "请输入手机号" }]}>
                    <Input />
                </Form.Item>
                <Form.Item label="赛程" name="scheduleName" rules={[{ required: true, message: "请选择赛程" }]}>
                    <Input disabled />
                </Form.Item>
                <Form.Item label="所属组别" name="groupId" rules={[{ required: true, message: "请选择所属组别" }]}>
                    <Select options={groupList} />
                </Form.Item>
                <Form.Item label="状态" name="status" rules={[{ required: true, message: "请选择所属组别" }]}>
                    <Radio.Group value={0}>
                        <Radio value={1}>是</Radio>
                        <Radio value={0}>否</Radio>
                    </Radio.Group>
                </Form.Item>
            </Form>
        </Modal>
    </>
}

export default EditAudit