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

import type { StringGenericValue } from '../../models'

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

export type getApiV1SendMessageResponse200 = {
  data: StringGenericValue
  status: 200
}

export type getApiV1SendMessageResponse500 = {
  data: void
  status: 500
}

export type getApiV1SendMessageResponseSuccess = getApiV1SendMessageResponse200 & {
  headers: Headers
}
export type getApiV1SendMessageResponseError = getApiV1SendMessageResponse500 & {
  headers: Headers
}

export type getApiV1SendMessageResponse = getApiV1SendMessageResponseSuccess | getApiV1SendMessageResponseError

export const getGetApiV1SendMessageUrl = () => {
  return `/api/v1/SendMessage`
}

/**
 * @summary Sends a message using the MessageSender service.
 */
export const getApiV1SendMessage = async (
  options?: Parameters<typeof customInstance>[1],
): Promise<getApiV1SendMessageResponse> => {
  return customInstance<getApiV1SendMessageResponse>(getGetApiV1SendMessageUrl(), {
    ...options,
    method: 'GET',
  })
}

export const getGetApiV1SendMessageQueryKey = () => {
  const queryKey = [`/api/v1/SendMessage`] as const
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getApiV1SendMessage>>, ErrorType<void>>
}

export const getGetApiV1SendMessageQueryOptions = <
  TData = Awaited<ReturnType<typeof getApiV1SendMessage>>,
  TError = ErrorType<void>,
>(options?: {
  query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1SendMessage>>, TError, TData>>
  request?: SecondParameter<typeof customInstance>
}) => {
  const { query: queryOptions, request: requestOptions } = options ?? {}

  const queryKey = queryOptions?.queryKey ?? getGetApiV1SendMessageQueryKey()

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getApiV1SendMessage>>> = ({ signal }) =>
    getApiV1SendMessage({ signal, ...requestOptions })

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getApiV1SendMessage>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getApiV1SendMessage>>, TError> }
}

export type GetApiV1SendMessageQueryResult = NonNullable<Awaited<ReturnType<typeof getApiV1SendMessage>>>
export type GetApiV1SendMessageQueryError = ErrorType<void>

/** @summary Sends a message using the MessageSender service. */
export function useGetApiV1SendMessage<
  TData = Awaited<ReturnType<typeof getApiV1SendMessage>>,
  TError = ErrorType<void>,
>(
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1SendMessage>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1SendMessage>>,
          TError,
          Awaited<ReturnType<typeof getApiV1SendMessage>>
        >,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getApiV1SendMessage>>, TError>
}
/** @summary Sends a message using the MessageSender service. */
export function useGetApiV1SendMessage<
  TData = Awaited<ReturnType<typeof getApiV1SendMessage>>,
  TError = ErrorType<void>,
>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1SendMessage>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<
          Awaited<ReturnType<typeof getApiV1SendMessage>>,
          TError,
          Awaited<ReturnType<typeof getApiV1SendMessage>>
        >,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getApiV1SendMessage>>, TError>
}
/** @summary Sends a message using the MessageSender service. */
export function useGetApiV1SendMessage<
  TData = Awaited<ReturnType<typeof getApiV1SendMessage>>,
  TError = ErrorType<void>,
>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1SendMessage>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getApiV1SendMessage>>, TError>
}
/** @summary Sends a message using the MessageSender service. */
export function useGetApiV1SendMessage<
  TData = Awaited<ReturnType<typeof getApiV1SendMessage>>,
  TError = ErrorType<void>,
>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getApiV1SendMessage>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & {
  queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getApiV1SendMessage>>, TError>
} {
  const queryOptions = getGetApiV1SendMessageQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getApiV1SendMessage>>, TError>
  }

  return withQueryKey(query, queryOptions.queryKey)
}
