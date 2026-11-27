// Shared cross-cutting types. Component/route-specific props stay next to
// their components; only types used across modules live here.

/** PizzaHub roles — mirrors `USER_ROLES` in pizzahub-server. */
export const USER_ROLES = ["customer", "vendor", "admin"] as const

export type UserRole = (typeof USER_ROLES)[number]

/**
 * Account types a visitor may select during public sign-up. Admin is
 * intentionally excluded; admin roles are assigned only by trusted server code.
 */
export const SIGNUP_ACCOUNT_TYPES = ["customer", "vendor"] as const

export type SignupAccountType = (typeof SIGNUP_ACCOUNT_TYPES)[number]

/** One field-level validation issue from the Express error envelope. */
export type ApiErrorDetail = {
  field: string
  message: string
}

/** Envelope APIs return on failure (parsed by `ApiError` in lib/api-client). */
export type ApiErrorBody = {
  message?: string
  errors?: Record<string, string[]>
  /** Zod validation issues — `[{ field, message }]` (see server validate.ts). */
  details?: ApiErrorDetail[]
}

/** Standard success envelope used by every Express endpoint. */
export type ApiEnvelope<T> = {
  success: boolean
  message: string
  data: T
}

/** Pagination meta exactly as the Express list endpoints return it. */
export type PaginationMeta = {
  page: number
  limit: number
  total: number
  totalPages: number
}

/** Paginated list payload — `data.items` + `data.pagination`. */
export type Paginated<T> = {
  items: T[]
  pagination: PaginationMeta
}

/** Menu categories — mirrors `MENU_ITEM_CATEGORIES` in pizzahub-server. */
export type MenuItemCategory =
  "pizza" | "sides" | "drinks" | "desserts" | "combos"

/** Menu lifecycle — mirrors `MENU_ITEM_STATUSES` in pizzahub-server. */
export type MenuItemStatus =
  "pending" | "active" | "rejected" | "inactive" | "out_of_stock"

/**
 * Public menu item from `GET /api/menu-items` (the server's whitelist DTO).
 * `vendorName` is not exposed by the API yet — it renders automatically as
 * soon as the backend provides it; today the card falls back to the id.
 */
export type MenuItem = {
  id: string
  vendorId: string
  name: string
  description: string
  category: MenuItemCategory
  price: number
  currency: string
  location: string
  imageUrl: string
  imageThumbUrl?: string | null
  status: MenuItemStatus
  isAvailable: boolean
  /** Server-derived vendor Premium status (never supplied by the client). */
  isPremium?: boolean
  ratingAvg: number
  ratingCount: number
  createdAt?: string
  updatedAt?: string
  vendorName?: string | null
}

/** Response of `GET /api/menu-items`. */
export type MenuItemListResponse = ApiEnvelope<Paginated<MenuItem>>

/** Sortable fields accepted by `GET /api/menu-items`. */
export type MenuItemSortField = "price" | "ratingAvg" | "createdAt"

/** Sort directions accepted by `GET /api/menu-items`. */
export type MenuItemSortOrder = "asc" | "desc"

/**
 * Response of `GET /api/menu-items/:id`.
 * The server nests the item under `data.menuItem` (unlike the list response).
 */
export type MenuItemDetailResponse = ApiEnvelope<{ menuItem: MenuItem }>

/**
 * Signed-in account rendered in the navbar/profile menu.
 *
 * `role` and `isBlocked` are owned by the server: Better Auth writes them from
 * its configured defaults, and the Express API re-reads them from MongoDB on
 * every protected request. The client uses them for navigation only — never
 * for authorization.
 */
export type ProfileUser = {
  id: string
  name: string
  email?: string
  avatarUrl?: string
  role: UserRole
  isBlocked: boolean
}

/** Order lifecycle — mirrors `ORDER_STATUSES` in pizzahub-server. */
export const ORDER_STATUSES = [
  "cart",
  "placed",
  "preparing",
  "ready",
  "out_for_delivery",
  "delivered",
  "cancelled",
] as const

export type OrderStatus = (typeof ORDER_STATUSES)[number]

/** Price/name snapshot taken when the order was created. */
export type OrderLineItem = {
  menuItemId: string
  name: string
  unitPrice: number
  quantity: number
}

/**
 * Order from the Express API. Mongo ObjectIds arrive as strings in JSON and
 * the order controller does not remap `_id` to `id` (unlike menu items).
 */
export type Order = {
  _id: string
  customerId: string
  vendorId: string
  lineItems: OrderLineItem[]
  status: OrderStatus
  subtotal: number
  deliveryFee: number
  totalAmount: number
  currency: string
  deliveryAddress: string
  contactPhone?: string
  notes?: string
  placedAt?: string
  deliveredAt?: string
  cancelledAt?: string
  cancellationReason?: string
  createdAt: string
  updatedAt: string
}

