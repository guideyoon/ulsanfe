import axios from 'axios';
import { XMLParser } from 'fast-xml-parser';

const API_KEY = '9a5d4ea6111d0c12a6d774cb81fbf52d99d675f3bd08fbeb9edb26f07a2b9aab';
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

const api = axios.create({
  baseURL: '/api/6310000/ulsanfestival',
  params: {
    serviceKey: API_KEY,
  },
});

export const getFestivals = async (pageNo = 1, numOfRows = 10) => {
  try {
    const response = await api.get('/getUlsanfestivalList', {
      params: { pageNo, numOfRows },
    });
    const jsonObj = parser.parse(response.data);
    const data = jsonObj.rfcOpenApi?.body?.data?.list;
    
    const festivals = Array.isArray(data) ? data : (data ? [data] : []);
    
    // 각 축제별 이미지를 병렬로 가져와 결합합니다.
    const festivalsWithImages = await Promise.all(
      festivals.map(async (f: any) => {
        const files = await getFestivalFiles(f.unqId);
        return {
          ...f,
          imageUrl: files.length > 0 ? files[0].fileUrl : null
        };
      })
    );
    
    return {
      festivals: festivalsWithImages,
      totalCount: jsonObj.rfcOpenApi?.body?.totalCount || 0,
    };
  } catch (error) {
    console.error('Error fetching festivals:', error);
    throw error;
  }
};

export const getFestivalFiles = async (unqId: string) => {
  try {
    const response = await api.get('/getUlsanfestivalFile', {
      params: { unqId },
    });
    const jsonObj = parser.parse(response.data);
    const data = jsonObj.rfcOpenApi?.body?.data?.list;
    
    return Array.isArray(data) ? data : (data ? [data] : []);
  } catch (error) {
    console.error('Error fetching festival files:', error);
    return [];
  }
};
