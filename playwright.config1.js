// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { workers } from 'node:cluster';
import { trace } from 'node:console';
import { permission } from 'node:process';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({ 
  testDir: './tests',
  testMatch: '*.spec.js',
  retries: 1,
  workers: 3,

/*maximum time one test can run for. */
//
  timeout: 30*1000,

  expect : {
    timeout: 5*1000,
  },
  reporter : 'html',
  projects :
  [
    {
      name : 'safari',
      use: {
        browserName : 'webkit',
        headless : true,
        screenshot : 'on',
        trace: 'on', //off, on
       // ...devices['iPhone 11']
      }
    },
    {
      name : 'chromium',
      use: {
        browserName : 'chromium',
        headless : true,
        screenshot : 'on',
        video : 'retain-on-failure',
        trace: 'on', //off, on
        ignoreHttpsError: true, //ssc cerification
        permission: ['geolocation'],
        //viewport : {width:720, height:720}
         // ...devices['iPhone 11']
      }
    }
  ]
  
  

  
});
module.exports = config
