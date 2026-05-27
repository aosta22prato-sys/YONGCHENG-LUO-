import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const merchantId = searchParams.get('merchantId');

    const agents = merchantId
      ? await prisma.agent.findMany({
          where: {
            OR: [
              { merchantId },
              { merchantId: null }
            ]
          },
          orderBy: { createdAt: 'asc' }
        })
      : await prisma.agent.findMany({ orderBy: { createdAt: 'asc' } });

    const formatted = agents.map(a => ({
      ...a,
      tools: JSON.parse(a.tools || '[]'),
    }));

    return NextResponse.json({ success: true, data: formatted });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, name, displayName, status, model, taskCount, memory, tools, merchantId } = body;

    const serializeTools = (toolsList: any): string => {
      if (Array.isArray(toolsList)) return JSON.stringify(toolsList);
      if (typeof toolsList === 'string') return toolsList;
      return '[]';
    };

    if (id) {
      const existing = await prisma.agent.findUnique({ where: { id } });
      if (existing) {
        const updated = await prisma.agent.update({
          where: { id },
          data: {
            name: name !== undefined ? name : existing.name,
            displayName: displayName !== undefined ? displayName : existing.displayName,
            status: status !== undefined ? status : existing.status,
            model: model !== undefined ? model : existing.model,
            taskCount: taskCount !== undefined ? Number(taskCount) : existing.taskCount,
            memory: memory !== undefined ? memory : existing.memory,
            tools: tools !== undefined ? serializeTools(tools) : existing.tools,
            merchantId: merchantId !== undefined ? merchantId : existing.merchantId,
          },
        });
        return NextResponse.json({
          success: true,
          data: {
            ...updated,
            tools: JSON.parse(updated.tools || '[]'),
          }
        });
      }
    }

    const created = await prisma.agent.create({
      data: {
        id: id || undefined,
        name: name || '',
        displayName: displayName || '',
        status: status || 'idle',
        model: model || 'gemini-2.5-flash',
        taskCount: taskCount !== undefined ? Number(taskCount) : 0,
        memory: memory || '0.0 MB',
        tools: serializeTools(tools),
        merchantId: merchantId || null,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        ...created,
        tools: JSON.parse(created.tools || '[]'),
      }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
