import { ComponentFixture, TestBed } from '@angular/core/testing'
import { iconsProvider } from '../../../app.config'

import { HomeDevelopmentComponent } from './home-development.component'

describe('HomeDevelopmentComponent', () => {
  let component: HomeDevelopmentComponent
  let fixture: ComponentFixture<HomeDevelopmentComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeDevelopmentComponent],
      providers: [iconsProvider],
    })
    .compileComponents()

    fixture = TestBed.createComponent(HomeDevelopmentComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
