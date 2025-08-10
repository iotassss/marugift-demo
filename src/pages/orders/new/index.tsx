import { OrderItemDetail } from "@/components/OrderItemDetail";
import { OrderItemInput } from "@/components/OrderItemInput";
import { SearchBar } from "@/components/SearchBar";
import type { Item } from "@/types/item";
import { Box } from "@chakra-ui/react";
import { useState } from "react";

export function OrderItemNewPage() {
  const [item, setItem] = useState<Item | null>(null);
  return (
    <Box p={4}>
      <SearchBar setItem={setItem} />
      <Box pt={6}>
        {item && <OrderItemDetail item={item} />}
        {item &&
          <OrderItemInput
            availablePurposeTypes={item.purposeType}
            availableDeliveryTypes={item.deliveryType}
            availableWrappingTypes={item.wrappingType}
          />
        }
      </Box>

    </Box>
  )
}
