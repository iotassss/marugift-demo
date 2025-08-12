import { OrderItemListRepository, type OrderItem } from "@/repository/order-item-repository"
import { Box, Grid, GridItem, Stack, Text } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

// 送料
const SHIPPING_FEE = 300

export function ExamplePage() {
  const [orderItemList, setOrderItemList] = useState<OrderItem[]>([])
  const [total, setTotal] = useState<{
    quantity: number
    price: number
    recordCount: number
    totalShippingFee: number
  }>({
    quantity: 0,
    price: 0,
    recordCount: 0,
    totalShippingFee: 0,
  })

  useEffect(() => {
    const repo = new OrderItemListRepository()
    const list = repo.getList()
    setOrderItemList(list)
    setTotal({
      quantity: list.reduce((sum, item) => sum + item.input.quantity, 0),
      price: list.reduce((sum, item) => sum + (item.item.price * item.input.quantity), 0),
      recordCount: list.length,
      totalShippingFee: list.length * SHIPPING_FEE,
    })
  }, [])
  return (
    <Box>
      <Box mb={6}>
        <Link to="/orders" style={{ color: '#319795' }}>
          <Text as="span" textDecoration="underline" fontSize="sm">
            {'< 戻る'}
          </Text>
        </Link>
        {chunkArray(orderItemList, 4).map((chunk, index) => (
          <Box key={index} mb={4}>
            <Sheet
              orderItemList={chunk}
              pageIndex={index + 1}
              isFinalSheet={index === chunkArray(orderItemList, 4).length - 1}
              total={index === chunkArray(orderItemList, 4).length - 1 ? total : undefined}
            />
          </Box>
        ))}
      </Box>
    </Box>
  )
}

interface Total {
  quantity: number
  price: number
  recordCount: number
  totalShippingFee: number
}
interface SheetProps {
  orderItemList: OrderItem[]
  pageIndex: number
  isFinalSheet: boolean
  total?: Total
}

