import { OrderItemDetail } from "@/components/OrderItemDetail";
import { OrderItemInput } from "@/components/OrderItemInput";
import { SearchBar } from "@/components/SearchBar";
import { OrderItemListRepository } from "@/repository/order-item-repository";
import type { Item } from "@/types/item";
import { Box, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function OrderItemNewPage() {
  const [item, setItem] = useState<Item | null>(null);
  const [newOrderItemId, setNewOrderItemId] = useState<string>("");

  useEffect(() => {
    const orderItemListRepo = new OrderItemListRepository();
    setNewOrderItemId(orderItemListRepo.getNewId());
  }, []);

  return (
    <Box>
      <Box mb={6}>
        <Link to="/orders" style={{ color: '#319795' }}>
          <Text as="span" textDecoration="underline" fontSize="sm">
            {'< 戻る'}
          </Text>
        </Link>
      </Box>
      <SearchBar setItem={setItem} />
      <Box pt={6}>
        {item && <OrderItemDetail item={item} />}
        {item && <OrderItemInput orderItemId={newOrderItemId} item={item} />}
      </Box>
    </Box>
  )
}
