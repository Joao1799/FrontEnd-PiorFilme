import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VariosVencedoresComponent } from './varios-vencedores.component';

describe('VariosVencedoresComponent', () => {
  let component: VariosVencedoresComponent;
  let fixture: ComponentFixture<VariosVencedoresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VariosVencedoresComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VariosVencedoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
