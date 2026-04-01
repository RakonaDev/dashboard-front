import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Claudia } from './claudia';

describe('Claudia', () => {
  let component: Claudia;
  let fixture: ComponentFixture<Claudia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Claudia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Claudia);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
