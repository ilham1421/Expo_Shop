// Centralized product catalog used by multiple screens
export const productsSale = [
  {
    id: "1",
    name: "Evening Dress",
    brand: "Dorothy Perkins",
    image: require("../../assets/images/evening-dress.png"),
    oldPrice: "15$",
    price: "12$",
    discount: "-20%",
    rating: 4.5,
    reviews: 10,
  },
  {
    id: "2",
    name: "Sport Dress",
    brand: "Silly",
    image: require("../../assets/images/sport-dress.png"),
    oldPrice: "22$",
    price: "19$",
    discount: "-15%",
    rating: 4.0,
    reviews: 10,
  },
  {
    id: "3",
    name: "Casual Dress",
    brand: "Dorothy Perkins",
    image: require("../../assets/images/product3.jpg"),
    oldPrice: "14$",
    price: "12$",
    discount: "-10%",
    rating: 4.2,
    reviews: 10,
  },
];

export const productsNew = [
  {
    id: "4",
    name: "Summer Dress",
    brand: "Silly",
    image: require("../../assets/images/brand-new/brand-new1.png"),
    price: "19$",
    isNew: true,
  },
  {
    id: "5",
    name: "Printed Tee",
    brand: "Dorothy Perkins",
    image: require("../../assets/images/brand-new/brand-new2.png"),
    price: "22$",
    isNew: true,
  },
  {
    id: "6",
    name: "Classic Tee",
    brand: "Dorothy Perkins",
    image: require("../../assets/images/brand-new/brand-new2.png"),
    price: "20$",
    isNew: true,
  },
];

export type CatalogItem = ReturnType<typeof getAllItems>[number];

export function getAllItems() {
  const sale = productsSale.map((p) => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    image: p.image,
    price: p.price,
    oldPrice: p.oldPrice as string | undefined,
    rating: p.rating,
    reviews: p.reviews,
    isNew: false,
  }));
  const news = productsNew.map((p) => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    image: p.image,
    price: p.price,
    oldPrice: undefined as string | undefined,
    rating: 4.0,
    reviews: 0,
    isNew: p.isNew,
  }));
  return [...sale, ...news];
}

export function getAllItemsMap() {
  const map = new Map<string, ReturnType<typeof getAllItems>[number]>();
  getAllItems().forEach((it) => map.set(it.id, it));
  return map;
}
