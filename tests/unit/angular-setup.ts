import { beforeEach } from 'vitest';
import '@angular/compiler';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';

// Zoneless, like the demos: tests wait with fixture.whenStable()
TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
beforeEach(() => TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] }));
