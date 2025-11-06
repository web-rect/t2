import type { DevicePlace } from '../types';

export type GetDevicePlacesRequest = {
  deviceId: number;
};

export type GetDevicePlacesResponse = DevicePlace[];
