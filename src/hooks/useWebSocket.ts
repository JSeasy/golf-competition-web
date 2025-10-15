import { useEffect, useState, useRef } from 'react';

type WebSocketHook = {
  messages: string[];
  sendMessage: (message: string) => void;
};

const useWebSocket = (url: string): WebSocketHook => {
  const [messages, setMessages] = useState<string[]>([]);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    // 创建 WebSocket 连接
    socketRef.current = new WebSocket(url);

    // 连接打开事件
    socketRef.current.addEventListener('open', () => {
      console.log('Connected to WebSocket server');
    });

    // 监听消息事件
    socketRef.current.addEventListener('message', (event) => {
      console.log('Message from server', event.data);
      setMessages((prevMessages) => [...prevMessages, event.data]);
    });

    // 连接关闭事件
    socketRef.current.addEventListener('close', () => {
      console.log('Disconnected from WebSocket server');
    });

    // 连接错误事件
    socketRef.current.addEventListener('error', (event) => {
      console.error('WebSocket error', event);
    });

    // 清理函数，在组件卸载时关闭 WebSocket 连接
    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [url]);

  // 发送消息函数
  const sendMessage = (message: string) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(message);
    }
  };

  return { messages, sendMessage };
};

export default useWebSocket;
