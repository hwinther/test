//@ts-nocheck
import { useQuery } from '@tanstack/react-query'
import type {
  DataTag,
  DefinedInitialDataOptions,
  DefinedUseQueryResult,
  QueryClient,
  QueryFunction,
  QueryKey,
  UndefinedInitialDataOptions,
  UseQueryOptions,
  UseQueryResult,
} from '@tanstack/react-query'

import type { ServiceStatus, StringGenericValue, VersionInformation } from '../../models'

import { customInstance } from '../../mutators/custom-instance'
import type { ErrorType } from '../../mutators/custom-instance'

type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1]

const withQueryKey = <T extends object, K>(query: T, queryKey: K): T & { queryKey: K } => {
  const result = { queryKey } as T & { queryKey: K }
  for (const key of Object.keys(query)) {
    // The explicit queryKey always wins, matching the previous
    // `{ ...query, queryKey }` spread where it was set last.
    if (key === 'queryKey') continue
    Object.defineProperty(result, key, {
      enumerable: true,
      configurable: true,
      get: () => (query as Record<string, unknown>)[key],
    })
  }
  return result
}

export type pingResponse200 = {
  data: StringGenericValue
  status: 200
}

export type pingResponse500 = {
  data: void
  status: 500
}

export type pingResponseSuccess = pingResponse200 & {
  headers: Headers
}
export type pingResponseError = pingResponse500 & {
  headers: Headers
}

export type pingResponse = pingResponseSuccess | pingResponseError

export const getPingUrl = () => {
  return `/api/v1/Service/ping`
}

/**
 * @summary Returns ok
 */
export const ping = async (options?: Parameters<typeof customInstance>[1]): Promise<pingResponse> => {
  return customInstance<pingResponse>(getPingUrl(), {
    ...options,
    method: 'GET',
  })
}

export const getPingQueryKey = () => {
  const queryKey = [`/api/v1/Service/ping`] as const
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof ping>>, ErrorType<void>>
}

export const getPingQueryOptions = <TData = Awaited<ReturnType<typeof ping>>, TError = ErrorType<void>>(options?: {
  query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof ping>>, TError, TData>>
  request?: SecondParameter<typeof customInstance>
}) => {
  const { query: queryOptions, request: requestOptions } = options ?? {}

  const queryKey = queryOptions?.queryKey ?? getPingQueryKey()

  const queryFn: QueryFunction<Awaited<ReturnType<typeof ping>>> = ({ signal }) => ping({ signal, ...requestOptions })

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<Awaited<ReturnType<typeof ping>>, TError, TData> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof ping>>, TError>
  }
}

export type PingQueryResult = NonNullable<Awaited<ReturnType<typeof ping>>>
export type PingQueryError = ErrorType<void>

/** @summary Returns ok */
export function usePing<TData = Awaited<ReturnType<typeof ping>>, TError = ErrorType<void>>(
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof ping>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof ping>>, TError, Awaited<ReturnType<typeof ping>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof ping>>, TError> }
/** @summary Returns ok */
export function usePing<TData = Awaited<ReturnType<typeof ping>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof ping>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof ping>>, TError, Awaited<ReturnType<typeof ping>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof ping>>, TError> }
/** @summary Returns ok */
export function usePing<TData = Awaited<ReturnType<typeof ping>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof ping>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof ping>>, TError> }
/** @summary Returns ok */
export function usePing<TData = Awaited<ReturnType<typeof ping>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof ping>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof ping>>, TError> } {
  const queryOptions = getPingQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof ping>>, TError>
  }

  return withQueryKey(query, queryOptions.queryKey)
}

export type versionResponse200 = {
  data: VersionInformation
  status: 200
}

export type versionResponse500 = {
  data: void
  status: 500
}

export type versionResponseSuccess = versionResponse200 & {
  headers: Headers
}
export type versionResponseError = versionResponse500 & {
  headers: Headers
}

export type versionResponse = versionResponseSuccess | versionResponseError

export const getVersionUrl = () => {
  return `/api/v1/Service/version`
}

/**
 * @summary Returns version
 */
export const version = async (options?: Parameters<typeof customInstance>[1]): Promise<versionResponse> => {
  return customInstance<versionResponse>(getVersionUrl(), {
    ...options,
    method: 'GET',
  })
}

