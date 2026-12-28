/* ==========================================================================
   Naturally Me — Handcrafted Wellness Teas & Botanical Care
   Storefront Data, Wellness Intent Discovery, Cart & Checkout Logic
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '27842576356';
  const CONTACT_EMAIL = 'naturallyme2102@gmail.com';
  const STORAGE_KEY = 'naturally_me_cart_v1';
  const FREE_SHIPPING_THRESHOLD = 500; // EDIT ME: Free delivery threshold in ZAR
  const STANDARD_DELIVERY_FEE = 65;    // EDIT ME: Standard SA courier/Paxi fee in ZAR (R0 when subtotal >= R500)
  const EFT_DETAILS = {
    bank: '[Bank Name]',
    accountName: 'Naturally Me',
    accountNumber: '[Account Number]',
    branchCode: '[Branch Code]'
  };

  /* ------------------------------------------------------------------------
     Wellness Intent Filter Definitions
     ------------------------------------------------------------------------ */
  const INTENT_FILTERS = [
    { id: 'all', label: 'All Blends' },
    { id: 'sleep', label: 'Rest & Sleep' },
    { id: 'focus', label: 'Focus & Clarity' },
    { id: 'digestive', label: 'Digestive' },
    { id: 'immunity', label: 'Immunity' },
    { id: 'beauty', label: 'Beauty & Glow' },
    { id: 'balance', label: 'Balance & Women' },
    { id: 'seasonal', label: 'Seasonal & Mint' }
  ];

  /* ------------------------------------------------------------------------
     Product Catalog
     EDIT ME: tea prices come from Updated_Pricelist_2026_V2.
     Format: packs(10-pack, 20-pack, 30-pack)
     ------------------------------------------------------------------------ */
  function packs(p10, p20, p30) {
    return { 10: p10, 20: p20, 30: p30 };
  }

  const PRODUCTS = [
    {
      id: 'rest',
      label: 'The Rest Collection',
      tagline: 'Five ways to wind down, from gentle to deepest rest',
      theme: 'c-plum',
      items: [
        {
          id: 'golden-slumber',
          name: 'Golden Slumber',
          desc: 'A warm, spiced evening blend to help you unwind, rest deeply and settle your tummy.',
          ing: 'Chamomile flowers, Lemon balm, Lavender, Valerian root, Cinnamon, Cardamom',
          steep: { time: '6–8 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['sleep', 'digestive'],
          liquorColor: '#C16E32',
          liquorNote: 'Warm Amber',
          badge: 'Evening Favourite',
          liquorColor: '#8E354A',
          liquorNote: 'Ruby Amber',
          packs: packs(80, 150, 215)
        },
        {
          id: 'amber-dusk',
          name: 'Amber Dusk',
          desc: 'A gentle valerian-free evening blend with warming spice to ease you into the night.',
          ing: 'Chamomile flowers, Lemon balm, Lavender, Cinnamon, Cardamom',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['sleep'],
          liquorColor: '#D9B44A',
          liquorNote: 'Golden Honey',
          packs: packs(75, 145, 205)
        },
        {
          id: 'twilight-calm',
          name: 'Twilight Calm',
          desc: 'A soothing blend for gentle relaxation, emotional calm for daytime and bedtime support.',
          ing: 'Chamomile flowers, Lemon balm, Lavender',
          steep: { time: '5–7 min', temp: '90°C', note: 'Caffeine-Free' },
          intents: ['sleep', 'balance'],
          liquorColor: '#6D5B7B',
          liquorNote: 'Dusty Plum',
          packs: packs(65, 125, 175)
        },
        {
          id: 'velvet-serenity',
          name: 'Velvet Serenity',
          desc: 'Deep relaxation that helps you unwind, with gentle sleep support.',
          ing: 'Chamomile flowers, Lemon balm, Passionflower',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['sleep'],
          liquorColor: '#E6C56F',
          liquorNote: 'Pale Gold',
          packs: packs(65, 125, 175)
        },
        {
          id: 'midnight-hush',
          name: 'Midnight Hush',
          desc: 'A deeper night-time blend to support restful sleep and a calm nervous system.',
          ing: 'Chamomile flowers, Lemon balm, Lavender, Valerian root',
          steep: { time: '6–8 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['sleep'],
          liquorColor: '#6D5B7B',
          liquorNote: 'Muted Lavender',
          packs: packs(70, 135, 190)
        }
      ]
    },
    {
      id: 'clarity',
      label: 'The Clarity Edit',
      tagline: 'Two ways to think clearer, without the caffeine crash',
      theme: 'c-navy',
      items: [
        {
          id: 'awaken-flow',
          name: 'Awaken Flow',
          desc: 'Supports mental flow, circulation and calm, clear focus.',
          ing: 'Ginkgo leaves, Gotu kola, Lemon balm',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['focus'],
          liquorColor: '#5E7A5B',
          liquorNote: 'Soft Sage',
          packs: packs(75, 145, 205)
        },
        {
          id: 'sharp-mind',
          name: 'Sharp Mind',
          desc: 'Supports mental clarity, energy and alertness — gently energising and caffeine-free.',
          ing: 'Moringa, Lemon balm, Rosemary, Ginger',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['focus'],
          liquorColor: '#4A6B4F',
          liquorNote: 'Botanical Sage',
          packs: packs(80, 150, 215)
        }
      ]
    },
    {
      id: 'wellness',
      label: 'The Wellness Apothecary',
      tagline: "Five everyday remedies for the body's daily needs",
      theme: 'c-green',
      items: [
        {
          id: 'vital-guard',
          name: 'Vital Guard',
          desc: 'A warming blend to support immunity, vitality and resilience — caffeine-free.',
          ing: 'Moringa, Tulsi / holy basil, Ginger, Cinnamon',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['immunity'],
          liquorColor: '#C16E32',
          liquorNote: 'Spiced Copper',
          badge: 'Bestseller',
          packs: packs(80, 150, 215)
        },
        {
          id: 'renewal-root',
          name: 'Renewal Root',
          desc: "A gentle detox blend that supports the body's natural cleansing and organ health.",
          ing: 'Stinging nettle, Dandelion root, Milk thistle, Marshmallow root',
          steep: { time: '6–8 min', temp: '100°C', note: 'Herbal Blend' },
          intents: ['digestive', 'balance'],
          liquorColor: '#4A6B4F',
          liquorNote: 'Emerald Leaf',
          packs: packs(75, 145, 205)
        },
        {
          id: 'rose-grounding',
          name: 'Rose Grounding',
          desc: 'Comfort and emotional grounding for stressful or tender times.',
          ing: 'Lemon balm, Chamomile flowers, Rose petals, Lavender',
          steep: { time: '5–7 min', temp: '90°C', note: 'Caffeine-Free' },
          intents: ['sleep', 'balance'],
          liquorColor: '#B24C63',
          liquorNote: 'Muted Blush',
          packs: packs(70, 135, 190)
        },
        {
          id: 'digestive-ease',
          name: 'Digestive Ease',
          desc: 'Eases bloating and supports comfortable, light digestion.',
          ing: 'Fennel seeds, Peppermint, Lemon balm, Ginger',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['digestive'],
          liquorColor: '#E6C56F',
          liquorNote: 'Pale Honey',
          packs: packs(70, 135, 190)
        },
        {
          id: 'mobility-elixir',
          name: 'Mobility Elixir',
          desc: 'Supports joint comfort and easy movement — warming and caffeine-free.',
          ing: "Rooibos, Devil's claw, Turmeric, Ginger",
          steep: { time: '6–8 min', temp: '100°C', note: 'Caffeine-Free' },
          intents: ['immunity', 'balance'],
          liquorColor: '#9E4A24',
          liquorNote: 'Deep Copper',
          packs: packs(75, 145, 205)
        }
      ]
    },
    {
      id: 'radiance',
      label: 'The Radiance Ritual',
      tagline: 'Two ways to nourish beauty from the inside out',
      theme: 'c-wine',
      items: [
        {
          id: 'rosehip-radiance',
          name: 'Rosehip Radiance',
          desc: 'Supports healthy skin, hair and nails for a natural, vibrant glow.',
          ing: 'Rosehip, Hibiscus, Lemon balm',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['beauty', 'immunity'],
          liquorColor: '#8E354A',
          liquorNote: 'Deep Ruby',
          packs: packs(75, 145, 205)
        },
        {
          id: 'lustre-infusion',
          name: 'Lustre Infusion',
          desc: 'A mineral-rich blend to support hair and nail strength and skin vitality.',
          ing: 'Moringa, Stinging nettle, Horsetail, Rosehip',
          steep: { time: '5–7 min', temp: '95°C', note: 'Herbal Blend' },
          intents: ['beauty'],
          liquorColor: '#B24C63',
          liquorNote: 'Soft Rosehip',
          packs: packs(70, 135, 190)
        }
      ]
    },
    {
      id: 'balance',
      label: 'The Balance Collection',
      tagline: 'One gentle ritual for daily balance',
      theme: 'c-slate',
      items: [
        {
          id: 'daily-harmony',
          name: 'Daily Harmony',
          desc: 'A light, balanced daily tea to support digestion, metabolism and gentle cleansing.',
          ing: 'Green rooibos, Fennel seeds, Ginger, Lemon balm',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['digestive', 'balance'],
          liquorColor: '#D9B44A',
          liquorNote: 'Golden Amber',
          badge: 'Bestseller',
          packs: packs(70, 135, 190)
        }
      ]
    },
    {
      id: 'new-range',
      label: 'The New Range',
      tagline: 'Nine new blends to discover',
      theme: 'c-teal',
      items: [
        {
          id: 'breathe',
          name: 'Breathe',
          desc: 'A soothing, warming blend traditionally used to support easy breathing.',
          ing: 'Mullein leaf, Peppermint, Thyme, Marshmallow leaves, Ginger',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['immunity', 'seasonal'],
          liquorColor: '#5E7A5B',
          liquorNote: 'Herbal Sage',
          packs: packs(75, 145, 205)
        },
        {
          id: 'clear-season',
          name: 'Clear Season',
          desc: 'A fresh herbal blend for seasonal wellbeing, with soothing elderflower and calendula.',
          ing: 'Stinging nettle, Chamomile flowers, Peppermint, Lemon balm, Calendula, Elderflower',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['immunity', 'seasonal'],
          liquorColor: '#E6C56F',
          liquorNote: 'Pale Gold',
          packs: packs(75, 145, 205)
        },
        {
          id: 'monthly-comfort',
          name: 'Monthly Comfort',
          desc: 'A warming, soothing blend for comfort during your monthly cycle.',
          ing: 'Peppermint, Ginger, Chamomile flowers, Fennel seeds, Cinnamon',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['balance', 'digestive'],
          liquorColor: '#C16E32',
          liquorNote: 'Warm Amber',
          packs: packs(70, 135, 190)
        },
        {
          id: 'golden-chai',
          name: 'Golden Chai',
          desc: 'A warming spiced rooibos chai — comforting and naturally caffeine-free.',
          ing: 'Rooibos, Cinnamon, Ginger, Cardamom, Cloves, Aniseed',
          steep: { time: '6–8 min', temp: '100°C', note: 'Caffeine-Free' },
          intents: ['seasonal', 'digestive'],
          liquorColor: '#9E4A24',
          liquorNote: 'Spiced Copper',
          badge: 'Customer Favourite',
          packs: packs(75, 145, 205)
        },
        {
          id: 'ruby-glow',
          name: 'Ruby Glow',
          desc: 'A bright ruby-red rooibos and hibiscus blend with rosehip and rose — caffeine-free.',
          ing: 'Rooibos, Hibiscus, Rosehip, Rose petals',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['beauty', 'immunity'],
          liquorColor: '#8E354A',
          liquorNote: 'Deep Ruby',
          packs: packs(70, 135, 190)
        },
        {
          id: 'fresh-mint',
          name: 'Fresh Mint',
          desc: 'Cool, crisp and refreshing peppermint and spearmint.',
          ing: 'Peppermint, Spearmint',
          steep: { time: '4–6 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['seasonal', 'digestive'],
          liquorColor: '#5E7A5B',
          liquorNote: 'Garden Mint',
          packs: packs(65, 125, 175)
        },
        {
          id: 'women-s-harmony',
          name: "Women's Harmony",
          desc: "A gentle blend for women's wellbeing, with red clover, shatavari and rose.",
          ing: 'Red clover, Shatavari, Rose petals, Fennel seeds',
          steep: { time: '5–7 min', temp: '95°C', note: 'Herbal Blend' },
          intents: ['balance'],
          liquorColor: '#B24C63',
          liquorNote: 'Soft Blush',
          packs: packs(75, 145, 205)
        },
        {
          id: 'satiety',
          name: 'Satiety',
          desc: 'A spiced herbal blend traditionally used to help you feel satisfied between meals.',
          ing: 'Fennel seeds, Fenugreek seeds, Green rooibos, Ginger, Peppermint, Cinnamon',
          steep: { time: '6–8 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['digestive', 'balance'],
          liquorColor: '#C16E32',
          liquorNote: 'Warm Copper',
          packs: packs(75, 145, 205)
        },
        {
          id: 'balance',
          name: 'Balance',
          desc: 'A warming, ruby-red blend to support everyday balance and wellbeing.',
          ing: 'Rooibos, Hibiscus, Lemon balm, Cinnamon, Ginger',
          steep: { time: '5–7 min', temp: '95°C', note: 'Caffeine-Free' },
          intents: ['balance', 'immunity'],
          packs: packs(70, 135, 190)
        }
      ]
    }
  ];

  /* Hair Care — set price: null to display "Price coming soon" + WhatsApp Enquire button */
  const HAIR_PRODUCTS = {
    id: 'hair',
    label: 'The Root Revival Ritual',
    tagline: 'Nourish and strengthen from root to tip',
    theme: 'c-chestnut',
    items: [
      {
        id: 'root-revival-serum',
        name: 'Root Revival Hair Serum',
        size: '100ml',
        desc: 'A nourishing hair & scalp serum to nourish, strengthen and revive your roots.',
        price: 150
      },
      {
        id: 'root-revival-spritz',
        name: 'Root Revival Hair Spritz',
        size: '100ml',
        desc: 'A light, leave-in spritz for daily root and scalp care.',
        price: null
      }
    ]
  };

  /* Bath & Beauty — set a numeric price when ready to enable Add to cart */
  const SOAK_PRODUCTS = {
    id: 'soaks',
    label: 'Soak & Unwind',
    tagline: 'Slow down with a handcrafted herbal ritual',
    theme: 'c-clay',
    items: [
      {
        id: 'herbal-bath-soak',
        name: 'Herbal Bath Soak',
        desc: 'A relaxing herbal soak to turn bath time into a calming, restorative ritual.',
        price: null
      },
      {
        id: 'herbal-foot-soak',
        name: 'Herbal Foot Soak',
        desc: 'A soothing herbal soak for tired feet at the end of a long day.',
        price: null
      }
    ]
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  let cart = loadCart();
  let activeIntent = 'all';
  let searchQuery = '';
  let selectedPayment = null;
  let activeOrderRef = null;
  let toastTimer = null;
  const selectedPacks = {};

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const collectionsMount = document.getElementById('collectionsMount');
  const filterPillsEl = document.getElementById('filterPills');
  const searchInput = document.getElementById('blendSearch');
  const resultsCountEl = document.getElementById('resultsCount');
  const resetToolbarBtn = document.getElementById('resetToolbarBtn');
  const hairMount = document.getElementById('hairMount');
  const soakMount = document.getElementById('soakMount');
  const cartOpenBtn = document.getElementById('cartOpenBtn');
  const cartCountEl = document.getElementById('cartCount');
  const drawer = document.getElementById('drawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBody = document.getElementById('drawerBody');
  const shippingBar = document.getElementById('shippingBar');
  const shippingText = document.getElementById('shippingText');
  const shippingFill = document.getElementById('shippingFill');
  const subtotalVal = document.getElementById('subtotalVal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const cartWhatsAppBtn = document.getElementById('cartWhatsAppBtn');
  const overlay = document.getElementById('overlay');
  const modalWrap = document.getElementById('modalWrap');
  const modalContent = document.getElementById('modalContent');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  const toastViewCart = document.getElementById('toastViewCart');
  const openShippingModalBtn = document.getElementById('openShippingModal');
  const openPopiaModalBtn = document.getElementById('openPopiaModal');
  const yearEl = document.getElementById('year');

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* Ignore storage quota or privacy-mode errors */
    }
  }

  function findTeaProduct(id) {
    for (const col of PRODUCTS) {
      const found = col.items.find(it => it.id === id);
      if (found) return found;
    }
    return null;
  }

  function getPackSize(id) {
    return selectedPacks[id] || 10;
  }

  function formatCount(n, singular, plural) {
    return `${n} ${n === 1 ? singular : plural}`;
  }

  function getGridModifier(count) {
    if (count === 1) return 'product-grid--spotlight';
    if (count === 2) return 'product-grid--two';
    if (count === 4) return 'product-grid--four';
    return 'product-grid--three';
  }

  function renderTeaRows(items, colId) {
    const count = items.length;
    if (count === 1) {
      return `<div class="product-grid product-grid--spotlight">${renderTeaCard(items[0], true, colId)}</div>`;
    }
    if (count === 2) {
      return `<div class="product-grid product-grid--two">${items.map(it => renderTeaCard(it, false, colId)).join('')}</div>`;
    }
    if (count === 4) {
      return `<div class="product-grid product-grid--four">${items.map(it => renderTeaCard(it, false, colId)).join('')}</div>`;
    }
    if (count === 5) {
      return `
        <div class="product-grid product-grid--three">${items.slice(0, 3).map(it => renderTeaCard(it, false, colId)).join('')}</div>
        <div class="product-grid product-grid--two">${items.slice(3, 5).map(it => renderTeaCard(it, false, colId)).join('')}</div>
      `;
    }
    if (count === 7) {
      return `
        <div class="product-grid product-grid--three">${items.slice(0, 3).map(it => renderTeaCard(it, false, colId)).join('')}</div>
        <div class="product-grid product-grid--two">${items.slice(3, 5).map(it => renderTeaCard(it, false, colId)).join('')}</div>
        <div class="product-grid product-grid--two">${items.slice(5, 7).map(it => renderTeaCard(it, false, colId)).join('')}</div>
      `;
    }
    if (count === 8) {
      return `
        <div class="product-grid product-grid--three">${items.slice(0, 3).map(it => renderTeaCard(it, false, colId)).join('')}</div>
        <div class="product-grid product-grid--three">${items.slice(3, 6).map(it => renderTeaCard(it, false, colId)).join('')}</div>
        <div class="product-grid product-grid--two">${items.slice(6, 8).map(it => renderTeaCard(it, false, colId)).join('')}</div>
      `;
    }
    return `<div class="product-grid product-grid--three">${items.map(it => renderTeaCard(it, false, colId)).join('')}</div>`;
  }

  function showToast(message) {
    toastMsg.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  function updateBodyScrollLock() {
    const locked = drawer.classList.contains('open') || modalWrap.classList.contains('open');
    document.body.classList.toggle('no-scroll', locked);
  }

  function deliveryFee(subtotal = cartTotal()) {
    if (subtotal === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  }

  function grandTotal() {
    const sub = cartTotal();
    return sub + deliveryFee(sub);
  }

  function generateOrderRef() {
    return `NM-${Math.floor(1000 + Math.random() * 9000)}`;
  }

  function copyToClipboard(text, btn) {
    const done = () => {
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove('copied');
        }, 1600);
      }
      showToast('EFT details copied!');
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      cb();
    } catch {
      showToast('Could not copy automatically — please copy manually');
    }
    document.body.removeChild(ta);
  }

  function buildWhatsAppOrderUrl(opts = {}) {
    const sub = cartTotal();
    const fee = deliveryFee(sub);
    const total = sub + fee;
    const feeLabel = fee === 0 ? 'FREE' : `R${fee}`;
    const refLine = opts.orderRef ? `Order Reference: ${opts.orderRef}` : null;

    const lines = Object.values(cart).map(item => {
      const packText = item.packSize ? ` (${item.packSize}-pack)` : '';
      return `• ${item.qty} x ${item.baseName || item.name}${packText} — R${item.qty * item.price}`;
    });

    const parts = [
      'Hi Naturally Me, I would like to place an order:'
    ];
    if (refLine) parts.push('', refLine);
    if (opts.name) parts.push(`Name: ${opts.name}`);
    if (opts.contact) parts.push(`Contact: ${opts.contact}`);
    if (opts.address) parts.push(`Delivery area / address: ${opts.address}`);
    if (opts.method) parts.push(`Payment method: ${opts.method}`);

    parts.push(
      '',
      'Items:',
      ...lines,
      '',
      `Subtotal: R${sub}`,
      `Delivery: ${feeLabel}`,
      `Total: R${total}`
    );

    if (fee > 0) {
      parts.push(`(Add R${FREE_SHIPPING_THRESHOLD - sub} more for FREE delivery)`);
    }

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(parts.join('\n'))}`;
  }

  /* ------------------------------------------------------------------------
     Render Filter Pills & Tea Collections
     ------------------------------------------------------------------------ */
  function renderFilterPills() {
    filterPillsEl.innerHTML = INTENT_FILTERS.map(pill => `
      <button
        type="button"
        class="filter-pill${activeIntent === pill.id ? ' active' : ''}"
        data-intent="${escapeHtml(pill.id)}"
        aria-pressed="${activeIntent === pill.id}"
      >${escapeHtml(pill.label)}</button>
    `).join('');
  }

  const BOTANICAL_MOTIFS = {
    blossom: '<svg class="botanical-motif" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="58" cy="38" r="6"/><path d="M58 18c5 5 5 11 0 14-5-3-5-9 0-14Z"/><path d="M78 38c-5 5-11 5-14 0 3-5 9-5 14 0Z"/><path d="M58 58c-5-5-5-11 0-14 5 3 5 9 0 14Z"/><path d="M38 38c5-5 11-5 14 0-3 5-9 5-14 0Z"/><path d="M58 58c-4 12-10 22-18 30"/><path d="M51 74c-8-1-13-6-15-12 6 0 11 4 15 12Z"/></svg>',
    sprig: '<svg class="botanical-motif" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M76 16C62 34 48 56 32 86"/><path d="M64 31c-10-1-16 4-19 10 9 1 16-3 19-10Z"/><path d="M61 36c9 1 14 7 15 14-8-1-14-6-15-14Z"/><path d="M52 50c-10-1-16 4-19 11 9 1 16-4 19-11Z"/><path d="M49 56c10 1 15 7 16 14-8-1-14-6-16-14Z"/><path d="M40 70c-8-1-14 3-17 9 8 1 14-3 17-9Z"/></svg>',
    leaf: '<svg class="botanical-motif" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M78 18C52 18 32 38 32 68c26 0 46-20 46-50Z"/><path d="M78 18 28 74"/><path d="M56 39c-1 8 1 13 6 16"/><path d="M46 50c-1 7 1 12 5 15"/><path d="M55 39c-7 1-12-1-15-5"/></svg>',
    root: '<svg class="botanical-motif" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M64 14v24c0 14-8 22-8 34 0 6 2 10 5 14"/><path d="M64 38c10-2 16-9 18-16-8 1-15 6-18 16Z"/><path d="M64 36c-10-2-16-9-18-16 8 1 15 6 18 16Z"/><path d="M59 56c-10 4-16 12-20 22"/><path d="M61 62c9 5 14 12 16 22"/></svg>'
  };

  function getMotifForCollection(colId) {
    if (colId === 'rest' || colId === 'radiance') return BOTANICAL_MOTIFS.blossom;
    if (colId === 'clarity' || colId === 'new-range') return BOTANICAL_MOTIFS.sprig;
    if (colId === 'hair' || colId === 'soaks') return BOTANICAL_MOTIFS.root;
    return BOTANICAL_MOTIFS.leaf;
  }

  function renderLiquorSwatch(item) {
    if (!item.liquorColor || !item.liquorNote) return '';
    return `
      <div class="liquor-row" aria-label="In the cup: ${escapeHtml(item.liquorNote)}">
        <span class="liquor-swatch" style="--liquor-color: ${escapeHtml(item.liquorColor)};" aria-hidden="true"></span>
        <span class="liquor-label">In the cup &middot; <strong>${escapeHtml(item.liquorNote)}</strong></span>
      </div>
    `;
  }

  function renderSteepProfile(steep) {
    if (!steep) return '';
    return `
      <div class="steep-profile" aria-label="Steeping profile">
        <span class="steep-item">Steep ${escapeHtml(steep.time)}</span>
        <span class="steep-item">${escapeHtml(steep.temp)}</span>
        <span class="steep-item">${escapeHtml(steep.note)}</span>
      </div>
    `;
  }

  function renderTeaCard(item, isSpotlight, colId = 'wellness') {
    const packSize = getPackSize(item.id);
    const price = item.packs[packSize];
    const motif = getMotifForCollection(colId);
    const badgeHtml = item.badge
      ? `<span class="blend-badge">${escapeHtml(item.badge)}</span>`
      : '';

    const packControls = `
      <div class="product-footer">
        <div class="pack-row">
          <span class="pack-label">Pack size</span>
          <div class="pack-segmented" role="group" aria-label="Pack size for ${escapeHtml(item.name)}">
            ${[10, 20, 30].map(size => `
              <button
                type="button"
                class="pack-option${packSize === size ? ' active' : ''}"
                data-product-id="${escapeHtml(item.id)}"
                data-pack-size="${size}"
                aria-pressed="${packSize === size}"
              >${size}</button>
            `).join('')}
          </div>
        </div>
        <div class="product-meta">
          <span class="price" id="price-${escapeHtml(item.id)}">R${price}</span>
          <button
            type="button"
            class="add-btn"
            data-id="${escapeHtml(item.id)}"
            data-name="${escapeHtml(item.name)}"
          >Add to cart</button>
        </div>
      </div>
    `;

    if (isSpotlight) {
      return `
        <article class="product-card product-card--spotlight" data-product-card="${escapeHtml(item.id)}">
          <div class="spotlight-left">
            ${motif}
            <div class="card-eyebrow-row">
              ${renderLiquorSwatch(item)}
              ${badgeHtml || '<span class="spotlight-eyebrow">Featured Ritual</span>'}
            </div>
            <h4>${escapeHtml(item.name)}</h4>
            <p class="product-desc">${escapeHtml(item.desc)}</p>
            <div class="ingredients"><strong>Botanicals:</strong> ${escapeHtml(item.ing)}</div>
          </div>
          <div class="spotlight-right">
            <div>
              <div class="spotlight-steep-label">Steeping Profile</div>
              ${renderSteepProfile(item.steep)}
            </div>
            ${packControls}
          </div>
        </article>
      `;
    }

    return `
      <article class="product-card" data-product-card="${escapeHtml(item.id)}">
        ${motif}
        <div class="card-eyebrow-row">
          ${renderLiquorSwatch(item)}
          ${badgeHtml}
        </div>
        <div class="product-card-head">
          <h4>${escapeHtml(item.name)}</h4>
        </div>
        <p class="product-desc">${escapeHtml(item.desc)}</p>
        <div class="ingredients"><strong>Botanicals:</strong> ${escapeHtml(item.ing)}</div>
        ${renderSteepProfile(item.steep)}
        ${packControls}
      </article>
    `;
  }

  function renderTeaCollections() {
    const q = searchQuery.trim().toLowerCase();
    const filteredCollections = PRODUCTS
      .map(col => {
        const items = col.items.filter(it => {
          const matchesIntent = activeIntent === 'all' || (Array.isArray(it.intents) && it.intents.includes(activeIntent));
          const matchesSearch = !q ||
            it.name.toLowerCase().includes(q) ||
            it.desc.toLowerCase().includes(q) ||
            it.ing.toLowerCase().includes(q);
          return matchesIntent && matchesSearch;
        });
        return { ...col, items };
      })
      .filter(col => col.items.length > 0);

    const totalMatches = filteredCollections.reduce((sum, col) => sum + col.items.length, 0);
    const activeFilterObj = INTENT_FILTERS.find(f => f.id === activeIntent);
    const isFiltered = activeIntent !== 'all' || q.length > 0;

    if (resultsCountEl) {
      if (isFiltered) {
        const filterLabel = activeIntent !== 'all' && activeFilterObj ? ` for <strong>${escapeHtml(activeFilterObj.label)}</strong>` : '';
        resultsCountEl.innerHTML = `Showing <strong>${totalMatches}</strong> ${totalMatches === 1 ? 'blend' : 'blends'}${filterLabel}`;
      } else {
        resultsCountEl.innerHTML = `Showing all <strong>${totalMatches}</strong> handcrafted blends across <strong>${PRODUCTS.length}</strong> collections`;
      }
    }

    if (resetToolbarBtn) {
      resetToolbarBtn.hidden = !isFiltered;
    }

    if (filteredCollections.length === 0) {
      collectionsMount.innerHTML = `
        <div class="no-results">
          <h3>No matching blends found</h3>
          <p>Try clearing your search or choosing another wellness intent.</p>
          <button type="button" class="btn-ghost" id="resetFiltersBtn">Reset filters</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
      }
      return;
    }

    collectionsMount.innerHTML = filteredCollections.map(col => {
      const count = col.items.length;

      return `
        <div class="collection-block ${col.theme} reveal is-visible">
          <div class="collection-header">
            <div class="collection-title-group">
              <span class="collection-count">${formatCount(count, 'Blend', 'Blends')}</span>
              <h3>${escapeHtml(col.label)}</h3>
            </div>
            <span class="tagline">${escapeHtml(col.tagline)}</span>
          </div>
          <div class="collection-products">
            ${renderTeaRows(col.items, col.id)}
          </div>
        </div>
      `;
    }).join('');
  }

  function resetFilters() {
    activeIntent = 'all';
    searchQuery = '';
    searchInput.value = '';
    renderFilterPills();
    renderTeaCollections();
  }

  /* ------------------------------------------------------------------------
     Render Hair & Bath Collections
     ------------------------------------------------------------------------ */
  function renderSimpleCollection(mountEl, col) {
    const gridMod = getGridModifier(col.items.length);
    mountEl.innerHTML = `
      <div class="collection-block ${col.theme} reveal">
        <div class="collection-header">
          <div class="collection-title-group">
            <span class="collection-count">${formatCount(col.items.length, 'Product', 'Products')}</span>
            <h3>${escapeHtml(col.label)}</h3>
          </div>
          <span class="tagline">${escapeHtml(col.tagline)}</span>
        </div>
        <div class="collection-products">
          <div class="product-grid ${gridMod}">
            ${col.items.map(it => {
            const priced = typeof it.price === 'number';
            const enquireUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Naturally Me, I would like to enquire about the ${it.name}`)}`;
            return `
              <article class="product-card">
                ${getMotifForCollection(col.id)}
                <div class="product-card-head">
                  <h4>${escapeHtml(it.name)}</h4>
                  ${it.size ? `<span class="size-tag">${escapeHtml(it.size)}</span>` : ''}
                </div>
                <p class="product-desc">${escapeHtml(it.desc)}</p>
                <div class="product-footer">
                  <div class="product-meta">
                    <span class="price${priced ? '' : ' price--soon'}">${priced ? `R${it.price}` : 'Price coming soon'}</span>
                    ${priced
                      ? `<button type="button" class="add-btn" data-id="${escapeHtml(it.id)}" data-name="${escapeHtml(it.name)}" data-price="${it.price}">Add to cart</button>`
                      : `<a class="enquire-btn" href="${enquireUrl}" target="_blank" rel="noopener noreferrer">Enquire</a>`}
                  </div>
                </div>
              </article>
            `;
          }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Cart Logic
     ------------------------------------------------------------------------ */
  function cartTotal() {
    return Object.values(cart).reduce((sum, item) => sum + item.qty * item.price, 0);
  }

  function cartCount() {
    return Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
  }

  function addToCart(id, baseName, price, btn, packSize = null) {
    const displayName = packSize ? `${baseName} — pack of ${packSize}` : baseName;
    if (!cart[id]) {
      cart[id] = {
        name: displayName,
        baseName,
        packSize,
        price,
        qty: 0
      };
    }
    cart[id].qty += 1;
    saveCart();
    renderCart();

    cartCountEl.classList.remove('bump');
    void cartCountEl.offsetWidth;
    cartCountEl.classList.add('bump');
    setTimeout(() => cartCountEl.classList.remove('bump'), 220);

    if (btn) {
      btn.textContent = 'Added';
      btn.classList.add('added');
      clearTimeout(btn._resetTimer);
      btn._resetTimer = setTimeout(() => {
        btn.textContent = 'Add to cart';
        btn.classList.remove('added');
      }, 950);
    }

    showToast(`Added ${displayName} to cart`);
  }

  function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id].qty += delta;
    if (cart[id].qty <= 0) {
      delete cart[id];
    }
    saveCart();
    renderCart();
  }

  function removeItem(id) {
    if (!cart[id]) return;
    delete cart[id];
    saveCart();
    renderCart();
  }

  function updateShippingBar(total) {
    if (!shippingBar || !shippingText || !shippingFill) return;
    const progress = Math.min(100, (total / FREE_SHIPPING_THRESHOLD) * 100);
    shippingFill.style.width = `${progress}%`;

    if (total >= FREE_SHIPPING_THRESHOLD) {
      shippingBar.classList.add('unlocked');
      shippingText.innerHTML = `You&rsquo;ve unlocked <strong>free delivery</strong>!`;
    } else {
      shippingBar.classList.remove('unlocked');
      const remaining = FREE_SHIPPING_THRESHOLD - total;
      shippingText.innerHTML = `Add <strong>R${remaining}</strong> more for free delivery`;
    }
  }

  function renderCart() {
    const count = cartCount();
    const total = cartTotal();

    cartCountEl.textContent = count;
    subtotalVal.textContent = `R${total}`;
    checkoutBtn.disabled = count === 0;
    if (cartWhatsAppBtn) {
      cartWhatsAppBtn.disabled = count === 0;
    }

    updateShippingBar(total);

    if (count === 0) {
      drawerBody.innerHTML = `
        <div class="empty-cart">
          <p>Your cart is empty.<br>Browse the collections and add something you love.</p>
          <button type="button" class="btn-ghost" id="browseEmptyCartBtn">Explore blends</button>
        </div>
      `;
      const browseBtn = document.getElementById('browseEmptyCartBtn');
      if (browseBtn) {
        browseBtn.addEventListener('click', () => {
          closeDrawer();
          document.getElementById('tea').scrollIntoView({ behavior: 'smooth' });
        });
      }
      return;
    }

    drawerBody.innerHTML = Object.entries(cart).map(([id, item]) => {
      const displayTitle = item.baseName || item.name;
      const packBadge = item.packSize
        ? `<span class="pack-badge">${escapeHtml(item.packSize)}-pack</span>`
        : '';

      return `
        <div class="cart-line">
          <div class="cart-line-info">
            <h5>${escapeHtml(displayTitle)}</h5>
            <div class="cart-line-meta">
              ${packBadge}
              <span>R${item.price} each</span>
            </div>
            <div class="qty-row">
              <div class="qty-stepper">
                <button type="button" class="qty-btn" data-qty-id="${escapeHtml(id)}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" data-qty-id="${escapeHtml(id)}" data-delta="1" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-link" data-remove-id="${escapeHtml(id)}">Remove</button>
            </div>
          </div>
          <div class="line-price">R${item.qty * item.price}</div>
        </div>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Drawer & Modal Controls
     ------------------------------------------------------------------------ */
  function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    updateBodyScrollLock();
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    if (!modalWrap.classList.contains('open')) {
      overlay.classList.remove('open');
    }
    updateBodyScrollLock();
  }

  function openModal() {
    drawer.classList.remove('open');
    modalWrap.classList.add('open');
    overlay.classList.add('open');
    updateBodyScrollLock();
    renderCheckoutForm();
  }

  function closeModal() {
    modalWrap.classList.remove('open');
    overlay.classList.remove('open');
    updateBodyScrollLock();
  }

  /* ------------------------------------------------------------------------
     Checkout Flow
     ------------------------------------------------------------------------ */
  function openPolicyModal(type) {
    drawer.classList.remove('open');
    modalWrap.classList.add('open');
    overlay.classList.add('open');
    updateBodyScrollLock();

    if (type === 'shipping') {
      modalContent.innerHTML = `
        <div class="modal-head">
          <div>
            <span class="eyebrow">Store Policies</span>
            <h3>Shipping &amp; Returns</h3>
          </div>
          <button type="button" class="icon-close-btn" id="policyCloseBtn" aria-label="Close modal">&times;</button>
        </div>
        <div class="policy-body">
          <h4>Nationwide South African Delivery</h4>
          <ul>
            <li>Orders ship via courier or Paxi within <strong>2&ndash;4 working days</strong> nationwide across South Africa.</li>
            <li><strong>Free delivery</strong> automatically applies on all orders over <strong>R${FREE_SHIPPING_THRESHOLD}</strong>.</li>
            <li>Orders under R${FREE_SHIPPING_THRESHOLD} incur a flat-rate delivery fee of <strong>R${STANDARD_DELIVERY_FEE}</strong> (confirmed before dispatch).</li>
          </ul>

          <h4>Small-Batch Processing</h4>
          <p>Every Naturally Me tea blend and botanical care product is handcrafted in small batches. Orders are prepared and dispatched once EFT or online payment is confirmed.</p>

          <h4>Returns &amp; Food-Hygiene Policy</h4>
          <ul>
            <li>Because our teas are consumable food products, we can only accept returns on <strong>unopened, sealed packs</strong> within <strong>7 days</strong> of delivery.</li>
            <li>If your parcel arrives damaged in transit or contains an incorrect item, please message us on WhatsApp or email within 48 hours with a quick photo and we will replace it promptly.</li>
          </ul>

          <div class="policy-note">
            Need help with an order or delivery? Email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> or reach us on <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener noreferrer">WhatsApp</a>.
          </div>
        </div>
        <div class="policy-actions">
          <button type="button" class="btn-ghost" id="policyDoneBtn">Close</button>
        </div>
      `;
    } else {
      modalContent.innerHTML = `
        <div class="modal-head">
          <div>
            <span class="eyebrow">POPIA Compliance</span>
            <h3>Privacy Notice (POPIA)</h3>
          </div>
          <button type="button" class="icon-close-btn" id="policyCloseBtn" aria-label="Close modal">&times;</button>
        </div>
        <div class="policy-body">
          <h4>How We Handle Your Information</h4>
          <p>In line with South Africa&rsquo;s Protection of Personal Information Act (POPIA), Naturally Me collects only the contact and delivery details you choose to share &mdash; such as your name, email address or WhatsApp number, and delivery address.</p>

          <h4>Purpose of Collection</h4>
          <ul>
            <li>Your details are used strictly to prepare and fulfill your order, arrange courier or Paxi delivery, and send order updates.</li>
            <li>We never sell, rent, or share your personal information with third-party marketers.</li>
            <li>No card or banking details are stored on this website.</li>
          </ul>

          <h4>Your Rights &amp; Data Deletion</h4>
          <p>You may request access to, correction of, or deletion of your contact and delivery details at any time by emailing <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>

          <div class="policy-note">
            Your cart is saved locally in your own browser (<code>localStorage</code>) purely for your shopping convenience and never leaves your device until you choose to send an order.
          </div>
        </div>
        <div class="policy-actions">
          <button type="button" class="btn-ghost" id="policyDoneBtn">Close</button>
        </div>
      `;
    }

    document.getElementById('policyCloseBtn').addEventListener('click', closeModal);
    document.getElementById('policyDoneBtn').addEventListener('click', closeModal);
  }

  function renderCheckoutForm() {
    selectedPayment = null;
    if (!activeOrderRef) {
      activeOrderRef = generateOrderRef();
    }

    const sub = cartTotal();
    const fee = deliveryFee(sub);
    const total = sub + fee;
    const feeText = fee === 0 ? '<span class="free-tag">FREE</span>' : `R${fee}`;

    const itemRows = Object.values(cart).map(item => {
      const packLabel = item.packSize ? ` &middot; ${item.packSize}-pack` : '';
      return `
        <li>
          <span>${item.qty} &times; ${escapeHtml(item.baseName || item.name)}<span class="item-sub">${packLabel}</span></span>
          <strong class="tabular">R${item.qty * item.price}</strong>
        </li>
      `;
    }).join('');

    modalContent.innerHTML = `
      <div class="modal-head">
        <div>
          <span class="eyebrow">Checkout</span>
          <h3>Complete your order</h3>
        </div>
        <button type="button" class="icon-close-btn" id="modalCloseBtn" aria-label="Close checkout">&times;</button>
      </div>

      <div class="checkout-summary-box" aria-label="Order summary">
        <div class="checkout-summary-head">
          <span>Order Summary</span>
          <span class="checkout-ref-pill">Ref: ${escapeHtml(activeOrderRef)}</span>
        </div>
        <ul class="checkout-item-list">${itemRows}</ul>
        <div class="checkout-totals">
          <div class="checkout-totals-row">
            <span>Subtotal</span>
            <span>R${sub}</span>
          </div>
          <div class="checkout-totals-row">
            <span>Delivery (2&ndash;4 working days)</span>
            <span>${feeText}</span>
          </div>
          <div class="checkout-totals-row checkout-totals-row--grand">
            <span>Total</span>
            <span>R${total}</span>
          </div>
        </div>
      </div>

      <form id="checkoutForm" novalidate>
        <div class="field-group">
          <label for="custName">Full name</label>
          <input type="text" id="custName" name="custName" placeholder="Your name" autocomplete="name" />
          <div class="field-error" id="err-name">Please enter your full name.</div>
        </div>

        <div class="field-group">
          <label for="custContact">Email or WhatsApp number</label>
          <input type="text" id="custContact" name="custContact" placeholder="name@example.com or 082 000 0000" autocomplete="email" />
          <div class="field-error" id="err-contact">Please enter an email address or phone number.</div>
        </div>

        <div class="field-group">
          <label for="custAddress">Delivery address</label>
          <textarea id="custAddress" name="custAddress" rows="2" placeholder="Street, suburb, city, postal code" autocomplete="street-address"></textarea>
          <div class="field-error" id="err-address">Please enter a delivery address.</div>
        </div>

        <div class="field-group">
          <label>Payment method</label>
          <div class="pay-options">
            <button type="button" class="pay-option" id="opt-eft" data-payment="eft" aria-pressed="false">
              <strong>EFT</strong>
              Direct bank transfer
            </button>
            <button type="button" class="pay-option" id="opt-online" data-payment="online" aria-pressed="false">
              <strong>Pay online</strong>
              Card / instant EFT
            </button>
          </div>
          <div class="field-error" id="err-payment">Please choose a payment method.</div>

          <div class="pay-detail" id="detail-eft">
            <div class="eft-header-row">
              <span class="eft-header-title">EFT Banking Details</span>
              <button type="button" class="copy-eft-btn" id="copyEftBtn">Copy EFT Details</button>
            </div>
            <dl>
              <dt>Bank</dt><dd>${escapeHtml(EFT_DETAILS.bank)}</dd>
              <dt>Account name</dt><dd>${escapeHtml(EFT_DETAILS.accountName)}</dd>
              <dt>Account number</dt><dd>${escapeHtml(EFT_DETAILS.accountNumber)}</dd>
              <dt>Branch code</dt><dd>${escapeHtml(EFT_DETAILS.branchCode)}</dd>
              <dt>Order Reference</dt><dd>${escapeHtml(activeOrderRef)}</dd>
            </dl>
            <p class="eft-steps">1. Use your Order Reference when making EFT payment. 2. Send proof of payment via WhatsApp below to confirm dispatch.</p>
          </div>

          <div class="pay-detail" id="detail-online">
            <p>You'll be sent to a secure payment page to pay by card or instant EFT. <em>(Connect your PayFast or Yoco link here once your account is set up.)</em></p>
          </div>
        </div>

        <div class="modal-actions--stacked">
          <button type="submit" class="checkout-btn">Place order</button>
          <button type="button" class="whatsapp-btn" id="modalWhatsAppBtn">Order via WhatsApp</button>
          <div class="modal-actions-row">
            <button type="button" class="btn-ghost" id="backToCartBtn">Back to cart</button>
          </div>
        </div>
      </form>
    `;

    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    document.getElementById('backToCartBtn').addEventListener('click', () => {
      closeModal();
      openDrawer();
    });

    const copyBtn = document.getElementById('copyEftBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const text = [
          `Bank: ${EFT_DETAILS.bank}`,
          `Account Name: ${EFT_DETAILS.accountName}`,
          `Account Number: ${EFT_DETAILS.accountNumber}`,
          `Branch Code: ${EFT_DETAILS.branchCode}`,
          `Order Reference: ${activeOrderRef}`,
          `Amount: R${total}`
        ].join('\n');
        copyToClipboard(text, copyBtn);
      });
    }

    const modalWaBtn = document.getElementById('modalWhatsAppBtn');
    if (modalWaBtn) {
      modalWaBtn.addEventListener('click', () => {
        const name = document.getElementById('custName').value.trim();
        const contact = document.getElementById('custContact').value.trim();
        const address = document.getElementById('custAddress').value.trim();
        const method = selectedPayment === 'eft'
          ? 'EFT (bank transfer)'
          : selectedPayment === 'online'
            ? 'Online payment'
            : null;
        const url = buildWhatsAppOrderUrl({
          orderRef: activeOrderRef,
          name,
          contact,
          address,
          method
        });
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    }

    modalContent.querySelectorAll('.pay-option').forEach(btn => {
      btn.addEventListener('click', () => selectPayment(btn.dataset.payment));
    });

    ['custName', 'custContact', 'custAddress'].forEach(fieldId => {
      const el = document.getElementById(fieldId);
      el.addEventListener('input', () => {
        el.classList.remove('has-error');
        const errId = fieldId === 'custName' ? 'err-name' : fieldId === 'custContact' ? 'err-contact' : 'err-address';
        document.getElementById(errId).classList.remove('visible');
      });
    });

    document.getElementById('checkoutForm').addEventListener('submit', submitOrder);
  }

  function selectPayment(method) {
    selectedPayment = method;
    const eftBtn = document.getElementById('opt-eft');
    const onlineBtn = document.getElementById('opt-online');

    eftBtn.classList.toggle('selected', method === 'eft');
    onlineBtn.classList.toggle('selected', method === 'online');
    eftBtn.setAttribute('aria-pressed', String(method === 'eft'));
    onlineBtn.setAttribute('aria-pressed', String(method === 'online'));

    document.getElementById('detail-eft').classList.toggle('show', method === 'eft');
    document.getElementById('detail-online').classList.toggle('show', method === 'online');
    document.getElementById('err-payment').classList.remove('visible');
  }

  function submitOrder(e) {
    e.preventDefault();

    const nameEl = document.getElementById('custName');
    const contactEl = document.getElementById('custContact');
    const addressEl = document.getElementById('custAddress');

    const name = nameEl.value.trim();
    const contact = contactEl.value.trim();
    const address = addressEl.value.trim();

    nameEl.classList.toggle('has-error', !name);
    contactEl.classList.toggle('has-error', !contact);
    addressEl.classList.toggle('has-error', !address);

    document.getElementById('err-name').classList.toggle('visible', !name);
    document.getElementById('err-contact').classList.toggle('visible', !contact);
    document.getElementById('err-address').classList.toggle('visible', !address);
    document.getElementById('err-payment').classList.toggle('visible', !selectedPayment);

    if (!name || !contact || !address || !selectedPayment) {
      return;
    }

    const orderNo = activeOrderRef || generateOrderRef();
    const sub = cartTotal();
    const fee = deliveryFee(sub);
    const total = sub + fee;
    const feeLabel = fee === 0 ? 'FREE' : `R${fee}`;
    const method = selectedPayment === 'eft' ? 'EFT (bank transfer)' : 'Online payment';

    const lines = Object.values(cart)
      .map(item => {
        const packText = item.packSize ? ` (${item.packSize}-pack)` : '';
        return `${item.qty} x ${item.baseName || item.name}${packText} — R${item.qty * item.price}`;
      })
      .join('\n');

    const message = [
      `New order ${orderNo}`,
      '',
      `Name: ${name}`,
      `Contact: ${contact}`,
      `Delivery address: ${address}`,
      `Payment method: ${method}`,
      '',
      'Items:',
      lines,
      '',
      `Subtotal: R${sub}`,
      `Delivery: ${feeLabel}`,
      `Total: R${total}`
    ].join('\n');

    const encodedMessage = encodeURIComponent(message);
    const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Order ${orderNo}`)}&body=${encodedMessage}`;
    const whatsappLink = buildWhatsAppOrderUrl({ orderRef: orderNo, name, contact, address, method });

    modalContent.innerHTML = `
      <div class="order-success">
        <div class="success-badge" aria-hidden="true">&#10003;</div>
        <h3>Order ready to send</h3>
        <p>
          Order <strong class="tabular">${escapeHtml(orderNo)}</strong> &mdash;
          <strong class="tabular">R${total}</strong> (${fee === 0 ? 'free delivery' : `incl. R${fee} delivery`}) via ${escapeHtml(method)}.
          Send it to us via WhatsApp or email to confirm dispatch.
        </p>
        <div class="modal-actions">
          <a class="whatsapp-btn" href="${whatsappLink}" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>
          <a class="checkout-btn" href="${mailtoLink}">Send via email</a>
        </div>
        <button type="button" class="btn-ghost order-success-done" id="finishOrderBtn">Done</button>
      </div>
    `;

    document.getElementById('finishOrderBtn').addEventListener('click', finishOrder);
  }

  function finishOrder() {
    cart = {};
    activeOrderRef = null;
    saveCart();
    renderCart();
    closeModal();
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal & Header State
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

      const sections = document.querySelectorAll('section[id]');
      const navLinks = navMenu.querySelectorAll('a[href^="#"]');
      const navObserver = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px' }
      );
      sections.forEach(sec => navObserver.observe(sec));
    } else {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
    }
  }

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Wellness intent filter pills
    filterPillsEl.addEventListener('click', e => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      activeIntent = pill.dataset.intent;
      renderFilterPills();
      renderTeaCollections();
    });

    // Toolbar reset button
    if (resetToolbarBtn) {
      resetToolbarBtn.addEventListener('click', resetFilters);
    }

    // Live search
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value;
      renderTeaCollections();
    });

    // Tea collections: pack-size segmented selector & add-to-cart
    collectionsMount.addEventListener('click', e => {
      const packBtn = e.target.closest('.pack-option');
      if (packBtn) {
        const id = packBtn.dataset.productId;
        const size = Number(packBtn.dataset.packSize);
        const product = findTeaProduct(id);
        if (!product) return;

        selectedPacks[id] = size;
        const group = packBtn.closest('.pack-segmented');
        group.querySelectorAll('.pack-option').forEach(btn => {
          const isActive = btn === packBtn;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-pressed', String(isActive));
        });
        const priceEl = document.getElementById(`price-${id}`);
        if (priceEl) {
          priceEl.textContent = `R${product.packs[size]}`;
        }
        return;
      }

      const addBtn = e.target.closest('.add-btn');
      if (addBtn) {
        const id = addBtn.dataset.id;
        const name = addBtn.dataset.name;
        const product = findTeaProduct(id);
        if (!product) return;
        const packSize = getPackSize(id);
        const price = product.packs[packSize];
        addToCart(`${id}-${packSize}`, name, price, addBtn, packSize);
      }
    });

    // Hair & Bath collections: add-to-cart
    [hairMount, soakMount].forEach(mountEl => {
      mountEl.addEventListener('click', e => {
        const addBtn = e.target.closest('.add-btn');
        if (!addBtn || !addBtn.dataset.price) return;
        addToCart(addBtn.dataset.id, addBtn.dataset.name, Number(addBtn.dataset.price), addBtn, null);
      });
    });

    // Cart drawer delegation
    drawerBody.addEventListener('click', e => {
      const qtyBtn = e.target.closest('.qty-btn');
      if (qtyBtn) {
        changeQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
        return;
      }
      const removeBtn = e.target.closest('.remove-link');
      if (removeBtn) {
        removeItem(removeBtn.dataset.removeId);
      }
    });

    // Direct WhatsApp order button in cart drawer
    if (cartWhatsAppBtn) {
      cartWhatsAppBtn.addEventListener('click', () => {
        if (cartCount() === 0) return;
        window.open(buildWhatsAppOrderUrl(), '_blank', 'noopener,noreferrer');
      });
    }

    // Open / Close controls
    cartOpenBtn.addEventListener('click', openDrawer);
    drawerClose.addEventListener('click', closeDrawer);
    checkoutBtn.addEventListener('click', () => {
      if (cartCount() > 0) openModal();
    });
    overlay.addEventListener('click', () => {
      closeDrawer();
      closeModal();
    });
    toastViewCart.addEventListener('click', () => {
      toast.classList.remove('show');
      openDrawer();
    });

    // Keyboard escape handling
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (modalWrap.classList.contains('open')) {
        closeModal();
      } else if (drawer.classList.contains('open')) {
        closeDrawer();
      } else if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Mobile navigation toggle
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Footer policy modals (Shipping & Returns / POPIA)
    if (openShippingModalBtn) {
      openShippingModalBtn.addEventListener('click', () => openPolicyModal('shipping'));
    }
    if (openPopiaModalBtn) {
      openPopiaModalBtn.addEventListener('click', () => openPolicyModal('popia'));
    }

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  function init() {
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
    renderFilterPills();
    renderTeaCollections();
    renderSimpleCollection(hairMount, HAIR_PRODUCTS);
    renderSimpleCollection(soakMount, SOAK_PRODUCTS);
    renderCart();
    bindEvents();
    initScrollEffects();
  }

  init();
})();