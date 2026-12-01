import assert from 'node:assert/strict'
import {test} from 'node:test'
import {catalog} from '../source.mjs'

function listing(start, count, total) {
  const cards = Array.from({length:count}, (_,i) => {
    const id = start + i
    return '<div class="product-card" data-id="'+id+'"><h3 class="product-name">Item '+id+'</h3></div>'
  })
  return '<div class="list-container">'+(total===undefined?'':'<span id="search-count">'+total+'</span>')+cards.join('')+'</div>'
}

test('handles an upstream that repeats the last page and has no translated next label', async t => {
  t.mock.method(globalThis, 'fetch', async input => {
    const page = Math.min(101, Number(new URL(input).searchParams.get('page') || 1))
    return new Response(listing((page-1)*60+1, page===101?23:60))
  })
  const tail = await catalog({page:302})
  assert.equal(tail.total, 6023)
  assert.equal(tail.pages, 302)
  assert.deepEqual(tail.items.map(x=>x.id), ['6021','6022','6023'])
  assert.deepEqual((await catalog({page:303})).items, [])
})

test('joins shorter source search pages and sends each page number only once', async t => {
  t.mock.method(globalThis, 'fetch', async input => {
    const url = new URL(input)
    if(url.pathname !== '/search.html') return new Response(listing(1,60))
    const numbers = url.searchParams.getAll('page')
    assert.ok(numbers.length<=1)
    const n = Number(numbers[0] || 1)
    return new Response(listing((n-1)*12+1, Math.min(12,45-(n-1)*12),45))
  })
  const second = await catalog({q:'knit',page:2})
  assert.deepEqual(second.items.map(x=>Number(x.id)),Array.from({length:20},(_,i)=>i+21))
  const last = await catalog({q:'knit',page:3})
  assert.equal(last.total,45)
  assert.deepEqual(last.items.map(x=>x.id), ['41','42','43','44','45'])
})
