
import { api } from '@/utils/api';

export const POST = async (request: Request) => {
  try {
    const body = await request.json();

    const response = await api.post('/contact', body);

    return Response.json(response.data, {
      status: response.status,
    });
  } catch (error: any) {
    const status = error?.response?.status ?? 500;
    const message =
      error?.response?.data?.message ??
      'Unable to submit your enquiry. Please try again later.';

    return Response.json(
      { message },
      { status },
    );
  }
};
