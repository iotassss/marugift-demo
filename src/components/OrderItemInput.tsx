import { RadioGroup, Stack } from "@chakra-ui/react";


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
  availablePurposeTypes: number[];
  availableDeliveryTypes: number[];
  availableWrappingTypes: number[];
}

export function OrderItemInput(props: OrderItemInputProps) {

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // TODO: フォーム送信処理を実装
    console.log('Form submitted')
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="12">
        <RadioGroup.Root>
          <Stack align="flex-start">
            <RadioGroup.Label>
              ご用途
            </RadioGroup.Label>
            <Stack gap="4">
              {purposeTypes.map((purposeType) => (
                <RadioItem
                  key={purposeType.value}
                  value={String(purposeType.value)}
                  label={purposeType.label}
                  disabled={!props.availablePurposeTypes.includes(purposeType.value)}
                />
              ))}
            </Stack>
          </Stack>
        </RadioGroup.Root>
        <RadioGroup.Root>
          <Stack align="flex-start">
            <RadioGroup.Label>
              配達指定
            </RadioGroup.Label>
            <Stack gap="4">
              {deliveryTypes.map((deliveryType) => (
                <RadioItem
                  key={deliveryType.value}
                  value={String(deliveryType.value)}
                  label={deliveryType.label}
                  disabled={!props.availableDeliveryTypes.includes(deliveryType.value)}
                />
              ))}
            </Stack>
          </Stack>
        </RadioGroup.Root>
        <RadioGroup.Root>
          <Stack align="flex-start">
            <RadioGroup.Label>
              包装区分
            </RadioGroup.Label>
            <Stack gap="4">
              {wrappingTypes.map((wrappingType) => (
                <RadioItem
                  key={wrappingType.value}
                  value={String(wrappingType.value)}
                  label={wrappingType.label}
                  disabled={!props.availableWrappingTypes.includes(wrappingType.value)}
                />
              ))}
            </Stack>
          </Stack>
        </RadioGroup.Root>
      </Stack>
    </form>
  )
}

export function RadioItem(props: {
  label: string;
  value: string;
  disabled: boolean;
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
