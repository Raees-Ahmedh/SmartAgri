import { request } from './api';

export function getCrops() {
  return request('/crops');
}

export function getCrop(cropId) {
  return request(`/crops/${cropId}`);
}

export function getCropsByFarm(farmId) {
  return request(`/farms/${farmId}/crops`);
}

export function createCrop(payload) {
  return request('/crops', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateCrop(cropId, payload) {
  return request(`/crops/${cropId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteCrop(cropId) {
  return request(`/crops/${cropId}`, {
    method: 'DELETE',
  });
}
