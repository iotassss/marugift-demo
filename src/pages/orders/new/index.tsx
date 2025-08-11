import { OrderItemDetail } from "@/components/OrderItemDetail";
import { OrderItemInput } from "@/components/OrderItemInput";
import { SearchBar } from "@/components/SearchBar";
import { OrderItemListRepository } from "@/repository/order-item-repository";
import type { Item } from "@/types/item";
import { Box } from "@chakra-ui/react";
import { useEffect, useState } from "react";

export function OrderItemNewPage() {
  const [item, setItem] = useState<Item | null>(null);
  const [newOrderItemId, setNewOrderItemId] = useState<string>("");

  useEffect(() => {
    const orderItemListRepo = new OrderItemListRepository();
    setNewOrderItemId(orderItemListRepo.getNewId());
  }, []);

  return (
    <Box p={4}>
      <SearchBar setItem={setItem} />
      <Box pt={6}>
        {item && <OrderItemDetail item={item} />}
        {item && <OrderItemInput orderItemId={newOrderItemId} item={item} />}
      </Box>
    </Box>
  )
}
