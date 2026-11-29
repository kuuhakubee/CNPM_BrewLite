import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 50 }, // Tăng lên 50 user trong 30 giây
    { duration: '1m', target: 50 }, // Giữ nguyên 50 user trong 1 phút
    { duration: '10s', target: 0 }, // Giảm về 0 user
  ],
};

export default function () {
  const res = http.get('http://localhost:3000/api/v1/products');
  check(res, { 'status was 200': (r) => r.status === 200 });
  sleep(1);
}
