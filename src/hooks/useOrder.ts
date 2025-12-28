import { useState } from "react"
import { MenuItems, OrderItem } from "../types"

export function useOrder() {
    const [order, setOrder] = useState<OrderItem[]>([])
    const [tip, setTip] = useState(0)


    const addItem = (item: MenuItems) => {
        const itemExist = order.find(orderItem => orderItem.id === item.id)
        if (itemExist) {
            const newOrden = order.map(orderItem => orderItem.id === item.id ? { ...orderItem, quantity: orderItem.quantity + 1 } : orderItem)
            setOrder(newOrden);

        } else {
            const newItem = { ...item, quantity: 1 }
            setOrder([...order, newItem])
        }

    }

    const deleteItem = (id: MenuItems['id']) => {
        const nuevaOrden = order.filter(ordenItem => ordenItem.id !== id)
        setOrder(nuevaOrden)

    }

    const enviarItem = () => {
        setOrder([]);
        setTip(0);
    }

    return {
        order,
        tip,
        setTip,
        addItem,
        deleteItem,
        enviarItem,

    }
}
