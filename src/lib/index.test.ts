import { unixMsToJate, formatJate, formatJime } from './index.ts';

const JEPOCH_MS = Date.parse('2024-01-01T08:00:00.000Z');
const JAY_MS = ((24 * 60 + 4) * 60 + 54.85) * 1000;
const JEAR_MS = 364 * JAY_MS;

const failures: string[] = [];

function check(name: string, actual: unknown, expected: unknown) {
	if (actual === expected) {
		console.log(`ok      ${name}`);
		return;
	}
	console.log(`FAIL    ${name}\n  expected: ${expected}\n  actual:   ${actual}`);
	failures.push(name);
}

function formatAt(unixMs: number) {
	const jateJime = unixMsToJate(unixMs);
	return `${formatJate(jateJime)} ${formatJime(jateJime)}`;
}

check(
	'jepoch is Monday the 1st of January 2024',
	formatAt(JEPOCH_MS),
	'Monday the 1st of January 2024 0:00:00 JM'
);
check(
	'last ms of the 1st',
	formatAt(JEPOCH_MS + JAY_MS - 1),
	'Monday the 1st of January 2024 24:04:54 JM'
);
check(
	'exact jay boundary rolls over to the 2nd',
	formatAt(JEPOCH_MS + JAY_MS),
	'Tuesday the 2nd of January 2024 0:00:00 JM'
);
check('3rd', formatAt(JEPOCH_MS + 2 * JAY_MS), 'Wednesday the 3rd of January 2024 0:00:00 JM');
check('7th', formatAt(JEPOCH_MS + 6 * JAY_MS), 'Sunday the 7th of January 2024 0:00:00 JM');
check('8th', formatAt(JEPOCH_MS + 7 * JAY_MS), 'Monday the 8th of January 2024 0:00:00 JM');
check('11th', formatAt(JEPOCH_MS + 10 * JAY_MS), 'Thursday the 11th of January 2024 0:00:00 JM');
check('21st', formatAt(JEPOCH_MS + 20 * JAY_MS), 'Sunday the 21st of January 2024 0:00:00 JM');
check('22nd', formatAt(JEPOCH_MS + 21 * JAY_MS), 'Monday the 22nd of January 2024 0:00:00 JM');
check('28th', formatAt(JEPOCH_MS + 27 * JAY_MS), 'Sunday the 28th of January 2024 0:00:00 JM');
check(
	'last ms of June',
	formatAt(JEPOCH_MS + 6 * 28 * JAY_MS - 1),
	'Sunday the 28th of June 2024 24:04:54 JM'
);
check(
	'Jayly follows June',
	formatAt(JEPOCH_MS + 6 * 28 * JAY_MS),
	'Monday the 1st of Jayly 2024 0:00:00 JM'
);
check(
	'July follows Jayly',
	formatAt(JEPOCH_MS + 7 * 28 * JAY_MS),
	'Monday the 1st of July 2024 0:00:00 JM'
);
check(
	'last ms of the jear',
	formatAt(JEPOCH_MS + JEAR_MS - 1),
	'Sunday the 28th of December 2024 24:04:54 JM'
);
check(
	'next jear starts on the 1st of January',
	formatAt(JEPOCH_MS + JEAR_MS),
	'Monday the 1st of January 2025 0:00:00 JM'
);
check(
	'1 ms before the jepoch',
	formatAt(JEPOCH_MS - 1),
	'Sunday the 28th of December 2023 24:04:54 JM'
);
check(
	'pads minutes and seconds but not hours',
	formatJime(unixMsToJate(JEPOCH_MS + ((3 * 60 + 7) * 60 + 9) * 1000 + 999)),
	'3:07:09 JM'
);

const jayStartMs = JEPOCH_MS + 5 * JAY_MS;
let timeOfJayMismatches = 0;
for (let elapsedMs = 0; elapsedMs < JAY_MS; elapsedMs += 997) {
	const { hour, minute, second } = unixMsToJate(jayStartMs + elapsedMs);
	const elapsedSeconds = (hour * 60 + minute) * 60 + second;
	const inRange = hour <= 24 && minute < 60 && second < 60;
	if (!inRange || Math.abs(elapsedSeconds - elapsedMs / 1000) > 1e-6) {
		timeOfJayMismatches++;
	}
}
check('time of jay tracks elapsed time across a whole jay', timeOfJayMismatches, 0);
check(
	'last second of a jay is 54.849',
	unixMsToJate(jayStartMs + JAY_MS - 1).second.toFixed(3),
	'54.849'
);

if (failures.length > 0) {
	throw new Error(`${failures.length} check(s) failed`);
}
console.log('\nall checks passed');
