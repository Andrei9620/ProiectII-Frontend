// wishlist.component.spec.ts
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WishlistComponent } from './wishlist.component';
import { By } from '@angular/platform-browser';

describe('WishlistComponent', () => {
  let component: WishlistComponent;
  let fixture: ComponentFixture<WishlistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WishlistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WishlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('ar trebui să creeze componenta', () => {
    expect(component).toBeTruthy();
  });

  it('ar trebui să afișeze produsele din wishlist', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.wishlist-item').length).toBe(component.wishlist.length);
  });

  it('ar trebui să elimine un produs din wishlist', () => {
    const initialLength = component.wishlist.length;
    const itemToRemove = component.wishlist[0];
    component.removeFromWishlist(itemToRemove);
    expect(component.wishlist.length).toBe(initialLength - 1);
    expect(component.wishlist.includes(itemToRemove)).toBeFalse();
  });

  it('ar trebui să trimită un mesaj la adăugare în coș', () => {
    spyOn(console, 'log');
    const item = component.wishlist[0];
    component.addToCart(item);
    expect(console.log).toHaveBeenCalledWith(`Adăugat în coș: ${item.name}`);
  });
});
