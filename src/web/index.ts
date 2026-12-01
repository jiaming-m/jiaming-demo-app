import { listUsers } from '../api/users';

export async function renderUserTable(): Promise<string> {
  const users = await listUsers(10);
  const rows = users.map((user) => `<tr><td>${user.id}</td><td>${user.email}</td><td>${user.createdAt}</td></tr>`);
  return `<table>${rows.join('')}</table>`;
}
