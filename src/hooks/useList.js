// useList.js
import { useReducer } from "react";

function listReducer(state, action) {
    switch (action.type) {
        case "ADD":
            return [...state, action.payload];

        case "REMOVE":
            return state.filter((_, index) => index !== action.payload);

        case "CLEAR":
            return [];

        default:
            return state;
    }
}

function useList(initialList = []) {
    const [list, dispatch] = useReducer(
        listReducer,
        Array.isArray(initialList) ? initialList : []
    );

    return {
        list,
        addItem: (item) => dispatch({ type: "ADD", payload: item }),
        removeItem: (index) => dispatch({ type: "REMOVE", payload: index }),
        clearList: () => dispatch({ type: "CLEAR" }),
    };
}

export default useList;
