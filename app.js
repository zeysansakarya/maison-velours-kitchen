import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  onSnapshot,
  runTransaction,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDKWEaPHvBtDAJ4crqQ1H15DTgWsAurf0o",
  authDomain: "zeysansakarya-maison-velours.firebaseapp.com",
  projectId: "zeysansakarya-maison-velours",
  storageBucket: "zeysansakarya-maison-velours.firebasestorage.app",
  messagingSenderId: "1099501410796",
  appId: "1:1099501410796:web:4b819b2acc3630f3eb08c9",
  measurementId: "G-BZ3ZWEGJEC"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const DATA = window.MAISON_VELOURS_DATA;
const state = {
  menuItems: [],
  stock: [],
  orders: []
};

const bannerEl = document.getElementById("status-banner");
function showBanner(msg, isError = false) {
  bannerEl.textContent = msg;
  bannerEl.classList.remove("hidden", "error");
  if (isError) bannerEl.classList.add("error");
}

// Tabs
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Header info
document.getElementById("restaurant-name").textContent = DATA.restaurant.name;
document.getElementById("restaurant-desc").textContent = DATA.restaurant.description;

// Idempotent Load data button (no duplicates, no stock reset)
document.getElementById("load-data-btn").addEventListener("click", async () => {
  try {
    let addedMenu = 0;
    for (const item of DATA.menuItems) {
      const ref = doc(db, "menuItems", item.id);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, {
          name: item.name,
          category: item.category,
          description: item.description,
          price: item.price,
          prepTime: item.prepTime,
          photoPath: item.photoPath,
          recipe: item.recipe
        });
        addedMenu++;
      }
    }

    let addedStock = 0;
    for (const ing of DATA.stock) {
      const ref = doc(db, "stock", ing.id);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, {
          name: ing.name,
          quantity: ing.quantity,
          unit: ing.unit,
          minLevel: ing.minLevel,
          storageArea: ing.storageArea
        });
        addedStock++;
      }
    }

    showBanner(
      `Load data completed: ${addedMenu} new menu items and ${addedStock} new stock items added (existing records & stock kept).`
    );
  } catch (err) {
    showBanner(`Load data failed: ${err.message}`, true);
  }
});

// Realtime listeners
onSnapshot(collection(db, "menuItems"), (snap) => {
  state.menuItems = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderMenu();
  renderOrderBuilder();
  renderReport();
});

onSnapshot(collection(db, "stock"), (snap) => {
  state.stock = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderStock();
  renderDeliverySelect();
  renderReport();
});

onSnapshot(collection(db, "orders"), (snap) => {
  state.orders = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderKitchen();
  renderReport();
});

function renderMenu() {
  const grid = document.getElementById("menu-grid");
  grid.innerHTML = state.menuItems
    .map(
      (item) => `
      <article class="card menu-card">
        <img src="${item.photoPath}" alt="${item.name}" onerror="this.style.display='none'" />
        <div class="menu-meta">
          <span>${item.category}</span>
          <span>€${Number(item.price).toFixed(2)} · ${item.prepTime} min</span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <ul class="recipe-list">
          ${(item.recipe || []).map((r) => `<li>${r.ingredientId}: ${r.amount}</li>`).join("")}
        </ul>
      </article>
    `
    )
    .join("");
}

function renderOrderBuilder() {
  const container = document.getElementById("order-items-list");
  container.innerHTML = state.menuItems
    .map(
      (item) => `
      <div class="card order-row">
        <div>
          <strong>${item.name}</strong><br/>
          <small>€${Number(item.price).toFixed(2)}</small>
        </div>
        <input type="number" min="0" value="0" data-menu-id="${item.id}" class="order-qty" />
      </div>
    `
    )
    .join("");
}

