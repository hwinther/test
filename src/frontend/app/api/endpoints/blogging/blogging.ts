//@ts-nocheck
import { useMutation, useQuery } from '@tanstack/react-query'
import type {
  DataTag,
  DefinedInitialDataOptions,
  DefinedUseQueryResult,
  MutationFunction,
  QueryClient,
  QueryFunction,
  QueryKey,
  UndefinedInitialDataOptions,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult,
} from '@tanstack/react-query'

import type { BlogDto, PostDto } from '../../models'

import { customInstance } from '../../mutators/custom-instance'
import type { ErrorType } from '../../mutators/custom-instance'

type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1]

const getHeaders = (
  ...sources: (
    RequestInit['headers'] | Record<string, string | number | boolean | bigint | readonly string[] | undefined>
  )[]
) => {
  const seen = new Set<string>()
  const layers: [string, string | readonly string[]][][] = []
  for (const source of sources.reverse()) {
    if (!source) continue
    const entries =
      source instanceof Headers
        ? source.entries()
        : Symbol.iterator in source
          ? Array.from(source as Iterable<Iterable<string>>, (entry) => Array.from(entry) as [string, string])
          : Object.entries<string | number | boolean | bigint | readonly string[] | undefined>(source)
    const layer: [string, string | readonly string[]][] = []
    for (const [name, value] of entries) {
      if (value !== undefined && !seen.has(name.toLowerCase()))
        layer.push([name, typeof value === 'object' ? value : String(value)])
    }
    for (const [name] of layer) seen.add(name.toLowerCase())
    layers.push(layer)
  }
  return Object.fromEntries(layers.reverse().flat()) as Extract<RequestInit['headers'], Record<string, unknown>>
}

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

export type getBlogsResponse200 = {
  data: BlogDto[]
  status: 200
}

export type getBlogsResponse500 = {
  data: void
  status: 500
}

export type getBlogsResponseSuccess = getBlogsResponse200 & {
  headers: Headers
}
export type getBlogsResponseError = getBlogsResponse500 & {
  headers: Headers
}

export type getBlogsResponse = getBlogsResponseSuccess | getBlogsResponseError

export const getGetBlogsUrl = () => {
  return `/api/v1/Blogging/blog`
}

/**
 * @summary Gets a list of all blogs.
 */
export const getBlogs = async (options?: Parameters<typeof customInstance>[1]): Promise<getBlogsResponse> => {
  return customInstance<getBlogsResponse>(getGetBlogsUrl(), {
    ...options,
    method: 'GET',
  })
}

export const getGetBlogsQueryKey = () => {
  const queryKey = [`/api/v1/Blogging/blog`] as const
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getBlogs>>, ErrorType<void>>
}

export const getGetBlogsQueryOptions = <
  TData = Awaited<ReturnType<typeof getBlogs>>,
  TError = ErrorType<void>,
>(options?: {
  query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getBlogs>>, TError, TData>>
  request?: SecondParameter<typeof customInstance>
}) => {
  const { query: queryOptions, request: requestOptions } = options ?? {}

  const queryKey = queryOptions?.queryKey ?? getGetBlogsQueryKey()

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getBlogs>>> = ({ signal }) =>
    getBlogs({ signal, ...requestOptions })

  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getBlogs>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getBlogs>>, TError> }
}

export type GetBlogsQueryResult = NonNullable<Awaited<ReturnType<typeof getBlogs>>>
export type GetBlogsQueryError = ErrorType<void>

/** @summary Gets a list of all blogs. */
export function useGetBlogs<TData = Awaited<ReturnType<typeof getBlogs>>, TError = ErrorType<void>>(
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getBlogs>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof getBlogs>>, TError, Awaited<ReturnType<typeof getBlogs>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getBlogs>>, TError> }
/** @summary Gets a list of all blogs. */
export function useGetBlogs<TData = Awaited<ReturnType<typeof getBlogs>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getBlogs>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof getBlogs>>, TError, Awaited<ReturnType<typeof getBlogs>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getBlogs>>, TError> }
/** @summary Gets a list of all blogs. */
export function useGetBlogs<TData = Awaited<ReturnType<typeof getBlogs>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getBlogs>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getBlogs>>, TError> }
/** @summary Gets a list of all blogs. */
export function useGetBlogs<TData = Awaited<ReturnType<typeof getBlogs>>, TError = ErrorType<void>>(
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getBlogs>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getBlogs>>, TError> } {
  const queryOptions = getGetBlogsQueryOptions(options)

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getBlogs>>, TError>
  }

  return withQueryKey(query, queryOptions.queryKey)
}

export type postBlogResponse200 = {
  data: BlogDto
  status: 200
}

