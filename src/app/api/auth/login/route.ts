import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { signToken } from '@/lib/jwt';

export async function POST(request: NextRequest) {
  console.log('🔵 Login API called');
  try {
    const body = await request.json();
    const { email, password } = body;
    console.log('🔵 Received:', { email, passwordLength: password?.length });

    // Validation
    if (!email || !password) {
      console.log('🔴 Validation failed');
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Find user by email
    console.log('🔵 Finding user...');
    const user = await prisma.user.findUnique({
      where: { email },
    });
    console.log('🔵 User found:', !!user);

    if (!user) {
      console.log('🔴 User not found');
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Verify password
    console.log('🔵 Verifying password...');
    const isPasswordValid = await bcrypt.compare(password, user.password);
    console.log('🔵 Password valid:', isPasswordValid);

    if (!isPasswordValid) {
      console.log('🔴 Invalid password');
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Create JWT token
    console.log('🔵 Creating token...');
    const token = signToken({
      userId: user.id,
      email: user.email,
      username: user.username,
    });
    console.log('🔵 Token created');

    // Create response
    const response = NextResponse.json(
      {
        success: true,
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
        },
      },
      { status: 200 }
    );

    // Set httpOnly cookie
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    console.log('✅ Login successful');
    return response;
  } catch (error) {
    console.error('🔴 Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
