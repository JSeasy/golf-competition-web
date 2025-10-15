import * as CryptoJS from "crypto-js";

// 将字符串转换为 ArrayBuffer
function strToArrayBuffer(str: string): ArrayBuffer {
  return new TextEncoder().encode(str);
}

// 将 ArrayBuffer 转换为字符串
function arrayBufferToStr(buffer: ArrayBuffer): string {
  return new TextDecoder().decode(buffer);
}

// Base64 编码
function arrayBufferToBase64(buffer: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(buffer)));
}

// Base64 解码
function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

// AES 加密
export function encryptAES(plaintext: string): string {
  const secretKey = "Smoothabcdefg678"; // 密钥
  const iv = "GolfGo1234567890"; // 16 字节 IV
  
  // 使用 AES-CBC 加密
  const encrypted = CryptoJS.AES.encrypt(plaintext, CryptoJS.enc.Utf8.parse(secretKey), {
    iv: CryptoJS.enc.Utf8.parse(iv),
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  
  return encrypted.toString(CryptoJS.format.Base64); // 返回 Base64 编码
}

// AES 解密
export function decryptAES(ciphertext: string): string {
  const secretKey = "Smoothabcdefg678"; // 密钥
  const iv = "GolfGo1234567890"; // 16 字节 IV
  
  // 使用 AES-CBC 解密
  const decrypted = CryptoJS.AES.decrypt(ciphertext, CryptoJS.enc.Utf8.parse(secretKey), {
    iv: CryptoJS.enc.Utf8.parse(iv),
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  
  return decrypted.toString(CryptoJS.enc.Utf8); // 返回解密后的明文
}
