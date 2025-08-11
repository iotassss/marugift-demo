import { useEffect, useState } from "react";
import { Box, Heading, Button } from "@chakra-ui/react";
import { Table } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { OrderItemListRepository } from "@/repository/order-item-repository";
import type { OrderItem } from "@/repository/order-item-repository";

export function OrderItemListPage() {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const repo = new OrderItemListRepository();
    setOrderItems(repo.getList());
  }, []);

  return (
    <Box p={6}>
      <Heading as="h1" size="lg" mb={6}>
        注文商品一覧
      </Heading>
      <Box display="flex" justifyContent="flex-end" mb={4}>
        <Button colorScheme="teal" onClick={() => navigate("/orders/new")}>
          新規注文商品追加
        </Button>
      </Box>
      <Table.Root variant="line" size="md" striped>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>商品名</Table.ColumnHeader>
            <Table.ColumnHeader>数量</Table.ColumnHeader>
            <Table.ColumnHeader>価格</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="right" pr={7}>
              操作
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {orderItems.map((order) => (
            <Table.Row key={order.id}>
              <Table.Cell>{order.item.name}</Table.Cell>
              <Table.Cell>{order.input.quantity}</Table.Cell>
              <Table.Cell>{order.item.price.toLocaleString()}円</Table.Cell>
              <Table.Cell textAlign="right">
                <Button size="sm" colorScheme="blue" onClick={() => navigate(`/orders/${order.id}`)}>
                  編集
                </Button>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Box>
  );
}
