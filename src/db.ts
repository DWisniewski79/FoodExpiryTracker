import { Dexie, type EntityTable } from "dexie"
 
interface FoodItem {
    id: string;
    name: string;
    expiryDate: string;
    isUsed: boolean;
  }

const db = new Dexie("FoodDatabase") as Dexie & {
    foodItems: EntityTable<
    FoodItem,
    "id"
    >
}

db.version(1).stores({
    foodItems: "++id, name, expiryDate, isUsed",
})

export type {FoodItem}
export {db}