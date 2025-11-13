# Testing Suggestions

Here are some suggestions for implementing unit and end-to-end (E2E) tests for the application's critical flows.

### Unit Testing (with Vitest or Jest)

Unit tests are crucial for verifying the logic of individual functions and components in isolation.

**1. `utils/helpers.js` - DO Number Generator**

```javascript
// tests/unit/helpers.test.js
import { describe, it, expect } from 'vitest';
import { nextDONumber } from '../../src/utils/helpers';

describe('nextDONumber', () => {
  it('should return the first DO number for the current year if none exist', () => {
    const currentYear = new Date().getFullYear();
    expect(nextDONumber({})).toBe(`DO${currentYear}-001`);
  });

  it('should correctly increment the sequence number', () => {
    const currentYear = new Date().getFullYear();
    const existingDOs = {
      [`DO${currentYear}-001`]: {},
      [`DO${currentYear}-002`]: {},
    };
    expect(nextDONumber(existingDOs)).toBe(`DO${currentYear}-003`);
  });

  it('should handle numbers with leading zeros', () => {
    const currentYear = new Date().getFullYear();
    const existingDOs = {
      [`DO${currentYear}-009`]: {},
    };
    expect(nextDONumber(existingDOs)).toBe(`DO${currentYear}-010`);
  });

  it('should start a new sequence for a new year', () => {
    const lastYear = new Date().getFullYear() - 1;
    const existingDOs = {
      [`DO${lastYear}-050`]: {},
    };
    const currentYear = new Date().getFullYear();
    expect(nextDONumber(existingDOs)).toBe(`DO${currentYear}-001`);
  });
});
```

**2. `utils/csv.js` - CSV Import Validation**

```javascript
// tests/unit/csv.test.js
import { describe, it, expect } from 'vitest';
import { fromCSV } from '../../src/utils/csv';

describe('fromCSV', () => {
  it('should reject a file with missing headers', async () => {
    const csvContent = `kode,judul\n123,Test Book`;
    const file = new File([csvContent], 'test.csv', { type: 'text/csv' });
    const expectedHeaders = ['kode', 'judul', 'kategori'];

    await expect(fromCSV(file, expectedHeaders)).rejects.toThrow(
      'Invalid CSV headers. Expected: kode, judul, kategori'
    );
  });

  it('should correctly parse a valid CSV file', async () => {
    const csvContent = `kode,judul,qty\nABC,Title,10\nDEF,Another,20`;
    const file = new File([csvContent], 'test.csv', { type: 'text/csv' });
    const expectedHeaders = ['kode', 'judul']; // It should work if it has *at least* these headers

    const data = await fromCSV(file, expectedHeaders);
    expect(data).toEqual([
      { kode: 'ABC', judul: 'Title', qty: '10' },
      { kode: 'DEF', judul: 'Another', qty: '20' },
    ]);
  });
});
```

**3. Pinia Stores - Actions and Getters**

You can test the logic within your Pinia stores to ensure state is managed correctly.

```javascript
// tests/unit/stockStore.test.js
import { setActivePinia, createPinia } from 'pinia';
import { useStockStore } from '../../src/stores/stock';
import { describe, it, expect, beforeEach } from 'vitest';

describe('Stock Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    // You might want to clear localStorage here
    localStorage.clear();
  });

  it('adds a new stock item', () => {
    const store = useStockStore();
    expect(store.stok.length).toBe(0); // Assuming it starts empty for test
    
    const newItem = { kode: 'TEST-01', judul: 'Test Item', qty: 10 };
    store.addStock(newItem);

    expect(store.stok.length).toBe(1);
    expect(store.stok[0].kode).toBe('TEST-01');
    expect(store.codes).toContain('TEST-01');
  });

  it('updates an existing stock item', () => {
    const store = useStockStore();
    const initialItem = { kode: 'TEST-01', judul: 'Old Title', qty: 10 };
    store.addStock(initialItem);

    const updatedItem = { kode: 'TEST-01', judul: 'New Title', qty: 20 };
    store.updateStock(updatedItem);

    expect(store.stok[0].judul).toBe('New Title');
    expect(store.stok[0].qty).toBe(20);
  });
});
```

---

### E2E Testing (with Playwright or Cypress)

E2E tests simulate real user interactions in a browser.

**Scenario 1: Add a new stock item successfully**
1.  `cy.visit('/stok')`
2.  `cy.contains('Tambah Stok').click()`
3.  `cy.get('input[name="kode"]').type('E2E-TEST-001')`
4.  `cy.get('input[name="judul"]').type('My E2E Test Book')`
5.  `cy.get('select[name="kategori"]').select('Buku Teks')`
6.  `cy.get('select[name="upbjj"]').select('Jakarta')`
7.  `cy.get('input[name="harga"]').type('150000')`
8.  `cy.get('input[name="qty"]').type('50')`
9.  `cy.get('input[name="safety"]').type('10')`
10. `cy.contains('Simpan').click()`
11. `cy.contains('E2E-TEST-001').should('be.visible')`
12. `cy.contains('My E2E Test Book').should('be.visible')`

**Scenario 2: Fail to add a stock item due to validation**
1.  `cy.visit('/stok')`
2.  `cy.contains('Tambah Stok').click()`
3.  `cy.contains('Simpan').click()`
4.  `cy.contains('Kode wajib diisi').should('be.visible')`
5.  `cy.contains('Judul minimal 3 karakter').should('be.visible')`
6.  `cy.get('input[name="kode"]').type('e2e-test-bad')` // Lowercase
7.  `cy.contains('Hanya huruf kapital, angka, dan strip').should('be.visible')`

**Scenario 3: Generate a DO and export the list**
1.  `cy.visit('/tracking')`
2.  `cy.get('input[name="nim"]').type('123456789')`
3.  `cy.get('input[name="nama"]').type('E2E User')`
4.  `cy.get('select[name="ekspedisi"]').select('JNE REG')`
5.  `cy.get('select[name="paket"]').select('PAUD4103')` // Select a valid package code
6.  `cy.contains('Simpan DO').click()`
7.  `cy.contains('123456789').should('be.visible')` // Verify the new DO is in the list
8.  `cy.contains('Export CSV').click()`
9.  `cy.readFile('cypress/downloads/delivery_orders.csv').should('contain', '123456789')` // Verify file content

---

```