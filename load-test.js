import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '15s', target: 10 }, // naik bertahap ke 10 pengguna bersamaan
    { duration: '30s', target: 20 }, // tahan beban puncak 20 VUs selama 30 detik
    { duration: '15s', target: 0 },  // turun bertahap ke 0
  ],
  thresholds: {
    http_req_duration: ['p(95)<1000'], // target 95% request di bawah 1 detik
    http_req_failed: ['rate<0.01'],    // target error rate di bawah 1%
  },
};

export default function () {
  const res = http.get('https://edu-commerce-e-wedu.ethiodeploy.app/');
  check(res, {
    'status is 200': (r) => r.status === 200,
  });
  sleep(1);
}