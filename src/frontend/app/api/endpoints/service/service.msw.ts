//@ts-nocheck
import { faker } from '@faker-js/faker'

import { HttpResponse, delay, http } from 'msw'
import type { HttpResponseResolver, RequestHandlerOptions } from 'msw'

import type { ServiceStatus, StringGenericValue, VersionInformation } from '../../models'

export const getPingResponseMock = (
  overrideResponse: Partial<Extract<StringGenericValue, object>> = {},
): StringGenericValue => ({
  value: faker.helpers.arrayElement([faker.string.alpha({ length: { min: 10, max: 20 } }), null]),
  ...overrideResponse,
})

export const getVersionResponseMock = (
  overrideResponse: Partial<Extract<VersionInformation, object>> = {},
): VersionInformation => ({
  constants: ['DEBUG', 'NET8'],
  version: '1.0.0',
  informationalVersion: '1.0.0-dev',
  environmentName: 'Development',
  ...overrideResponse,
})

export const getStatusResponseMock = (
  overrideResponse: Partial<Extract<ServiceStatus, object>> = {},
): ServiceStatus => ({
  postgres: { connected: true, error: 'Connection refused' },
  rabbitMq: { connected: true, error: 'Connection refused' },
  redis: { connected: true, error: 'Connection refused' },
  ...overrideResponse,
})

export const getPingMockHandler = (
  overrideResponse?:
    | StringGenericValue
    | ((info: Parameters<HttpResponseResolver>[0]) => Promise<StringGenericValue> | StringGenericValue),
  options?: RequestHandlerOptions,
) => {
  return http.get(
    '*/api/v1/Service/ping',
    async (info: Parameters<HttpResponseResolver>[0]) => {
      await delay(1000)

      return HttpResponse.json(
        overrideResponse !== undefined
          ? typeof overrideResponse === 'function'
            ? await overrideResponse(info)
            : overrideResponse
          : getPingResponseMock(),
        { status: 200 },
      )
    },
    options,
  )
}

export const getVersionMockHandler = (
  overrideResponse?:
    | VersionInformation
    | ((info: Parameters<HttpResponseResolver>[0]) => Promise<VersionInformation> | VersionInformation),
  options?: RequestHandlerOptions,
) => {
  return http.get(
    '*/api/v1/Service/version',
    async (info: Parameters<HttpResponseResolver>[0]) => {
      await delay(1000)

      return HttpResponse.json(
        overrideResponse !== undefined
          ? typeof overrideResponse === 'function'
            ? await overrideResponse(info)
            : overrideResponse
          : getVersionResponseMock(),
        { status: 200 },
      )
    },
    options,
  )
}

export const getStatusMockHandler = (
  overrideResponse?:
    ServiceStatus | ((info: Parameters<HttpResponseResolver>[0]) => Promise<ServiceStatus> | ServiceStatus),
  options?: RequestHandlerOptions,
) => {
  return http.get(
    '*/api/v1/Service/status',
    async (info: Parameters<HttpResponseResolver>[0]) => {
      await delay(1000)

      return HttpResponse.json(
        overrideResponse !== undefined
          ? typeof overrideResponse === 'function'
            ? await overrideResponse(info)
            : overrideResponse
          : getStatusResponseMock(),
        { status: 200 },
      )
    },
    options,
  )
}
export const getServiceMock = () => [getPingMockHandler(), getVersionMockHandler(), getStatusMockHandler()]
