import fs from 'fs'
import path from 'path'
import { PrismaClient } from '@prisma/client'
import { SEED_DESTINATIONS, SEED_OPERATORS } from '../../prisma/seed-data'
import { SEED_EXPERIENCES } from '../../prisma/seed-experiences'
import { SEED_EXPERIENCES_2 } from '../../prisma/seed-experiences-2'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
  mockStore: MockStore | undefined
}

type MockBooking = {
  id: string
  ref: string
  experienceId: string
  travellerName: string
  travellerEmail: string
  travellerWhatsapp: string | null
  date: string
  guests: number
  notes: string | null
  status: string
  totalPriceMinor: number
  currency: string
  commissionRateBps: number
  commissionMinor: number
  paymentFeeMinor: number
  refundMinor: number
  operatorPayoutMinor: number
  payoutStatus: string
  createdAt: Date
}

type MockBookingEvent = {
  id: string
  bookingId: string
  type: string
  text: string
  createdAt: Date
}

type MockWaitlistEntry = {
  id: string
  email: string
  createdAt: Date
}

type MockStore = {
  destinations: ReturnType<typeof buildDestinations>
  operators: ReturnType<typeof buildOperators>
  experiences: ReturnType<typeof buildExperiences>
  reviews: Array<{
    id: string
    experienceId: string
    authorName: string
    authorCountry: string
    partyType: string
    rating: number
    title: string
    text: string
    travelDate: string
    isDemo: boolean
    createdAt: Date
  }>
  bookings: MockBooking[]
  bookingEvents: MockBookingEvent[]
  waitlist: MockWaitlistEntry[]
}

function buildDestinations() {
  return SEED_DESTINATIONS.map((d) => ({
    id: `dest_${d.slug}`,
    slug: d.slug,
    name: d.name,
    region: d.region,
    tagline: d.tagline,
    intro: d.intro,
    bestSeason: d.bestSeason,
    howToGetThere: d.howToGetThere,
    nearestTown: d.nearestTown,
    driveTimes: JSON.stringify(d.driveTimes),
    localTips: JSON.stringify(d.localTips),
    heroImage: d.heroImage,
    latitude: d.latitude,
    longitude: d.longitude,
    featured: d.featured,
  }))
}

function buildOperators() {
  return SEED_OPERATORS.map((o) => ({
    id: `op_${o.slug}`,
    slug: o.slug,
    name: o.name,
    tagline: o.tagline,
    about: o.about,
    baseCity: o.baseCity,
    whatsapp: o.whatsapp,
    yearsRunning: o.yearsRunning,
    commissionRateBps: 1500,
    isDemo: true,
  }))
}

function buildExperiences() {
  const all = [...SEED_EXPERIENCES, ...SEED_EXPERIENCES_2]
  return all.map((e, i) => ({
    id: `exp_${e.slug}`,
    slug: e.slug,
    title: e.title,
    summary: e.summary,
    description: e.description,
    destinationSlug: e.destinationSlug,
    operatorId: `op_${e.operatorSlug}`,
    categories: JSON.stringify(e.categories),
    durationMinutes: e.durationMinutes,
    groupMax: e.groupMax,
    groupMin: 1,
    languages: JSON.stringify(e.languages),
    difficulty: e.difficulty,
    familyFriendly: e.familyFriendly,
    priceModel: e.priceModel,
    priceMinor: e.priceMinor,
    childPriceMinor: e.childPriceMinor ?? null,
    currency: 'NAD',
    highlights: JSON.stringify(e.highlights),
    itinerary: JSON.stringify(e.itinerary),
    included: JSON.stringify(e.included),
    notIncluded: JSON.stringify(e.notIncluded),
    whatToBring: JSON.stringify(e.whatToBring),
    meetingPoint: e.meetingPoint,
    meetingLat: null,
    meetingLng: null,
    policy: e.policy,
    responseTime: 'Usually within 4 hours',
    rating: e.rating,
    reviewCount: e.reviewCount,
    heroImage: e.heroImage,
    gallery: JSON.stringify(e.gallery),
    isDemo: true,
    featured: e.featured,
    createdAt: new Date(1700000000000 + i * 1000),
  }))
}

function getMockStore(): MockStore {
  if (!globalForPrisma.mockStore) {
    globalForPrisma.mockStore = {
      destinations: buildDestinations(),
      operators: buildOperators(),
      experiences: buildExperiences(),
      reviews: [],
      bookings: [],
      bookingEvents: [],
      waitlist: [],
    }
  }
  return globalForPrisma.mockStore
}

