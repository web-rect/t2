import type { DevicePlace } from '../places/types';

export interface Device {
  id: number;
  name: string;
  places: DevicePlace[];
  created_at: string;
  updated_at: string;
}

