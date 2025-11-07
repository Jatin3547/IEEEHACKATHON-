import Credentials from 'next-auth/providers/credentials';

export const AUTH_ROLES = {
  SENIOR: 'senior',
  COMPANY: 'company',
  ADMIN: 'admin'
};

const demoUsers = {
  'anita@seniorconnect.com': {
    id: 'senior-1',
    name: 'Anita Sharma',
    role: AUTH_ROLES.SENIOR,
    password: 'password123'
  },
  'hr@heritage.com': {
    id: 'company-1',
    name: 'Heritage Finance',
    role: AUTH_ROLES.COMPANY,
    password: 'password123'
  },
  'admin@seniorconnect.com': {
    id: 'admin-1',
    name: 'Platform Admin',
    role: AUTH_ROLES.ADMIN,
    password: 'password123'
  }
};

export const authOptions = {
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'you@example.com' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = demoUsers[credentials.email.toLowerCase()];
        if (!user) return null;
        if (credentials.password !== user.password) return null;
        return {
          id: user.id,
          name: user.name,
          email: credentials.email,
          role: user.role
        };
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.role = token.role;
      }
      return session;
    }
  }
};

