// Shared by drive.mjs and pictures.mjs: finds Chrome or Edge and collects problems.
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** The value after `--name` on the command line. */
export function option(name) {
  const at = process.argv.indexOf(`--${name}`);
  return at > 0 ? process.argv[at + 1] : undefined;
}

export const baseUrl = () => (option('base') ?? 'http://localhost:3011').replace(/\/+$/, '');

export async function launch() {
  const executablePath = CANDIDATES.find((path) => existsSync(path));
  if (!executablePath) throw new Error('Chrome or Edge not found. Set CHROME_PATH.');
  // The city needs a graphics card, or at least its stand-in on machines without one.
  const args = ['--ignore-gpu-blocklist', '--enable-gpu', '--enable-unsafe-swiftshader'];
  return puppeteer.launch({ executablePath, headless: true, args });
}

/** Collects what a visitor would never notice but a developer should: errors and failed requests. */
export function watch(page) {
  const problems = [];
  page.on('console', (message) => {
    if (['error', 'warn'].includes(message.type())) problems.push(message.text().slice(0, 300));
  });
  page.on('pageerror', (error) => problems.push(String(error).slice(0, 300)));
  page.on('response', (res) => {
    if (res.status() >= 400) problems.push(`${res.status()} ${res.url()}`);
  });
  return problems;
}
