import { writeChangeLog } from './utils/github';

await writeChangeLog();
console.info('Changelog updated.');
