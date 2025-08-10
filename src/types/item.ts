// 商品
export interface Item {
  sku: string;
  name: string;
  symbol: string;
  purposeType: number[];
  deliveryType: number[];
  wrappingType: number[];
  price: number;
}
