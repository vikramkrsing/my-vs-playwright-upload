// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { workers } from 'node:cluster';
import { clear } from 'node:console';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({ 
  testDir: './tests',
  testMatch: '**/*.spec.{js,ts}',
  retries: 1,
  //workers:3,

//maximum time one test can run for.
  timeout: 30*1000,

  expect : {
    timeout: 5*1000,
  },
  reporter : 'html',
  
  use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    browserName : 'chromium',
    headless : false,
    screenshot : 'on',
    trace: 'retain-on-failure', //off, on
    

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    
  },

  
});
module.exports = config

