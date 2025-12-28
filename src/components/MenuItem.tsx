import type { MenuItems } from "../types"

type MenuItemProps = {
    item:MenuItems
    addItem : (item:MenuItems) => void
}
export default function MenuItem({item, addItem}: MenuItemProps) {
  return (
<button className="border-2 border-teal-400 hover:bg-teal-100 w-full p-3 justify-between "
onClick={() => addItem(item)} >
<h1>Producto: {item.name}</h1>
<h2 className="font-black">price: ${item.price}</h2>

</button>

  )
}
