import { create } from "zustand";


export const useCounter = create(set => ({
    count: 0,
    product: [],
    increasecounter: () => set(state => ({
        count: state.count + 1
    })),
    fetching: async() => {
        const response = await fetch('https://dummyjson.com/products');
        const result = await response.json();
        set(state => ({
            product: result
        }))
    }
}))