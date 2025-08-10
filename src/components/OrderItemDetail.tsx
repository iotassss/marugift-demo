import type { Item } from "@/types/item";
import {
  Box,
  VStack,
  HStack,
  Text,
  Heading,
  Badge,
  Card,
  Stack
} from "@chakra-ui/react";

interface OrderItemDetailProps {
  item: Item;
}

export function OrderItemDetail({ item }: OrderItemDetailProps) {
  // TODO: 仮実装なので適切に実装する
  return (
    <Card.Root p={6} shadow="md" borderRadius="lg">
      <Card.Body>
        <VStack align="stretch" gap={4}>
          <Heading size="lg" color="blue.600">
            商品詳細
          </Heading>

          <Stack gap={3}>
            <HStack justify="space-between" align="center">
              <Text fontWeight="semibold" color="gray.600">商品番号:</Text>
              <Badge colorPalette="blue" variant="solid">
                {item.sku}
              </Badge>
            </HStack>

            <Box>
              <Text fontWeight="semibold" color="gray.600" mb={1}>商品名:</Text>
              <Text fontSize="lg" fontWeight="medium">
                {item.name}
              </Text>
            </Box>

            <HStack justify="space-between" align="center">
              <Text fontWeight="semibold" color="gray.600">記号:</Text>
              <Text fontWeight="medium">{item.symbol}</Text>
            </HStack>

            <Box>
              <Text fontWeight="semibold" color="gray.600" mb={2}>目的:</Text>
              <HStack wrap="wrap" gap={2}>
                {item.purposeType.map((purpose, index) => (
                  <Badge key={index} colorPalette="green" variant="outline">
                    {purpose}
                  </Badge>
                ))}
              </HStack>
            </Box>

            <Box>
              <Text fontWeight="semibold" color="gray.600" mb={2}>配送タイプ:</Text>
              <HStack wrap="wrap" gap={2}>
                {item.deliveryType.map((delivery, index) => (
                  <Badge key={index} colorPalette="purple" variant="outline">
                    {delivery}
                  </Badge>
                ))}
              </HStack>
            </Box>

            <Box>
              <Text fontWeight="semibold" color="gray.600" mb={2}>包装タイプ:</Text>
              <HStack wrap="wrap" gap={2}>
                {item.wrappingType.map((wrapping, index) => (
                  <Badge key={index} colorPalette="orange" variant="outline">
                    {wrapping}
                  </Badge>
                ))}
              </HStack>
            </Box>

            <HStack justify="space-between" align="center" pt={2}>
              <Text fontWeight="semibold" color="gray.600">価格:</Text>
              <Text fontSize="xl" fontWeight="bold" color="green.600">
                ¥{item.price.toLocaleString()}
              </Text>
            </HStack>
          </Stack>
        </VStack>
      </Card.Body>
    </Card.Root>
  );
}
