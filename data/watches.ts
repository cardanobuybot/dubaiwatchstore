export type Watch = {
  id: 'w1' | 'w2' | 'w3';
  image: string;
  priceAED?: number;
  /** PayPal invoice for this piece — the only way to buy it on the site. */
  paypal: string;
};

export const watches: Watch[] = [
  {
    id: 'w1', // Black
    image: '/watch-black.png',
    paypal: 'https://www.paypal.com/invoice/p/#L66ZYZRYXRGEB7BD',
  },
  {
    id: 'w2', // Steel
    image: '/watch-silver.png',
    paypal: 'https://www.paypal.com/invoice/p/#6TC3SVYC3QXS4RBB',
  },
  {
    id: 'w3', // Gold
    image: '/watch-rose.png',
    paypal: 'https://www.paypal.com/invoice/p/#2DWFAJZA9FD4Z7GW',
  },
];
