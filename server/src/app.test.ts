import { describe, it, expect, beforeAll } from 'vitest'
import request from 'supertest'
import app from './app'

describe('API', () => {
  it('ping works', async () => {
    const res = await request(app).get('/ping')
    expect(res.status).toBe(200)
    expect(res.text).toBe('pong')
  })

  it('lists jokes', async () => {
    const res = await request(app).get('/jokes')
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
  })

  it('random joke returns a joke', async () => {
    const res = await request(app).get('/jokes/random')
    expect(res.status).toBe(200)
    expect(res.body).toHaveProperty('id')
  })

  it('rating roundtrip', async () => {
    const r1 = await request(app).get('/jokes/random')
    const id = r1.body.id
    const set = await request(app).post(`/jokes/${id}/rating`).send({ rating: 4 })
    expect(set.status).toBe(200)
    const get = await request(app).get(`/jokes/${id}/rating`)
    expect(get.body.rating).toBe(4)
  })
}) 