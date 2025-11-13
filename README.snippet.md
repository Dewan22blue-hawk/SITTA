---

## ✨ Features & Enhancements

This application has been significantly upgraded to a professional-grade inventory and order management system.

### Major UI/UX Overhaul
- **Modern Light Theme:** A new, clean, and responsive light theme has been implemented as the default, with an optional dark mode.
- **New Layout:** A modern, application-style layout with a persistent sidebar and header for easy navigation.
- **Icons:** All icons have been replaced with the beautiful and semantic `lucide-vue-next` icon set.
- **Typography:** Uses the `Inter` font family for excellent readability.

### 🚀 New Dashboard Page
- **Animated Hero:** A subtle, GPU-friendly animated background provides a modern touch.
- **KPIs:** At-a-glance Key Performance Indicators for Total Stock, Low Stock, Total DOs, and Estimated Revenue.
- **Interactive Charts:**
  - **Doughnut Chart:** Shows the distribution of stock status (Aman, Menipis, Kosong).
  - **Bar Chart:** Displays the top 5 most popular packages.

### 📦 Enhanced Stok Management
- **Bulk Actions:** Select multiple items in the table to perform bulk operations (Export, Delete, etc. - functionality is ready to be extended).
- **Robust Validation:** All forms now use `VeeValidate` with `Zod` schemas for real-time, user-friendly validation.
- **Improved Modals:** Cleaner and more accessible modals for adding and editing stock.
- **CSV Import/Export:** Easily import new stock data from a CSV file or export the entire inventory.

### 🚚 Improved DO Tracking
- **Live Previews:** The "Create DO" form now shows a live preview of the auto-generated DO number.
- **Status System:** Delivery Orders now have a status (`Pending`, `Shipped`, `Delivered`) and a history, preparing for a timeline view.
- **Advanced Filtering:** Filter the DO list by search term, date, or status.

### 💾 Data Persistence
- **Versioned Storage:** `localStorage` keys are now versioned to allow for smoother data migration in future updates.
- **Backup & Restore:** Functionality to export and import all application data as a JSON file has been added to the storage utility.

---

## 🧪 How to Test

### Dashboard
1.  Go to the **Dashboard**.
2.  Verify that the KPI cards show correct numbers based on the data in Stok and Tracking.
3.  Check that the charts render correctly.
4.  Add a new DO and see if the "Estimasi Pendapatan" and "Top 5 Paket" charts update.

### Manajemen Stok
1.  Go to the **Stok** page.
2.  **Add Item:** Click "Tambah Stok". Try to submit an empty form or with invalid data (e.g., negative quantity, non-unique code) and verify the validation messages.
3.  **Edit Item:** Click the pencil icon on a row to edit. Verify validation works here as well.
4.  **Bulk Selection:** Check the boxes next to a few rows. A panel for bulk actions should appear (Note: The actions themselves are placeholders to be implemented).
5.  **Export CSV:** Click "Export CSV" to download the current stock list.
6.  **Import CSV:** (Manual test) Create a CSV file with headers `kode,judul,kategori,upbjj,harga,qty,safety`. Click "Import CSV" and select the file. The new data should appear in the table.

### Tracking DO
1.  Go to the **Tracking** page.
2.  **Create DO:** Fill out the form. Notice the DO number is pre-filled. Try to submit with invalid data (e.g., invalid NIM).
3.  **Filtering:** Use the search, date, and status filters to verify that the list updates correctly.
4.  **Export CSV:** Click "Export CSV" to download the current list of delivery orders.

---