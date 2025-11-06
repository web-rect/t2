import type { Device } from '../types';

export type GetDeviceRequest = {
  deviceId: number;
};

export type GetDeviceResponse = Device;