// 最初の4アイテムのみを表示する
function Sheet({ orderItemList, pageIndex, isFinalSheet, total }: SheetProps) {
  // 最初の4つのアイテムのみを取り出す
  const displayOrderItemList = orderItemList.slice(0, 4)

  return (
    <Box>
      <Text fontSize="lg" fontWeight="bold" mt="12">
        {`ページ ${pageIndex}`}
      </Text>
      {displayOrderItemList.map((orderItem) => (
        <Box>
          <Box border="2px solid #6EE325" display="flex" mb="4">
            <Grid
              templateRows="repeat(10, 1fr)"
              templateColumns="repeat(13, 1fr)"
              w="100%"
              h="200px"
            >
              <GridItem rowSpan={3} colSpan={4}>
                <Box borderBottom="1px solid #6EE325" borderRight="1px solid #6EE325" h="100%">
                  <Box borderBottom="1px solid #6EE325" h="25%" fontSize="x-small" fontWeight={"bold"} display="flex" alignItems="center" justifyContent="center" >
                    商品番号
                  </Box>
                  <Box display="flex" alignItems="center" justifyContent="center" h="75%" color="red.500" fontWeight="bold">
                    {orderItem.item.sku}
                  </Box>
                </Box>
              </GridItem>
              <GridItem rowSpan={3} colSpan={8}>
                <Box borderBottom="1px solid #6EE325" borderRight="1px solid #6EE325" h="100%">
                  <Box borderBottom="1px solid #6EE325" h="25%" fontSize="x-small" fontWeight={"bold"} display="flex" alignItems="center" justifyContent="center">
                    商品名
                  </Box>
                  <Box display="flex" alignItems="center" justifyContent="center" h="75%" color="red.500" fontWeight="bold">
                    {orderItem.item.name}
                  </Box>
                </Box>
              </GridItem>
              <GridItem rowSpan={3} colSpan={1}>
                <Box borderBottom="1px solid #6EE325" h="100%">
                  <Box borderBottom="1px solid #6EE325" h="25%" fontSize="x-small" fontWeight={"bold"} display="flex" alignItems="center" justifyContent="center">
                    数量
                  </Box>
                  <Box display="flex" alignItems="center" justifyContent="center" h="75%" color="red.500" fontWeight="bold">
                    {orderItem.input.quantity}
                  </Box>
                </Box>
              </GridItem>
              {/* ご用途 */}
              <GridItem rowSpan={7} colSpan={4}>
                <Grid templateColumns="repeat(3, 1fr)" h="100%">
                  <GridItem colSpan={1}>
                    <Box borderRight="1px solid #6EE325" h="100%" p="4" bg="#E1F7E0">
                      <Box display="flex" flexDirection={{ base: "column", md: "row" }}>
                        <Box lineHeight={1}>
                          ご<br />用<br />途
                        </Box>
                        <Box display="flex" alignItems="center" justifyContent="center" h="50px" border="1px solid #6EE325" w="40px" bg="#ffffff" color="red.500" fontWeight="bold" fontSize="large">
                          {orderItem.input.purposeType}
                        </Box>
                      </Box>
                    </Box>
                  </GridItem>
                  <GridItem colSpan={1}>
                    <Stack borderRight="1px solid #6EE325" h="100%" fontSize="x-small" align="center">
                      <Text>
                        仏事・その他<br />のし記入欄
                      </Text>
                      {orderItem.input.purposeType.includes(9) && (
                        <Text color="red.500" mt="2" fontWeight="bold" p="2">
                          必要に応じて記入してください
                        </Text>
                      )}
                    </Stack>
                  </GridItem>
                  <GridItem colSpan={1}>
                    <Stack borderRight="1px solid #6EE325" h="100%" fontSize="x-small" align="center">
                      <Text>
                        名入れ<br />記入欄
                      </Text>
                      {orderItem.input.purposeType.includes(9) && (
                        <Text color="red.500" mt="2" fontWeight="bold" p="2">
                          必要に応じて記入してください
                        </Text>
                      )}
                    </Stack>
                  </GridItem>
                </Grid>
              </GridItem>
              {/* 配達指定・包装区分 */}
              <GridItem rowSpan={7} colSpan={6}>
                <Grid
                  templateRows="repeat(4, 1fr)"
                  templateColumns="repeat(3, 1fr)"
                  h="100%"
                >
                  <GridItem rowSpan={3} colSpan={2}>
                    <Box borderRight="1px solid #6EE325" h="100%" display="flex" alignItems="center">
                      <Box display="flex" alignItems="center" justifyContent="center" h="100%" lineHeight={1} borderRight="1px solid #6EE325" w="20%">
                        配<br />達<br />指<br />定
                      </Box>
                      <Box p="2">
                        {/* 真ん中に寄せる */}
                        <Box w="40px" h="50px" border="1px solid #6EE325" color="red.500" fontWeight="bold" fontSize="large" display="flex" alignItems="center" justifyContent="center">
                          {orderItem.input.deliveryType}
                        </Box>
                      </Box>
                    </Box>
                  </GridItem>
                  <GridItem rowSpan={3} colSpan={1}>
                    <Box borderRight="1px solid #6EE325" h="100%" display="flex" alignItems="center">
                      <Box lineHeight={1} borderRight="1px solid #6EE325" w="20%" display="flex" alignItems="center" justifyContent="center" h="100%">
                        包<br />装<br />区<br />分
                      </Box>
                      <Box p="2" display="flex" justifyContent="center" h="100%" w="80%">
                        <Box w="40px" h="50px" border="1px solid #6EE325" color="red.500" fontWeight="bold" fontSize="large" display="flex" alignItems="center" justifyContent="center">
                          {orderItem.input.wrappingType}
                        </Box>
                      </Box>
                    </Box>
                  </GridItem>
                  <GridItem rowSpan={1} colSpan={6}>
                    <Box borderTop="1px solid #6EE325" borderRight="1px solid #6EE325" display="flex" alignItems="center" h="100%">
                      <Box fontSize="x-small" borderRight="1px solid #6EE325" h="100%">
                        転記伝票<br />No.
                      </Box>
                      <Box w="80%"></Box>
                    </Box>
                  </GridItem>
                </Grid>
              </GridItem>
              {/* 金額系 */}
              <GridItem rowSpan={7} colSpan={3}>
                <Grid templateRows="repeat(9, 1fr)" h="100%">
                  <GridItem rowSpan={1} colSpan={3} borderBottom="1px solid #6EE325" fontSize="x-small">
                    本体価格単価
                  </GridItem>
                  <GridItem rowSpan={2} colSpan={3} borderBottom="1px solid #6EE325" display="flex" alignItems="center" justifyContent="flex-end" color="red.500" fontWeight="bold">
                    {orderItem.item.price}
                  </GridItem>
                  <GridItem rowSpan={1} colSpan={3} borderBottom="1px solid #6EE325" fontSize="x-small">
                    本体価格合計
                  </GridItem>
                  <GridItem rowSpan={2} colSpan={3} borderBottom="1px solid #6EE325" display="flex" alignItems="center" justifyContent="flex-end" color="red.500" fontWeight="bold">
                    {orderItem.item.price * orderItem.input.quantity}
                  </GridItem>
                  <GridItem rowSpan={1} colSpan={3} borderBottom="1px solid #6EE325" fontSize="x-small">
                    送料
                  </GridItem>
                  <GridItem rowSpan={2} colSpan={3} display="flex" alignItems="center" justifyContent="flex-end">
                    300
                  </GridItem>
                </Grid>
              </GridItem>
            </Grid>
          </Box>
        </Box>
      ))}
      <Box display="flex" justifyContent="left" mt="4" border="2px solid #6EE325" h="60px">
        <Grid templateColumns="repeat(12, 1fr)" w="100%">
          <GridItem colSpan={1}>
            <Stack borderRight="1px solid #6EE325" textAlign="center" h="100%" alignItems="center" justifyContent="center">
              <Text fontSize={{ base: "2xs", sm: "xs" }} >
                ページ<br />小計
              </Text>
            </Stack>
          </GridItem>
          <GridItem colSpan={1}>
            <Box borderRight="1px solid #6EE325" textAlign="center" h="100%">
              <Text fontSize={{ base: "2xs", sm: "xs" }} borderBottom="1px solid #6EE325" w="100%" h="30%" lineHeight={1.2}>
                個数
              </Text>
              <Stack textAlign="center" h="70%" color="red.500" fontWeight="bold" justifyContent="center">
                {displayOrderItemList.reduce((sum, item) => sum + item.input.quantity, 0)}
              </Stack>
            </Box>
          </GridItem>
          <GridItem colSpan={2}>
            <Box borderRight="1px solid #6EE325" textAlign="center" h="100%">
              <Text fontSize={{ base: "2xs", sm: "xs" }} borderBottom="1px solid #6EE325" w="100%" h="30%" lineHeight={1.2}>
                商品計（本体価格）
              </Text>
              <Stack textAlign="center" h="70%" color="red.500" fontWeight="bold" justifyContent="center">
                {displayOrderItemList.reduce((sum, item) => sum + (item.item.price * item.input.quantity), 0)}
              </Stack>
            </Box>
          </GridItem>
          <GridItem colSpan={1}>
            <Box borderRight="1px solid #6EE325" textAlign="center" h="100%">
              <Text fontSize={{ base: "2xs", sm: "xs" }} borderBottom="1px solid #6EE325" w="100%" h="30%" lineHeight={1.2} />
              <Box textAlign="center" h="70%" color="red.500" fontWeight="bold" justifyContent="center" p="1" />
            </Box>
          </GridItem>
          {/* 末尾のページの場合記入する */}
          <GridItem colSpan={1}>
            <Stack borderRight="1px solid #6EE325" textAlign="center" h="100%" alignItems="center" justifyContent="center">
              <Text fontSize={{ base: "2xs", sm: "xs" }} >
                総合計
              </Text>
            </Stack>
          </GridItem>
          <GridItem colSpan={1}>
            <Box borderRight="1px solid #6EE325" textAlign="center" h="100%">
              <Text fontSize={{ base: "2xs", sm: "xs" }} borderBottom="1px solid #6EE325" w="100%" h="30%" lineHeight={1.2}>
                個数
              </Text>
              <Stack textAlign="center" h="70%" color="red.500" fontWeight="bold" justifyContent="center">
                {isFinalSheet && total && total.quantity}
              </Stack>
            </Box>
          </GridItem>
          <GridItem colSpan={2}>
            <Box borderRight="1px solid #6EE325" textAlign="center" h="100%">
              <Text fontSize={{ base: "2xs", sm: "xs" }} borderBottom="1px solid #6EE325" w="100%" h="30%" lineHeight={1.2}>
                金額計（本体価格）
              </Text>
              <Stack textAlign="center" h="70%" color="red.500" fontWeight="bold" justifyContent="center">
                {isFinalSheet && total && total.price}
              </Stack>
            </Box>
          </GridItem>
          <GridItem colSpan={1}>
            <Box borderRight="1px solid #6EE325" textAlign="center" h="100%">
              <Text fontSize={{ base: "2xs", sm: "xs" }} borderBottom="1px solid #6EE325" w="100%" h="30%" lineHeight={1.2}>
                件数
              </Text>
              <Stack textAlign="center" h="70%" color="red.500" fontWeight="bold" justifyContent="center">
                {isFinalSheet && total && total.recordCount}
              </Stack>
            </Box>
          </GridItem>
          <GridItem colSpan={2}>
            <Box borderRight="1px solid #6EE325" textAlign="center" h="100%">
              <Text fontSize={{ base: "2xs", sm: "xs" }} borderBottom="1px solid #6EE325" w="100%" h="30%" lineHeight={1.2}>
                送料計
              </Text>
              <Stack textAlign="center" h="70%" color="red.500" fontWeight="bold" justifyContent="center">
                {isFinalSheet && total && total.totalShippingFee}
              </Stack>
            </Box>
          </GridItem>
        </Grid>
      </Box>
    </Box>
  )
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const result: T[][] = []
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size))
  }
  return result
}
