import type { Item } from "@/types/item"

export interface OperatorInput {
  quantity: number
  purposeType: number[]
  deliveryType: number[]
  wrappingType: number[]
}

export interface OrderItem {
  id: string
  input: OperatorInput
  item: Item
}

export class OrderItemListRepository {
  private LOCAL_STORAGE_KEY = "order_item_list"

  getList(): OrderItem[] {
    const orderItemList = localStorage.getItem(this.LOCAL_STORAGE_KEY)
    return orderItemList ? JSON.parse(orderItemList) : []
  }

  get(id: string): OrderItem | null {
    const orderItemList = this.getList()
    return orderItemList.find(item => item.id === id) || null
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

  delete(id: string): boolean {
    const orderItemList = this.getList();
    const newList = orderItemList.filter(item => item.id !== id);
    if (newList.length === orderItemList.length) {
      // No item was deleted
      return false;
    }
    try {
      localStorage.setItem(this.LOCAL_STORAGE_KEY, JSON.stringify(newList));
      return true;
    } catch (error) {
      console.error("Failed to delete order item:", error);
      return false;
    }
  }

  getNewId(): string {
    const orderItemList = this.getList()
    const ids = orderItemList.map(item => Number(item.id)).filter(id => !isNaN(id))
    const newId = ids.length > 0 ? Math.max(...ids) + 1 : 1
    return String(newId)
  }
}
