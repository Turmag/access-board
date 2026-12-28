export async function request<T>(url: string, options: RequestInit): Promise<T> {
    const response = await fetch(url, options);
    const data = await response.json() as T & { title?: string };
    if (!response.ok) throw new Error(data.title || response.statusText);
    return data;
}

export function post<T>(url: string, payload: Record<string, string>) {
    return request<T>(url, {
        body: JSON.stringify(payload),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
    });
}
