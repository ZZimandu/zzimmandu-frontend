// 벡엔드에서 불러오는 값
export type Place = {
  id: number;
  kakaoPlaceId: string;
  name: string;
  region: string;
  address: string;
  latitude: number;
  longitude: number;
  imageUrl: string;
  tags: string[];
  visited: boolean;
  createdAt: string;
};

// 카카오맵 API에서 불러오는 값
export type KakaoPlace = {
  id: string;
  place_name: string;
  category_name: string;
  address_name: string;
  phone: string;
  place_url: string;
  x: string;
  y: string;
};
