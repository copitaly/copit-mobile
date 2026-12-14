import { DOCUMENT } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';

import { GuestLocaleStorageService } from '../../core/localization/guest-locale-storage.service';
import { LocaleService } from '../../core/localization/locale.service';
import { StartupSplashService } from '../../core/services/startup-splash.service';
import { SplashPage } from './splash.page';

describe('SplashPage', () => {
  let fixture: ComponentFixture<SplashPage>;
  let startupSplashService: jasmine.SpyObj<StartupSplashService>;

  beforeEach(async () => {
    startupSplashService = jasmine.createSpyObj<StartupSplashService>('StartupSplashService', [
      'markBrandedSplashMounted',
      'markBrandedSplashPaintReady',
    ]);

    spyOn(window, 'requestAnimationFrame').and.callFake((callback: FrameRequestCallback): number => {
      callback(0);
      return 0;
    });

    await TestBed.configureTestingModule({
      imports: [SplashPage],
      providers: [
        LocaleService,
        {
          provide: GuestLocaleStorageService,
          useValue: {
            getGuestLocale: () => null,
            setGuestLocale: () => undefined,
            clearGuestLocale: () => undefined,
          },
        },
        {
          provide: DOCUMENT,
          useValue: document,
        },
        {
          provide: Router,
          useValue: jasmine.createSpyObj<Router>('Router', ['navigate']),
        },
        {
          provide: StartupSplashService,
          useValue: startupSplashService,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SplashPage);
    fixture.detectChanges();
  });

  it('renders the complete horizontal COP Italy logo without separate branding copy', () => {
    const logo = fixture.nativeElement.querySelector('img');

    expect(logo?.getAttribute('src')).toBe('assets/img/logo.png');
    expect(fixture.nativeElement.querySelector('img')?.getAttribute('alt')).toBe('COP Italy logo');
    expect(fixture.nativeElement.querySelector('.text-block')).toBeNull();
    expect(fixture.nativeElement.querySelector('.tagline')).toBeNull();
  });
});
