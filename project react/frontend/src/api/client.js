const API_BASE = '/api'

function getAuthHeaders(token) {
  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {}
}

export async function fetchProducts({ search = '', ageCategory = '', category = '' } = {}) {
  const params = new URLSearchParams()
  if (search) params.append('search', search)
  if (ageCategory) params.append('ageCategory', ageCategory)
  if (category) params.append('category', category)

  const response = await fetch(`${API_BASE}/products?${params.toString()}`)
  if (!response.ok) {
    throw new Error('បរាជ័យក្នុងការទាញយកទិន្នន័យផលិតផល')
  }
  const data = await response.json()
  return data.map((item) => ({
    ...item,
    category: item.category || '',
  }))
}

export async function adminLogin(username, password) {
  const response = await fetch(`${API_BASE}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  if (!response.ok) {
    throw new Error('ឈ្មោះអ្នកប្រើ ឬ លេខសម្ងាត់មិនត្រឹមត្រូវ')
  }
  return response.json()
}

export async function fetchCategories() {
  const response = await fetch(`${API_BASE}/categories`)
  if (!response.ok) {
    throw new Error('មិនអាចទាញយកប្រភេទបានទេ')
  }
  return response.json()
}

export async function createProduct(payload, token) {
  const response = await fetch(`${API_BASE}/products`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(token),
    },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    throw new Error('បន្ថែមផលិតផលបរាជ័យ')
  }
  return response.json()
}

export async function updateProduct(id, payload, token) {
  const response = await fetch(`${API_BASE}/products/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(token),
    },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    throw new Error('កែប្រែផលិតផលបរាជ័យ')
  }
}

export async function deleteProduct(id, token) {
  const response = await fetch(`${API_BASE}/products/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(token),
  })
  if (!response.ok) {
    throw new Error('លុបផលិតផលបរាជ័យ')
  }
}

export async function createOrder(payload) {
  const response = await fetch(`${API_BASE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    const err = await response.json()
    throw new Error(err.message || 'បញ្ជាទិញបរាជ័យ')
  }
  return response.json()
}

export async function fetchOrders(token) {
  const response = await fetch(`${API_BASE}/orders`, {
    headers: getAuthHeaders(token),
  })
  if (!response.ok) {
    throw new Error('មិនអាចទាញយកការបញ្ជាទិញបានទេ')
  }
  return response.json()
}
