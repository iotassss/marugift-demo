import type { Item } from "@/types/item"
import { Input, Button, HStack, Text } from "@chakra-ui/react"
import { items as itemData } from "@/data/items"
import { useEffect, useState } from "react"
import { toaster } from "@/components/ui/toaster"

interface SearchBarProps {
  setItem: (item: Item | null) => void
}

export function SearchBar(
  { setItem }: SearchBarProps
) {
  const [skuInput, setSkuInput] = useState("")

  // TODO: 削除
  const [testDataItemSKUList, setTestDataItemSKUList] = useState<string[]>([])
  useEffect(() => {
    // テストデータの商品番号を取得
    const skus = itemData.map(item => item.sku)
    setTestDataItemSKUList(skus)
  }, [])

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (skuInput.trim()) {
      // SKUで商品を検索
      const foundItem = itemData.find(item => item.sku === skuInput.trim())
      if (foundItem) {
        setItem(foundItem)
        // TODO: 削除
        console.log(`Found item:`, foundItem)
      } else {
        setItem(null)
        toaster.dismiss()
        toaster.create({
          title: "商品が見つかりません",
          description: `商品番号「${skuInput.trim()}」の商品が見つかりませんでした。`,
          type: "error",
          duration: 3000,
        })
        // TODO: 削除
        console.log(`No item found with SKU: ${skuInput}`)
      }
    } else {
      setItem(null)
    }
  }

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSkuInput(event.target.value)
  }

  return (
    <form onSubmit={handleSearch}>
      <HStack>
        <Input
          name="sku"
          placeholder="商品番号を入力してください"
          value={skuInput}
          onChange={handleInputChange}
        />
        <Button type="submit" colorPalette="blue" variant="solid" bg="blue.500" color="white">
          検索
        </Button>
      </HStack>

      {/* 以下テストデータの表示 */}
      <Text mt="12" fontSize="sm" color="gray.500">
        利用可能なテストデータの商品番号:1
      </Text>
      {
        itemData.map(itemdt => (
          <Text key={itemdt.sku} fontSize="sm" color="blue.500" cursor="pointer" onClick={() => setSkuInput(itemdt.sku)}>
            {itemdt.sku}&nbsp;&nbsp;&nbsp;{itemdt.name}
          </Text>
        ))
      }
    </form>
  )
}
