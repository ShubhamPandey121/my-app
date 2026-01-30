import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Conversation from '@/models/Conversation'

export async function GET(request, { params }) {
  try {
    await connectDB()

    const conversation = await Conversation.findById(params.id).lean()

    if (!conversation) {
      return NextResponse.json(
        { error: 'Conversation not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ conversation })
  } catch (error) {
    console.error('Error fetching conversation:', error)
    return NextResponse.json(
      { error: 'Failed to fetch conversation' },
      { status: 500 }
    )
  }
}

export async function PUT(request, { params }) {
  try {
    await connectDB()

    const body = await request.json()
    const { title, messages, category, tags, isArchived, isPinned } = body

    const updateData = {}
    if (title !== undefined) updateData.title = title
    if (messages !== undefined) updateData.messages = messages
    if (category !== undefined) updateData.category = category
    if (tags !== undefined) updateData.tags = tags
    if (isArchived !== undefined) updateData.isArchived = isArchived
    if (isPinned !== undefined) updateData.isPinned = isPinned

    const conversation = await Conversation.findByIdAndUpdate(
      params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).lean()

    if (!conversation) {
      return NextResponse.json(
        { error: 'Conversation not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ conversation })
  } catch (error) {
    console.error('Error updating conversation:', error)
    return NextResponse.json(
      { error: 'Failed to update conversation' },
      { status: 500 }
    )
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectDB()

    const conversation = await Conversation.findByIdAndDelete(params.id)

    if (!conversation) {
      return NextResponse.json(
        { error: 'Conversation not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: 'Conversation deleted successfully' })
  } catch (error) {
    console.error('Error deleting conversation:', error)
    return NextResponse.json(
      { error: 'Failed to delete conversation' },
      { status: 500 }
    )
  }
}