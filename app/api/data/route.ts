import { NextRequest, NextResponse } from 'next/server';

// Simulate a database query with delay
async function simulateDataFetch(section: string, delay: number) {
  await new Promise(resolve => setTimeout(resolve, delay));
  
  const data: Record<string, any> = {
    users: {
      id: 'users',
      title: 'User Metrics',
      count: 12543,
      trend: 12.5,
      description: 'Active users in the system'
    },
    analytics: {
      id: 'analytics',
      title: 'Page Views',
      count: 482019,
      trend: 8.2,
      description: 'Total page views this month'
    },
    revenue: {
      id: 'revenue',
      title: 'Revenue',
      count: 48291,
      trend: 23.1,
      description: 'Monthly recurring revenue'
    },
    engagement: {
      id: 'engagement',
      title: 'Engagement Rate',
      count: 76.4,
      trend: 5.3,
      description: 'User engagement percentage'
    },
    conversion: {
      id: 'conversion',
      title: 'Conversion Rate',
      count: 4.2,
      trend: 2.1,
      description: 'Lead to customer conversion'
    },
    performance: {
      id: 'performance',
      title: 'Load Time',
      count: 1.2,
      trend: -15.8,
      description: 'Average page load time (seconds)'
    }
  };

  return data[section] || null;
}

export async function GET(request: NextRequest) {
  const section = request.nextUrl.searchParams.get('section');

  if (!section) {
    return NextResponse.json({ error: 'Section required' }, { status: 400 });
  }

  try {
    // Simulate different load times for each section (increased for demo clarity)
    const delays: Record<string, number> = {
      users: 3000,
      analytics: 4000,
      revenue: 5000,
      engagement: 3500,
      conversion: 4500,
      performance: 3200,
    };

    const data = await simulateDataFetch(section, delays[section] || 2000);
    return NextResponse.json({ data, loadTime: delays[section] || 2000 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}
