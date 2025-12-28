import { NextRequest, NextResponse } from 'next/server'

import { PrismaClient } from '@prisma/client'

import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

export async function POST(req: NextRequest) {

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