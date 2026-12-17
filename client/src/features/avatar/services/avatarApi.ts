import { apiClient } from '../../../shared/services/api';
import { AvatarState } from '../types';

export const avatarApi = {
  getState: () => apiClient<AvatarState>('/avatar'),
  saveState: (state: AvatarState) =>
    apiClient<AvatarState>('/avatar', {
      method: 'PUT',
      body: JSON.stringify(state),
    }),
};
