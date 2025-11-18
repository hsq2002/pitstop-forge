import { getProjectMetrics } from '../src/utils.js';

test('metrics shape', () => {
  expect(getProjectMetrics()).toHaveProperty('reviewLag');
});