function matchesWhere(item: Record<string, unknown>, where?: Record<string, unknown>): boolean {
  if (!where) return true
  for (const [key, cond] of Object.entries(where)) {
    if (cond === undefined) continue
    if (key === 'OR' && Array.isArray(cond)) {
      if (!cond.some((sub) => matchesWhere(item, sub as Record<string, unknown>))) {
        return false
      }
      continue
    }
    const val = item[key]
    if (cond !== null && typeof cond === 'object' && !Array.isArray(cond) && !(cond instanceof Date)) {
      const c = cond as Record<string, unknown>
      if ('not' in c && val === c.not) return false
      if ('equals' in c && val !== c.equals) return false
      if ('lte' in c && (typeof val !== 'number' || val > (c.lte as number))) return false
      if ('gte' in c && (typeof val !== 'number' || val < (c.gte as number))) return false
      if ('contains' in c) {
        const needle = String(c.contains ?? '').toLowerCase()
        if (!String(val ?? '').toLowerCase().includes(needle)) return false
      }
    } else if (val !== cond) {
      return false
    }
  }
  return true
}

function applyOrderBy<T extends Record<string, unknown>>(
  rows: T[],
  orderBy?: Record<string, 'asc' | 'desc'> | Array<Record<string, 'asc' | 'desc'>>
): T[] {
  if (!orderBy) return rows
  const specs = Array.isArray(orderBy) ? orderBy : [orderBy]
  return [...rows].sort((a, b) => {
    for (const spec of specs) {
      for (const [field, dir] of Object.entries(spec)) {
        const av = a[field]
        const bv = b[field]
        if (av === bv) continue
        const mul = dir === 'desc' ? -1 : 1
        if (av instanceof Date && bv instanceof Date) {
          return (av.getTime() - bv.getTime()) * mul
        }
        if (typeof av === 'boolean' && typeof bv === 'boolean') {
          return ((av ? 1 : 0) - (bv ? 1 : 0)) * mul
        }
        if (typeof av === 'number' && typeof bv === 'number') {
          return (av - bv) * mul
        }
        return String(av ?? '').localeCompare(String(bv ?? '')) * mul
      }
    }
    return 0
  })
}

function applySelect<T extends Record<string, unknown>>(
  row: T,
  select?: Record<string, boolean>
): Record<string, unknown> {
  if (!select) return row
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(select)) {
    if (v) out[k] = row[k]
  }
  return out
}

