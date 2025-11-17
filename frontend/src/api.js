const API_URL = "http://localhost:5000";

export async function testBackend() {
  const response = await fetch(API_URL + "/api/test");
  const data = await response.json();
  return data;
}
