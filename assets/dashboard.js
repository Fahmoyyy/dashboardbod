const stats = [
  {
    label: 'Total Revenue',
    value: 'Rp 15.3 M',
    change: '+12.8%',
    tone: 'indigo',
    icon: 'revenue'
  },
  {
    label: 'Active Projects',
    value: '28',
    change: '+4 project',
    tone: 'cyan',
    icon: 'projects'
  },
  {
    label: 'Market Reach',
    value: '34 Kota',
    change: '+6 kota',
    tone: 'emerald',
    icon: 'market'
  },
  {
    label: 'Customer Retention',
    value: '91.4%',
    change: '+3.1%',
    tone: 'amber',
    icon: 'retention'
  }
];

const executiveSignals = [
  { label: 'Cashflow Health', value: 'Strong', note: 'Collection rate 94.1%', tone: 'emerald' },
  { label: 'Operational Risk', value: 'Medium', note: '2 vendor perlu eskalasi', tone: 'amber' },
  { label: 'Growth Pipeline', value: 'Rp 8.2 M', note: '15 opportunity aktif', tone: 'indigo' }
];

const products = [
  {
    name: 'Smart Kiosk Pro',
    sku: 'SKU-KSK-410',
    category: 'Hardware',
    warehouse: 'Jakarta Hub',
    stock: 124,
    status: 'In Stock',
    updated: '15 Apr 2026',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=160&q=80'
  },
  {
    name: 'POS Terminal X2',
    sku: 'SKU-POS-202',
    category: 'Retail Device',
    warehouse: 'Bandung Hub',
    stock: 18,
    status: 'Low Stock',
    updated: '14 Apr 2026',
    image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=160&q=80'
  },
  {
    name: 'Fleet Sensor Pack',
    sku: 'SKU-FLT-088',
    category: 'IoT',
    warehouse: 'Surabaya Hub',
    stock: 0,
    status: 'Out of Stock',
    updated: '13 Apr 2026',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=160&q=80'
  },
  {
    name: 'Analytics License',
    sku: 'SKU-SFT-730',
    category: 'Software',
    warehouse: 'Digital Pool',
    stock: 560,
    status: 'In Stock',
    updated: '15 Apr 2026',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=160&q=80'
  },
  {
    name: 'QR Payment Stand',
    sku: 'SKU-PAY-116',
    category: 'Payment',
    warehouse: 'Medan Hub',
    stock: 29,
    status: 'Low Stock',
    updated: '12 Apr 2026',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=160&q=80'
  }
];

const deliveries = [
  { title: 'Jakarta Hub ke Semarang', meta: '36 paket diproses', time: '09:10 WIB', status: 'Transit' },
  { title: 'Bandung Hub ke Cirebon', meta: '18 paket tiba di gudang', time: '08:45 WIB', status: 'Arrived' },
  { title: 'Surabaya Hub ke Malang', meta: '12 paket menunggu pickup', time: '08:05 WIB', status: 'Pending' }
];

const pendingItems = [
  { task: 'Approval diskon enterprise batch B', owner: 'Finance', priority: 'High' },
  { task: 'Review kontrak vendor logistik Q2', owner: 'Legal', priority: 'Medium' },
  { task: 'Konfirmasi replenishment Medan Hub', owner: 'Supply', priority: 'High' },
  { task: 'Finalisasi materi townhall pelanggan', owner: 'Marketing', priority: 'Low' }
];

const toneClasses = {
  indigo: {
    box: 'bg-indigo-50 text-indigo-700',
    badge: 'bg-indigo-50 text-indigo-700'
  },
  cyan: {
    box: 'bg-cyan-50 text-cyan-700',
    badge: 'bg-cyan-50 text-cyan-700'
  },
  emerald: {
    box: 'bg-emerald-50 text-emerald-700',
    badge: 'bg-emerald-50 text-emerald-700'
  },
  amber: {
    box: 'bg-amber-50 text-amber-700',
    badge: 'bg-amber-50 text-amber-700'
  }
};

const statusClasses = {
  'In Stock': 'bg-emerald-50 text-emerald-700 border-emerald-100',
  'Low Stock': 'bg-amber-50 text-amber-700 border-amber-100',
  'Out of Stock': 'bg-rose-50 text-rose-700 border-rose-100'
};

const priorityClasses = {
  High: 'bg-rose-50 text-rose-700',
  Medium: 'bg-amber-50 text-amber-700',
  Low: 'bg-emerald-50 text-emerald-700'
};

