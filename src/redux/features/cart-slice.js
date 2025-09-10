import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const initialState = {
  cartProducts: [],
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // 添加或增加商品
    cart_product: (state, { payload }) => {
      const productIndex = state.cartProducts.findIndex(item => item.id === payload.id);
      if (productIndex >= 0) {
        state.cartProducts[productIndex].quantity += 1;
        toast.info('已增加商品数量', { position: 'top-center' });
      } else {
        const tempProduct = { ...payload, quantity: 1 };
        state.cartProducts.push(tempProduct);
        toast.success(`已将 "${payload.title}" 添加到购物车`, { position: 'top-center' });
      }
    },

    // 减少商品数量
    decrease_quantity: (state, { payload }) => {
      const cartIndex = state.cartProducts.findIndex(item => item.id === payload.id);
      if (cartIndex >= 0) {
        if (state.cartProducts[cartIndex].quantity > 1) {
          state.cartProducts[cartIndex].quantity -= 1;
          toast.info('已减少商品数量', { position: 'top-center' });
        } else {
          state.cartProducts.splice(cartIndex, 1);
          toast.error(`已从购物车移除 "${payload.title}"`, { position: 'top-center' });
        }
      }
    },

    // 移除某个商品
    remove_cart_product: (state, { payload }) => {
      state.cartProducts = state.cartProducts.filter(item => item.id !== payload.id);
      toast.error(`已从购物车移除 "${payload.title}"`, { position: 'top-center' });
    },

    // 清空购物车
    clear_cart: (state) => {
      const confirmMsg = window.confirm('确定要清空购物车吗？');
      if (confirmMsg) {
        state.cartProducts = [];
        toast.info('购物车已清空', { position: 'top-center' });
      }
    },
  },
});

// 导出 actions
export const { cart_product, remove_cart_product, decrease_quantity, clear_cart } = cartSlice.actions;

// selector
export const cartProducts = state => state.cart.cartProducts;

export default cartSlice.reducer;
