import { useParams } from 'react-router-dom'

export function OrderItemDetailPage() {
  const { orderItemId } = useParams<{ orderItemId: string }>()

  return (
    <div>
      <h1>注文商品詳細</h1>
      <p>注文ID: {orderItemId}</p>
      {/* 注文商品詳細の内容をここに追加 */}
    </div>
  );
}
