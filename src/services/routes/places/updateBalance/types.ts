export type UpdateBalanceRequest = {
  deviceId: number;
  placeId: number;
  delta: number;
};

export type UpdateBalanceResponse = {
  device_id: number;
  place: number;
  currency: string;
  balances: number;
};
