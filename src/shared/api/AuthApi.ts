import { post } from './request';
import type { IAccessTokenByRefreshTokenResponse, IAuthorizeResponse } from '@shared/types';

export default {
    authorize: (path: string, password: string) => post<IAuthorizeResponse>(`${path}/api/authorize`, { password }),
    getAccessTokenByRefreshToken: (path: string, refreshToken: string) => post<IAccessTokenByRefreshTokenResponse>(`${path}/api/refresh`, { refreshToken }),
};
