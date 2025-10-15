declare type Recordable<T = any>=Record<string,any>

declare interface ViteEnv {
  VITE_PORT:number;
  VITE_OPEN:boolean;
  VITE_API_URL:string
  VITE_USE_MOCK:boolean;
  VITE_USE_PROXY:boolean;
  VITE_USE_API:string;
  VITE_USE_CDN:boolean;
  VITE_USE_COMPRESS:any;
  VITE_BUILD_COMPRESS:'gzip'|'brotil'|'none';
  VITE_BUILD_COMPRESS_DELETE_ORIGIN_FILE:boolean;
}

declare namespace Menu{
  interface MenuOptions {
    key?:string;
    label?:string;
    path?:string;
    title?:string;
    icon?:string;
    children?:MenuOptions[]
  }
    
}