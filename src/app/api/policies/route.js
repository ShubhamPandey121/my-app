import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Policy from '@/models/Policy'

export async function GET(request) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const status = searchParams.get('status')
    const search = searchParams.get('search')
    const limit = parseInt(searchParams.get('limit') || '20')
    const skip = parseInt(searchParams.get('skip') || '0')

    const query = { isPublished: true }

    if (category) {
      query.category = category
    }

    if (status) {
      query.status = status
    }

    if (search) {
      query.$text = { $search: search }
    }

    const policies = await Policy.find(query)
      .sort({ publishedAt: -1 })
      .limit(limit)
      .skip(skip)
      .lean()

    const total = await Policy.countDocuments(query)

    return NextResponse.json({ 
      policies,
      total,
      page: Math.floor(skip / limit) + 1,
      totalPages: Math.ceil(total / limit)
    })
  } catch (error) {
    console.error('Error fetching policies:', error)
    return NextResponse.json(
      { error: 'Failed to fetch policies' },
      { status: 500 }
    )
  }
}

export async function POST(request) {
  try {
    await connectDB()

    const body = await request.json()
    
    const policy = await Policy.create(body)

    return NextResponse.json({ policy }, { status: 201 })
  } catch (error) {
    console.error('Error creating policy:', error)
    return NextResponse.json(
      { error: 'Failed to create policy' },
      { status: 500 }
    )
  }
}