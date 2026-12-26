export type Watch = {
  id: 'w1' | 'w2' | 'w3';
  slug: string;
  movement: string;
  image: string;
  /** PayPal invoice for this piece — the only way to buy it on the site. */
  paypal: string;
};

export const watches: Watch[] = [
  {
    id: 'w1', // Black
    slug: 'palm-black',
    movement: 'NH72A',
    image: '/watch-black.png',
    paypal: 'https://www.paypal.com/invoice/p/#L66ZYZRYXRGEB7BD',
  },
  {
    id: 'w2', // Steel
    slug: 'palm-steel',
    movement: 'NH70A',
    image: '/watch-silver.png',
    paypal: 'https://www.paypal.com/invoice/p/#6TC3SVYC3QXS4RBB',
  },
  {
    id: 'w3', // Gold
    slug: 'palm-gold',
    movement: 'NH71A',
    image: '/watch-rose.png',
    paypal: 'https://www.paypal.com/invoice/p/#2DWFAJZA9FD4Z7GW',
  },
];
