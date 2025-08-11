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
    <Card.Root p={6} shadow="md" borderRadius="lg">
      <Card.Body>
        <VStack align="stretch" gap={4}>
          <Stack gap={3}>
            <Box>
              <Text fontSize="2xl" fontWeight="bold" color="gray.800">
                {item.name}
              </Text>
              <Text fontWeight="medium">{item.symbol}</Text>
            </Box>
            <Grid templateColumns="repeat(5, 1fr)" gap="6">
              <GridItem colSpan={1}>
                <Text fontWeight="semibold" color="gray.600">商品番号</Text>
              </GridItem>
              <GridItem colSpan={2}>
                <Text fontSize="lg" fontWeight="medium" color="blue.600">
                  {item.sku}
                </Text>
              </GridItem>
              {/* <GridItem colSpan={1} /> */}

              <GridItem colSpan={1}>
                <Text fontWeight="semibold" color="gray.600">本体価格単価</Text>
              </GridItem>
              <GridItem colSpan={1}>
                <Text fontSize="xl" fontWeight="bold" color="green.600">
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
