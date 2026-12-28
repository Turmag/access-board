import { request } from './request';
import { useAuth } from '@shared/composables/useAuth';
import type { IServiceResponse } from '@shared/types';

export default {
    getServices: (path: string) => {
        const { accessToken } = useAuth();
        return request<IServiceResponse>(`${path}/api/getServices`, { headers: { Authorization: `Bearer ${accessToken.value}` } });
    },
};