export type postBlogResponse404 = {
  data: void
  status: 404
}

export type postBlogResponse500 = {
  data: void
  status: 500
}

export type postBlogResponseSuccess = postBlogResponse200 & {
  headers: Headers
}
export type postBlogResponseError = (postBlogResponse404 | postBlogResponse500) & {
  headers: Headers
}

export type postBlogResponse = postBlogResponseSuccess | postBlogResponseError

export const getPostBlogUrl = () => {
  return `/api/v1/Blogging/blog`
}

/**
 * @summary Creates a new blog or updates an existing one.
 */
export const postBlog = async (
  blogDto?: BlogDto,
  options?: Parameters<typeof customInstance>[1],
): Promise<postBlogResponse> => {
  return customInstance<postBlogResponse>(getPostBlogUrl(), {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(blogDto),
  })
}

export const getPostBlogMutationKey = () => ['postBlog'] as const

export const getPostBlogMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof postBlog>>, TError, PostBlogMutationVariables, TContext>
  request?: SecondParameter<typeof customInstance>
}): UseMutationOptions<Awaited<ReturnType<typeof postBlog>>, TError, PostBlogMutationVariables, TContext> => {
  const mutationKey = getPostBlogMutationKey()
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined }

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof postBlog>>, PostBlogMutationVariables> = (props) => {
    const { data } = props ?? {}

    return postBlog(data, requestOptions)
  }

  return { mutationFn, ...mutationOptions }
}

export type PostBlogMutationResult = NonNullable<Awaited<ReturnType<typeof postBlog>>>
export type PostBlogMutationBody = BlogDto | undefined
export type PostBlogMutationError = ErrorType<void>
export type PostBlogMutationVariables = { data?: BlogDto }

/** @summary Creates a new blog or updates an existing one. */
export const usePostBlog = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof postBlog>>, TError, PostBlogMutationVariables, TContext>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof postBlog>>, TError, PostBlogMutationVariables, TContext> => {
  return useMutation(getPostBlogMutationOptions(options), queryClient)
}
export type getBlogResponse200 = {
  data: BlogDto
  status: 200
}

export type getBlogResponse404 = {
  data: void
  status: 404
}

export type getBlogResponse500 = {
  data: void
  status: 500
}

export type getBlogResponseSuccess = getBlogResponse200 & {
  headers: Headers
}
export type getBlogResponseError = (getBlogResponse404 | getBlogResponse500) & {
  headers: Headers
}

export type getBlogResponse = getBlogResponseSuccess | getBlogResponseError

export const getGetBlogUrl = (id: number) => {
  return `/api/v1/Blogging/blog/${id}`
}

/**
 * @summary Gets a specific blog by ID.
 */
export const getBlog = async (id: number, options?: Parameters<typeof customInstance>[1]): Promise<getBlogResponse> => {
  return customInstance<getBlogResponse>(getGetBlogUrl(id), {
    ...options,
    method: 'GET',
  })
}

export const getGetBlogQueryKey = (id: number) => {
  const queryKey = [`/api/v1/Blogging/blog/${id}`] as const
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getBlog>>, ErrorType<void>>
}

export const getGetBlogQueryOptions = <TData = Awaited<ReturnType<typeof getBlog>>, TError = ErrorType<void>>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getBlog>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {}

  const queryKey = queryOptions?.queryKey ?? getGetBlogQueryKey(id)

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getBlog>>> = ({ signal }) =>
    getBlog(id, { signal, ...requestOptions })

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getBlog>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getBlog>>, TError> }
}

export type GetBlogQueryResult = NonNullable<Awaited<ReturnType<typeof getBlog>>>
export type GetBlogQueryError = ErrorType<void>

/** @summary Gets a specific blog by ID. */
export function useGetBlog<TData = Awaited<ReturnType<typeof getBlog>>, TError = ErrorType<void>>(
  id: number,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getBlog>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof getBlog>>, TError, Awaited<ReturnType<typeof getBlog>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getBlog>>, TError> }
/** @summary Gets a specific blog by ID. */
export function useGetBlog<TData = Awaited<ReturnType<typeof getBlog>>, TError = ErrorType<void>>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getBlog>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof getBlog>>, TError, Awaited<ReturnType<typeof getBlog>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getBlog>>, TError> }
/** @summary Gets a specific blog by ID. */
export function useGetBlog<TData = Awaited<ReturnType<typeof getBlog>>, TError = ErrorType<void>>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getBlog>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getBlog>>, TError> }
/** @summary Gets a specific blog by ID. */
export function useGetBlog<TData = Awaited<ReturnType<typeof getBlog>>, TError = ErrorType<void>>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getBlog>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getBlog>>, TError> } {
  const queryOptions = getGetBlogQueryOptions(id, options)

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getBlog>>, TError>
  }

  return withQueryKey(query, queryOptions.queryKey)
}