const iconTemplates = {
  revenue: '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 18V7m5 11v-5m5 5V9m5 9V5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  projects: '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5h6v6H5V5Zm8 0h6v6h-6V5ZM5 13h6v6H5v-6Zm8 0h6v6h-6v-6Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  market: '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s7-5.1 7-11a7 7 0 1 0-14 0c0 5.9 7 11 7 11Z" stroke="currentColor" stroke-width="2"/><path d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" stroke-width="2"/></svg>',
  retention: '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.34-5.66" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M20 5v6h-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

function renderStats() {
  const container = document.getElementById('statCards');
  if (!container) return;

  container.innerHTML = stats.map((item) => {
    const tone = toneClasses[item.tone];
    return `
      <article class="group rounded-lg border border-neutral-200 bg-white p-5 shadow-soft transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
        <div class="mb-5 flex items-start justify-between gap-4">
          <div class="${tone.box} flex h-12 w-12 items-center justify-center rounded-lg">${iconTemplates[item.icon]}</div>
          <span class="${tone.badge} rounded-md px-3 py-1 text-xs font-extrabold">${item.change}</span>
        </div>
        <p class="text-sm font-bold text-neutral-500">${item.label}</p>
        <p class="mt-2 text-3xl font-extrabold text-neutral-950">${item.value}</p>
      </article>
    `;
  }).join('');
}

function renderExecutiveSignals() {
  const container = document.getElementById('executiveSignals');
  if (!container) return;

  container.innerHTML = executiveSignals.map((item) => {
    const tone = toneClasses[item.tone];
    return `
      <div class="rounded-lg border border-neutral-200 bg-white p-5 shadow-soft">
        <div class="mb-4 flex items-center justify-between gap-3">
          <p class="text-sm font-extrabold text-neutral-500">${item.label}</p>
          <span class="${tone.badge} rounded-md px-3 py-1 text-xs font-bold">${item.value}</span>
        </div>
        <p class="text-lg font-extrabold text-neutral-950">${item.note}</p>
      </div>
    `;
  }).join('');
}

function renderStockTable() {
  const table = document.getElementById('stockTable');
  if (!table) return;

  table.innerHTML = products.map((item) => `
    <tr class="transition hover:bg-indigo-50/60">
      <td class="px-5 py-4">
        <div class="flex items-center gap-3">
          <img class="h-12 w-12 rounded-lg object-cover" src="${item.image}" alt="Gambar produk ${item.name}" />
          <div>
            <p class="font-extrabold text-neutral-950">${item.name}</p>
            <p class="mt-1 text-xs font-semibold text-neutral-500">${item.sku}</p>
          </div>
        </div>
      </td>
      <td class="px-5 py-4 font-semibold text-neutral-700">${item.category}</td>
      <td class="px-5 py-4 font-semibold text-neutral-700">${item.warehouse}</td>
      <td class="px-5 py-4 font-extrabold text-neutral-950">${item.stock.toLocaleString('id-ID')}</td>
      <td class="px-5 py-4">
        <span class="inline-flex rounded-md border px-3 py-1 text-xs font-extrabold ${statusClasses[item.status]}">${item.status}</span>
      </td>
      <td class="px-5 py-4 font-semibold text-neutral-500">${item.updated}</td>
    </tr>
  `).join('');
}

function renderDeliveries() {
  const feed = document.getElementById('deliveryFeed');
  if (!feed) return;

  feed.innerHTML = deliveries.map((item) => `
    <div class="border-t border-neutral-100 pt-4 first:border-t-0 first:pt-0">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="font-extrabold text-neutral-950">${item.title}</p>
          <p class="mt-1 text-sm font-semibold text-neutral-500">${item.meta}</p>
        </div>
        <span class="rounded-md bg-neutral-100 px-2 py-1 text-xs font-bold text-neutral-700">${item.status}</span>
      </div>
      <p class="mt-2 text-xs font-bold text-neutral-400">${item.time}</p>
    </div>
  `).join('');

  const progress = 82;
  const progressBar = document.getElementById('deliveryProgress');
  const progressText = document.getElementById('deliveryProgressText');
  if (progressBar) progressBar.style.width = `${progress}%`;
  if (progressText) progressText.textContent = `${progress}%`;
}

function renderPendingItems() {
  const list = document.getElementById('pendingList');
  if (!list) return;

  const count = document.getElementById('pendingCount');
  if (count) count.textContent = `${pendingItems.length} item`;

  list.innerHTML = pendingItems.map((item) => `
    <label class="flex cursor-pointer items-start gap-3 rounded-lg border border-neutral-200 p-3 transition hover:border-indigo-200 hover:bg-indigo-50/50">
      <input type="checkbox" class="mt-1 h-4 w-4 rounded border-neutral-300 text-indigo-600 focus:ring-indigo-500" />
      <span class="min-w-0 flex-1">
        <span class="block font-extrabold text-neutral-950">${item.task}</span>
        <span class="mt-1 block text-sm font-semibold text-neutral-500">${item.owner}</span>
      </span>
      <span class="rounded-md px-2 py-1 text-xs font-bold ${priorityClasses[item.priority]}">${item.priority}</span>
    </label>
  `).join('');
}

function renderGauge() {
  const gauge = document.getElementById('targetGauge');
  const percent = document.getElementById('targetPercent');
  if (!gauge || !percent) return;

  const achieved = 85;
  gauge.style.setProperty('--p', achieved);
  percent.textContent = `${achieved}%`;
}

function createCharts() {
  const bar = document.getElementById('barChart');
  const line = document.getElementById('lineChart');
  if (!window.Chart || (!bar && !line)) return;

  const sharedGrid = {
    color: '#e5e7eb',
    drawBorder: false
  };

  if (bar) {
    new Chart(bar, {
      type: 'bar',
      data: {
        labels: ['Retail', 'Enterprise', 'Logistics', 'Digital', 'Channel'],
        datasets: [
          {
            label: 'Revenue 2025',
            data: [8.4, 10.1, 6.8, 7.6, 5.9],
            backgroundColor: '#c7d2fe',
            borderRadius: 8,
            borderSkipped: false
          },
          {
            label: 'Revenue 2026',
            data: [10.8, 12.4, 8.9, 11.3, 7.1],
            backgroundColor: '#4f46e5',
            borderRadius: 8,
            borderSkipped: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              boxWidth: 8,
              boxHeight: 8,
              color: '#404040',
              font: { family: 'Plus Jakarta Sans', weight: '700' }
            }
          },
          tooltip: {
            callbacks: {
              label: (context) => `${context.dataset.label}: Rp ${context.raw} M`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              color: '#525252',
              font: { family: 'Plus Jakarta Sans', weight: '700' }
            }
          },
          y: {
            beginAtZero: true,
            grid: sharedGrid,
            ticks: {
              color: '#737373',
              callback: (value) => `Rp ${value} M`
            }
          }
        }
      }
    });
  }

  if (line) {
    new Chart(line, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
        datasets: [
          {
            label: 'Market Reach',
            data: [22, 24, 27, 29, 32, 34],
            borderColor: '#0891b2',
            backgroundColor: 'rgba(8, 145, 178, 0.12)',
            fill: true,
            tension: 0.38,
            pointRadius: 4,
            pointBackgroundColor: '#0891b2'
          },
          {
            label: 'Retention',
            data: [83, 84, 87, 88, 90, 91],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.10)',
            fill: true,
            tension: 0.38,
            pointRadius: 4,
            pointBackgroundColor: '#10b981'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          intersect: false,
          mode: 'index'
        },
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              boxWidth: 8,
              boxHeight: 8,
              color: '#404040',
              font: { family: 'Plus Jakarta Sans', weight: '700' }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              color: '#525252',
              font: { family: 'Plus Jakarta Sans', weight: '700' }
            }
          },
          y: {
            beginAtZero: false,
            grid: sharedGrid,
            ticks: {
              color: '#737373'
            }
          }
        }
      }
    });
  }
}

function setupMobileNavigation() {
  const menuButton = document.getElementById('menuButton');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('mobileOverlay');
  if (!menuButton || !sidebar || !overlay) return;

  const closeMenu = () => {
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
  };

  const openMenu = () => {
    sidebar.classList.remove('-translate-x-full');
    overlay.classList.remove('hidden');
  };

  menuButton.addEventListener('click', openMenu);
  overlay.addEventListener('click', closeMenu);
}

function activateNavigation() {
  const currentPage = document.body.dataset.page;
  if (!currentPage) return;

  document.querySelectorAll('[data-nav]').forEach((link) => {
    const isActive = link.dataset.nav === currentPage;
    link.classList.toggle('bg-indigo-50', isActive);
    link.classList.toggle('text-indigo-700', isActive);
    link.classList.toggle('text-neutral-600', !isActive);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderStats();
  renderExecutiveSignals();
  renderStockTable();
  renderDeliveries();
  renderPendingItems();
  renderGauge();
  createCharts();
  setupMobileNavigation();
  activateNavigation();
});
