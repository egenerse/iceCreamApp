import uuid from "react-native-uuid";

export const initialState = {
  shops: [
    { id: 1, name: "name1", location: "l1", flavor: "f11,f12" },
    { id: 2, name: "name2", location: "l2", flavor: "f21" },
    { id: 3, name: "name3", location: "l3", flavor: "f31,f32,f33" },
    { id: 4, name: "name4", location: "l3", flavor: "f41,f42" },
  ],
};

const types = {
  ADD: "add",
};

export const actionCreator = {
  addShop: (shop) => ({ type: types.ADD, payload: { ...shop, id: uuid.v4() } }),
};

export const reducer = (state, action) => {
  switch (action.type) {
    case types.ADD:
      return { ...state, shops: [...state.shops, action.payload] };
    default:
      return state;
  }
};
