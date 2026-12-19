import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render two inputs, one for email', () => {
    expect(element.querySelectorAll('input').length).toBe(2);
    expect(element.querySelector('input[type="email"]')).toBeTruthy();
  });

  it('should update the model when typing in the inputs', () => {
    const nameInput = element.querySelector('input[name="name"]') as HTMLInputElement;
    const emailInput = element.querySelector('input[name="email"]') as HTMLInputElement;

    nameInput.value = 'Alice';
    nameInput.dispatchEvent(new Event('input'));
    emailInput.value = 'alice@example.com';
    emailInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.name).toBe('Alice');
    expect(component.email).toBe('alice@example.com');
  });

  it('should update the inputs when the model changes', async () => {
    component.name = 'Bob';
    component.email = 'bob@example.com';
    fixture.detectChanges();
    await fixture.whenStable();

    const nameInput = element.querySelector('input[name="name"]') as HTMLInputElement;
    const emailInput = element.querySelector('input[name="email"]') as HTMLInputElement;

    expect(nameInput.value).toBe('Bob');
    expect(emailInput.value).toBe('bob@example.com');
  });

  it('should show a confirmation after submitting', () => {
    expect(element.querySelector('.confirmation')).toBeNull();

    component.name = 'Alice';
    component.email = 'alice@example.com';
    fixture.detectChanges();

    const form = element.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    const confirmation = element.querySelector('.confirmation');
    expect(confirmation?.textContent).toContain('Alice');
    expect(confirmation?.textContent).toContain('alice@example.com');
  });
});
