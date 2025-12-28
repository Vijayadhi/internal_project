import NextAuth from 'next-auth'

import type { AuthOptions } from 'next-auth'

import CredentialsProvider from 'next-auth/providers/credentials'

import { PrismaClient } from '@prisma/client'

import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

export const authOptions: AuthOptions = {

  providers: [

    CredentialsProvider({

      name: 'credentials',

      credentials: {

        email: { label: 'Email', type: 'email' },

        password: { label: 'Password', type: 'password' }

      },

      authorize: async (credentials) => {

        if (!credentials?.email || !credentials?.password) return null

        const user = await prisma.user.findUnique({

          where: { email: credentials.email }

        })

        if (!user || !user.active) return null

        const isValid = await bcrypt.compare(credentials.password, user.password)

        if (!isValid) return null

        return { id: user.id, email: user.email, name: user.name, role: user.role }

      }

    })

  ],

  session: { strategy: 'jwt' },

  callbacks: {

    jwt: async ({ token, user }) => {

      if (user) {

        token.role = user.role

      }

      return token

    },

    session: async ({ session, token }) => {

      if (token && token.sub) {

        session.user.id = token.sub

        session.user.role = token.role as string

      }

      return session

    }

  },

  pages: {

    signIn: '/login'

  }

}

export default NextAuth(authOptions)