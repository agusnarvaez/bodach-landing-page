import { provideHttpClient } from '@angular/common/http'
import { provideHttpClientTesting } from '@angular/common/http/testing'
import { provideRouter } from '@angular/router'
import { iconsProvider } from '../app.config'

export const commonAngularTestProviders = [
  provideHttpClient(),
  provideHttpClientTesting(),
  provideRouter([]),
  iconsProvider,
]