export type getPostsResponse200 = {
  data: PostDto[]
  status: 200
}

export type getPostsResponse500 = {
  data: void
  status: 500
}

export type getPostsResponseSuccess = getPostsResponse200 & {
  headers: Headers
}
export type getPostsResponseError = getPostsResponse500 & {
  headers: Headers
}

export type getPostsResponse = getPostsResponseSuccess | getPostsResponseError

export const getGetPostsUrl = (blogId: number) => {
  return `/api/v1/Blogging/blog/${blogId}/posts`
}

/**
 * @summary Gets a list of posts related to a specific blog.
 */
export const getPosts = async (
  blogId: number,
  options?: Parameters<typeof customInstance>[1],
): Promise<getPostsResponse> => {
  return customInstance<getPostsResponse>(getGetPostsUrl(blogId), {
    ...options,
    method: 'GET',
  })
}

export const getGetPostsQueryKey = (blogId: number) => {
  const queryKey = [`/api/v1/Blogging/blog/${blogId}/posts`] as const
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getPosts>>, ErrorType<void>>
}

export const getGetPostsQueryOptions = <TData = Awaited<ReturnType<typeof getPosts>>, TError = ErrorType<void>>(
  blogId: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPosts>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {}

  const queryKey = queryOptions?.queryKey ?? getGetPostsQueryKey(blogId)

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPosts>>> = ({ signal }) =>
    getPosts(blogId, { signal, ...requestOptions })

  return { queryKey, queryFn, enabled: blogId !== null && blogId !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getPosts>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPosts>>, TError> }
}

export type GetPostsQueryResult = NonNullable<Awaited<ReturnType<typeof getPosts>>>
export type GetPostsQueryError = ErrorType<void>

/** @summary Gets a list of posts related to a specific blog. */
export function useGetPosts<TData = Awaited<ReturnType<typeof getPosts>>, TError = ErrorType<void>>(
  blogId: number,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPosts>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof getPosts>>, TError, Awaited<ReturnType<typeof getPosts>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPosts>>, TError> }
/** @summary Gets a list of posts related to a specific blog. */
export function useGetPosts<TData = Awaited<ReturnType<typeof getPosts>>, TError = ErrorType<void>>(
  blogId: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPosts>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof getPosts>>, TError, Awaited<ReturnType<typeof getPosts>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPosts>>, TError> }
/** @summary Gets a list of posts related to a specific blog. */
export function useGetPosts<TData = Awaited<ReturnType<typeof getPosts>>, TError = ErrorType<void>>(
  blogId: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPosts>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPosts>>, TError> }
/** @summary Gets a list of posts related to a specific blog. */
export function useGetPosts<TData = Awaited<ReturnType<typeof getPosts>>, TError = ErrorType<void>>(
  blogId: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPosts>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPosts>>, TError> } {
  const queryOptions = getGetPostsQueryOptions(blogId, options)

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPosts>>, TError>
  }

  return withQueryKey(query, queryOptions.queryKey)
}

export type getPostResponse200 = {
  data: PostDto
  status: 200
}

export type getPostResponse404 = {
  data: void
  status: 404
}

export type getPostResponse500 = {
  data: void
  status: 500
}

export type getPostResponseSuccess = getPostResponse200 & {
  headers: Headers
}
export type getPostResponseError = (getPostResponse404 | getPostResponse500) & {
  headers: Headers
}

export type getPostResponse = getPostResponseSuccess | getPostResponseError

export const getGetPostUrl = (id: number) => {
  return `/api/v1/Blogging/post/${id}`
}

/**
 * @summary Gets a specific post by ID.
 */
export const getPost = async (id: number, options?: Parameters<typeof customInstance>[1]): Promise<getPostResponse> => {
  return customInstance<getPostResponse>(getGetPostUrl(id), {
    ...options,
    method: 'GET',
  })
}

export const getGetPostQueryKey = (id: number) => {
  const queryKey = [`/api/v1/Blogging/post/${id}`] as const
  return queryKey as DataTag<typeof queryKey, Awaited<ReturnType<typeof getPost>>, ErrorType<void>>
}

export const getGetPostQueryOptions = <TData = Awaited<ReturnType<typeof getPost>>, TError = ErrorType<void>>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPost>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {}

  const queryKey = queryOptions?.queryKey ?? getGetPostQueryKey(id)

  const queryFn: QueryFunction<Awaited<ReturnType<typeof getPost>>> = ({ signal }) =>
    getPost(id, { signal, ...requestOptions })

  return { queryKey, queryFn, enabled: id !== null && id !== undefined, ...queryOptions } as UseQueryOptions<
    Awaited<ReturnType<typeof getPost>>,
    TError,
    TData
  > & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPost>>, TError> }
}

