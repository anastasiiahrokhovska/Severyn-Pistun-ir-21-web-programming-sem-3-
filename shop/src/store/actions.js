// Action types
export const CART_ADD = 'CART_ADD';
export const CART_REMOVE = 'CART_REMOVE';
export const CART_SET_SHARES = 'CART_SET_SHARES';

// Action creators
export function addPlane(plane, shares, handover) {
  return { type: CART_ADD, plane, shares, handover };
}

export function removePlane(planeId) {
  return { type: CART_REMOVE, planeId };
}

export function setShares(planeId, shares) {
  return { type: CART_SET_SHARES, planeId, shares };
}
