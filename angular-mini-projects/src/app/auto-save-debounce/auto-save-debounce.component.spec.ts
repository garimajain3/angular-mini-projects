import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutoSaveDebounceComponent } from './auto-save-debounce.component';

describe('AutoSaveDebounceComponent', () => {
  let component: AutoSaveDebounceComponent;
  let fixture: ComponentFixture<AutoSaveDebounceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AutoSaveDebounceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AutoSaveDebounceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
