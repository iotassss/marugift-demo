import { useParams } from 'react-router-dom'

export function OrderItemDetailPage() {
  const { orderId } = useParams<{ orderId: string }>()

  return (
    <div>
      <h1>注文商品詳細</h1>
      <p>注文ID: {orderId}</p>
      {/* 注文商品詳細の内容をここに追加 */}
    </div>
  );
}
