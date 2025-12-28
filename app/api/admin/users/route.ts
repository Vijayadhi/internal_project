import { NextRequest, NextResponse } from 'next/server'

import { getServerSession } from 'next-auth'

import { authOptions } from '@/lib/auth'

import { PrismaClient } from '@prisma/client'

import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

export async function GET() {

  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const users = await prisma.user.findMany({ select: { id: true, email: true, name: true, role: true, active: true } })

  return NextResponse.json({ users })

}

export async function POST(req: NextRequest) {

  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const { email, name, password, role } = await req.json()

  const hashed = await bcrypt.hash(password, 10)

  try {

    const user = await prisma.user.create({

      data: { email, name, password: hashed, role: role || 'user' }

    })

    return NextResponse.json({ user })

  } catch (e) {

    return NextResponse.json({ error: 'User exists' }, { status: 400 })

  }

}