function createMockPrisma(): PrismaClient {
  const store = getMockStore()

  const attachExperienceIncludes = (
    exp: (typeof store.experiences)[number],
    include?: Record<string, unknown>
  ) => {
    if (!include) return { ...exp }
    const out: Record<string, unknown> = { ...exp }
    if (include.destination) {
      out.destination = store.destinations.find((d) => d.slug === exp.destinationSlug) ?? null
    }
    if (include.operator) {
      out.operator = store.operators.find((o) => o.id === exp.operatorId) ?? null
    }
    return out
  }

  const attachBookingIncludes = (
    booking: MockBooking,
    include?: Record<string, unknown>
  ) => {
    if (!include) return { ...booking }
    const out: Record<string, unknown> = { ...booking }
    if (include.experience) {
      const exp = store.experiences.find((e) => e.id === booking.experienceId)
      const expInc =
        typeof include.experience === 'object' && include.experience !== null
          ? (include.experience as { include?: Record<string, unknown> }).include
          : undefined
      out.experience = exp ? attachExperienceIncludes(exp, expInc) : null
    }
    if (include.events) {
      out.events = store.bookingEvents.filter((ev) => ev.bookingId === booking.id)
    }
    return out
  }

  const mock = {
    destination: {
      findMany: async (args?: {
        where?: Record<string, unknown>
        orderBy?: Record<string, 'asc' | 'desc'> | Array<Record<string, 'asc' | 'desc'>>
        select?: Record<string, boolean>
        take?: number
      }) => {
        let rows = store.destinations.filter((d) => matchesWhere(d, args?.where))
        rows = applyOrderBy(rows, args?.orderBy)
        if (typeof args?.take === 'number') rows = rows.slice(0, args.take)
        return args?.select ? rows.map((r) => applySelect(r, args.select)) : rows
      },
      findUnique: async (args: { where: { slug?: string; id?: string } }) => {
        return (
          store.destinations.find(
            (d) =>
              (args.where.slug && d.slug === args.where.slug) ||
              (args.where.id && d.id === args.where.id)
          ) ?? null
        )
      },
    },
    operator: {
      findMany: async (args?: {
        where?: Record<string, unknown>
        orderBy?: Record<string, 'asc' | 'desc'> | Array<Record<string, 'asc' | 'desc'>>
      }) => {
        const rows = store.operators.filter((o) => matchesWhere(o, args?.where))
        return applyOrderBy(rows, args?.orderBy)
      },
    },
    experience: {
      findMany: async (args?: {
        where?: Record<string, unknown>
        include?: Record<string, unknown>
        orderBy?: Record<string, 'asc' | 'desc'> | Array<Record<string, 'asc' | 'desc'>>
        select?: Record<string, boolean>
        take?: number
      }) => {
        let rows = store.experiences.filter((e) => matchesWhere(e, args?.where))
        rows = applyOrderBy(rows, args?.orderBy)
        if (typeof args?.take === 'number') rows = rows.slice(0, args.take)
        if (args?.select) return rows.map((r) => applySelect(r, args.select))
        return rows.map((r) => attachExperienceIncludes(r, args?.include))
      },
      findUnique: async (args: {
        where: { slug?: string; id?: string }
        include?: Record<string, unknown>
      }) => {
        const found = store.experiences.find(
          (e) =>
            (args.where.slug && e.slug === args.where.slug) ||
            (args.where.id && e.id === args.where.id)
        )
        return found ? attachExperienceIncludes(found, args.include) : null
      },
    },
    review: {
      findMany: async (args?: {
        where?: Record<string, unknown>
        orderBy?: Record<string, 'asc' | 'desc'> | Array<Record<string, 'asc' | 'desc'>>
        take?: number
      }) => {
        let rows = store.reviews.filter((r) => matchesWhere(r, args?.where))
        rows = applyOrderBy(rows, args?.orderBy)
        if (typeof args?.take === 'number') rows = rows.slice(0, args.take)
        return rows
      },
    },
    booking: {
      create: async (args: {
        data: Record<string, unknown>
        include?: Record<string, unknown>
      }) => {
        const id = `bk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
        const d = args.data
        const booking: MockBooking = {
          id,
          ref: String(d.ref),
          experienceId: String(d.experienceId),
          travellerName: String(d.travellerName),
          travellerEmail: String(d.travellerEmail),
          travellerWhatsapp: d.travellerWhatsapp ? String(d.travellerWhatsapp) : null,
          date: String(d.date),
          guests: Number(d.guests ?? 2),
          notes: d.notes ? String(d.notes) : null,
          status: String(d.status ?? 'requested'),
          totalPriceMinor: Number(d.totalPriceMinor),
          currency: String(d.currency ?? 'NAD'),
          commissionRateBps: Number(d.commissionRateBps ?? 1500),
          commissionMinor: Number(d.commissionMinor ?? 0),
          paymentFeeMinor: Number(d.paymentFeeMinor ?? 0),
          refundMinor: Number(d.refundMinor ?? 0),
          operatorPayoutMinor: Number(d.operatorPayoutMinor ?? 0),
          payoutStatus: String(d.payoutStatus ?? 'not_due'),
          createdAt: new Date(),
        }
        store.bookings.push(booking)
        const eventsData = d.events as { create?: { type: string; text: string } } | undefined
        if (eventsData?.create) {
          store.bookingEvents.push({
            id: `ev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
            bookingId: id,
            type: eventsData.create.type,
            text: eventsData.create.text,
            createdAt: new Date(),
          })
        }
        return attachBookingIncludes(booking, args.include)
      },
      findUnique: async (args: {
        where: { ref?: string; id?: string }
        include?: Record<string, unknown>
      }) => {
        const found = store.bookings.find(
          (b) =>
            (args.where.ref && b.ref === args.where.ref) ||
            (args.where.id && b.id === args.where.id)
        )
        return found ? attachBookingIncludes(found, args.include) : null
      },
    },
    waitlistEntry: {
      upsert: async (args: {
        where: { email: string }
        create: { email: string }
        update: Record<string, unknown>
      }) => {
        const existing = store.waitlist.find((w) => w.email === args.where.email)
        if (existing) return existing
        const entry: MockWaitlistEntry = {
          id: `wl_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          email: args.create.email,
          createdAt: new Date(),
        }
        store.waitlist.push(entry)
        return entry
      },
    },
  }

  return new Proxy(mock, {
    get(target, prop) {
      if (prop in target) {
        return target[prop as keyof typeof target]
      }
      const noOp = {
        findMany: async () => [],
        findFirst: async () => null,
        findUnique: async () => null,
        create: async (d: { data?: Record<string, unknown> }) => d?.data ?? {},
        update: async (d: { data?: Record<string, unknown> }) => d?.data ?? {},
        upsert: async (d: { create?: Record<string, unknown> }) => d?.create ?? {},
        delete: async () => ({}),
      }
      return noOp
    },
  }) as unknown as PrismaClient
}

function resolveSqliteReady(): boolean {
  const url = process.env.DATABASE_URL
  if (!url) return false
  if (!url.startsWith('file:')) return true

  try {
    const rawPath = url.slice(5).split('?')[0]
    const targetPath = path.isAbsolute(rawPath)
      ? rawPath
      : path.resolve(process.cwd(), rawPath)

    if (fs.existsSync(targetPath)) return true

    const bundled = path.join(process.cwd(), 'db', 'custom.db')
    if (fs.existsSync(bundled)) {
      fs.mkdirSync(path.dirname(targetPath), { recursive: true })
      fs.copyFileSync(bundled, targetPath)
      return fs.existsSync(targetPath)
    }
    return false
  } catch {
    return false
  }
}

let db: PrismaClient
if (resolveSqliteReady()) {
  try {
    db =
      globalForPrisma.prisma ??
      new PrismaClient({
        log: process.env.NODE_ENV === 'production' ? ['error'] : ['query'],
      })
    if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
  } catch {
    console.warn('[Guidr] Database connection failed, falling back to seeded store')
    db = createMockPrisma()
  }
} else {
  console.warn('[Guidr] SQLite file unavailable in runtime, using seeded store')
  db = createMockPrisma()
}

export { db }