/**
 * Body accepted by `POST /api/orders`. There is deliberately no currency
 * field: the server derives it from the menu items it fetches.
 */
export type CreateOrderInput = {
  lineItems: Array<{ menuItemId: string; quantity: number }>
  deliveryAddress: string
  contactPhone?: string
  notes?: string
}

export type CreateOrderResponse = ApiEnvelope<{ order: Order }>

/** `data` of `GET /api/orders/my` — keyed by `orders`, not `items`. */
export type CustomerOrdersResponse = ApiEnvelope<{
  orders: Order[]
  pagination: PaginationMeta
}>

export type OrderDetailResponse = ApiEnvelope<{ order: Order }>

/** Query accepted by `GET /api/menu-items/mine`. */
export type VendorMenuItemsQuery = {
  page?: number
  limit?: number
  status?: MenuItemStatus
}

/** Multipart body for `POST /api/menu-items`; the server owns vendor/status. */
export type CreateVendorMenuItemInput = {
  name: string
  category: MenuItemCategory
  description: string
  price: number
  location: string
  image: File
}

/** JSON body for `PATCH /api/menu-items/mine/:id`. */
export type UpdateVendorMenuItemInput = {
  name?: string
  description?: string
  category?: MenuItemCategory
  price?: number
  location?: string
  tags?: string[]
  isAvailable?: boolean
}

export type VendorMenuItemsResponse = ApiEnvelope<Paginated<MenuItem>>

/** Create, update and delete all return `data.menuItem`. */
export type VendorMenuItemResponse = ApiEnvelope<{ menuItem: MenuItem }>

/** Query accepted by `GET /api/orders/vendor`. */
export type VendorOrdersQuery = {
  page?: number
  limit?: number
}

/** `data` is keyed by `orders`, like the customer order list. */
export type VendorOrdersResponse = ApiEnvelope<{
  orders: Order[]
  pagination: PaginationMeta
}>

/** Vendors cannot set the customer-owned `cart` status. */
export type VendorOrderStatus = Exclude<OrderStatus, "cart">

export type UpdateVendorOrderStatusInput = {
  status: VendorOrderStatus
}

/** Mirrors the server's raw subscription status DTO. */
export type VendorSubscription = {
  plan: string
  isActive: boolean
  expiresAt: string | null
  stripeSubscriptionId: string | null
}

export type VendorSubscriptionResponse = ApiEnvelope<{
  subscription: VendorSubscription
}>

export type VendorCheckoutResponse = ApiEnvelope<{
  sessionId: string
  checkoutUrl: string
}>

/** Transaction contexts returned by `GET /api/transactions`. */
export const TRANSACTION_CONTEXTS = [
  "customer_order",
  "vendor_subscription",
] as const
export type TransactionContext = (typeof TRANSACTION_CONTEXTS)[number]

/** Transaction lifecycle values returned by `GET /api/transactions`. */
export const TRANSACTION_TYPES = ["payment", "refund"] as const
export type TransactionType = (typeof TRANSACTION_TYPES)[number]

/** Payment statuses returned by `GET /api/transactions`. */
export const PAYMENT_STATUSES = [
  "pending",
  "paid",
  "failed",
  "refunded",
] as const
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number]

/** Safe-to-expose customer/vendor reference from the transaction API. */
export type TransactionParty = {
  id: string
  name: string | null
  email: string | null
}

/**
 * Whitelisted admin transaction DTO. Stripe identifiers are references, not
 * secrets; raw internal documents and credential data are never returned.
 */
export type AdminTransaction = {
  id: string
  context: TransactionContext
  type: TransactionType
  paymentStatus: PaymentStatus
  amount: number
  currency: string
  orderId?: string
  customer: TransactionParty
  vendor: TransactionParty
  stripeSessionId: string
  stripePaymentIntentId?: string
  stripeSubscriptionId?: string
  createdAt?: string
  updatedAt?: string
  paidAt?: string
  refundedAt?: string
  failureReason?: string
}

export type AdminTransactionsResponse = ApiEnvelope<{
  transactions: AdminTransaction[]
  pagination: PaginationMeta
}>

/** Sortable fields accepted by `GET /api/transactions`. */
export type AdminTransactionSortField = "createdAt" | "amount" | "updatedAt"

/** Sort directions accepted by `GET /api/transactions`. */
export type AdminTransactionSortOrder = "asc" | "desc"

/** Whitelisted counts returned by `GET /api/admin/overview`. */
export type AdminOverview = {
  users: {
    total: number
    customers: number
    vendors: number
    admins: number
  }
  menuItems: {
    total: number
    active: number
    pending: number
    inactive: number
    rejected: number
    outOfStock: number
  }
  orders: {
    total: number
    placed: number
    delivered: number
  }
  transactions: {
    count: number
    paidCount: number
    totalAmount: number
    paidAmount: number
    currency: string
  }
}

export type AdminOverviewResponse = ApiEnvelope<AdminOverview>