export const getVersionQueryKey = () => {
  const queryKey = [`/api/v1/Service/version`] as const
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof version>>, ErrorType<void>>
}

export const getVersionQueryOptions = <
  TData = Awaited<ReturnType<typeof version>>,
  TError = ErrorType<void>,
>(options?: {
  query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof version>>, TError, TData>>
  request?: SecondParameter<typeof customInstance>
}) => {
  const { query: queryOptions, request: requestOptions } = options ?? {}

  const queryKey = queryOptions?.queryKey ?? getVersionQueryKey()

  const queryFn: QueryFunction<Awaited<ReturnType<typeof version>>> = ({ signal }) =>
    version({ signal, ...requestOptions })

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof version>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof version>>, TError> }
}

export type VersionQueryResult = NonNullable<Awaited<ReturnType<typeof version>>>
export type VersionQueryError = ErrorType<void>

/** @summary Returns version */
export function useVersion<TData = Awaited<ReturnType<typeof version>>, TError = ErrorType<void>>(
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof version>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof version>>, TError, Awaited<ReturnType<typeof version>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof version>>, TError> }
/** @summary Returns version */
export function useVersion<TData = Awaited<ReturnType<typeof version>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof version>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof version>>, TError, Awaited<ReturnType<typeof version>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof version>>, TError> }
/** @summary Returns version */
export function useVersion<TData = Awaited<ReturnType<typeof version>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof version>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof version>>, TError> }
/** @summary Returns version */
export function useVersion<TData = Awaited<ReturnType<typeof version>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof version>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof version>>, TError> } {
  const queryOptions = getVersionQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof version>>, TError>
  }

  return withQueryKey(query, queryOptions.queryKey)
}

export type statusResponse200 = {
  data: ServiceStatus
  status: 200
}

export type statusResponse500 = {
  data: void
  status: 500
}

export type statusResponseSuccess = statusResponse200 & {
  headers: Headers
}
export type statusResponseError = statusResponse500 & {
  headers: Headers
}

export type statusResponse = statusResponseSuccess | statusResponseError

export const getStatusUrl = () => {
  return `/api/v1/Service/status`
}

/**
 * @summary Returns the connection status of downstream services (PostgreSQL and RabbitMQ).
 */
export const status = async (options?: Parameters<typeof customInstance>[1]): Promise<statusResponse> => {
  return customInstance<statusResponse>(getStatusUrl(), {
    ...options,
    method: 'GET',
  })
}

export const getStatusQueryKey = () => {
  const queryKey = [`/api/v1/Service/status`] as const
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof status>>, ErrorType<void>>
}

export const getStatusQueryOptions = <TData = Awaited<ReturnType<typeof status>>, TError = ErrorType<void>>(options?: {
  query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof status>>, TError, TData>>
  request?: SecondParameter<typeof customInstance>
}) => {
  const { query: queryOptions, request: requestOptions } = options ?? {}

  const queryKey = queryOptions?.queryKey ?? getStatusQueryKey()

  const queryFn: QueryFunction<Awaited<ReturnType<typeof status>>> = ({ signal }) =>
    status({ signal, ...requestOptions })

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof status>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof status>>, TError> }
}

export type StatusQueryResult = NonNullable<Awaited<ReturnType<typeof status>>>
export type StatusQueryError = ErrorType<void>

/** @summary Returns the connection status of downstream services (PostgreSQL and RabbitMQ). */
export function useStatus<TData = Awaited<ReturnType<typeof status>>, TError = ErrorType<void>>(
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof status>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof status>>, TError, Awaited<ReturnType<typeof status>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof status>>, TError> }
/** @summary Returns the connection status of downstream services (PostgreSQL and RabbitMQ). */
export function useStatus<TData = Awaited<ReturnType<typeof status>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof status>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof status>>, TError, Awaited<ReturnType<typeof status>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof status>>, TError> }
/** @summary Returns the connection status of downstream services (PostgreSQL and RabbitMQ). */
export function useStatus<TData = Awaited<ReturnType<typeof status>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof status>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof status>>, TError> }
/** @summary Returns the connection status of downstream services (PostgreSQL and RabbitMQ). */
export function useStatus<TData = Awaited<ReturnType<typeof status>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof status>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof status>>, TError> } {
  const queryOptions = getStatusQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof status>>, TError>
  }

  return withQueryKey(query, queryOptions.queryKey)
}
