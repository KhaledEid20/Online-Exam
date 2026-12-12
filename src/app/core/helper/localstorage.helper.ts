export function parseUserData() {
    const user = localStorage.getItem('UserInfo');
    return user ? JSON.parse(user) : null;
}