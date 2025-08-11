import { useEffect, useState } from "react";
import { Box, Button, Spinner } from "@chakra-ui/react";
import { Table } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { OrderItemListRepository } from "@/repository/order-item-repository";
import type { OrderItem } from "@/repository/order-item-repository";

export function OrderItemListPage() {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const repo = new OrderItemListRepository();
    setOrderItems(repo.getList());
    setIsLoading(false);
  }, []);

  const handleDelete = (id: string) => {
    setIsLoading(true);
    const repo = new OrderItemListRepository();
    repo.delete(id);
    setOrderItems(repo.getList());
    setIsLoading(false);
  };

  return (
    <Box>
      <Box display="flex" justifyContent="flex-end" mb={4} gap="2">
        <Button bg="red.500" color="white" onClick={() => navigate("/example")}>
          お手本出力
        </Button>
        <Button bg="teal.500" color="white" onClick={() => navigate("/orders/new")}>
          新規注文商品追加
        </Button>
      </Box>
      {isLoading ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="200px">
          <Spinner size="xl" color="teal.500" />
        </Box>
      ) : (
        <Table.Root variant="line" size="md" striped>
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>商品名</Table.ColumnHeader>
              <Table.ColumnHeader>数量</Table.ColumnHeader>
              <Table.ColumnHeader>価格</Table.ColumnHeader>
              <Table.ColumnHeader textAlign="right" pr={12}>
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
                  <Button size="sm" onClick={() => navigate(`/orders/${order.id}`)} bg="teal.500" color="white">
                    編集
                  </Button>
                  <Button
                    size="sm"
                    colorScheme="red"
                    ml={2}
                    onClick={() => handleDelete(order.id)}
                  >
                    ✗
                  </Button>
                </Table.Cell>
              </Table.Row>
            ))}
            <Table.Row>
              <Table.Cell colSpan={4} textAlign="center">
                <Button
                  bg="teal.500"
                  color="white"
                  borderRadius="full"
                  fontSize="xl"
                  p="0"
                  onClick={() => navigate("/orders/new")}
                >
                  ＋
                </Button>
              </Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      )}
    </Box>
  );
}
