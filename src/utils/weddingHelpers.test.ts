import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildGuestInviteUrl,
  buildWeddingIcs,
  computeCountdown,
  filterWishes,
  formatAccountDisplay,
  formatRelativeTimeId,
  hasCustomGuestName,
  isAutostartEnabled,
  padTwo,
  parseGuestName,
  summarizeAttendance,
  validateWishInput,
} from './weddingHelpers';
import type { WishEntry } from '../data/weddingData';

test('parseGuestName decodes and falls back cleanly', () => {
  assert.equal(parseGuestName('?to=Siti+Rahma'), 'Siti Rahma');
  assert.equal(parseGuestName('?kepada=Budi%20%26%20Keluarga'), 'Budi & Keluarga');
  assert.equal(parseGuestName('?to=   '), 'Tamu Undangan');
  assert.equal(parseGuestName(''), 'Tamu Undangan');
  assert.equal(parseGuestName('?to=A   B   C'), 'A B C');
  assert.equal(parseGuestName(`?to=${'x'.repeat(120)}`).length, 80);
  assert.equal(hasCustomGuestName('?to=Siti'), true);
  assert.equal(hasCustomGuestName('?autostart=1'), false);
});

test('isAutostartEnabled checks 1 and true', () => {
  assert.equal(isAutostartEnabled('?autostart=1'), true);
  assert.equal(isAutostartEnabled('?to=Ani&autostart=TRUE'), true);
  assert.equal(isAutostartEnabled('?autostart=0'), false);
  assert.equal(isAutostartEnabled(''), false);
});

test('computeCountdown splits future intervals and clamps past dates', () => {
  const target = '2027-04-25T01:00:00Z';
  const now = Date.parse('2027-04-23T22:28:55Z'); // 1d 2h 31m 5s prior
  assert.deepEqual(computeCountdown(target, now), {
    days: 1,
    hours: 2,
    minutes: 31,
    seconds: 5,
    isPast: false,
  });

  assert.deepEqual(computeCountdown(target, Date.parse(target) + 5000), {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: true,
  });

  assert.equal(padTwo(3), '03');
  assert.equal(padTwo(129), '129');
});

test('validateWishInput enforces name, message, and attendance constraints', () => {
  const empty = validateWishInput({ name: ' ', message: '', attendance: 'hadir' });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.message);

  const shortMsg = validateWishInput({ name: 'Rina', message: 'Hai', attendance: 'hadir' });
  assert.equal(shortMsg.valid, false);
  assert.equal(shortMsg.errors.name, undefined);
  assert.ok(shortMsg.errors.message);

  const ok = validateWishInput({
    name: '  Siti   Rahma ',
    message: '  Selamat berbahagia selalu!  ',
    attendance: 'hadir',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.sanitized, {
    name: 'Siti Rahma',
    message: 'Selamat berbahagia selalu!',
    attendance: 'hadir',
  });
});

test('summarizeAttendance and filterWishes track counts accurately', () => {
  const list: WishEntry[] = [
    { id: '1', name: 'A', message: 'Selamat', attendance: 'hadir', createdAt: '2026-12-16T00:00:00Z' },
    { id: '2', name: 'B', message: 'Maaf', attendance: 'tidak_hadir', createdAt: '2026-12-16T00:00:00Z' },
    { id: '3', name: 'C', message: 'Semoga', attendance: 'hadir', createdAt: '2026-12-16T00:00:00Z' },
    { id: '4', name: 'D', message: 'Diusahakan', attendance: 'ragu', createdAt: '2026-12-16T00:00:00Z' },
  ];
  assert.deepEqual(summarizeAttendance(list), {
    hadir: 2,
    tidakHadir: 1,
    ragu: 1,
    total: 4,
  });
  assert.equal(filterWishes(list, 'semua').length, 4);
  assert.equal(filterWishes(list, 'hadir').length, 2);
  assert.equal(filterWishes(list, 'tidak_hadir').length, 1);
  assert.equal(filterWishes(list, 'ragu').length, 1);
});

test('formatRelativeTimeId formats Indonesian durations', () => {
  const base = Date.parse('2026-12-16T12:00:00Z');
  assert.equal(formatRelativeTimeId('2026-12-16T11:59:30Z', base), 'Baru saja');
  assert.equal(formatRelativeTimeId('2026-12-16T11:45:00Z', base), '15 menit lalu');
  assert.equal(formatRelativeTimeId('2026-12-16T09:00:00Z', base), '3 jam lalu');
  assert.equal(formatRelativeTimeId('2026-12-14T12:00:00Z', base), '2 hari lalu');
});

test('buildGuestInviteUrl strips autostart and appends clean guest param', () => {
  assert.equal(
    buildGuestInviteUrl('https://contoh.id/?autostart=1&kepada=Lama', 'Budi Santoso'),
    'https://contoh.id/?to=Budi+Santoso',
  );
  assert.equal(buildGuestInviteUrl('https://contoh.id/?to=Lama', '   '), 'https://contoh.id/');
  assert.equal(formatAccountDisplay('1234567890'), '1234 5678 90');
});

test('buildWeddingIcs emits valid escaped VCALENDAR payload', () => {
  const ics = buildWeddingIcs({
    title: 'Pernikahan Nadira & Rafi',
    description: 'Akad, Resepsi; dan Doa Restu\nYogyakarta',
    location: 'Pendopo Taman Sari, Yogyakarta',
    startIso: '2027-04-25T08:00:00+07:00',
    endIso: '2027-04-25T14:00:00+07:00',
    uid: 'nadira-rafi-2027',
  });
  assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
  assert.match(ics, /DTSTART:20270425T010000Z/);
  assert.match(ics, /DTEND:20270425T070000Z/);
  assert.match(ics, /DESCRIPTION:Akad\\, Resepsi\\; dan Doa Restu\\nYogyakarta/);
  assert.match(ics, /END:VCALENDAR\r\n$/);
});
