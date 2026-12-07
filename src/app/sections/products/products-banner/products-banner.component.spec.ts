import { ComponentFixture, TestBed } from '@angular/core/testing'
import { iconsProvider } from '../../../app.config'

import { ProductsBannerComponent } from './products-banner.component'

describe('ProductsBannerComponent', () => {
  let component: ProductsBannerComponent
  let fixture: ComponentFixture<ProductsBannerComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsBannerComponent],
      providers: [iconsProvider],
    })
    .compileComponents()

    fixture = TestBed.createComponent(ProductsBannerComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
