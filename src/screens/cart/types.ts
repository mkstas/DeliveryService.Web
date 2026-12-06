export type AddCartItemData = {
  dishId: string;
  quantity: number;
};

export type UpdateCartItemData = {
  quantity: number;
};

export type AnonymousCartItem = {
  dishId: string;
  quantity: number;
  name: string;
  price: number;
  imageUrl: string | null;
  restaurantName: string;
};
