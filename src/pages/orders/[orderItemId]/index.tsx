import { OrderItemDetail } from "@/components/OrderItemDetail";
import { OrderItemInput } from "@/components/OrderItemInput";
import { OrderItemListRepository, type OperatorInput } from "@/repository/order-item-repository";
import type { Item } from "@/types/item";
import { Box, Heading, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export function OrderItemDetailPage() {
  const [item, setItem] = useState<Item | null>(null);
  const [existingOrderItemId, setExistingOrderItemId] = useState<string>("");
  const [input, setInput] = useState<OperatorInput>({
    quantity: 1,
    purposeType: [],
    deliveryType: [],
    wrappingType: [],
  });
  const { orderItemId } = useParams<{ orderItemId: string }>()

  useEffect(() => {
    const orderItemListRepo = new OrderItemListRepository();
    if (!orderItemId) {
      console.error("No order item ID provided.");
      return;
    }
    const inProcessItem = orderItemListRepo.get(orderItemId);
    if (!inProcessItem) {
      window.location.href = "/orders";
      console.error(`Item with id ${orderItemId} not found.`);
    } else {
      setItem(inProcessItem.item);
      setInput(inProcessItem.input);
      setExistingOrderItemId(inProcessItem.id);
    }
  }, []);

  return (
    <Box p={6}>
      <Box>
        <Heading as="h1" size="lg" mb={4}>
          注文商品編集
        </Heading>
        <Box mb={6}>
          <Link to="/orders" style={{ color: '#319795' }}>
            <Text as="span" textDecoration="underline" fontSize="sm">
              {'< 戻る'}
            </Text>
          </Link>
        </Box>
      </Box>
      <Box pt={6}>
        {item && <OrderItemDetail item={item} />}
        {item && <OrderItemInput orderItemId={existingOrderItemId} item={item} input={input}/>}
      </Box>
    </Box>
  )
}
