import type { Item } from "@/types/item";
import {
  Box,
  VStack,
  Text,
  Card,
  Stack,
  Grid,
  GridItem
} from "@chakra-ui/react";

interface OrderItemDetailProps {
  item: Item;
}

export function OrderItemDetail({ item }: OrderItemDetailProps) {
  return (
    <Card.Root p={4} shadow="" borderRadius="lg">
      <Card.Body>
        <VStack align="stretch" gap={4}>
          <Stack gap={3}>
            <Box>
              <Text fontSize="2xl" fontWeight="bold" color="gray.800">
                {item.name}
              </Text>
              {/* <Text fontWeight="medium">{item.symbol}</Text> */}
            </Box>
            <Grid templateColumns="repeat(6, 1fr)" gap="6">
              <GridItem colSpan={1}>
                <Text fontWeight="semibold" color="gray.600">記号</Text>
                <Text fontSize="lg" fontWeight="bold" color="blue.600">
                  {item.symbol}
                </Text>
              </GridItem>
              <GridItem colSpan={1}>
                <Text fontWeight="semibold" color="gray.600">商品番号</Text>
                <Text fontSize="lg" fontWeight="bold" color="blue.600">
                  {item.sku}
                </Text>
              </GridItem>
              <GridItem colSpan={1}>
                <Text fontWeight="semibold" color="gray.600">本体価格単価</Text>
                <Text fontSize="lg" fontWeight="bold" color="green.600">
                  ¥{item.price.toLocaleString()}
                </Text>
              </GridItem>
            </Grid>
          </Stack>
        </VStack>
      </Card.Body>
    </Card.Root>
  );
}
