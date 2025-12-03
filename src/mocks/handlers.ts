import { http, HttpResponse } from 'msw';
import { mockItems, mockUsers } from './data';
import { Item } from '../types';

const generateTrend = () => {
  const trend = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    const count = mockItems.filter((item) => {
      const itemDate = new Date(item.createdAt).toISOString().split('T')[0];
      return itemDate === dateStr;
    }).length;

    trend.push({ date: dateStr, value: count });
  }
  return trend;
};

const getCreatedThisWeek = () => {
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  return mockItems.filter((item) => new Date(item.createdAt) >= weekAgo).length;
};

export const handlers = [
  http.post('*/api/auth/login', async ({ request }) => {
    const body = (await request.json()) as { email: string; password: string };

    if (!body.email || !body.password) {
      return HttpResponse.json(
        { message: 'Email and password are required' },
        { status: 401 }
      );
    }

    const user = mockUsers.find((u) => u.email === body.email);

    if (!user) {
      return HttpResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    if (user.password !== body.password) {
      return HttpResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const { password, ...userWithoutPassword } = user;
    return HttpResponse.json({
      token: 'mock-jwt-token-' + Date.now(),
      user: userWithoutPassword,
    });
  }),

  http.get('*/api/me', ({ request }) => {
    const authHeader = request.headers.get('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { password, ...userWithoutPassword } = mockUsers[0];
    return HttpResponse.json({ user: userWithoutPassword });
  }),

  http.get('*/api/stats', ({ request }) => {
    const authHeader = request.headers.get('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const activeCount = mockItems.filter((item) => item.status === 'active').length;
    const inactiveCount = mockItems.filter((item) => item.status === 'inactive').length;

    return HttpResponse.json({
      total: mockItems.length,
      createdThisWeek: getCreatedThisWeek(),
      activeCount,
      inactiveCount,
      trend: generateTrend(),
    });
  }),

  http.get('*/api/items', ({ request }) => {
    const authHeader = request.headers.get('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '10');
    const search = url.searchParams.get('search') || '';
    const status = url.searchParams.get('status') || 'all';

    let filtered = [...mockItems];

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.title.toLowerCase().includes(searchLower) ||
          item.description.toLowerCase().includes(searchLower)
      );
    }

    if (status !== 'all') {
      filtered = filtered.filter((item) => item.status === status);
    }

    filtered.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const total = filtered.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const data = filtered.slice(startIndex, endIndex);

    return HttpResponse.json({
      data,
      total,
      page,
      limit,
    });
  }),

  http.get('*/api/items/:id', ({ request, params }) => {
    const authHeader = request.headers.get('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const item = mockItems.find((i) => i.id === id);

    if (!item) {
      return HttpResponse.json({ message: 'Item not found' }, { status: 404 });
    }

    return HttpResponse.json(item);
  }),

  http.patch('*/api/items/:id', async ({ request, params }) => {
    const authHeader = request.headers.get('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const updates = (await request.json()) as Partial<Item>;

    const itemIndex = mockItems.findIndex((i) => i.id === id);

    if (itemIndex === -1) {
      return HttpResponse.json({ message: 'Item not found' }, { status: 404 });
    }

    const updatedItem = {
      ...mockItems[itemIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    mockItems[itemIndex] = updatedItem;

    return HttpResponse.json(updatedItem);
  }),
];
