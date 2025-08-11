import type { Item } from "@/types/item"

export interface OrderItem {
  id: string
  input: {
    quantity: number
    purposeType: number[]
    deliveryType: number[]
    wrappingType: number[]
  }
  item: Item
}

export class OrderItemListRepository {
  private LOCAL_STORAGE_KEY = "order_item_list"

  getList(): OrderItem[] {
    const orderItemList = localStorage.getItem(this.LOCAL_STORAGE_KEY)
    return orderItemList ? JSON.parse(orderItemList) : []
  }

  save(orderItem: OrderItem): boolean {
    const orderItemList = this.getList()
    const existingItem = orderItemList.find(item => item.id === orderItem.id)
    if (existingItem) {
      Object.assign(existingItem, orderItem)
    } else {
      orderItemList.push(orderItem)
    }

    try {
      localStorage.setItem(this.LOCAL_STORAGE_KEY, JSON.stringify(orderItemList))
      return true
    } catch (error) {
      console.error("Failed to save order item:", error)
      return false
    }
  }

  getNewId(): string {
    const orderItemList = this.getList()
    const ids = orderItemList.map(item => Number(item.id)).filter(id => !isNaN(id))
    const newId = ids.length > 0 ? Math.max(...ids) + 1 : 1
    return String(newId)
  }
}
