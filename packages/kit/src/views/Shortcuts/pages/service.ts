import axios from 'axios';

export interface VersionInfo {
  newversion: string;
  content: string;
  downloadurl: string;
  enforce: number;
  title: string;
  android_link: string;
  ios_link: string;
  downqrcode: string;
}

interface ApiResponse<T> {
  code: number;
  msg: string;
  time: string;
  data: T;
}

const BASE_URL = 'https://wallet.66kuaifa.com/api';

export const versionService = {
  async getVersionInfo(): Promise<VersionInfo> {
    try {
      const response = await axios.get<ApiResponse<VersionInfo>>(
        `https://wallet.66kuaifa.com/api/bus/Version/newVersion`,
      );
      if (response.data.code === 200) {
        return response.data.data;
      }
      throw new Error(response.data.msg);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`获取版本信息失败: ${error.message}`);
      }
      throw new Error('获取版本信息失败');
    }
  },
};