export type GetPostQueryResult = NonNullable<Awaited<ReturnType<typeof getPost>>>
export type GetPostQueryError = ErrorType<void>

/** @summary Gets a specific post by ID. */
export function useGetPost<TData = Awaited<ReturnType<typeof getPost>>, TError = ErrorType<void>>(
  id: number,
  options: {
    query: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPost>>, TError, TData>> &
      Pick<
        DefinedInitialDataOptions<Awaited<ReturnType<typeof getPost>>, TError, Awaited<ReturnType<typeof getPost>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): DefinedUseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPost>>, TError> }
/** @summary Gets a specific post by ID. */
export function useGetPost<TData = Awaited<ReturnType<typeof getPost>>, TError = ErrorType<void>>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPost>>, TError, TData>> &
      Pick<
        UndefinedInitialDataOptions<Awaited<ReturnType<typeof getPost>>, TError, Awaited<ReturnType<typeof getPost>>>,
        'initialData'
      >
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPost>>, TError> }
/** @summary Gets a specific post by ID. */
export function useGetPost<TData = Awaited<ReturnType<typeof getPost>>, TError = ErrorType<void>>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPost>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPost>>, TError> }
/** @summary Gets a specific post by ID. */
export function useGetPost<TData = Awaited<ReturnType<typeof getPost>>, TError = ErrorType<void>>(
  id: number,
  options?: {
    query?: Partial<UseQueryOptions<Awaited<ReturnType<typeof getPost>>, TError, TData>>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseQueryResult<TData, TError> & { queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPost>>, TError> } {
  const queryOptions = getGetPostQueryOptions(id, options)

  const query = useQuery(queryOptions, queryClient) as UseQueryResult<TData, TError> & {
    queryKey: DataTag<QueryKey, Awaited<ReturnType<typeof getPost>>, TError>
  }

  return withQueryKey(query, queryOptions.queryKey)
}

export type postPostResponse200 = {
  data: PostDto
  status: 200
}

export type postPostResponse404 = {
  data: void
  status: 404
}

export type postPostResponse500 = {
  data: void
  status: 500
}

export type postPostResponseSuccess = postPostResponse200 & {
  headers: Headers
}
export type postPostResponseError = (postPostResponse404 | postPostResponse500) & {
  headers: Headers
}

export type postPostResponse = postPostResponseSuccess | postPostResponseError

export const getPostPostUrl = () => {
  return `/api/v1/Blogging/post`
}

/**
 * @summary Creates a new post.
 */
export const postPost = async (
  postDto?: PostDto,
  options?: Parameters<typeof customInstance>[1],
): Promise<postPostResponse> => {
  return customInstance<postPostResponse>(getPostPostUrl(), {
    ...options,
    method: 'POST',
    headers: getHeaders({ 'Content-Type': 'application/json' }, options?.headers),
    body: JSON.stringify(postDto),
  })
}

export const getPostPostMutationKey = () => ['postPost'] as const

export const getPostPostMutationOptions = <TError = ErrorType<void>, TContext = unknown>(options?: {
  mutation?: UseMutationOptions<Awaited<ReturnType<typeof postPost>>, TError, PostPostMutationVariables, TContext>
  request?: SecondParameter<typeof customInstance>
}): UseMutationOptions<Awaited<ReturnType<typeof postPost>>, TError, PostPostMutationVariables, TContext> => {
  const mutationKey = getPostPostMutationKey()
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined }

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof postPost>>, PostPostMutationVariables> = (props) => {
    const { data } = props ?? {}

    return postPost(data, requestOptions)
  }

  return { mutationFn, ...mutationOptions }
}

export type PostPostMutationResult = NonNullable<Awaited<ReturnType<typeof postPost>>>
export type PostPostMutationBody = PostDto | undefined
export type PostPostMutationError = ErrorType<void>
export type PostPostMutationVariables = { data?: PostDto }

/** @summary Creates a new post. */
export const usePostPost = <TError = ErrorType<void>, TContext = unknown>(
  options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof postPost>>, TError, PostPostMutationVariables, TContext>
    request?: SecondParameter<typeof customInstance>
  },
  queryClient?: QueryClient,
): UseMutationResult<Awaited<ReturnType<typeof postPost>>, TError, PostPostMutationVariables, TContext> => {
  return useMutation(getPostPostMutationOptions(options), queryClient)
}
