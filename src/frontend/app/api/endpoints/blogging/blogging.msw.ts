//@ts-nocheck
import { faker } from '@faker-js/faker'

import { HttpResponse, delay, http } from 'msw'
import type { HttpResponseResolver, PathParams, RequestHandlerOptions } from 'msw'

import type { BlogDto, PostDto } from '../../models'

export const getGetBlogsResponseMock = (overrideResponse?: BlogDto[]): BlogDto[] =>
  overrideResponse ??
  Array.from({ length: faker.number.int({ min: 1, max: 10 }) }, (_, i) => i + 1).map(() => ({
    blogId: 1,
    title: 'My blog title',
    url: 'https://localhost/a-test-blog',
  }))

export const getPostBlogResponseMock = (overrideResponse: Partial<Extract<BlogDto, object>> = {}): BlogDto => ({
  blogId: 1,
  title: 'My blog title',
  url: 'https://localhost/a-test-blog',
  ...overrideResponse,
})

export const getGetBlogResponseMock = (overrideResponse: Partial<Extract<BlogDto, object>> = {}): BlogDto => ({
  blogId: 1,
  title: 'My blog title',
  url: 'https://localhost/a-test-blog',
  ...overrideResponse,
})

export const getGetPostsResponseMock = (overrideResponse?: PostDto[]): PostDto[] =>
  overrideResponse ??
  Array.from({ length: faker.number.int({ min: 1, max: 10 }) }, (_, i) => i + 1).map(() => ({
    postId: 1,
    title: "Bob Loblaw's Law Blog",
    content: 'Example blog post content',
    blogId: 1,
  }))

export const getGetPostResponseMock = (overrideResponse: Partial<Extract<PostDto, object>> = {}): PostDto => ({
  postId: 1,
  title: "Bob Loblaw's Law Blog",
  content: 'Example blog post content',
  blogId: 1,
  ...overrideResponse,
})

export const getPostPostResponseMock = (overrideResponse: Partial<Extract<PostDto, object>> = {}): PostDto => ({
  postId: 1,
  title: "Bob Loblaw's Law Blog",
  content: 'Example blog post content',
  blogId: 1,
  ...overrideResponse,
})

export const getGetBlogsMockHandler = (
  overrideResponse?: BlogDto[] | ((info: Parameters<HttpResponseResolver>[0]) => Promise<BlogDto[]> | BlogDto[]),
  options?: RequestHandlerOptions,
) => {
  return http.get(
    '*/api/v1/Blogging/blog',
    async (info: Parameters<HttpResponseResolver>[0]) => {
      await delay(1000)

      return HttpResponse.json(
        overrideResponse !== undefined
          ? typeof overrideResponse === 'function'
            ? await overrideResponse(info)
            : overrideResponse
          : getGetBlogsResponseMock(),
        { status: 200 },
      )
    },
    options,
  )
}

export const getPostBlogMockHandler = (
  overrideResponse?:
    BlogDto | ((info: Parameters<HttpResponseResolver<PathParams, BlogDto>>[0]) => Promise<BlogDto> | BlogDto),
  options?: RequestHandlerOptions,
) => {
  return http.post<PathParams, BlogDto>(
    '*/api/v1/Blogging/blog',
    async (info: Parameters<HttpResponseResolver<PathParams, BlogDto>>[0]) => {
      await delay(1000)

      return HttpResponse.json(
        overrideResponse !== undefined
          ? typeof overrideResponse === 'function'
            ? await overrideResponse(info)
            : overrideResponse
          : getPostBlogResponseMock(),
        { status: 200 },
      )
    },
    options,
  )
}

export const getGetBlogMockHandler = (
  overrideResponse?:
    BlogDto | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<BlogDto> | BlogDto),
  options?: RequestHandlerOptions,
) => {
  return http.get<{ id: string }>(
    '*/api/v1/Blogging/blog/:id',
    async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {
      await delay(1000)

      return HttpResponse.json(
        overrideResponse !== undefined
          ? typeof overrideResponse === 'function'
            ? await overrideResponse(info)
            : overrideResponse
          : getGetBlogResponseMock(),
        { status: 200 },
      )
    },
    options,
  )
}

export const getGetPostsMockHandler = (
  overrideResponse?:
    PostDto[] | ((info: Parameters<HttpResponseResolver<{ blogId: string }>>[0]) => Promise<PostDto[]> | PostDto[]),
  options?: RequestHandlerOptions,
) => {
  return http.get<{ blogId: string }>(
    '*/api/v1/Blogging/blog/:blogId/posts',
    async (info: Parameters<HttpResponseResolver<{ blogId: string }>>[0]) => {
      await delay(1000)

      return HttpResponse.json(
        overrideResponse !== undefined
          ? typeof overrideResponse === 'function'
            ? await overrideResponse(info)
            : overrideResponse
          : getGetPostsResponseMock(),
        { status: 200 },
      )
    },
    options,
  )
}

export const getGetPostMockHandler = (
  overrideResponse?:
    PostDto | ((info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => Promise<PostDto> | PostDto),
  options?: RequestHandlerOptions,
) => {
  return http.get<{ id: string }>(
    '*/api/v1/Blogging/post/:id',
    async (info: Parameters<HttpResponseResolver<{ id: string }>>[0]) => {
      await delay(1000)

      return HttpResponse.json(
        overrideResponse !== undefined
          ? typeof overrideResponse === 'function'
            ? await overrideResponse(info)
            : overrideResponse
          : getGetPostResponseMock(),
        { status: 200 },
      )
    },
    options,
  )
}

export const getPostPostMockHandler = (
  overrideResponse?:
    PostDto | ((info: Parameters<HttpResponseResolver<PathParams, PostDto>>[0]) => Promise<PostDto> | PostDto),
  options?: RequestHandlerOptions,
) => {
  return http.post<PathParams, PostDto>(
    '*/api/v1/Blogging/post',
    async (info: Parameters<HttpResponseResolver<PathParams, PostDto>>[0]) => {
      await delay(1000)

      return HttpResponse.json(
        overrideResponse !== undefined
          ? typeof overrideResponse === 'function'
            ? await overrideResponse(info)
            : overrideResponse
          : getPostPostResponseMock(),
        { status: 200 },
      )
    },
    options,
  )
}
export const getBloggingMock = () => [
  getGetBlogsMockHandler(),
  getPostBlogMockHandler(),
  getGetBlogMockHandler(),
  getGetPostsMockHandler(),
  getGetPostMockHandler(),
  getPostPostMockHandler(),
]
