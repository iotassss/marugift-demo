// 商品
export interface Item {
  sku: string;
  name: string;
  symbol: string;
  purpose: number[];
  deliveryType: number[];
  wrappingType: number[];
  price: number;
}
