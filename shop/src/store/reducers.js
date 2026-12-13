import { combineReducers } from 'redux';
import { CART_ADD, CART_REMOVE, CART_SET_SHARES } from './actions';

const MAX_SHARES = 10; // one plane = 10 shares of 10%

const limit = (shares) => Math.min(MAX_SHARES, Math.max(1, shares));

// The cart is an object: { [planeId]: { plane, shares, handover } }
function cart(state = {}, action) {
  switch (action.type) {
    case CART_ADD: {
      const { plane, shares, handover } = action;
      const already = state[plane.id] ? state[plane.id].shares : 0;
      return {
        ...state,
        [plane.id]: { plane, handover, shares: limit(already + shares) },
      };
    }

    case CART_SET_SHARES: {
      const line = state[action.planeId];
      if (!line) return state;
      return { ...state, [action.planeId]: { ...line, shares: limit(action.shares) } };
    }

    case CART_REMOVE: {
      const { [action.planeId]: removed, ...rest } = state;
      return rest;
    }

    default:
      return state;
  }
}

export default combineReducers({ cart });