document.getElementById("submit-order-btn").addEventListener("click", async () => {
  const inputs = [...document.querySelectorAll(".order-qty")];
  const items = inputs
    .map((inp) => {
      const qty = Number(inp.value || 0);
      const menuItem = state.menuItems.find((m) => m.id === inp.dataset.menuId);
      return qty > 0 && menuItem
        ? { menuItemId: menuItem.id, name: menuItem.name, qty, recipe: menuItem.recipe || [] }
        : null;
    })
    .filter(Boolean);

  if (!items.length) {
    showBanner("Select at least one menu item before sending an order.", true);
    return;
  }

  try {
    await addDoc(collection(db, "orders"), {
      items,
      status: "New",
      stockDeducted: false,
      createdAt: serverTimestamp(),
      completedAt: null
    });
    inputs.forEach((inp) => (inp.value = 0));
    showBanner("Order sent to kitchen (New).");
  } catch (err) {
    showBanner(`Order error: ${err.message}`, true);
  }
});

function formatTs(ts) {
  if (!ts || !ts.toDate) return "-";
  return ts.toDate().toLocaleString("tr-TR");
}

function renderKitchen() {
  const cols = {
    New: document.getElementById("orders-new"),
    Preparing: document.getElementById("orders-preparing"),
    Ready: document.getElementById("orders-ready")
  };
  Object.values(cols).forEach((el) => (el.innerHTML = ""));

  state.orders.forEach((order) => {
    const col = cols[order.status] || cols.New;
    const itemLines = (order.items || []).map((i) => `<li>${i.qty} × ${i.name}</li>`).join("");

    let actionBtn = "";
    if (order.status === "New") {
      actionBtn = `<button class="btn-primary start-prep-btn" data-id="${order.id}">Move to Preparing</button>`;
    } else if (order.status === "Preparing") {
      actionBtn = `<button class="btn-secondary mark-ready-btn" data-id="${order.id}">Mark Ready</button>`;
    }

    col.innerHTML += `
      <div class="card order-card">
        <strong>Order #${order.id.slice(0, 6)}</strong>
        <ul>${itemLines}</ul>
        <div class="order-time">Received: ${formatTs(order.createdAt)}</div>
        <div class="order-time">Completed: ${formatTs(order.completedAt)}</div>
        ${actionBtn}
      </div>
    `;
  });

  document.querySelectorAll(".start-prep-btn").forEach((btn) => {
    btn.addEventListener("click", () => startPreparingOrder(btn.dataset.id));
  });

  document.querySelectorAll(".mark-ready-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await updateDoc(doc(db, "orders", btn.dataset.id), {
        status: "Ready",
        completedAt: serverTimestamp()
      });
      showBanner("Order marked as Ready.");
    });
  });
}

async function startPreparingOrder(orderId) {
  try {
    await runTransaction(db, async (tx) => {
      const orderRef = doc(db, "orders", orderId);
      const orderSnap = await tx.get(orderRef);
      if (!orderSnap.exists()) throw new Error("Order not found.");
      const orderData = orderSnap.data();

      if (orderData.stockDeducted) {
        tx.update(orderRef, { status: "Preparing" });
        return;
      }

      const needed = new Map();
      for (const item of orderData.items || []) {
        for (const r of item.recipe || []) {
          const prev = needed.get(r.ingredientId) || 0;
          needed.set(r.ingredientId, prev + Number(r.amount) * Number(item.qty));
        }
      }

      const stockSnaps = new Map();
      for (const [ingId, reqQty] of needed.entries()) {
        const sRef = doc(db, "stock", ingId);
        const sSnap = await tx.get(sRef);
        if (!sSnap.exists()) throw new Error(`Missing stock record: ${ingId}`);
        const currentQty = Number(sSnap.data().quantity || 0);
        if (currentQty < reqQty) {
          throw new Error(`Insufficient stock for ${sSnap.data().name} (need ${reqQty}, have ${currentQty}).`);
        }
        stockSnaps.set(ingId, { ref: sRef, data: sSnap.data(), reqQty });
      }

      for (const [ingId, info] of stockSnaps.entries()) {
        const newQty = info.data.quantity - info.reqQty;
        tx.update(info.ref, { quantity: newQty });
        const movRef = doc(collection(db, "stockMovements"));
        tx.set(movRef, {
          ingredient: info.data.name,
          change: -info.reqQty,
          reason: `Order ${orderId.slice(0, 6)} Preparing`,
          createdAt: serverTimestamp()
        });
      }

      tx.update(orderRef, { status: "Preparing", stockDeducted: true });
    });

    showBanner("Order moved to Preparing and stock deducted once.");
  } catch (err) {
    showBanner(`Stock warning: ${err.message}`, true);
  }
}

