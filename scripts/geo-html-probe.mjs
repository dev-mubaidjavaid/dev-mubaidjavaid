const url = process.argv[2] || 'https://mubaidjavaid.vercel.app/'
const res = await fetch(url, {
  headers: { 'User-Agent': 'Mozilla/5.0 (compatible; GPTBot/1.0)' }
})
const html = await res.text()

const canonMatch =
  html.match(/rel="canonical"[^>]*href="([^"]+)"/i) ||
  html.match(/href="([^"]+)"[^>]*rel="canonical"/i)
const canon = canonMatch?.[1] ?? null

const h1 = ((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '')
  .replace(/<[^>]+>/g, '')
  .replace(/&#x27;/g, "'")
  .trim()

const h2 = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m =>
  m[1]
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
)

// Strip opacity:0 subtrees roughly by removing style="...opacity:0..." elements
const withoutHidden = html
  .replace(/<[^>]+style="[^"]*opacity:\s*0[^"]*"[^>]*>[\s\S]*?<\/[^>]+>/gi, ' ')
  .replace(/style="[^"]*opacity:\s*0[^"]*"/gi, '')

const visibleText = withoutHidden
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()

const rawText = html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()

const mainOpen = (html.match(/<main[^>]*>/i) || [])[0] || null
const opacity0 = (html.match(/opacity:\s*0/gi) || []).length

console.log(
  JSON.stringify(
    {
      url,
      status: res.status,
      canon,
      h1,
      h2Count: h2.length,
      h2: h2.slice(0, 8),
      opacity0,
      mainOpen,
      rawWords: rawText.split(' ').filter(Boolean).length,
      visibleishWords: visibleText.split(' ').filter(Boolean).length,
      hasNewH1: html.includes('Software Engineer for MERN'),
      hasFaq: html.includes('Questions founders ask'),
      hasLlmsLink: html.includes('llms.txt'),
      sampleVisible: visibleText.slice(0, 400)
    },
    null,
    2
  )
)
