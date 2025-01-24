
import { BASE_URL } from '../configs/constans';


export async function customFetch(url, options) {
    // گرفتن اکسس توکن از کوکی‌ها
    let accessToken = getAccessTokenFromCookies();

    options.headers = { ...options.headers };


    let response = await fetch(BASE_URL + url, options);
    console.log(response)
    
    // اگر توکن منقضی شده باشد
    if (response.status === 401) {
        const newAccessToken = await refreshAccessToken();

        if (newAccessToken)
            response = await fetch(BASE_URL + url, options);
    }

    const data= await response.json();

    // // بررسی و هندل کردن ارور‌ها
    if (!response.ok) {
        throw {
            status: false,
            message: data.message,

        };

    }

    return data;
}

export function getAccessTokenFromCookies(){
    const cookieString = typeof document !== 'undefined' ? document.cookie : '';
    const accessToken = cookieString.split('; ').find(row => row.startsWith('accessToken='))?.split('=')[1];
    return accessToken || null;
}

export function getRefreshTokenFromCookies() {
    const cookieString = typeof document !== 'undefined' ? document.cookie : '';
    const accessToken = cookieString.split('; ').find(row => row.startsWith('refresh_token='))?.split('=')[1];
    return accessToken || null;
}

async function refreshAccessToken(){
    try {
        const response = await fetch(`${BASE_URL}refresh-token`, {
            method: 'GET',
            credentials: 'include', // برای ارسال کوکی‌ها
        });

        if (!response.ok) throw new Error('Unable to refresh token');

        const data = await response.json();
        // ذخیره کردن توکن جدید در کوکی‌ها
        return data.accessToken;

    } catch (error) {

        return null;
    }
}
