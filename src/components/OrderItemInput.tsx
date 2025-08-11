import { OrderItemListRepository, type OperatorInput, type OrderItem } from "@/repository/order-item-repository"
import type { Item } from "@/types/item"
import { Button, Card, Field, Input, RadioGroup, Stack, Text } from "@chakra-ui/react"
import { toaster } from "@/components/ui/toaster"


const purposeTypes = [
  { label: "１:お中元", value: 1 },
  { label: "２:暑中見舞い", value: 2 },
  { label: "３:無地のし", value: 3 },
  { label: "４:内祝い(蝶結び)", value: 4 },
  { label: "５:内祝い(結び切り)", value: 5 },
  { label: "６:のしなし", value: 6 },
  { label: "７:快気祝", value: 7 },
  { label: "８:仏事", value: 8 },
  { label: "９:その他", value: 9 },
]

const deliveryTypes = [
  { label: "１:随時", value: 1 },
  { label: "２:果物・電話等(指定不可)", value: 2 },
  { label: "３:６月下旬", value: 3 },
  { label: "４:７月上旬", value: 4 },
  { label: "５:７月中旬", value: 5 },
  { label: "６:７月下旬", value: 6 },
  { label: "８:８月上旬", value: 8 },
  { label: "９:お盆配達(8/11〜8/13)", value: 9 },
  { label: "０:うなぎ丑の日", value: 0 },
]

const wrappingTypes = [
  { label: "１:簡易", value: 1 },
  { label: "２:完全", value: 2 },
  { label: "３:簡易二重", value: 3 },
  { label: "４:完全二重", value: 4 },
  { label: "５:無包装", value: 5 },
]

export interface OrderItemInputProps {
  orderItemId: string
  item: Item
  input?: OperatorInput
}

export function OrderItemInput(props: OrderItemInputProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const orderItemId = props.orderItemId
    const quantity = formData.get("quantity")
    const purposeType = formData.get("purposeType")
    const deliveryType = formData.get("deliveryType")
    const wrappingType = formData.get("wrappingType")
    const itemInfo = JSON.parse(formData.get("itemInfo") as string) as Item

    const orderItemListRepo = new OrderItemListRepository()
    const orderItem: OrderItem = {
      id: orderItemId,
      input: {
        quantity: Number(quantity),
        purposeType: purposeType ? [Number(purposeType)] : [],
        deliveryType: deliveryType ? [Number(deliveryType)] : [],
        wrappingType: wrappingType ? [Number(wrappingType)] : [],
      },
      item: itemInfo,
    }

    const isSuccess = orderItemListRepo.save(orderItem)
    if (!isSuccess) {
      toaster.dismiss()
      toaster.create({
        title: "保存に失敗しました",
        description: "注文情報の保存中にエラーが発生しました。もう一度お試しください。",
        type: "error",
        duration: 3000,
      })
      return
    }

    window.location.href = "/orders"
  }

  return (
    <Card.Root p={4} borderRadius="lg" mt="6">
      <Card.Body>
        <form onSubmit={handleSubmit}>
          <Stack gap="10">
            <Field.Root>
              <Field.Label>数量</Field.Label>
              <Input
                name="quantity"
                type="number"
                placeholder="数量を入力"
                min={1}
                defaultValue={props.input?.quantity || 1}
                required
                onWheel={e => (e.target as HTMLInputElement).blur()}
              />
            </Field.Root>
            <RadioGroup.Root
              name="purposeType"
              defaultValue={props.input?.purposeType?.[0] ? String(props.input.purposeType[0]) : undefined}
            >
              <Stack align="flex-start" gap="4">
                <RadioGroup.Label>
                  <Text fontSize="lg" fontWeight="bold">
                    ご用途
                  </Text>
                </RadioGroup.Label>
                <Stack gap="4">
                  {purposeTypes.map((purposeType) => (
                    <RadioItem
                      key={purposeType.value}
                      value={String(purposeType.value)}
                      label={purposeType.label}
                      disabled={!props.item.purposeType.includes(purposeType.value)}
                    />
                  ))}
                </Stack>
              </Stack>
            </RadioGroup.Root>
            <RadioGroup.Root
              name="deliveryType"
              defaultValue={props.input?.deliveryType?.[0] ? String(props.input.deliveryType[0]) : undefined}
            >
              <Stack align="flex-start" gap="4">
                <RadioGroup.Label>
                  <Text fontSize="lg" fontWeight="bold">
                    配達指定
                  </Text>
                </RadioGroup.Label>
                <Stack gap="4">
                  {deliveryTypes.map((deliveryType) => (
                    <RadioItem
                      key={deliveryType.value}
                      value={String(deliveryType.value)}
                      label={deliveryType.label}
                      disabled={!props.item.deliveryType.includes(deliveryType.value)}
                    />
                  ))}
                </Stack>
              </Stack>
            </RadioGroup.Root>
            <RadioGroup.Root
              name="wrappingType"
              defaultValue={props.input?.wrappingType?.[0] ? String(props.input.wrappingType[0]) : undefined}
            >
              <Stack align="flex-start" gap="4">
                <RadioGroup.Label>
                  <Text fontSize="lg" fontWeight="bold">
                    包装区分
                  </Text>
                </RadioGroup.Label>
                <Stack gap="4">
                  {wrappingTypes.map((wrappingType) => (
                    <RadioItem
                      key={wrappingType.value}
                      value={String(wrappingType.value)}
                      label={wrappingType.label}
                      disabled={!props.item.wrappingType.includes(wrappingType.value)}
                    />
                  ))}
                </Stack>
              </Stack>
            </RadioGroup.Root>
          </Stack>
          <input type="hidden" name="itemInfo" value={JSON.stringify(props.item)} />
          <Button type="submit" mt="12" width="100%">
            入力完了
          </Button>
        </form>
      </Card.Body>
    </Card.Root>
  )
}

export function RadioItem(props: {
  label: string
  value: string
  disabled: boolean
}) {
  return (
    <RadioGroup.Item
      key={props.value}
      value={props.value}
      disabled={props.disabled}
      cursor={props.disabled ? "not-allowed" : "pointer"}
    >
      <RadioGroup.ItemHiddenInput />
      <RadioGroup.ItemIndicator cursor={props.disabled ? "not-allowed" : "pointer"} />
      <RadioGroup.ItemText color={props.disabled ? "gray.400" : "black"}>
        {props.label}
      </RadioGroup.ItemText>
    </RadioGroup.Item>
  )
}
