import { request } from "@/lib/axios";

export async function getMyServerTest() {
  return request({
    url: `cache/etag`,
    method: "GET",
    params: {},
  });
}

export async function getTestCookie() {
  return request({
    url: `cookie/find`,
    method: "GET",
    withCredentials: true,
    params: {},
  });
}

export async function createTestCookie() {
  return request({
    url: `cookie/create`,
    method: "POST",
    withCredentials: true,
    params: {},
  });
}