function renderDeliverySelect() {
  const select = document.getElementById("delivery-ingredient");
  const current = select.value;
  select.innerHTML = state.stock
    .map((s) => `<option value="${s.id}">${s.name} (${s.quantity} ${s.unit})</option>`)
    .join("");
  if (current) select.value = current;
}

document.getElementById("delivery-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const ingId = document.getElementById("delivery-ingredient").value;
  const qtyToAdd = Number(document.getElementById("delivery-qty").value || 0);
  if (!ingId || qtyToAdd <= 0) return;

  try {
    await runTransaction(db, async (tx) => {
      const sRef = doc(db, "stock", ingId);
      const sSnap = await tx.get(sRef);
      if (!sSnap.exists()) throw new Error("Ingredient not found.");
      const data = sSnap.data();
      tx.update(sRef, { quantity: Number(data.quantity || 0) + qtyToAdd });
      const movRef = doc(collection(db, "stockMovements"));
      tx.set(movRef, {
        ingredient: data.name,
        change: qtyToAdd,
        reason: "Delivery received",
        createdAt: serverTimestamp()
      });
    });
    document.getElementById("delivery-qty").value = "";
    showBanner("Delivery added to stock.");
  } catch (err) {
    showBanner(`Delivery error: ${err.message}`, true);
  }
});

function renderStock() {
  const tbody = document.getElementById("stock-table-body");
  const lowItems = state.stock.filter((s) => Number(s.quantity) < Number(s.minLevel));

  if (lowItems.length) {
    showBanner(
      `Low-stock alert: ${lowItems.map((s) => `${s.name} (${s.quantity}/${s.minLevel} ${s.unit})`).join(", ")}`,
      true
    );
  }

  tbody.innerHTML = state.stock
    .map((s) => {
      const isLow = Number(s.quantity) < Number(s.minLevel);
      return `
        <tr>
          <td>${s.name}</td>
          <td>${s.quantity}</td>
          <td>${s.unit}</td>
          <td>${s.minLevel}</td>
          <td>${s.storageArea}</td>
          <td><span class="badge ${isLow ? "badge-low" : "badge-ok"}">${isLow ? "Low stock" : "OK"}</span></td>
        </tr>
      `;
    })
    .join("");
}

function renderReport() {
  const completedOrders = state.orders.filter((o) => o.status === "Ready");
  document.getElementById("report-completed").textContent = String(completedOrders.length);

  const lowList = document.getElementById("report-low-stock");
  const lowItems = state.stock.filter((s) => Number(s.quantity) < Number(s.minLevel));
  lowList.innerHTML = lowItems.length
    ? lowItems.map((s) => `<li>${s.name}: ${s.quantity} / ${s.minLevel} ${s.unit}</li>`).join("")
    : "<li>All ingredients are above minimum level.</li>";

  const counts = new Map();
  completedOrders.forEach((o) => {
    (o.items || []).forEach((i) => {
      counts.set(i.name, (counts.get(i.name) || 0) + Number(i.qty || 1));
    });
  });

  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const topList = document.getElementById("report-top-dishes");
  topList.innerHTML = sorted.length
    ? sorted.map(([name, qty]) => `<li>${name}: ${qty}</li>`).join("")
    : "<li>No completed orders yet.</li>";
}
