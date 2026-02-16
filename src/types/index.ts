export interface Festival {
  unqId: string;
  dvsn1: string;
  dvsn1Nm: string;
  dvsn2?: string;
  dvsn2Nm?: string;
  sggNm?: string;
  title: string;
  intr: string;
  roadNmAddr: string;
  rprsTelno?: string;
  hmpgAddr?: string;
  lot?: string;
  lat?: string;
  cn: string;
  fstvlBgngYmd: string;
  fstvlEndYmd: string;
  plc: string;
  imageUrl?: string | null;
}

export interface FestivalFile {
  unqId: string;
  orignlFileNm: string;
  fileUrl: string;
}

export interface ApiResponse<T> {
  header: {
    resultCode: string;
    resultMsg: string;
  };
  body: {
    items: T[];
    totalCount: number;
    pageNo: number;
    numOfRows: number;
  };
}
