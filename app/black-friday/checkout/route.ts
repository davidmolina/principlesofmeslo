import { getOfferStatus } from '../offer';

export const dynamic = 'force-dynamic';

const stripeCheckoutUrl = 'https://buy.stripe.com/7sY3cw7LH6tg6gQevX7ss04';

export function GET() {
  return new Response(null, {
    status: 307,
    headers: {
      Location: getOfferStatus() === 'open' ? stripeCheckoutUrl : '/black-friday',
      'Cache-Control': 'no-store',
    },
  });
}
