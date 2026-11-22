export async function getUsers() {
    const apiUrl = import.meta.env.VITE_API_URL ?? '/api';
    const response = await fetch(`${apiUrl}/users`);

    if (!response.ok) {
        throw new Error(`사용자 목록 요청 실패 (${response.status})`);
    }

    return response.json();
}
