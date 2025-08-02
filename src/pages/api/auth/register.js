// api/auth/register.js
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { name, email, password } = req.body;

    // Validasi input
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Cek email unik
    const existingUser = await prisma.students.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Buat user baru
    const newUser = await prisma.students.create({
      data: {
        name,
        email,
        password: hashedPassword,
        totalPoints: 0
      }
    });

    // Jangan kembalikan password
    const { password: _, ...userData } = newUser;

    return res.status(201).json({
      success: true,
      user: userData
    });

  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ 
      message: 'Internal server error' 
    });
  } finally {
    await prisma.$disclaimer();
  }
}