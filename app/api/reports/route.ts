import { NextRequest, NextResponse } from 'next/server'

import { getServerSession } from 'next-auth'

import { authOptions } from '@/lib/auth'

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(req: NextRequest) {

  const session = await getServerSession(authOptions)

  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { answers } = await req.json()

  const report = await prisma.report.create({

    data: {

      userId: session.user.id,

      date: new Date(),

      answers: JSON.stringify(answers)

    }

  })

  return NextResponse.json({ report })

}

export async function GET(req: NextRequest) {

  const session = await getServerSession(authOptions)

  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const reports = await prisma.report.findMany({

    where: { userId: session.user.id },

    orderBy: { date: 'desc' }

  })

  return NextResponse.json({ reports })

}

export async function PUT(req: NextRequest) {

  const session = await getServerSession(authOptions)

  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id, answers } = await req.json()

  const report = await prisma.report.findUnique({

    where: { id }

  })

  if (!report || report.userId !== session.user.id) {

    return NextResponse.json({ error: 'Not found' }, { status: 404 })

  }

  if (report.frozen) {

    return NextResponse.json({ error: 'Report is frozen' }, { status: 403 })

  }

  const updated = await prisma.report.update({

    where: { id },

    data: { answers: JSON.stringify(answers) }

  })

  return NextResponse.json({ report: updated })

}