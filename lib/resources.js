import { PILLARS, RESOURCES } from './content';

// Gắn tên tiếng Việt của trụ cột vào từng tài nguyên để hiển thị.
export function withPillarNames(list = RESOURCES) {
  return list.map((r) => ({
    ...r,
    pillarNames: r.pillars.map((c) => PILLARS.find((p) => p.code === c)?.vi || c),
  }));
}

export function countByPillar(code) {
  return RESOURCES.filter((r) => r.pillars.includes(code)).length;
}
