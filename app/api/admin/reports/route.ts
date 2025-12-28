import { NextRequest, NextResponse } from 'next/server'

import { getServerSession } from 'next-auth'

import { authOptions } from '@/lib/auth'

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {

  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const reports = await prisma.report.findMany({

    include: { user: { select: { name: true } } },

    orderBy: { date: 'desc' }

  })

  return NextResponse.json({ reports })

}