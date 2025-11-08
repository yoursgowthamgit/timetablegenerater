import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { Faculty } from '@/models/Faculty';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await dbConnect();
    
    const faculty = await Faculty.findById(params.id)
      .populate('courses')
      .populate('classSchedule.course')
      .populate('classSchedule.classroom');

    if (!faculty) {
      return NextResponse.json(
        { error: 'Faculty not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(faculty);
  } catch (error) {
    console.error('Error fetching faculty data:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}