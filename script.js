(function () {
  'use strict';

  const STORAGE_KEYS = {
    PRODUCTS: 'lankapos_products',
    CATEGORIES: 'lankapos_categories',
    SALES: 'lankapos_sales',
    SETTINGS: 'lankapos_settings',
    CREDITS: 'lankapos_credits',
  };

  const DEFAULT_CATEGORIES = [
    { id: 'cat_grocery', name: 'Grocery / සිල්ලර බඩු', isDefault: true },
    { id: 'cat_beverages', name: 'Beverages & Snacks / බීම සහ කෙටි කෑම', isDefault: true },
    { id: 'cat_household', name: 'Household / ගෘහ භාණ්ඩ', isDefault: true },
    { id: 'cat_stationery', name: 'Stationery / ලිපිද්‍රව්‍ය', isDefault: true },
    { id: 'cat_other', name: 'Other / වෙනත්', isDefault: true },
  ];

  const DEFAULT_PRODUCTS = [
    { id: 'p_sugar', code: 'SUG1', name: 'Sugar 1kg / සීනි 1kg', categoryId: 'cat_grocery', costPrice: 230, sellPrice: 260, stock: 25, image: '' },
    { id: 'p_dhal', code: 'DHL1', name: 'Dhal 1kg / පරිප්පු 1kg', categoryId: 'cat_grocery', costPrice: 300, sellPrice: 340, stock: 18, image: '' },
    { id: 'p_soap', code: 'SUN1', name: 'Sunlight Soap / සන්ලයිට් සබන්', categoryId: 'cat_household', costPrice: 120, sellPrice: 145, stock: 4, image: '' },
    { id: 'p_tea', code: 'TEA1', name: 'Tea Leaves 100g / තේ කොළ 100g', categoryId: 'cat_beverages', costPrice: 240, sellPrice: 290, stock: 15, image: '' },
    { id: 'p_cracker', code: 'CRM1', name: 'Cream Cracker / ක්‍රීම් ක්‍රැකර්', categoryId: 'cat_beverages', costPrice: 165, sellPrice: 200, stock: 20, image: '' },
  ];

  const I18N = {
    en: {
      offlineBadge: 'Offline · Saved Locally',
      navHome: 'Home',
      navSell: 'Sell (Counter)',
      navBills: 'Bill History',
      navProducts: 'Products & Inventory',
      navCredits: 'Credit Book (ණය පොත)',
      navSettings: 'Settings & Backup',
      dashTitle: "Today's Overview",
      dashNewBill: 'New Sale / Counter',
      kpiTodaySales: "Today's Sales",
      kpiSalesHint: 'All payment methods',
      kpiTxCount: 'Transactions',
      kpiGrossProfit: 'Gross Profit',
      kpiCreditDue: 'Credit Due (ණය)',
      chartTitle: 'Last 7 Days Sales',
      chartSub: 'Daily revenue in Sri Lankan Rupees',
      paymentBreakdown: 'Today by Payment',
      paymentBreakdownSub: 'Collected vs credit issued',
      lowStockAlertLabel: 'Low Stock Items (< 5)',
      recentBills: 'Recent Bills',
      quickAddBtn: 'Quick Add',
      filterLowStock: 'Show Low Stock',
      filterShowAll: 'Show All Items',
      currentBill: 'Current Bill',
      clearBill: 'Clear Bill',
      subtotal: 'Subtotal',
      grandTotal: 'Grand Total',
      paymentMethod: 'Payment Method',
      payCash: 'Cash',
      payQr: 'QR / Transfer',
      payCard: 'Card',
      payCredit: 'Credit (ණයට)',
      cashReceived: 'Cash Received (Rs.) *',
      exactBtn: 'Exact',
      changeDue: 'Balance / Change',
      creditCustomerName: 'Customer Name *',
      creditCustomerPhone: 'Phone Number',
      creditAdvancePaid: 'Paid Now (Optional)',
      creditAddedToBook: 'Added to Credit Book',
      completeSale: 'Complete Sale',
      prodTitle: 'Products & Inventory',
      addNewItem: 'Add New Item',
      filterAll: 'All',
      filterLow: 'Low (<5)',
      filterOut: 'Out (0)',
      colItem: 'Product',
      colCost: 'Cost (Rs.)',
      colPrice: 'Selling (Rs.)',
      colStock: 'Stock',
      colActions: 'Quick Restock & Edit',
      creditBookTitle: 'Credit Book (ණය පොත)',
      creditBookSub: 'Track customer balances and settle payments easily.',
      creditTotalDue: 'Total Balance Due',
      creditOpenAccounts: 'Customers With Balance',
      creditCollectedToday: 'Settled Today',
      creditFilterDue: 'Balance Due',
      creditFilterAll: 'All Customers',
      settingsTitle: 'Settings & Backup',
      settingsSub: 'Manage shop receipt details, language, and offline JSON backups.',
      shopDetailsTitle: 'Shop Profile',
      shopDetailsSub: 'Shown in the sidebar and printed on receipts.',
      shopNameLabel: 'Shop Name',
      shopInfoLabel: 'Address & Phone',
      saveShopBtn: 'Save Shop Details',
      languageTitle: 'Interface Language',
      languageSub: 'Switch labels between English and Sinhala anytime. Item names work in both languages.',
      backupTitle: 'Offline JSON Backup',
      backupSub: 'Export all products, sales history, credit book, and settings to a file, or restore a previous backup.',
      exportBackupBtn: 'Export JSON Backup',
      importBackupBtn: 'Import JSON',
      viewBillBtn: 'View Bill',
      prodNameLabel: 'Item Name (English / සිංහල) *',
      prodCodeLabel: 'Short Code',
      prodCostLabel: 'Cost (Rs.) *',
      prodSellLabel: 'Selling (Rs.) *',
      prodStockLabel: 'Stock Qty *',
      quickRestock: 'Quick Restock',
      prodPhotoLabel: 'Product Photo (Optional)',
      removePhoto: 'Remove Photo',
      uploadPhotoBtn: 'Upload / Camera',
      deleteItemBtn: 'Delete Item',
      cancelBtn: 'Cancel',
      saveItemBtn: 'Save Item',
      receiptTitle: 'Receipt Summary',
      printReceiptBtn: 'Print Receipt',
      nextCustomerBtn: 'Clear / Next Customer',
      settleModalTitle: 'Settle Credit Payment',
      currentBalanceDue: 'Current Balance Due',
      amountPaidLabel: 'Amount Received (Rs.) *',
      payFullBtn: 'Full Balance',
      noteOptional: 'Note (Optional)',
      recordPaymentBtn: 'Record Payment',
      searchSellPh: 'Search item name or code (/)...',
      searchProdPh: 'Search products by name or code...',
      searchCreditPh: 'Search customer name or phone...',
      emptyCartTitle: 'Cart is empty',
      emptyCartSub: 'Tap products on the left to add them to the bill.',
      outOfStock: 'Out of stock',
      lowStock: 'Low',
      inStock: 'in stock',
      editBtn: 'Edit',
      settleBtn: 'Settle Payment',
      historyBtn: 'History',
      receiptBtn: 'Receipt',
      noBillsYet: 'No sales recorded yet. Open the Sell counter to record your first bill.',
      noProductsMatch: 'No matching products found.',
      noCreditsMatch: 'No credit accounts found.',
      noCreditsHint: 'Select "Credit (ණයට)" at checkout to log a customer credit bill.',
      itemsWord: 'items',
      itemWord: 'item',
      qrNotice: 'Verify the QR / Bank transfer confirmation before completing the sale.',
      cardNotice: 'Confirm card terminal approval before completing the sale.',
      errCashReq: 'Please enter the Cash Received amount (or tap Exact).',
      errCashShort: 'Cash received is less than the Grand Total.',
      errCustomerReq: 'Please enter the customer name for a Credit (ණයට) sale.',
      errAdvanceHigh: 'Paid Now amount cannot exceed the Grand Total.',
      deleteConfirmMsg: 'Click Delete Item again to permanently remove this product.',
      toastSaved: 'Saved successfully.',
      toastAdded: 'Product added to inventory.',
      toastDeleted: 'Product deleted.',
      toastRestocked: 'Stock updated.',
      toastBackupExported: 'Backup JSON downloaded.',
      toastBackupImported: 'Backup restored successfully.',
      toastBackupInvalid: 'Invalid backup JSON file.',
      toastCreditSettled: 'Credit payment recorded.',
      toastStockLimit: 'Maximum available stock reached.',
      toastPhotoError: 'Could not read image file.',
      toastPhotoInvalidUrl: 'Use an https:// image link or upload a file.',
      addModalTitle: 'Add New Item',
      editModalTitle: 'Edit Product',
      settledBadge: 'Settled',
      chargeLabel: 'Credit Sale',
      paymentLabel: 'Payment',
      viewAllBtn: 'View All',
      billsTitle: 'Bill History',
      searchBillsPh: 'Search Bill ID (e.g. LP-1001) or item name...',
      clearDateBtn: 'Clear',
      colBillId: 'Bill ID',
      colDateTime: 'Date & Time',
      colPayMethod: 'Payment',
      colItemCount: 'Items',
      colTotal: 'Total',
      colReceipt: 'Receipt',
      noBillsMatch: 'No matching bills found.',
      billsCountWord: 'bills',
      billCountWord: 'bill',
      shareWhatsappBtn: 'Share via WhatsApp',
      voidBillBtn: 'Void / Cancel Bill',
      voidConfirmTitle: 'Void / Cancel Bill',
      voidConfirmMsg: 'Are you sure you want to cancel this bill?',
      voidConfirmNote: 'The sale will be removed from reports and item quantities will be restored to inventory.',
      keepBillBtn: 'Keep Bill',
      confirmVoidBtn: 'Yes, Cancel Bill',
      toastBillVoided: 'Bill cancelled and stock restored.',
      waThankYou: 'Thank you for shopping with us!',
      lowStockBadge: 'Low Stock',
      lowStockModalTitle: 'Low Stock Items (< 5)',
      lowStockModalSub: 'Quickly restock items running low without leaving this screen.',
      lowStockAllGoodTitle: 'All items are well stocked',
      lowStockAllGoodSub: 'No products currently have stock below 5.',
      quickRestockBtn: '+ Restock',
      addStockBtn: 'Add',
      openInventoryBtn: 'View in Inventory',
      closeBtn: 'Close',
      remainingLabel: 'left',
      toastLowStockPrefix: 'Low stock alert:',
      toastMoreItems: 'more',
      downloadReceiptBtn: 'Download Receipt',
      downloadPngOption: 'Download as PNG (Image)',
      downloadPdfOption: 'Download as PDF',
      toastDownloadedPng: 'Receipt PNG downloaded.',
      toastDownloadedPdf: 'Receipt PDF downloaded.',
      toastDownloadError: 'Could not generate receipt file.',
      manageCategoriesBtn: 'Manage Categories',
      manageCategoriesTitle: 'Manage Categories',
      manageCategoriesSub: 'Organize products into categories for faster billing.',
      prodCategoryLabel: 'Category',
      addCategoryBtn: 'Add',
      newCategoryPh: 'e.g. Dairy / කිරි ආහාර',
      createNewCategoryOption: '+ Create New Category',
      defaultCategoryBadge: 'Default',
      deleteCategoryBtn: 'Delete',
      uncategorizedLabel: 'Uncategorized',
      noCategoriesYet: 'No categories yet. Add one above.',
      toastCategoryAdded: 'Category added.',
      toastCategoryExists: 'That category already exists.',
      toastCategoryDeleted: 'Category deleted.',
      bulkImportCsvBtn: 'Bulk Import (CSV)',
      csvModalTitle: 'Bulk Import Products (CSV)',
      csvModalSub: 'Upload hundreds or thousands of items at once into offline storage.',
      csvFormatLabel: 'Required Columns',
      downloadSampleCsvBtn: 'Download Sample CSV',
      csvFormatHint: 'Supports English & Sinhala text (UTF-8). New categories are created automatically.',
      csvChooseFile: 'Choose a .csv file to upload',
      csvFileHint: 'Preview items before adding them to inventory',
      csvImportConfirmBtn: 'Import Items',
      csvReadyLabel: 'ready to import',
      csvSkippedLabel: 'skipped',
      csvNewCatsLabel: 'new categories',
      csvSampleDownloaded: 'Sample CSV downloaded.',
      csvNoValidRows: 'No valid product rows found in this CSV file.',
      csvReadError: 'Could not read CSV file.',
      csvImportedToast: 'products imported successfully.',
      csvImportingLabel: 'Importing...',
      showingLabel: 'Showing',
      ofLabel: 'of',
      loadMoreBtn: 'Load More',
      prevBtn: 'Previous',
      nextBtn: 'Next',
      pageLabel: 'Page',
    },
    si: {
      offlineBadge: 'ඕෆ්ලයින් · මෙහි සුරැකේ',
      navHome: 'මුල් පිටුව',
      navSell: 'විකුණුම් (කවුන්ටරය)',
      navBills: 'බිල් ඉතිහාසය',
      navProducts: 'භාණ්ඩ හා තොග',
      navCredits: 'ණය පොත (Credit)',
      navSettings: 'සැකසුම් සහ බැකප්',
      dashTitle: 'අද දින සාරාංශය',
      dashNewBill: 'නව බිලක් / විකුණුම්',
      kpiTodaySales: 'අද විකුණුම්',
      kpiSalesHint: 'සියලුම ගෙවීම් ක්‍රම',
      kpiTxCount: 'බිල්පත් ගණන',
      kpiGrossProfit: 'අද දළ ලාභය',
      kpiCreditDue: 'ලැබිය යුතු ණය',
      chartTitle: 'පසුගිය දින 7 විකුණුම්',
      chartSub: 'දෛනික ආදායම (රුපියල්)',
      paymentBreakdown: 'අද ගෙවීම් වර්ග',
      paymentBreakdownSub: 'ලැබුණු මුදල් හා ණය',
      lowStockAlertLabel: 'අඩු තොග භාණ්ඩ (< 5)',
      recentBills: 'මෑත බිල්පත්',
      quickAddBtn: 'නව භාණ්ඩයක්',
      filterLowStock: 'අඩු තොග පමණක්',
      filterShowAll: 'සියලුම භාණ්ඩ',
      currentBill: 'වත්මන් බිල',
      clearBill: 'බිල හිස් කරන්න',
      subtotal: 'උප එකතුව',
      grandTotal: 'මුළු එකතුව',
      paymentMethod: 'ගෙවීම් ක්‍රමය',
      payCash: 'මුදල් (Cash)',
      payQr: 'QR / බැංකු',
      payCard: 'කාඩ්පත්',
      payCredit: 'ණයට (Credit)',
      cashReceived: 'ලැබුණු මුදල (Rs.) *',
      exactBtn: 'නියමිත මුදල',
      changeDue: 'ඉතිරි මුදල',
      creditCustomerName: 'පාරිභෝගිකයාගේ නම *',
      creditCustomerPhone: 'දුරකථන අංකය',
      creditAdvancePaid: 'දැන් ගෙවූ මුදල',
      creditAddedToBook: 'ණය පොතට එකතු වන මුදල',
      completeSale: 'විකිණීම සම්පූර්ණ කරන්න',
      prodTitle: 'භාණ්ඩ හා තොග කළමනාකරණය',
      addNewItem: 'නව භාණ්ඩයක්',
      filterAll: 'සියල්ල',
      filterLow: 'අඩු (<5)',
      filterOut: 'අවසන් (0)',
      colItem: 'භාණ්ඩය',
      colCost: 'ගත් මිල (Rs.)',
      colPrice: 'විකුණුම් මිල (Rs.)',
      colStock: 'තොගය',
      colActions: 'තොග එකතු කිරීම / සංස්කරණය',
      creditBookTitle: 'ණය පොත (Credit Book)',
      creditBookSub: 'පාරිභෝගික ණය ශේෂයන් බලන්න සහ ගෙවීම් පහසුවෙන් සටහන් කරන්න.',
      creditTotalDue: 'මුළු ලැබිය යුතු ණය',
      creditOpenAccounts: 'ණය ඇති පාරිභෝගිකයන්',
      creditCollectedToday: 'අද අයවූ ණය',
      creditFilterDue: 'ශේෂය ඇති අය',
      creditFilterAll: 'සියලුම පාරිභෝගිකයන්',
      settingsTitle: 'සැකසුම් සහ බැකප්',
      settingsSub: 'කඩයේ විස්තර, භාෂාව සහ JSON බැකප් පාලනය කරන්න.',
      shopDetailsTitle: 'කඩයේ විස්තර',
      shopDetailsSub: 'පැති තීරුවේ සහ මුද්‍රිත රිසිට්පතේ දිස්වේ.',
      shopNameLabel: 'කඩයේ නම',
      shopInfoLabel: 'ලිපිනය සහ දුරකථන අංකය',
      saveShopBtn: 'විස්තර සුරකින්න',
      languageTitle: 'මෘදුකාංග භාෂාව',
      languageSub: 'ඕනෑම වේලාවක ඉංග්‍රීසි සහ සිංහල අතර මාරු වන්න.',
      backupTitle: 'ඕෆ්ලයින් JSON බැකප්',
      backupSub: 'සියලුම භාණ්ඩ, විකුණුම්, ණය පොත සහ සැකසුම් ගොනුවකට සුරකින්න හෝ නැවත ලබාගන්න.',
      exportBackupBtn: 'JSON බැකප් ගන්න',
      importBackupBtn: 'JSON ආයාත කරන්න',
      viewBillBtn: 'බිල බලන්න',
      prodNameLabel: 'භාණ්ඩයේ නම (English / සිංහල) *',
      prodCodeLabel: 'කෙටි කේතය',
      prodCostLabel: 'ගත් මිල (Rs.) *',
      prodSellLabel: 'විකුණුම් මිල (Rs.) *',
      prodStockLabel: 'තොග ප්‍රමාණය *',
      quickRestock: 'ඉක්මනින් තොග එකතු කරන්න',
      prodPhotoLabel: 'භාණ්ඩයේ ඡායාරූපය (අවශ්‍ය නම්)',
      removePhoto: 'ඡායාරූපය ඉවත් කරන්න',
      uploadPhotoBtn: 'ඡායාරූපය තෝරන්න',
      deleteItemBtn: 'භාණ්ඩය මකන්න',
      cancelBtn: 'අවලංගු කරන්න',
      saveItemBtn: 'සුරකින්න',
      receiptTitle: 'රිසිට්පත් සාරාංශය',
      printReceiptBtn: 'රිසිට්පත මුද්‍රණය',
      nextCustomerBtn: 'ඊළඟ පාරිභෝගිකයා',
      settleModalTitle: 'ණය ගෙවීම සටහන් කරන්න',
      currentBalanceDue: 'දැනට ඇති ණය ශේෂය',
      amountPaidLabel: 'ලැබුණු මුදල (Rs.) *',
      payFullBtn: 'සම්පූර්ණ ශේෂය',
      noteOptional: 'සටහන (අවශ්‍ය නම්)',
      recordPaymentBtn: 'ගෙවීම සුරකින්න',
      searchSellPh: 'භාණ්ඩයේ නම හෝ කේතය සොයන්න (/)...',
      searchProdPh: 'භාණ්ඩ නම හෝ කේතය සොයන්න...',
      searchCreditPh: 'පාරිභෝගික නම හෝ දුරකථනය සොයන්න...',
      emptyCartTitle: 'බිල හිස්ය',
      emptyCartSub: 'වම් පසින් භාණ්ඩ තෝරා බිලට එකතු කරන්න.',
      outOfStock: 'තොග අවසන්',
      lowStock: 'අඩුයි',
      inStock: 'තොග ඇත',
      editBtn: 'සංස්කරණය',
      settleBtn: 'ගෙවීමක් සටහන් කරන්න',
      historyBtn: 'විස්තර',
      receiptBtn: 'රිසිට්පත',
      noBillsYet: 'තවම විකුණුම් නොමැත. පළමු බිල සෑදීමට විකුණුම් කවුන්ටරයට යන්න.',
      noProductsMatch: 'ගැලපෙන භාණ්ඩ හමු නොවීය.',
      noCreditsMatch: 'ණය ගිණුම් හමු නොවීය.',
      noCreditsHint: 'ණය බිලක් සටහන් කිරීමට විකුණුම් තිරයේ "ණයට (Credit)" තෝරන්න.',
      itemsWord: 'භාණ්ඩ',
      itemWord: 'භාණ්ඩය',
      qrNotice: 'විකිණීම සම්පූර්ණ කිරීමට පෙර QR / බැංකු මාරු තහවුරු වී ඇති බව පරීක්ෂා කරන්න.',
      cardNotice: 'විකිණීම සම්පූර්ණ කිරීමට පෙර කාඩ්පත් ගෙවීම අනුමත වූ බව තහවුරු කරන්න.',
      errCashReq: 'කරුණාකර ලැබුණු මුදල ඇතුළත් කරන්න (හෝ "නියමිත මුදල" ඔබන්න).',
      errCashShort: 'ලැබුණු මුදල මුළු එකතුවට වඩා අඩුයි.',
      errCustomerReq: 'ණයට විකිණීම සඳහා පාරිභෝගිකයාගේ නම ඇතුළත් කරන්න.',
      errAdvanceHigh: 'දැන් ගෙවූ මුදල මුළු එකතුව ඉක්මවිය නොහැක.',
      deleteConfirmMsg: 'ස්ථිරවම මැකීමට "භාණ්ඩය මකන්න" නැවත ඔබන්න.',
      toastSaved: 'සාර්ථකව සුරකින ලදී.',
      toastAdded: 'නව භාණ්ඩය එකතු කරන ලදී.',
      toastDeleted: 'භාණ්ඩය මකා දමන ලදී.',
      toastRestocked: 'තොගය යාවත්කාලීන කරන ලදී.',
      toastBackupExported: 'බැකප් JSON ගොනුව බාගත විය.',
      toastBackupImported: 'බැකප් දත්ත සාර්ථකව ප්‍රතිසාධනය විය.',
      toastBackupInvalid: 'වලංගු නොවන බැකප් ගොනුවකි.',
      toastCreditSettled: 'ණය ගෙවීම සටහන් කරන ලදී.',
      toastStockLimit: 'පවතින උපරිම තොග ප්‍රමාණයට ළඟා විය.',
      toastPhotoError: 'ඡායාරූපය කියවීමට නොහැකි විය.',
      toastPhotoInvalidUrl: 'https:// සබැඳියක් හෝ ඡායාරූප ගොනුවක් භාවිතා කරන්න.',
      addModalTitle: 'නව භාණ්ඩයක් එකතු කරන්න',
      editModalTitle: 'භාණ්ඩය සංස්කරණය',
      settledBadge: 'පියවා ඇත',
      chargeLabel: 'ණය විකිණීම',
      paymentLabel: 'ගෙවීම',
      viewAllBtn: 'සියල්ල බලන්න',
      billsTitle: 'බිල් ඉතිහාසය',
      searchBillsPh: 'බිල් අංකය (LP-1001) හෝ භාණ්ඩයේ නම සොයන්න...',
      clearDateBtn: 'ඉවත් කරන්න',
      colBillId: 'බිල් අංකය',
      colDateTime: 'දිනය සහ වේලාව',
      colPayMethod: 'ගෙවීම් ක්‍රමය',
      colItemCount: 'භාණ්ඩ',
      colTotal: 'මුළු මුදල',
      colReceipt: 'රිසිට්පත',
      noBillsMatch: 'ගැලපෙන බිල්පත් හමු නොවීය.',
      billsCountWord: 'බිල්පත්',
      billCountWord: 'බිල්පත',
      shareWhatsappBtn: 'WhatsApp හරහා යවන්න',
      voidBillBtn: 'බිල අවලංගු කරන්න',
      voidConfirmTitle: 'බිල අවලංගු කිරීම',
      voidConfirmMsg: 'ඔබට මෙම බිල අවලංගු කිරීමට අවශ්‍ය බව විශ්වාසද?',
      voidConfirmNote: 'මෙම විකිණීම වාර්තා වලින් ඉවත් වී භාණ්ඩ ප්‍රමාණයන් නැවත තොගයට එකතු වේ.',
      keepBillBtn: 'තබා ගන්න',
      confirmVoidBtn: 'ඔව්, අවලංගු කරන්න',
      toastBillVoided: 'බිල අවලංගු කර තොගය නැවත සකසන ලදී.',
      waThankYou: 'අප හා සම්බන්ධ වූවාට ස්තුතියි!',
      lowStockBadge: 'තොග අඩුයි',
      lowStockModalTitle: 'අඩු තොග භාණ්ඩ (< 5)',
      lowStockModalSub: 'මෙම පිටුවෙන් පිට නොවී අඩු තොග භාණ්ඩ ඉක්මනින් එකතු කරන්න.',
      lowStockAllGoodTitle: 'සියලුම භාණ්ඩ ප්‍රමාණවත්ය',
      lowStockAllGoodSub: 'දැනට තොගය 5 ට අඩු භාණ්ඩ කිසිවක් නොමැත.',
      quickRestockBtn: '+ තොග එකතු',
      addStockBtn: 'එකතු කරන්න',
      openInventoryBtn: 'තොග ලැයිස්තුව බලන්න',
      closeBtn: 'වසන්න',
      remainingLabel: 'ඉතිරි',
      toastLowStockPrefix: 'අඩු තොග අනතුරු ඇඟවීම:',
      toastMoreItems: 'තවත්',
      downloadReceiptBtn: 'රිසිට්පත බාගන්න',
      downloadPngOption: 'PNG (පින්තූරය) ලෙස බාගන්න',
      downloadPdfOption: 'PDF ලෙස බාගන්න',
      toastDownloadedPng: 'රිසිට්පත් PNG ගොනුව බාගත විය.',
      toastDownloadedPdf: 'රිසිට්පත් PDF ගොනුව බාගත විය.',
      toastDownloadError: 'රිසිට්පත සෑදීමට නොහැකි විය.',
      manageCategoriesBtn: 'කාණ්ඩ පාලනය',
      manageCategoriesTitle: 'කාණ්ඩ පාලනය',
      manageCategoriesSub: 'වේගවත් බිල්පත් කිරීම සඳහා භාණ්ඩ කාණ්ඩගත කරන්න.',
      prodCategoryLabel: 'කාණ්ඩය',
      addCategoryBtn: 'එකතු කරන්න',
      newCategoryPh: 'උදා: කිරි ආහාර / Dairy',
      createNewCategoryOption: '+ නව කාණ්ඩයක් සාදන්න',
      defaultCategoryBadge: 'පෙරනිමි',
      deleteCategoryBtn: 'මකන්න',
      uncategorizedLabel: 'වර්ග නොකළ',
      noCategoriesYet: 'තවම කාණ්ඩ නොමැත. ඉහතින් එකතු කරන්න.',
      toastCategoryAdded: 'නව කාණ්ඩය එකතු කරන ලදී.',
      toastCategoryExists: 'එම කාණ්ඩය දැනටමත් පවතී.',
      toastCategoryDeleted: 'කාණ්ඩය මකන ලදී.',
      bulkImportCsvBtn: 'CSV ආයාත කරන්න',
      csvModalTitle: 'CSV මඟින් භාණ්ඩ එකතු කරන්න',
      csvModalSub: 'භාණ්ඩ සිය ගණනක් හෝ දහස් ගණනක් එකවර ඕෆ්ලයින් ගබඩාවට එකතු කරන්න.',
      csvFormatLabel: 'අවශ්‍ය තීරු (Columns)',
      downloadSampleCsvBtn: 'නියැදි CSV බාගන්න',
      csvFormatHint: 'ඉංග්‍රීසි සහ සිංහල (UTF-8) සහය දක්වයි. නව කාණ්ඩ ස්වයංක්‍රීයව සෑදේ.',
      csvChooseFile: 'උඩුගත කිරීමට .csv ගොනුවක් තෝරන්න',
      csvFileHint: 'එකතු කිරීමට පෙර භාණ්ඩ පරීක්ෂා කළ හැක',
      csvImportConfirmBtn: 'භාණ්ඩ ආයාත කරන්න',
      csvReadyLabel: 'එකතු කිරීමට සූදානම්',
      csvSkippedLabel: 'මඟ හරින ලද',
      csvNewCatsLabel: 'නව කාණ්ඩ',
      csvSampleDownloaded: 'නියැදි CSV ගොනුව බාගත විය.',
      csvNoValidRows: 'මෙම CSV ගොනුවේ වලංගු භාණ්ඩ දත්ත හමු නොවීය.',
      csvReadError: 'CSV ගොනුව කියවීමට නොහැකි විය.',
      csvImportedToast: 'භාණ්ඩ සාර්ථකව ආයාත කරන ලදී.',
      csvImportingLabel: 'ආයාත වෙමින්...',
      showingLabel: 'පෙන්වන්නේ',
      ofLabel: '/',
      loadMoreBtn: 'තවත් පෙන්වන්න',
      prevBtn: 'පෙර',
      nextBtn: 'ඊළඟ',
      pageLabel: 'පිටුව',
    },
  };

  const SELL_PAGE_SIZE = 40;
  const PROD_PAGE_SIZE = 50;
  const BILLS_PAGE_SIZE = 50;

  const state = {
    activeTab: 'sell',
    products: [],
    categories: [],
    sales: [],
    credits: [],
    settings: { shopName: 'Lanka Retail Mart', shopInfo: '', lang: 'en', sidebarCollapsed: false },
    cart: [],
    paymentMethod: 'cash',
    sellSearch: '',
    sellLowOnly: false,
    sellCategory: 'all',
    sellVisibleCount: SELL_PAGE_SIZE,
    billsSearch: '',
    billsDate: '',
    billsPayFilter: 'all',
    billsPage: 1,
    prodSearch: '',
    prodFilter: 'all',
    prodCategory: 'all',
    prodPage: 1,
    lastProdCategoryId: 'cat_other',
    selectNewCategoryInProductModal: false,
    creditSearch: '',
    creditFilter: 'due',
    expandedCredits: {},
    editingImageData: '',
    deleteConfirmArmed: false,
    lastReceiptSale: null,
    billVisible: false,
    restockOpenId: null,
    pendingCsvImport: null,
  };

  const $ = (id) => document.getElementById(id);

  function t(key) {
    const dict = I18N[state.settings.lang] || I18N.en;
    return dict[key] !== undefined ? dict[key] : (I18N.en[key] || key);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeImageUrl(url) {
    if (typeof url !== 'string') return '';
    const trimmed = url.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('data:image/')) return trimmed;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return '';
  }

  function formatRs(amount) {
    const num = Number(amount) || 0;
    return 'Rs. ' + num.toLocaleString('en-LK', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function dayKey(dateInput) {
    const d = dateInput ? new Date(dateInput) : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function formatShortDate(iso) {
    try {
      return new Date(iso).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  }

  function payMethodLabel(method) {
    if (method === 'qr') return t('payQr');
    if (method === 'card') return t('payCard');
    if (method === 'credit') return t('payCredit');
    return t('payCash');
  }

  let toastTimer = null;
  function showToast(msg, variant) {
    const el = $('toast');
    el.textContent = msg;
    if (variant === 'warning') {
      el.className = 'fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-amber-900 border border-amber-400/50 text-amber-50 text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg max-w-[92vw] text-center transition-all';
    } else {
      el.className = 'fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-slate-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg max-w-[92vw] text-center transition-all';
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), variant === 'warning' ? 4400 : 2600);
  }

  function safeJsonParse(raw, fallback) {
    if (raw === null || raw === undefined) return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function normalizeCategory(c, idx) {
    return {
      id: String(c.id || ('cat_' + Date.now() + '_' + idx)),
      name: String(c.name || '').trim().slice(0, 60),
      isDefault: Boolean(c.isDefault),
    };
  }

  function ensureValidCategoryId(catId) {
    if (catId && state.categories.some((c) => c.id === catId)) return catId;
    const other = state.categories.find((c) => c.id === 'cat_other');
    if (other) return other.id;
    return state.categories[0] ? state.categories[0].id : '';
  }

  function getCategoryName(catId) {
    const found = state.categories.find((c) => c.id === catId);
    return found ? found.name : t('uncategorizedLabel');
  }

  function normalizeProduct(p, idx) {
    return {
      id: String(p.id || ('p_' + Date.now() + '_' + idx)),
      code: String(p.code || '').trim().slice(0, 20),
      name: String(p.name || 'Item').trim().slice(0, 90),
      categoryId: p.categoryId ? String(p.categoryId) : '',
      costPrice: Math.max(0, Number(p.costPrice) || 0),
      sellPrice: Math.max(0, Number(p.sellPrice) || 0),
      stock: Math.max(0, Math.floor(Number(p.stock) || 0)),
      image: sanitizeImageUrl(p.image || ''),
    };
  }

  /* ==================== INDEXEDDB STORAGE ENGINE ==================== */
  const IDB_NAME = 'LankaPOS_DB';
  const IDB_VERSION = 1;
  const IDB_STORES = ['products', 'categories', 'sales', 'credits', 'settings', 'meta'];
  let dbPromise = null;
  let idbUnavailable = false;

  function openDatabase() {
    if (idbUnavailable || !('indexedDB' in window)) {
      idbUnavailable = true;
      return Promise.resolve(null);
    }
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('products')) db.createObjectStore('products', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('categories')) db.createObjectStore('categories', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('sales')) db.createObjectStore('sales', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('credits')) db.createObjectStore('credits', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('settings')) db.createObjectStore('settings', { keyPath: 'key' });
          if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'key' });
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => {
          idbUnavailable = true;
          resolve(null);
        };
        req.onblocked = () => {
          idbUnavailable = true;
          resolve(null);
        };
      } catch {
        idbUnavailable = true;
        resolve(null);
      }
    });
    return dbPromise;
  }

  function idbGetAll(storeName) {
    return openDatabase().then((db) => {
      if (!db) return null;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(storeName, 'readonly');
          const req = tx.objectStore(storeName).getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
    });
  }

  function idbGet(storeName, key) {
    return openDatabase().then((db) => {
      if (!db) return null;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(storeName, 'readonly');
          const req = tx.objectStore(storeName).get(key);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
    });
  }

  function idbPut(storeName, record) {
    return openDatabase().then((db) => {
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(storeName, 'readwrite');
          tx.objectStore(storeName).put(record);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    });
  }

  function idbPutMany(storeName, records) {
    if (!Array.isArray(records) || records.length === 0) return Promise.resolve(true);
    return openDatabase().then((db) => {
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(storeName, 'readwrite');
          const store = tx.objectStore(storeName);
          for (let i = 0; i < records.length; i++) store.put(records[i]);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    });
  }

  function idbDelete(storeName, key) {
    return openDatabase().then((db) => {
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(storeName, 'readwrite');
          tx.objectStore(storeName).delete(key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    });
  }

  function idbReplaceAll(storeName, records) {
    return openDatabase().then((db) => {
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(storeName, 'readwrite');
          const store = tx.objectStore(storeName);
          store.clear();
          if (Array.isArray(records)) {
            for (let i = 0; i < records.length; i++) store.put(records[i]);
          }
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    });
  }

  function loadFromLocalStorageFallback() {
    const rawCats = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    if (rawCats === null) {
      state.categories = DEFAULT_CATEGORIES.map((c, i) => normalizeCategory(c, i));
    } else {
      const parsedCats = safeJsonParse(rawCats, []);
      state.categories = Array.isArray(parsedCats)
        ? parsedCats.map(normalizeCategory).filter((c) => c.name)
        : [];
    }

    const rawProducts = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (rawProducts === null) {
      state.products = DEFAULT_PRODUCTS.map((p, i) => normalizeProduct(p, i));
    } else {
      const parsed = safeJsonParse(rawProducts, []);
      state.products = Array.isArray(parsed)
        ? parsed.map((p, i) => {
            const np = normalizeProduct(p, i);
            np.categoryId = ensureValidCategoryId(np.categoryId);
            return np;
          })
        : [];
    }

    const parsedSales = safeJsonParse(localStorage.getItem(STORAGE_KEYS.SALES), []);
    state.sales = Array.isArray(parsedSales)
      ? parsedSales.map((s) => ({
          ...s,
          paymentMethod: s.paymentMethod || 'cash',
          items: Array.isArray(s.items) ? s.items : [],
          total: Number(s.total) || 0,
        }))
      : [];

    const parsedCredits = safeJsonParse(localStorage.getItem(STORAGE_KEYS.CREDITS), []);
    state.credits = Array.isArray(parsedCredits)
      ? parsedCredits.map((c) => ({
          id: String(c.id || ('cr_' + Date.now())),
          name: String(c.name || '').trim(),
          phone: String(c.phone || '').trim(),
          balanceDue: Math.max(0, Number(c.balanceDue) || 0),
          totalCredit: Math.max(0, Number(c.totalCredit) || 0),
          totalPaid: Math.max(0, Number(c.totalPaid) || 0),
          updatedAt: c.updatedAt || new Date().toISOString(),
          history: Array.isArray(c.history) ? c.history : [],
        }))
      : [];

    const savedSettings = safeJsonParse(localStorage.getItem(STORAGE_KEYS.SETTINGS), {});
    state.settings = {
      shopName: String(savedSettings.shopName || 'Lanka Retail Mart').trim() || 'Lanka Retail Mart',
      shopInfo: String(savedSettings.shopInfo || '').trim(),
      lang: savedSettings.lang === 'si' ? 'si' : 'en',
      sidebarCollapsed: Boolean(savedSettings.sidebarCollapsed),
    };
  }

  async function loadStorage() {
    const db = await openDatabase();
    if (!db) {
      loadFromLocalStorageFallback();
      return;
    }

    const migrated = await idbGet('meta', 'migrated');
    if (!migrated) {
      // Preserve any existing localStorage data, or seed defaults on first run
      loadFromLocalStorageFallback();
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORES, 'readwrite');
          const catStore = tx.objectStore('categories');
          const prodStore = tx.objectStore('products');
          const saleStore = tx.objectStore('sales');
          const credStore = tx.objectStore('credits');
          const setStore = tx.objectStore('settings');
          const metaStore = tx.objectStore('meta');
          state.categories.forEach((c) => catStore.put(c));
          state.products.forEach((p) => prodStore.put(p));
          state.sales.forEach((s) => saleStore.put(s));
          state.credits.forEach((c) => credStore.put(c));
          setStore.put({ key: 'app', ...state.settings });
          metaStore.put({ key: 'migrated', done: true, at: new Date().toISOString() });
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
      return;
    }

    const [cats, prods, sales, creds, savedSettingRow] = await Promise.all([
      idbGetAll('categories'),
      idbGetAll('products'),
      idbGetAll('sales'),
      idbGetAll('credits'),
      idbGet('settings', 'app'),
    ]);

    state.categories = Array.isArray(cats) ? cats.map(normalizeCategory).filter((c) => c.name) : [];
    state.products = Array.isArray(prods)
      ? prods.map((p, i) => {
          const np = normalizeProduct(p, i);
          np.categoryId = ensureValidCategoryId(np.categoryId);
          return np;
        })
      : [];
    state.sales = Array.isArray(sales)
      ? sales
          .map((s) => ({
            ...s,
            paymentMethod: s.paymentMethod || 'cash',
            items: Array.isArray(s.items) ? s.items : [],
            total: Number(s.total) || 0,
          }))
          .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
      : [];
    state.credits = Array.isArray(creds)
      ? creds
          .map((c) => ({
            id: String(c.id || ('cr_' + Date.now())),
            name: String(c.name || '').trim(),
            phone: String(c.phone || '').trim(),
            balanceDue: Math.max(0, Number(c.balanceDue) || 0),
            totalCredit: Math.max(0, Number(c.totalCredit) || 0),
            totalPaid: Math.max(0, Number(c.totalPaid) || 0),
            updatedAt: c.updatedAt || new Date().toISOString(),
            history: Array.isArray(c.history) ? c.history : [],
          }))
          .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
      : [];

    const s = savedSettingRow || {};
    state.settings = {
      shopName: String(s.shopName || 'Lanka Retail Mart').trim() || 'Lanka Retail Mart',
      shopInfo: String(s.shopInfo || '').trim(),
      lang: s.lang === 'si' ? 'si' : 'en',
      sidebarCollapsed: Boolean(s.sidebarCollapsed),
    };
  }

  function persistLocalFallback(key, value) {
    if (!idbUnavailable) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function saveCategories() {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.CATEGORIES, state.categories);
    return idbReplaceAll('categories', state.categories);
  }
  function persistCategory(cat) {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.CATEGORIES, state.categories);
    return idbPut('categories', cat);
  }
  function deleteCategoryRecord(id) {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.CATEGORIES, state.categories);
    return idbDelete('categories', id);
  }

  function saveProducts() {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.PRODUCTS, state.products);
    return idbReplaceAll('products', state.products);
  }
  function persistProduct(prod) {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.PRODUCTS, state.products);
    return idbPut('products', prod);
  }
  function persistProductsMany(list) {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.PRODUCTS, state.products);
    return idbPutMany('products', list);
  }
  function deleteProductRecord(id) {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.PRODUCTS, state.products);
    return idbDelete('products', id);
  }

  function saveSales() {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.SALES, state.sales);
    return idbReplaceAll('sales', state.sales);
  }
  function persistSale(sale) {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.SALES, state.sales);
    return idbPut('sales', sale);
  }
  function deleteSaleRecord(id) {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.SALES, state.sales);
    return idbDelete('sales', id);
  }

  function saveCredits() {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.CREDITS, state.credits);
    return idbReplaceAll('credits', state.credits);
  }
  function persistCredit(acc) {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.CREDITS, state.credits);
    return idbPut('credits', acc);
  }

  function saveSettings() {
    if (idbUnavailable) return persistLocalFallback(STORAGE_KEYS.SETTINGS, state.settings);
    return idbPut('settings', { key: 'app', ...state.settings });
  }

  function debounce(fn, waitMs) {
    let timer = null;
    return function () {
      const ctx = this;
      const args = arguments;
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(ctx, args), waitMs);
    };
  }

  function renderPaginationBar(containerId, totalItems, currentPage, pageSize, attrName) {
    const el = $(containerId);
    if (!el) return;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    if (totalItems <= pageSize) {
      el.classList.add('hidden');
      el.innerHTML = '';
      return;
    }
    const start = (currentPage - 1) * pageSize + 1;
    const end = Math.min(totalItems, currentPage * pageSize);
    el.className = 'pos-card px-4 py-3 flex flex-wrap items-center justify-between gap-2.5 text-xs';
    el.innerHTML =
      '<span class="num text-slate-500 font-medium">' +
      escapeHtml(t('showingLabel')) + ' ' + start + '–' + end + ' ' + escapeHtml(t('ofLabel')) + ' ' + totalItems +
      '</span>' +
      '<div class="inline-flex items-center gap-1.5">' +
      '<button type="button" ' + attrName + '="' + (currentPage - 1) + '" ' + (currentPage <= 1 ? 'disabled' : '') +
      ' class="min-h-[36px] px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed font-semibold text-slate-700">' +
      escapeHtml(t('prevBtn')) + '</button>' +
      '<span class="num px-2 font-semibold text-slate-700">' + escapeHtml(t('pageLabel')) + ' ' + currentPage + ' / ' + totalPages + '</span>' +
      '<button type="button" ' + attrName + '="' + (currentPage + 1) + '" ' + (currentPage >= totalPages ? 'disabled' : '') +
      ' class="min-h-[36px] px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed font-semibold text-slate-700">' +
      escapeHtml(t('nextBtn')) + '</button>' +
      '</div>';
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('read_failed'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('img_failed'));
        img.onload = () => {
          const maxDim = 280;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', 0.72));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ==================== SIDEBAR & NAVIGATION ==================== */
  function isDesktop() {
    return window.innerWidth >= 1024;
  }

  function applySidebarDesktopState() {
    document.body.classList.toggle('sidebar-collapsed', Boolean(state.settings.sidebarCollapsed));
  }

  function setMobileDrawerOpen(open) {
    const sidebar = $('sidebar');
    const backdrop = $('sidebar-backdrop');
    if (open) {
      sidebar.classList.remove('-translate-x-full');
      backdrop.classList.remove('hidden');
    } else {
      sidebar.classList.add('-translate-x-full');
      backdrop.classList.add('hidden');
    }
  }

  function toggleSidebar() {
    if (isDesktop()) {
      state.settings.sidebarCollapsed = !state.settings.sidebarCollapsed;
      saveSettings();
      applySidebarDesktopState();
    } else {
      const isClosed = $('sidebar').classList.contains('-translate-x-full');
      setMobileDrawerOpen(isClosed);
    }
  }

  function closeSidebar() {
    if (isDesktop()) {
      state.settings.sidebarCollapsed = true;
      saveSettings();
      applySidebarDesktopState();
    } else {
      setMobileDrawerOpen(false);
    }
  }

  function applyTranslations() {
    document.documentElement.lang = state.settings.lang === 'si' ? 'si' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    $('sell-search').placeholder = t('searchSellPh');
    $('bills-search').placeholder = t('searchBillsPh');
    $('prod-search').placeholder = t('searchProdPh');
    $('credit-search').placeholder = t('searchCreditPh');

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === state.settings.lang;
      const inHeader = Boolean(btn.closest('header'));
      const inSettings = Boolean(btn.closest('#view-settings'));
      const sizing = inHeader ? 'min-h-[34px] px-2.5 text-xs ' : inSettings ? 'min-h-[48px] text-sm border ' : 'min-h-[36px] text-xs ';
      btn.className =
        'lang-btn ' +
        sizing +
        'font-semibold rounded-lg transition-colors ' +
        (active ? 'bg-slate-900 text-white border-slate-900' : 'text-slate-600 hover:bg-slate-100 border-slate-200 bg-white');
    });
  }

  function switchTab(tab) {
    state.activeTab = tab;
    ['home', 'sell', 'bills', 'products', 'credits', 'settings'].forEach((v) => {
      const el = $('view-' + v);
      if (el) el.classList.toggle('hidden', v !== tab);
    });
    const titles = { home: 'navHome', sell: 'navSell', bills: 'navBills', products: 'navProducts', credits: 'navCredits', settings: 'navSettings' };
    $('topbar-page-title').textContent = t(titles[tab] || 'navSell');
    if (!isDesktop()) setMobileDrawerOpen(false);
    renderAll();
    updateMobileCartBar();
  }

  function renderSidebar() {
    $('sidebar-shop-name').textContent = state.settings.shopName;
    $('topbar-shop-subtitle').textContent = state.settings.shopName;

    const billsBadge = $('nav-bills-count');
    billsBadge.textContent = String(state.sales.length);
    billsBadge.classList.toggle('hidden', state.sales.length === 0);

    const lowCount = state.products.filter((p) => p.stock < 5).length;
    const lowBadge = $('nav-low-count');
    lowBadge.textContent = String(lowCount);
    lowBadge.classList.toggle('hidden', lowCount === 0);

    const openCredits = state.credits.filter((c) => c.balanceDue > 0).length;
    const creditBadge = $('nav-credit-count');
    creditBadge.textContent = String(openCredits);
    creditBadge.classList.toggle('hidden', openCredits === 0);

    const cartQty = state.cart.reduce((s, c) => s + c.qty, 0);
    const cartBadge = $('nav-cart-count');
    cartBadge.textContent = String(cartQty);
    cartBadge.classList.toggle('hidden', cartQty === 0);

    const todayStr = dayKey();
    const todayTotal = state.sales.filter((s) => dayKey(s.createdAt) === todayStr).reduce((acc, s) => acc + s.total, 0);
    $('sidebar-today-mini').textContent = formatRs(todayTotal);
    $('topbar-today-sales').textContent = formatRs(todayTotal);

    document.querySelectorAll('.nav-item').forEach((btn) => {
      const active = btn.getAttribute('data-nav') === state.activeTab;
      btn.classList.toggle('is-active', active);
    });
  }

  /* ==================== VIEW 1: HOME (DASHBOARD) ==================== */
  function renderHome() {
    const today = new Date();
    $('dash-date-label').textContent = today.toLocaleDateString(state.settings.lang === 'si' ? 'si-LK' : 'en-LK', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const todayStr = dayKey(today);
    const todaySales = state.sales.filter((s) => dayKey(s.createdAt) === todayStr);
    const revenue = todaySales.reduce((acc, s) => acc + s.total, 0);
    const itemsSold = todaySales.reduce((acc, s) => acc + s.items.reduce((q, it) => q + (Number(it.qty) || 0), 0), 0);

    let totalCost = 0;
    todaySales.forEach((s) => {
      s.items.forEach((it) => {
        const cost = Number(it.costPrice);
        if (!Number.isNaN(cost) && cost >= 0) totalCost += cost * (Number(it.qty) || 0);
      });
    });
    const profit = Math.max(0, revenue - totalCost);
    const margin = revenue > 0 ? Math.round((profit / revenue) * 100) : 0;

    const totalCreditDue = state.credits.reduce((acc, c) => acc + (c.balanceDue || 0), 0);
    const openAccounts = state.credits.filter((c) => c.balanceDue > 0).length;

    $('kpi-today-sales').textContent = formatRs(revenue);
    $('kpi-tx-count').textContent = String(todaySales.length);
    $('kpi-tx-sub').textContent = itemsSold + ' ' + (itemsSold === 1 ? t('itemWord') : t('itemsWord'));
    $('kpi-gross-profit').textContent = formatRs(profit);
    $('kpi-margin-sub').textContent = margin + '%';
    $('kpi-credit-due').textContent = formatRs(totalCreditDue);
    $('kpi-credit-sub').textContent = openAccounts + ' ' + t('creditOpenAccounts');

    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = dayKey(d);
      const sum = state.sales.filter((s) => dayKey(s.createdAt) === key).reduce((acc, s) => acc + s.total, 0);
      days.push({
        label: d.toLocaleDateString('en-LK', { weekday: 'short' }),
        sum,
        isToday: i === 0,
      });
    }
    const maxSum = Math.max(1, ...days.map((d) => d.sum));
    $('chart-7d-total').textContent = formatRs(days.reduce((acc, d) => acc + d.sum, 0));

    $('sales-bar-chart').innerHTML = days
      .map((d) => {
        const pct = d.sum > 0 ? Math.max(8, Math.round((d.sum / maxSum) * 100)) : 3;
        return (
          '<div class="flex-1 flex flex-col items-center gap-1.5 h-full justify-end min-w-0">' +
          '<div class="num text-[10px] font-semibold text-slate-500 truncate max-w-full">' +
          (d.sum > 0 ? Math.round(d.sum).toLocaleString('en-LK') : '0') +
          '</div>' +
          '<div class="w-full max-w-[40px] bg-slate-100 rounded-t-lg h-32 flex items-end overflow-hidden">' +
          '<div class="w-full rounded-t-lg ' +
          (d.isToday ? 'bg-emerald-600' : 'bg-slate-400') +
          '" style="height:' +
          pct +
          '%"></div>' +
          '</div>' +
          '<div class="text-[11px] font-semibold ' +
          (d.isToday ? 'text-emerald-700' : 'text-slate-500') +
          '">' +
          escapeHtml(d.label) +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    $('payment-breakdown-list').innerHTML = ['cash', 'qr', 'card', 'credit']
      .map((m) => {
        const mSum = todaySales.filter((s) => s.paymentMethod === m).reduce((acc, s) => acc + s.total, 0);
        const pct = revenue > 0 ? Math.round((mSum / revenue) * 100) : 0;
        return (
          '<div>' +
          '<div class="flex items-center justify-between text-xs mb-1">' +
          '<span class="font-semibold text-slate-700">' + escapeHtml(payMethodLabel(m)) + '</span>' +
          '<span class="num font-bold text-slate-900">' + escapeHtml(formatRs(mSum)) + '</span>' +
          '</div>' +
          '<div class="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">' +
          '<div class="h-full rounded-full ' + (m === 'credit' ? 'bg-amber-500' : 'bg-emerald-600') + '" style="width:' + pct + '%"></div>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    const lowStockCount = state.products.filter((p) => p.stock < 5).length;
    const lowCountEl = $('btn-dash-low-stock');
    lowCountEl.textContent = String(lowStockCount);
    lowCountEl.className = lowStockCount > 0 ? 'num font-bold text-red-600' : 'num font-bold text-emerald-700';
    const lowDotEl = $('dash-low-stock-dot');
    if (lowDotEl) {
      lowDotEl.className = lowStockCount > 0 ? 'w-2 h-2 rounded-full bg-red-500 shrink-0' : 'w-2 h-2 rounded-full bg-emerald-500 shrink-0';
    }

    const recent = state.sales.slice(0, 5);
    $('recent-bills-meta').textContent = '· ' + state.sales.length + ' ' + (state.sales.length === 1 ? t('billCountWord') : t('billsCountWord'));
    if (recent.length === 0) {
      $('recent-bills-list').innerHTML = '<div class="p-6 text-center text-sm text-slate-500">' + escapeHtml(t('noBillsYet')) + '</div>';
    } else {
      $('recent-bills-list').innerHTML = recent
        .map((s) => {
          const count = s.items.reduce((acc, i) => acc + (Number(i.qty) || 0), 0);
          const cust = s.customerName ? ' · ' + escapeHtml(s.customerName) : '';
          return (
            '<div class="px-4 sm:px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50">' +
            '<div class="min-w-0">' +
            '<div class="flex items-center gap-2 flex-wrap">' +
            '<span class="num text-xs font-bold text-slate-900">' + escapeHtml(s.receiptNo || s.id) + '</span>' +
            '<span class="text-xs text-slate-500">' + escapeHtml(formatShortDate(s.createdAt)) + '</span>' +
            '<span class="text-xs font-semibold ' + (s.paymentMethod === 'credit' ? 'text-amber-700' : 'text-emerald-700') + '">' + escapeHtml(payMethodLabel(s.paymentMethod)) + cust + '</span>' +
            '</div>' +
            '<div class="text-xs text-slate-500 mt-0.5">' + count + ' ' + escapeHtml(count === 1 ? t('itemWord') : t('itemsWord')) + '</div>' +
            '</div>' +
            '<div class="flex items-center gap-3 shrink-0">' +
            '<span class="num text-sm font-bold text-slate-900 whitespace-nowrap">' + escapeHtml(formatRs(s.total)) + '</span>' +
            '<button type="button" data-open-receipt="' + escapeHtml(s.id) + '" class="min-h-[36px] px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700">' + escapeHtml(t('receiptBtn')) + '</button>' +
            '</div>' +
            '</div>'
          );
        })
        .join('');
    }
  }

  /* ==================== VIEW 2: SELL (COUNTER) ==================== */
  function getCartQty(productId) {
    const found = state.cart.find((c) => c.id === productId);
    return found ? found.qty : 0;
  }

  function getCartTotal() {
    return state.cart.reduce((sum, item) => sum + item.sellPrice * item.qty, 0);
  }

  function renderCategoryBar(containerId, activeId, attrName, showCounts) {
    const el = $(containerId);
    if (!el) return;
    const counts = showCounts ? Object.create(null) : null;
    if (counts) {
      for (let i = 0; i < state.products.length; i++) {
        const cid = state.products[i].categoryId;
        counts[cid] = (counts[cid] || 0) + 1;
      }
    }
    const allActive = activeId === 'all';
    let html =
      '<button type="button" ' + attrName + '="all" class="min-h-[36px] px-3.5 rounded-xl border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ' +
      (allActive ? 'border-slate-900 bg-slate-900 text-white shadow-2xs' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50') +
      '">' + escapeHtml(t('filterAll')) + (showCounts ? ' (' + state.products.length + ')' : '') + '</button>';

    state.categories.forEach((cat) => {
      const count = counts ? (counts[cat.id] || 0) : 0;
      const isActive = activeId === cat.id;
      html +=
        '<button type="button" ' + attrName + '="' + escapeHtml(cat.id) + '" class="min-h-[36px] px-3.5 rounded-xl border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ' +
        (isActive ? 'border-emerald-600 bg-emerald-600 text-white shadow-2xs' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50') +
        '">' + escapeHtml(cat.name) + (showCounts ? ' (' + count + ')' : '') + '</button>';
    });
    el.innerHTML = html;
  }

  function populateProductCategorySelect(selectedId) {
    const sel = $('prod-category');
    if (!sel) return;
    const targetId = ensureValidCategoryId(selectedId);
    const noneOpt = state.categories.length === 0
      ? '<option value="">' + escapeHtml(t('uncategorizedLabel')) + '</option>'
      : '';
    sel.innerHTML =
      noneOpt +
      state.categories
        .map((c) => '<option value="' + escapeHtml(c.id) + '">' + escapeHtml(c.name) + '</option>')
        .join('') +
      '<option value="__create_new__">' + escapeHtml(t('createNewCategoryOption')) + '</option>';
    sel.value = targetId;
    state.lastProdCategoryId = targetId;
  }

  function renderCategoriesModal() {
    const listEl = $('categories-modal-list');
    if (!listEl) return;
    const inp = $('category-new-name');
    if (inp) inp.placeholder = t('newCategoryPh');

    if (state.categories.length === 0) {
      listEl.innerHTML =
        '<div class="py-8 px-4 text-center text-sm text-slate-500 rounded-xl border border-dashed border-slate-200 bg-slate-50/70">' +
        escapeHtml(t('noCategoriesYet')) +
        '</div>';
      return;
    }

    listEl.innerHTML = state.categories
      .map((cat) => {
        const count = state.products.filter((p) => p.categoryId === cat.id).length;
        const countText = count + ' ' + (count === 1 ? t('itemWord') : t('itemsWord'));
        const actionHtml =
          '<button type="button" data-delete-category="' + escapeHtml(cat.id) + '" class="min-h-[34px] px-2.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors">' +
          escapeHtml(t('deleteCategoryBtn')) +
          '</button>';
        return (
          '<div class="flex items-center justify-between gap-2.5 p-3 rounded-xl border border-slate-200 bg-white">' +
          '<div class="min-w-0">' +
          '<div class="text-sm font-semibold text-slate-900 truncate">' + escapeHtml(cat.name) + '</div>' +
          '<div class="num text-[11px] text-slate-500">' + escapeHtml(countText) + '</div>' +
          '</div>' +
          actionHtml +
          '</div>'
        );
      })
      .join('');
  }

  function openCategoriesModal(selectNewInProductModal) {
    state.selectNewCategoryInProductModal = Boolean(selectNewInProductModal);
    renderCategoriesModal();
    $('category-new-name').value = '';
    $('modal-categories').classList.remove('hidden');
    setTimeout(() => $('category-new-name').focus(), 40);
  }

  function renderSellProducts() {
    if (state.sellCategory !== 'all' && !state.categories.some((c) => c.id === state.sellCategory)) {
      state.sellCategory = 'all';
    }
    renderCategoryBar('sell-category-bar', state.sellCategory, 'data-sell-cat', false);

    const q = state.sellSearch.trim().toLowerCase();
    const lowCount = state.products.filter((p) => p.stock < 5).length;
    $('sell-inventory-meta').textContent = state.products.length + ' ' + t('itemsWord') + ' · ' + lowCount + ' ' + t('lowStock');

    const filterBtn = $('btn-sell-low-filter');
    filterBtn.textContent = state.sellLowOnly ? t('filterShowAll') : t('filterLowStock');
    filterBtn.className =
      'min-h-[34px] px-3 rounded-lg border text-xs font-semibold transition-colors ' +
      (state.sellLowOnly ? 'border-red-300 bg-red-50 text-red-700' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50');

    const filtered = state.products.filter((p) => {
      if (state.sellCategory !== 'all' && p.categoryId !== state.sellCategory) return false;
      if (state.sellLowOnly && p.stock >= 5) return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || (p.code && p.code.toLowerCase().includes(q));
    });

    const grid = $('sell-product-grid');
    const pager = $('sell-pagination');
    if (filtered.length === 0) {
      grid.innerHTML = '<div class="col-span-full pos-card p-8 text-center text-sm text-slate-500">' + escapeHtml(t('noProductsMatch')) + '</div>';
      if (pager) {
        pager.classList.add('hidden');
        pager.innerHTML = '';
      }
      return;
    }

    const visibleItems = filtered.slice(0, state.sellVisibleCount);

    grid.innerHTML = visibleItems
      .map((p) => {
        const isOut = p.stock <= 0;
        const isLow = p.stock > 0 && p.stock < 5;
        const inCart = getCartQty(p.id);
        const imgUrl = sanitizeImageUrl(p.image);

        const stateClass = isOut ? 'is-out' : isLow ? 'is-low' : inCart > 0 ? 'is-selected' : '';
        const stockText = isOut
          ? '<span class="text-[11px] font-bold text-red-600 whitespace-nowrap">' + escapeHtml(t('outOfStock')) + '</span>'
          : isLow
          ? '<span class="num text-[11px] font-bold text-red-600 whitespace-nowrap">' + escapeHtml(t('lowStock')) + ': ' + p.stock + '</span>'
          : '<span class="num text-[11px] font-medium text-slate-500 whitespace-nowrap">' + p.stock + ' ' + escapeHtml(t('inStock')) + '</span>';

        const thumbHtml = imgUrl
          ? '<div class="aspect-[4/3] w-full bg-slate-50 border border-slate-100 rounded-xl p-1.5 flex items-center justify-center overflow-hidden mb-2.5"><img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(p.name) + '" class="max-w-full max-h-full w-auto h-auto object-contain" loading="lazy" decoding="async" /></div>'
          : '';

        return (
          '<div class="product-card ' + stateClass + ' p-3 flex flex-col">' +
          /* Dedicated Top Meta Row (Code + Qty + Edit button) — NEVER overlaps product name! */
          '<div class="flex items-center justify-between gap-2 mb-1.5">' +
          '<div class="flex items-center gap-1.5 min-w-0">' +
          (p.code ? '<span class="num text-[11px] font-semibold text-slate-400 uppercase truncate">' + escapeHtml(p.code) + '</span>' : '<span class="text-[11px] text-slate-300">—</span>') +
          (inCart > 0 ? '<span class="num text-[11px] font-bold text-emerald-700">· ×' + inCart + '</span>' : '') +
          '</div>' +
          '<button type="button" data-edit-prod="' + escapeHtml(p.id) + '" aria-label="Edit item" title="Edit item" class="w-7 h-7 rounded-lg bg-slate-50 hover:bg-slate-200/80 border border-slate-200/80 flex items-center justify-center text-slate-500 hover:text-slate-900 shrink-0 transition-colors">' +
          '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536M9 11l6.232-6.232a2.5 2.5 0 113.536 3.536L12.536 14.536a2 2 0 01-.879.512L8 16l.952-3.657a2 2 0 01.512-.879z"/></svg>' +
          '</button>' +
          '</div>' +
          /* Clickable Body to Add to Cart */
          '<button type="button" data-add-cart="' + escapeHtml(p.id) + '" ' + (isOut ? 'disabled' : '') + ' class="text-left flex-1 flex flex-col justify-between focus:outline-none disabled:cursor-not-allowed">' +
          '<div class="w-full">' +
          thumbHtml +
          '<div class="text-sm font-bold text-slate-900 leading-snug break-words">' + escapeHtml(p.name) + '</div>' +
          '</div>' +
          '<div class="mt-3 pt-2.5 border-t border-slate-100 w-full flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">' +
          '<span class="num text-sm sm:text-base font-extrabold text-slate-900 whitespace-nowrap">' + escapeHtml(formatRs(p.sellPrice)) + '</span>' +
          stockText +
          '</div>' +
          '</button>' +
          '</div>'
        );
      })
      .join('');

    if (pager) {
      if (filtered.length > visibleItems.length) {
        const rem = filtered.length - visibleItems.length;
        const addCount = Math.min(SELL_PAGE_SIZE, rem);
        pager.className = 'flex flex-wrap items-center justify-between gap-2 pt-1 px-1 text-xs';
        pager.innerHTML =
          '<span class="num text-slate-500 font-medium">' +
          escapeHtml(t('showingLabel')) + ' ' + visibleItems.length + ' ' + escapeHtml(t('ofLabel')) + ' ' + filtered.length +
          '</span>' +
          '<button type="button" id="btn-sell-load-more" class="min-h-[38px] px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 shadow-2xs transition-colors">' +
          escapeHtml(t('loadMoreBtn')) + ' (+' + addCount + ')' +
          '</button>';
      } else {
        pager.classList.add('hidden');
        pager.innerHTML = '';
      }
    }
  }

  function renderCart() {
    const list = $('cart-list');
    const totalItems = state.cart.reduce((s, c) => s + c.qty, 0);
    $('cart-item-count').textContent = totalItems + ' ' + (totalItems === 1 ? t('itemWord') : t('itemsWord'));

    if (state.cart.length === 0) {
      list.innerHTML =
        '<div class="py-7 px-4 text-center">' +
        '<p class="text-sm font-semibold text-slate-700">' + escapeHtml(t('emptyCartTitle')) + '</p>' +
        '<p class="text-xs text-slate-400 mt-1">' + escapeHtml(t('emptyCartSub')) + '</p>' +
        '</div>';
    } else {
      list.innerHTML = state.cart
        .map((item) => {
          const imgUrl = sanitizeImageUrl(item.image);
          const thumb = imgUrl
            ? '<div class="w-11 h-11 rounded-lg bg-slate-50 border border-slate-200 p-0.5 flex items-center justify-center overflow-hidden shrink-0"><img src="' + escapeHtml(imgUrl) + '" alt="" class="max-w-full max-h-full object-contain" /></div>'
            : '';
          const lineTotal = item.sellPrice * item.qty;
          return (
            '<div class="p-3 space-y-2">' +
            '<div class="flex items-start gap-2.5">' +
            thumb +
            '<div class="min-w-0 flex-1">' +
            '<div class="text-sm font-bold text-slate-900 leading-snug break-words">' + escapeHtml(item.name) + '</div>' +
            '<div class="num text-xs text-slate-500 mt-0.5">' + escapeHtml(formatRs(item.sellPrice)) + ' × ' + item.qty + '</div>' +
            '</div>' +
            '<button type="button" data-cart-del="' + escapeHtml(item.id) + '" aria-label="Remove" class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 shrink-0">' +
            '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>' +
            '</button>' +
            '</div>' +
            '<div class="flex items-center justify-between gap-2">' +
            '<div class="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50">' +
            '<button type="button" data-cart-dec="' + escapeHtml(item.id) + '" class="w-9 h-8 flex items-center justify-center text-base font-bold text-slate-700 hover:bg-slate-200/70 rounded-l-lg">−</button>' +
            '<span class="num min-w-[32px] text-center text-sm font-bold text-slate-900">' + item.qty + '</span>' +
            '<button type="button" data-cart-inc="' + escapeHtml(item.id) + '" class="w-9 h-8 flex items-center justify-center text-base font-bold text-slate-700 hover:bg-slate-200/70 rounded-r-lg">+</button>' +
            '</div>' +
            '<div class="num text-sm sm:text-base font-bold text-slate-900 whitespace-nowrap">' + escapeHtml(formatRs(lineTotal)) + '</div>' +
            '</div>' +
            '</div>'
          );
        })
        .join('');
    }

    const total = getCartTotal();
    $('cart-subtotal').textContent = formatRs(total);
    $('cart-grand-total').textContent = formatRs(total);
    $('btn-complete-sale').disabled = state.cart.length === 0;

    document.querySelectorAll('.pay-tile').forEach((btn) => {
      const m = btn.getAttribute('data-pay-method');
      const active = m === state.paymentMethod;
      btn.classList.remove('is-active', 'is-active-credit');
      if (active) btn.classList.add(m === 'credit' ? 'is-active-credit' : 'is-active');
    });

    $('checkout-cash-panel').classList.toggle('hidden', state.paymentMethod !== 'cash');
    $('checkout-digital-panel').classList.toggle('hidden', state.paymentMethod !== 'qr' && state.paymentMethod !== 'card');
    $('checkout-credit-panel').classList.toggle('hidden', state.paymentMethod !== 'credit');

    if (state.paymentMethod === 'qr') $('checkout-digital-note').textContent = t('qrNotice');
    if (state.paymentMethod === 'card') $('checkout-digital-note').textContent = t('cardNotice');

    $('credit-customers-datalist').innerHTML = state.credits
      .map((c) => '<option value="' + escapeHtml(c.name) + '"></option>')
      .join('');

    updateCheckoutCalculations();
    updateMobileCartBar();
  }

  function updateCheckoutCalculations() {
    const total = getCartTotal();
    $('checkout-error').classList.add('hidden');
    $('cash-received').classList.remove('border-red-500', 'ring-2', 'ring-red-500/20');

    if (state.paymentMethod === 'cash') {
      const raw = $('cash-received').value;
      const received = raw === '' ? 0 : Math.max(0, Number(raw) || 0);
      const change = received - total;
      const el = $('cash-change');
      if (raw === '' || total === 0) {
        el.textContent = formatRs(0);
        el.className = 'num text-base font-bold text-emerald-700';
      } else if (change < 0) {
        el.textContent = '-' + formatRs(Math.abs(change));
        el.className = 'num text-base font-bold text-red-600';
      } else {
        el.textContent = formatRs(change);
        el.className = 'num text-base font-bold text-emerald-700';
      }
    } else if (state.paymentMethod === 'credit') {
      const paidNow = Math.max(0, Number($('credit-advance-paid').value) || 0);
      $('credit-due-preview').textContent = formatRs(Math.max(0, total - paidNow));
    }
  }

  function updateMobileCartBar() {
    const bar = $('mobile-cart-bar');
    const count = state.cart.reduce((s, c) => s + c.qty, 0);
    const shouldShow = state.activeTab === 'sell' && count > 0 && !state.billVisible;
    bar.classList.toggle('hidden', !shouldShow);
    if (shouldShow) {
      $('mobile-cart-count').textContent = count + ' ' + (count === 1 ? t('itemWord') : t('itemsWord'));
      $('mobile-cart-total').textContent = formatRs(getCartTotal());
    }
  }

  function addToCart(productId) {
    const prod = state.products.find((p) => p.id === productId);
    if (!prod || prod.stock <= 0) return;
    const existing = state.cart.find((c) => c.id === productId);
    if (existing) {
      if (existing.qty >= prod.stock) {
        showToast(t('toastStockLimit'));
        return;
      }
      existing.qty += 1;
    } else {
      state.cart.push({
        id: prod.id,
        code: prod.code,
        name: prod.name,
        costPrice: prod.costPrice,
        sellPrice: prod.sellPrice,
        image: prod.image,
        qty: 1,
      });
    }
    renderSidebar();
    renderSellProducts();
    renderCart();
  }

  function updateCartQty(productId, delta) {
    const idx = state.cart.findIndex((c) => c.id === productId);
    if (idx === -1) return;
    const prod = state.products.find((p) => p.id === productId);
    const next = state.cart[idx].qty + delta;
    if (next <= 0) {
      state.cart.splice(idx, 1);
    } else if (prod && next > prod.stock) {
      showToast(t('toastStockLimit'));
      return;
    } else {
      state.cart[idx].qty = next;
    }
    renderSidebar();
    renderSellProducts();
    renderCart();
  }

  function completeSale() {
    if (state.cart.length === 0) return;
    const total = getCartTotal();
    const errEl = $('checkout-error');
    errEl.classList.add('hidden');

    let cashReceived = total;
    let change = 0;
    let customerName = '';
    let customerPhone = '';
    let creditDueAdded = 0;

    if (state.paymentMethod === 'cash') {
      const cashInput = $('cash-received');
      const raw = cashInput.value.trim();
      if (raw === '') {
        errEl.textContent = t('errCashReq');
        errEl.classList.remove('hidden');
        cashInput.classList.add('border-red-500', 'ring-2', 'ring-red-500/20');
        cashInput.focus();
        return;
      }
      cashReceived = Number(raw);
      if (!Number.isFinite(cashReceived) || cashReceived < total) {
        errEl.textContent = t('errCashShort');
        errEl.classList.remove('hidden');
        cashInput.classList.add('border-red-500', 'ring-2', 'ring-red-500/20');
        cashInput.focus();
        return;
      }
      change = cashReceived - total;
    } else if (state.paymentMethod === 'credit') {
      customerName = $('credit-customer-name').value.trim();
      customerPhone = $('credit-customer-phone').value.trim();
      const paidNow = Math.max(0, Number($('credit-advance-paid').value) || 0);
      if (!customerName) {
        errEl.textContent = t('errCustomerReq');
        errEl.classList.remove('hidden');
        $('credit-customer-name').focus();
        return;
      }
      if (paidNow > total) {
        errEl.textContent = t('errAdvanceHigh');
        errEl.classList.remove('hidden');
        return;
      }
      cashReceived = paidNow;
      creditDueAdded = total - paidNow;
    }

    const lowStockWarnings = [];
    const updatedProducts = [];
    state.cart.forEach((item) => {
      const prod = state.products.find((p) => p.id === item.id);
      if (!prod) return;
      const prevStock = prod.stock;
      prod.stock = Math.max(0, prod.stock - item.qty);
      updatedProducts.push(prod);
      if (prod.stock < 5 && prod.stock < prevStock) {
        lowStockWarnings.push({ name: prod.name, stock: prod.stock });
      }
    });
    if (updatedProducts.length > 0) persistProductsMany(updatedProducts);

    const nowIso = new Date().toISOString();
    const maxReceiptNum = state.sales.reduce((max, s) => {
      const m = /^LP-(\d+)$/.exec(String(s.receiptNo || ''));
      return m ? Math.max(max, Number(m[1])) : max;
    }, 1000);
    const receiptNo = 'LP-' + String(maxReceiptNum + 1);
    const saleRecord = {
      id: 'sale_' + Date.now(),
      receiptNo,
      createdAt: nowIso,
      paymentMethod: state.paymentMethod,
      items: state.cart.map((c) => ({
        id: c.id,
        name: c.name,
        costPrice: c.costPrice,
        sellPrice: c.sellPrice,
        qty: c.qty,
      })),
      total,
      cashReceived,
      change,
      customerName,
      customerPhone,
      creditDueAdded,
    };

    state.sales.unshift(saleRecord);
    persistSale(saleRecord);

    if (state.paymentMethod === 'credit') {
      let account = state.credits.find(
        (c) =>
          c.name.toLowerCase() === customerName.toLowerCase() &&
          (!customerPhone || !c.phone || c.phone === customerPhone)
      );
      if (!account) {
        account = {
          id: 'cr_' + Date.now(),
          name: customerName,
          phone: customerPhone,
          balanceDue: 0,
          totalCredit: 0,
          totalPaid: 0,
          updatedAt: nowIso,
          history: [],
        };
        state.credits.unshift(account);
      } else if (customerPhone && !account.phone) {
        account.phone = customerPhone;
      }

      account.totalCredit += total;
      account.totalPaid += cashReceived;
      account.balanceDue = Math.max(0, account.balanceDue + creditDueAdded);
      account.updatedAt = nowIso;
      account.history.unshift({
        id: 'h_' + Date.now(),
        type: 'charge',
        amount: total,
        paidNow: cashReceived,
        dueAdded: creditDueAdded,
        receiptNo,
        note: saleRecord.items.map((i) => i.name + ' ×' + i.qty).join(', ').slice(0, 100),
        createdAt: nowIso,
      });
      persistCredit(account);
    }

    state.cart = [];
    $('cash-received').value = '';
    $('credit-customer-name').value = '';
    $('credit-customer-phone').value = '';
    $('credit-advance-paid').value = '';

    renderAll();
    openReceiptModal(saleRecord);

    if (lowStockWarnings.length > 0) {
      const preview = lowStockWarnings.slice(0, 2).map((w) => {
        const status = w.stock === 0 ? t('outOfStock') : (w.stock + ' ' + t('remainingLabel'));
        return w.name + ' (' + status + ')';
      });
      const extra = lowStockWarnings.length > 2 ? ' +' + (lowStockWarnings.length - 2) + ' ' + t('toastMoreItems') : '';
      showToast(t('toastLowStockPrefix') + ' ' + preview.join(', ') + extra, 'warning');
    }
  }

  /* ==================== VIEW 3: PRODUCTS & INVENTORY ==================== */
  function renderProductsTable() {
    if (state.prodCategory !== 'all' && !state.categories.some((c) => c.id === state.prodCategory)) {
      state.prodCategory = 'all';
    }
    renderCategoryBar('prod-category-bar', state.prodCategory, 'data-prod-cat', true);

    const q = state.prodSearch.trim().toLowerCase();
    const lowCount = state.products.filter((p) => p.stock < 5).length;
    const outCount = state.products.filter((p) => p.stock === 0).length;
    const totalUnits = state.products.reduce((s, p) => s + p.stock, 0);
    $('prod-summary-line').textContent = state.products.length + ' ' + t('itemsWord') + ' · ' + totalUnits + ' units · ' + lowCount + ' ' + t('lowStock');

    document.querySelectorAll('.prod-filter-btn').forEach((btn) => {
      const mode = btn.getAttribute('data-prod-filter');
      const active = mode === state.prodFilter;
      if (mode === 'low') {
        btn.textContent = t('filterLowStock') + (lowCount > 0 ? ' (' + lowCount + ')' : '');
        btn.className = 'prod-filter-btn min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors ' + (active ? 'bg-amber-600 text-white shadow-xs' : (lowCount > 0 ? 'text-amber-800 hover:bg-amber-100/70' : 'text-slate-600 hover:bg-slate-200/70'));
      } else if (mode === 'out') {
        btn.textContent = t('filterOut').replace('(0)', '(' + outCount + ')');
        btn.className = 'prod-filter-btn min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors ' + (active ? 'bg-red-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-200/70');
      } else {
        btn.textContent = t('filterAll');
        btn.className = 'prod-filter-btn min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors ' + (active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200/70');
      }
    });

    const filtered = state.products.filter((p) => {
      if (state.prodCategory !== 'all' && p.categoryId !== state.prodCategory) return false;
      if (state.prodFilter === 'low' && !(p.stock < 5)) return false;
      if (state.prodFilter === 'out' && p.stock !== 0) return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || (p.code && p.code.toLowerCase().includes(q));
    });

    const tbody = $('prod-table-body');
    const mobileList = $('prod-mobile-list');

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="py-10 text-center text-sm text-slate-500">' + escapeHtml(t('noProductsMatch')) + '</td></tr>';
      mobileList.innerHTML = '<div class="pos-card p-6 text-center text-sm text-slate-500">' + escapeHtml(t('noProductsMatch')) + '</div>';
      renderPaginationBar('prod-pagination', 0, 1, PROD_PAGE_SIZE, 'data-prod-page');
      return;
    }

    const totalProdPages = Math.max(1, Math.ceil(filtered.length / PROD_PAGE_SIZE));
    if (state.prodPage > totalProdPages) state.prodPage = totalProdPages;
    if (state.prodPage < 1) state.prodPage = 1;
    const prodStart = (state.prodPage - 1) * PROD_PAGE_SIZE;
    const pageItems = filtered.slice(prodStart, prodStart + PROD_PAGE_SIZE);

    tbody.innerHTML = pageItems
      .map((p) => {
        const isOut = p.stock === 0;
        const isLow = p.stock < 5;
        const imgUrl = sanitizeImageUrl(p.image);
        const thumb = imgUrl
          ? '<div class="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 p-0.5 flex items-center justify-center overflow-hidden shrink-0"><img src="' + escapeHtml(imgUrl) + '" alt="" class="max-w-full max-h-full object-contain" loading="lazy" decoding="async" /></div>'
          : '<div class="w-11 h-11 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-400 shrink-0">' + escapeHtml((p.code || p.name).slice(0, 2).toUpperCase()) + '</div>';
        const rowBg = isOut ? 'bg-red-50/45 hover:bg-red-50/75' : isLow ? 'bg-amber-50/40 hover:bg-amber-50/75' : 'hover:bg-slate-50/80';
        const stockClass = isOut ? 'text-red-700 font-bold' : isLow ? 'text-amber-700 font-bold' : 'text-slate-900 font-semibold';
        const badgeHtml = isOut
          ? '<span class="inline-flex items-center px-2 py-0.5 rounded-md border border-red-200 bg-red-100/90 text-red-700 text-[11px] font-bold whitespace-nowrap">' + escapeHtml(t('outOfStock')) + '</span>'
          : isLow
          ? '<span class="inline-flex items-center px-2 py-0.5 rounded-md border border-amber-200 bg-amber-100/90 text-amber-800 text-[11px] font-bold whitespace-nowrap">' + escapeHtml(t('lowStockBadge')) + '</span>'
          : '';
        return (
          '<tr class="' + rowBg + '">' +
          '<td class="py-3 px-4">' +
          '<div class="flex items-center gap-3">' +
          thumb +
          '<div class="min-w-0">' +
          '<div class="flex items-center gap-2 flex-wrap">' +
          '<span class="font-bold text-slate-900 truncate max-w-xs">' + escapeHtml(p.name) + '</span>' +
          badgeHtml +
          '</div>' +
          '<div class="flex items-center gap-2 flex-wrap text-xs text-slate-400 mt-0.5">' +
          (p.code ? '<span class="num uppercase">' + escapeHtml(p.code) + '</span>' : '') +
          '<span class="text-slate-500 font-medium truncate max-w-[180px]">' + escapeHtml(getCategoryName(p.categoryId)) + '</span>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</td>' +
          '<td class="py-3 px-3 text-right num text-slate-600 whitespace-nowrap">' + escapeHtml(formatRs(p.costPrice)) + '</td>' +
          '<td class="py-3 px-3 text-right num font-bold text-slate-900 whitespace-nowrap">' + escapeHtml(formatRs(p.sellPrice)) + '</td>' +
          '<td class="py-3 px-3 text-right num ' + stockClass + '">' + p.stock + '</td>' +
          '<td class="py-3 px-4 text-right">' +
          '<div class="inline-flex items-center gap-1.5">' +
          '<button type="button" data-quick-restock="' + escapeHtml(p.id) + '" data-delta="5" class="num min-h-[36px] px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700">+5</button>' +
          '<button type="button" data-quick-restock="' + escapeHtml(p.id) + '" data-delta="10" class="num min-h-[36px] px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700">+10</button>' +
          '<button type="button" data-edit-prod="' + escapeHtml(p.id) + '" class="min-h-[36px] px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold">' + escapeHtml(t('editBtn')) + '</button>' +
          '</div>' +
          '</td>' +
          '</tr>'
        );
      })
      .join('');

    mobileList.innerHTML = pageItems
      .map((p) => {
        const isOut = p.stock === 0;
        const isLow = p.stock < 5;
        const imgUrl = sanitizeImageUrl(p.image);
        const thumb = imgUrl
          ? '<div class="w-14 h-14 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center overflow-hidden shrink-0"><img src="' + escapeHtml(imgUrl) + '" alt="" class="max-w-full max-h-full object-contain" loading="lazy" decoding="async" /></div>'
          : '';
        const lowClass = isOut ? 'border-red-300 bg-red-50/40' : isLow ? 'border-amber-300 bg-amber-50/40' : 'border-slate-200 bg-white';
        const badgeHtml = isOut
          ? '<span class="inline-flex items-center px-2 py-0.5 rounded-md border border-red-200 bg-red-100/90 text-red-700 text-[11px] font-bold whitespace-nowrap">' + escapeHtml(t('outOfStock')) + '</span>'
          : isLow
          ? '<span class="inline-flex items-center px-2 py-0.5 rounded-md border border-amber-200 bg-amber-100/90 text-amber-800 text-[11px] font-bold whitespace-nowrap">' + escapeHtml(t('lowStockBadge')) + '</span>'
          : '';
        return (
          '<div class="rounded-2xl border p-3.5 space-y-3 shadow-xs ' + lowClass + '">' +
          '<div class="flex items-start gap-3">' +
          thumb +
          '<div class="min-w-0 flex-1">' +
          '<div class="flex items-start justify-between gap-2">' +
          '<div class="text-sm font-bold text-slate-900 break-words">' + escapeHtml(p.name) + '</div>' +
          badgeHtml +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500 mt-1">' +
          (p.code ? '<span class="num uppercase">' + escapeHtml(p.code) + '</span>' : '') +
          '<span class="text-slate-600 font-medium">' + escapeHtml(getCategoryName(p.categoryId)) + '</span>' +
          '<span class="num whitespace-nowrap">' + escapeHtml(formatRs(p.costPrice)) + ' → <strong class="text-slate-900">' + escapeHtml(formatRs(p.sellPrice)) + '</strong></span>' +
          '<span class="num whitespace-nowrap ' + (isOut ? 'text-red-700 font-bold' : isLow ? 'text-amber-700 font-bold' : 'text-slate-700 font-semibold') + '">Stock: ' + p.stock + '</span>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '<div class="flex items-center gap-2 pt-2 border-t border-slate-100">' +
          '<button type="button" data-quick-restock="' + escapeHtml(p.id) + '" data-delta="5" class="num flex-1 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800">+5</button>' +
          '<button type="button" data-quick-restock="' + escapeHtml(p.id) + '" data-delta="10" class="num flex-1 min-h-[40px] rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800">+10</button>' +
          '<button type="button" data-edit-prod="' + escapeHtml(p.id) + '" class="flex-1 min-h-[40px] rounded-xl bg-slate-900 text-white text-xs font-semibold">' + escapeHtml(t('editBtn')) + '</button>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    renderPaginationBar('prod-pagination', filtered.length, state.prodPage, PROD_PAGE_SIZE, 'data-prod-page');
  }

  /* ==================== LOW STOCK QUICK RESTOCK MODAL ==================== */
  function renderLowStockModal() {
    const listEl = $('low-stock-modal-list');
    const items = state.products
      .filter((p) => p.stock < 5)
      .slice()
      .sort((a, b) => a.stock - b.stock || a.name.localeCompare(b.name));

    if (items.length === 0) {
      listEl.innerHTML =
        '<div class="bg-white border border-emerald-200 rounded-2xl p-6 text-center space-y-1.5">' +
        '<div class="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 mx-auto flex items-center justify-center">' +
        '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>' +
        '</div>' +
        '<div class="text-sm font-bold text-slate-900">' + escapeHtml(t('lowStockAllGoodTitle')) + '</div>' +
        '<div class="text-xs text-slate-500">' + escapeHtml(t('lowStockAllGoodSub')) + '</div>' +
        '</div>';
      return;
    }

    listEl.innerHTML = items
      .map((p) => {
        const isOut = p.stock === 0;
        const imgUrl = sanitizeImageUrl(p.image);
        const thumb = imgUrl
          ? '<div class="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 p-0.5 flex items-center justify-center overflow-hidden shrink-0"><img src="' + escapeHtml(imgUrl) + '" alt="" class="max-w-full max-h-full object-contain" /></div>'
          : '<div class="w-11 h-11 rounded-xl ' + (isOut ? 'bg-red-50 border-red-200 text-red-600' : 'bg-amber-50 border-amber-200 text-amber-700') + ' border flex items-center justify-center text-xs font-bold shrink-0">' + escapeHtml((p.code || p.name).slice(0, 2).toUpperCase()) + '</div>';
        const qtyBadge = isOut
          ? '<span class="num inline-flex items-center px-2 py-0.5 rounded-md bg-red-100 border border-red-200 text-red-700 text-[11px] font-bold">' + escapeHtml(t('outOfStock')) + ' · 0</span>'
          : '<span class="num inline-flex items-center px-2 py-0.5 rounded-md bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-bold">' + p.stock + ' ' + escapeHtml(t('remainingLabel')) + '</span>';
        const isExpanded = state.restockOpenId === p.id;
        const restockControls = isExpanded
          ? '<form data-low-restock-form="' + escapeHtml(p.id) + '" class="flex flex-wrap items-center gap-1.5 pt-2.5 mt-2.5 border-t border-slate-100">' +
            '<input type="number" name="qty" min="1" step="1" value="10" required inputmode="numeric" class="num w-20 min-h-[38px] px-2.5 rounded-lg border border-slate-300 bg-white focus:border-emerald-600 outline-none text-sm font-bold text-slate-900" />' +
            '<button type="submit" class="min-h-[38px] px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors">' + escapeHtml(t('addStockBtn')) + '</button>' +
            '<button type="button" data-low-restock-quick="' + escapeHtml(p.id) + '" data-delta="5" class="num min-h-[38px] px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700">+5</button>' +
            '<button type="button" data-low-restock-quick="' + escapeHtml(p.id) + '" data-delta="10" class="num min-h-[38px] px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700">+10</button>' +
            '<button type="button" data-low-restock-quick="' + escapeHtml(p.id) + '" data-delta="20" class="num min-h-[38px] px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700">+20</button>' +
            '<button type="button" data-low-restock-cancel="1" aria-label="Cancel" class="ml-auto w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700">' +
            '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>' +
            '</button>' +
            '</form>'
          : '';
        return (
          '<div class="bg-white rounded-xl border ' + (isOut ? 'border-red-200' : 'border-amber-200/80') + ' p-3 shadow-xs">' +
          '<div class="flex items-center justify-between gap-3">' +
          '<div class="flex items-center gap-3 min-w-0">' +
          thumb +
          '<div class="min-w-0">' +
          '<div class="text-sm font-bold text-slate-900 truncate">' + escapeHtml(p.name) + '</div>' +
          '<div class="flex items-center gap-2 mt-1 flex-wrap">' +
          qtyBadge +
          (p.code ? '<span class="num text-[11px] text-slate-400 uppercase">' + escapeHtml(p.code) + '</span>' : '') +
          '</div>' +
          '</div>' +
          '</div>' +
          '<button type="button" data-low-restock-toggle="' + escapeHtml(p.id) + '" class="min-h-[38px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold whitespace-nowrap shrink-0 transition-colors">' +
          escapeHtml(t('quickRestockBtn')) +
          '</button>' +
          '</div>' +
          restockControls +
          '</div>'
        );
      })
      .join('');
  }

  function openLowStockModal() {
    state.restockOpenId = null;
    renderLowStockModal();
    $('modal-low-stock').classList.remove('hidden');
  }

  /* ==================== VIEW 4: CREDIT BOOK ==================== */
  function renderCredits() {
    const todayStr = dayKey();
    const totalDue = state.credits.reduce((s, c) => s + (c.balanceDue || 0), 0);
    const openCount = state.credits.filter((c) => c.balanceDue > 0).length;
    let collectedToday = 0;
    state.credits.forEach((c) => {
      (c.history || []).forEach((h) => {
        if (h.type === 'payment' && dayKey(h.createdAt) === todayStr) collectedToday += Number(h.amount) || 0;
      });
    });

    $('credit-kpi-due').textContent = formatRs(totalDue);
    $('credit-kpi-open').textContent = String(openCount);
    $('credit-kpi-collected').textContent = formatRs(collectedToday);

    document.querySelectorAll('.credit-filter-btn').forEach((btn) => {
      const active = btn.getAttribute('data-credit-filter') === state.creditFilter;
      btn.className = 'credit-filter-btn min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors ' + (active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200/70');
    });

    const q = state.creditSearch.trim().toLowerCase();
    const filtered = state.credits
      .filter((c) => {
        if (state.creditFilter === 'due' && c.balanceDue <= 0) return false;
        if (!q) return true;
        return c.name.toLowerCase().includes(q) || (c.phone && c.phone.toLowerCase().includes(q));
      })
      .sort((a, b) => b.balanceDue - a.balanceDue);

    const container = $('credit-list');
    if (filtered.length === 0) {
      container.innerHTML =
        '<div class="pos-card p-8 text-center">' +
        '<p class="text-sm font-semibold text-slate-700">' + escapeHtml(t('noCreditsMatch')) + '</p>' +
        '<p class="text-xs text-slate-500 mt-1">' + escapeHtml(t('noCreditsHint')) + '</p>' +
        '</div>';
      return;
    }

    container.innerHTML = filtered
      .map((c) => {
        const isExpanded = Boolean(state.expandedCredits[c.id]);
        const historyHtml = isExpanded
          ? '<div class="border-t border-slate-100 bg-slate-50/70 px-4 py-3 space-y-2">' +
            (c.history || [])
              .slice(0, 15)
              .map((h) => {
                const isPay = h.type === 'payment';
                return (
                  '<div class="flex items-start justify-between gap-3 text-xs">' +
                  '<div class="min-w-0">' +
                  '<span class="font-bold ' + (isPay ? 'text-emerald-700' : 'text-amber-800') + '">' + escapeHtml(isPay ? t('paymentLabel') : t('chargeLabel')) + '</span>' +
                  (h.receiptNo ? ' <span class="num text-slate-500">' + escapeHtml(h.receiptNo) + '</span>' : '') +
                  ' <span class="text-slate-400">· ' + escapeHtml(formatShortDate(h.createdAt)) + '</span>' +
                  (h.note ? '<div class="text-slate-500 truncate mt-0.5">' + escapeHtml(h.note) + '</div>' : '') +
                  '</div>' +
                  '<span class="num font-bold whitespace-nowrap ' + (isPay ? 'text-emerald-700' : 'text-slate-900') + '">' + (isPay ? '−' : '+') + escapeHtml(formatRs(isPay ? h.amount : (h.dueAdded !== undefined ? h.dueAdded : h.amount))) + '</span>' +
                  '</div>'
                );
              })
              .join('') +
            '</div>'
          : '';

        return (
          '<div class="pos-card overflow-hidden">' +
          '<div class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
          '<div class="min-w-0">' +
          '<div class="flex items-center gap-2 flex-wrap">' +
          '<h3 class="text-base font-bold text-slate-900 break-words">' + escapeHtml(c.name) + '</h3>' +
          (c.balanceDue <= 0 ? '<span class="text-xs font-semibold text-emerald-700">· ' + escapeHtml(t('settledBadge')) + '</span>' : '') +
          '</div>' +
          '<div class="text-xs text-slate-500 mt-0.5 flex flex-wrap gap-x-3">' +
          (c.phone ? '<span class="num">' + escapeHtml(c.phone) + '</span>' : '') +
          '<span>' + escapeHtml(formatShortDate(c.updatedAt)) + '</span>' +
          '</div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2.5 sm:justify-end">' +
          '<div class="mr-1">' +
          '<div class="text-[11px] text-slate-500 sm:text-right">' + escapeHtml(t('currentBalanceDue')) + '</div>' +
          '<div class="num text-lg font-bold whitespace-nowrap ' + (c.balanceDue > 0 ? 'text-amber-700' : 'text-emerald-700') + '">' + escapeHtml(formatRs(c.balanceDue)) + '</div>' +
          '</div>' +
          '<button type="button" data-toggle-credit-hist="' + escapeHtml(c.id) + '" class="min-h-[40px] px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700">' + escapeHtml(t('historyBtn')) + ' (' + (c.history ? c.history.length : 0) + ')</button>' +
          (c.balanceDue > 0
            ? '<button type="button" data-settle-credit="' + escapeHtml(c.id) + '" class="min-h-[40px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">' + escapeHtml(t('settleBtn')) + '</button>'
            : '') +
          '</div>' +
          '</div>' +
          historyHtml +
          '</div>'
        );
      })
      .join('');
  }

  /* ==================== VIEW 5: SETTINGS & BACKUP ==================== */
  function renderSettings() {
    $('set-shop-name').value = state.settings.shopName;
    $('set-shop-info').value = state.settings.shopInfo;
    $('backup-stats-line').textContent =
      state.products.length + ' ' + t('itemsWord') + ' · ' + state.sales.length + ' bills · ' + state.credits.length + ' credit accounts';
  }

  /* ==================== VIEW 2B: BILL HISTORY ==================== */
  function renderBillsHistory() {
    const q = state.billsSearch.trim().toLowerCase();
    const dateFilter = state.billsDate;
    const payFilter = state.billsPayFilter;

    $('btn-bills-clear-date').classList.toggle('hidden', !dateFilter);

    document.querySelectorAll('.bills-pay-btn').forEach((btn) => {
      const active = btn.getAttribute('data-bills-pay-filter') === payFilter;
      btn.className =
        'bills-pay-btn min-h-[36px] px-3 rounded-lg border text-xs font-semibold transition-colors ' +
        (active
          ? 'bg-slate-900 text-white border-slate-900'
          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100');
    });

    const filtered = state.sales.filter((s) => {
      if (payFilter !== 'all' && (s.paymentMethod || 'cash') !== payFilter) return false;
      if (dateFilter && dayKey(s.createdAt) !== dateFilter) return false;
      if (!q) return true;
      const idMatch = String(s.receiptNo || s.id || '').toLowerCase().includes(q);
      const custMatch = String(s.customerName || '').toLowerCase().includes(q);
      const itemMatch = Array.isArray(s.items) && s.items.some((it) => String(it.name || '').toLowerCase().includes(q));
      return idMatch || custMatch || itemMatch;
    });

    const filteredTotal = filtered.reduce((acc, s) => acc + (Number(s.total) || 0), 0);
    $('bills-summary-line').textContent =
      filtered.length + ' ' + (filtered.length === 1 ? t('billCountWord') : t('billsCountWord')) + ' · ' + formatRs(filteredTotal);

    const tbody = $('bills-table-body');
    const mobileList = $('bills-mobile-list');

    if (filtered.length === 0) {
      const emptyMsg = state.sales.length === 0 ? t('noBillsYet') : t('noBillsMatch');
      tbody.innerHTML = '<tr><td colspan="6" class="py-10 text-center text-sm text-slate-500">' + escapeHtml(emptyMsg) + '</td></tr>';
      mobileList.innerHTML = '<div class="pos-card p-6 text-center text-sm text-slate-500">' + escapeHtml(emptyMsg) + '</div>';
      renderPaginationBar('bills-pagination', 0, 1, BILLS_PAGE_SIZE, 'data-bills-page');
      return;
    }

    const totalBillPages = Math.max(1, Math.ceil(filtered.length / BILLS_PAGE_SIZE));
    if (state.billsPage > totalBillPages) state.billsPage = totalBillPages;
    if (state.billsPage < 1) state.billsPage = 1;
    const billStart = (state.billsPage - 1) * BILLS_PAGE_SIZE;
    const billPageItems = filtered.slice(billStart, billStart + BILLS_PAGE_SIZE);

    tbody.innerHTML = billPageItems
      .map((s) => {
        const count = s.items.reduce((acc, i) => acc + (Number(i.qty) || 0), 0);
        const isCredit = s.paymentMethod === 'credit';
        const cust = s.customerName ? '<div class="text-[11px] text-slate-500 truncate max-w-[160px]">' + escapeHtml(s.customerName) + '</div>' : '';
        return (
          '<tr class="hover:bg-slate-50/80">' +
          '<td class="py-3 px-4 num font-bold text-slate-900 whitespace-nowrap">' + escapeHtml(s.receiptNo || s.id) + '</td>' +
          '<td class="py-3 px-3 text-xs text-slate-600 whitespace-nowrap">' + escapeHtml(formatShortDate(s.createdAt)) + '</td>' +
          '<td class="py-3 px-3">' +
          '<div class="text-xs font-semibold ' + (isCredit ? 'text-amber-700' : 'text-emerald-700') + '">' + escapeHtml(payMethodLabel(s.paymentMethod)) + '</div>' +
          cust +
          '</td>' +
          '<td class="py-3 px-3 text-right num text-slate-700 whitespace-nowrap">' + count + ' ' + escapeHtml(count === 1 ? t('itemWord') : t('itemsWord')) + '</td>' +
          '<td class="py-3 px-3 text-right num font-bold text-slate-900 whitespace-nowrap">' + escapeHtml(formatRs(s.total)) + '</td>' +
          '<td class="py-3 px-4 text-right whitespace-nowrap">' +
          '<button type="button" data-open-receipt="' + escapeHtml(s.id) + '" class="min-h-[36px] px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-800">' + escapeHtml(t('receiptBtn')) + '</button>' +
          '</td>' +
          '</tr>'
        );
      })
      .join('');

    mobileList.innerHTML = billPageItems
      .map((s) => {
        const count = s.items.reduce((acc, i) => acc + (Number(i.qty) || 0), 0);
        const isCredit = s.paymentMethod === 'credit';
        const cust = s.customerName ? ' · ' + escapeHtml(s.customerName) : '';
        return (
          '<div class="pos-card p-3.5 space-y-2.5">' +
          '<div class="flex items-start justify-between gap-2">' +
          '<div class="min-w-0">' +
          '<div class="num text-sm font-bold text-slate-900">' + escapeHtml(s.receiptNo || s.id) + '</div>' +
          '<div class="text-xs text-slate-500 mt-0.5">' + escapeHtml(formatShortDate(s.createdAt)) + '</div>' +
          '</div>' +
          '<span class="num text-base font-extrabold text-slate-900 whitespace-nowrap">' + escapeHtml(formatRs(s.total)) + '</span>' +
          '</div>' +
          '<div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">' +
          '<div class="text-xs min-w-0 truncate">' +
          '<span class="font-semibold ' + (isCredit ? 'text-amber-700' : 'text-emerald-700') + '">' + escapeHtml(payMethodLabel(s.paymentMethod)) + cust + '</span>' +
          '<span class="text-slate-400 mx-1">·</span>' +
          '<span class="num text-slate-600">' + count + ' ' + escapeHtml(count === 1 ? t('itemWord') : t('itemsWord')) + '</span>' +
          '</div>' +
          '<button type="button" data-open-receipt="' + escapeHtml(s.id) + '" class="min-h-[38px] px-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 shrink-0">' + escapeHtml(t('receiptBtn')) + '</button>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    renderPaginationBar('bills-pagination', filtered.length, state.billsPage, BILLS_PAGE_SIZE, 'data-bills-page');
  }

  function renderAll() {
    applyTranslations();
    renderSidebar();
    if (state.activeTab === 'home') renderHome();
    if (state.activeTab === 'sell') {
      renderSellProducts();
      renderCart();
    }
    if (state.activeTab === 'bills') renderBillsHistory();
    if (state.activeTab === 'products') renderProductsTable();
    if (state.activeTab === 'credits') renderCredits();
    if (state.activeTab === 'settings') renderSettings();
    if (!$('modal-low-stock').classList.contains('hidden')) renderLowStockModal();
    if (!$('modal-categories').classList.contains('hidden')) renderCategoriesModal();
  }

  /* ==================== PRODUCT MODAL ==================== */
  function updatePhotoPreview() {
    const box = $('prod-photo-preview-box');
    const removeBtn = $('btn-prod-remove-photo');
    const clean = sanitizeImageUrl(state.editingImageData);
    if (clean) {
      box.innerHTML = '<img src="' + escapeHtml(clean) + '" alt="Preview" class="max-w-full max-h-full object-contain p-0.5" />';
      removeBtn.classList.remove('hidden');
    } else {
      box.innerHTML = '<svg class="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>';
      removeBtn.classList.add('hidden');
    }
  }

  function openProductModal(productId) {
    state.deleteConfirmArmed = false;
    $('prod-photo-file').value = '';
    if (!productId) {
      $('prod-modal-title').textContent = t('addModalTitle');
      $('prod-id').value = '';
      $('prod-name').value = '';
      $('prod-code').value = '';
      $('prod-cost').value = '';
      $('prod-price').value = '';
      $('prod-stock').value = '10';
      $('prod-photo-url').value = '';
      populateProductCategorySelect(state.activeTab === 'sell' && state.sellCategory !== 'all' ? state.sellCategory : state.prodCategory !== 'all' ? state.prodCategory : 'cat_grocery');
      state.editingImageData = '';
      $('prod-quick-restock-wrap').classList.add('hidden');
      $('prod-quick-restock-wrap').classList.remove('flex');
      $('btn-prod-delete').classList.add('hidden');
      updatePhotoPreview();
      $('modal-product').classList.remove('hidden');
      setTimeout(() => $('prod-name').focus(), 40);
      return;
    }

    const p = state.products.find((item) => item.id === productId);
    if (!p) return;
    $('prod-modal-title').textContent = t('editModalTitle');
    $('prod-id').value = p.id;
    $('prod-name').value = p.name;
    $('prod-code').value = p.code || '';
    $('prod-cost').value = String(p.costPrice);
    $('prod-price').value = String(p.sellPrice);
    $('prod-stock').value = String(p.stock);
    populateProductCategorySelect(p.categoryId);
    state.editingImageData = sanitizeImageUrl(p.image || '');
    $('prod-photo-url').value = state.editingImageData.startsWith('http') ? state.editingImageData : '';
    $('prod-quick-restock-wrap').classList.remove('hidden');
    $('prod-quick-restock-wrap').classList.add('flex');
    $('btn-prod-delete').classList.remove('hidden');
    $('btn-prod-delete').textContent = t('deleteItemBtn');
    updatePhotoPreview();
    $('modal-product').classList.remove('hidden');
  }

  /* ==================== RECEIPT MODAL & THERMAL PRINT ==================== */
  function buildReceiptMarkup(sale, isPrint) {
    const rows = sale.items
      .map((i) => {
        const line = (Number(i.sellPrice) || 0) * (Number(i.qty) || 0);
        return (
          '<div class="flex items-start justify-between gap-2 ' + (isPrint ? 'py-0.5' : 'py-1') + '">' +
          '<div class="min-w-0 flex-1">' +
          '<div class="font-semibold text-slate-900 break-words">' + escapeHtml(i.name) + '</div>' +
          '<div class="num text-xs text-slate-500">' + escapeHtml(formatRs(i.sellPrice)) + ' × ' + (Number(i.qty) || 0) + '</div>' +
          '</div>' +
          '<div class="num font-bold text-slate-900 whitespace-nowrap">' + escapeHtml(formatRs(line)) + '</div>' +
          '</div>'
        );
      })
      .join('');

    const paymentRows =
      sale.paymentMethod === 'cash'
        ? '<div class="flex justify-between text-xs"><span>' + escapeHtml(t('cashReceived')) + '</span><span class="num font-semibold">' + escapeHtml(formatRs(sale.cashReceived)) + '</span></div>' +
          '<div class="flex justify-between text-xs font-bold text-emerald-700"><span>' + escapeHtml(t('changeDue')) + '</span><span class="num">' + escapeHtml(formatRs(sale.change)) + '</span></div>'
        : sale.paymentMethod === 'credit'
        ? '<div class="flex justify-between text-xs"><span>' + escapeHtml(t('creditCustomerName').replace(' *', '')) + '</span><span class="font-semibold">' + escapeHtml(sale.customerName || '') + (sale.customerPhone ? ' (' + escapeHtml(sale.customerPhone) + ')' : '') + '</span></div>' +
          '<div class="flex justify-between text-xs"><span>' + escapeHtml(t('creditAdvancePaid')) + '</span><span class="num font-semibold">' + escapeHtml(formatRs(sale.cashReceived || 0)) + '</span></div>' +
          '<div class="flex justify-between text-xs font-bold text-amber-800"><span>' + escapeHtml(t('creditAddedToBook')) + '</span><span class="num">' + escapeHtml(formatRs(sale.creditDueAdded || 0)) + '</span></div>'
        : '';

    return (
      '<div class="text-center border-b border-dashed border-slate-300 pb-2.5">' +
      '<div class="text-base font-bold text-slate-900">' + escapeHtml(state.settings.shopName) + '</div>' +
      (state.settings.shopInfo ? '<div class="text-xs text-slate-500 mt-0.5">' + escapeHtml(state.settings.shopInfo) + '</div>' : '') +
      '<div class="num text-xs text-slate-500 mt-1">' + escapeHtml(sale.receiptNo || '') + ' · ' + escapeHtml(formatShortDate(sale.createdAt)) + '</div>' +
      '</div>' +
      '<div class="divide-y divide-slate-200/70 py-1">' + rows + '</div>' +
      '<div class="border-t border-dashed border-slate-300 pt-2.5 space-y-1">' +
      '<div class="flex justify-between text-base font-bold text-slate-900"><span>' + escapeHtml(t('grandTotal')) + '</span><span class="num">' + escapeHtml(formatRs(sale.total)) + '</span></div>' +
      '<div class="flex justify-between text-xs text-slate-600"><span>' + escapeHtml(t('paymentMethod')) + '</span><span class="font-semibold">' + escapeHtml(payMethodLabel(sale.paymentMethod)) + '</span></div>' +
      paymentRows +
      '</div>' +
      '<div class="text-center text-xs text-slate-500 pt-2">Thank you! / ස්තූතියි!</div>'
    );
  }

  function closeDownloadMenu() {
    const menu = $('receipt-download-menu');
    const btn = $('btn-download-receipt');
    const chev = $('download-receipt-chevron');
    if (menu) menu.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (chev) chev.classList.remove('rotate-180');
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    const str = String(text == null ? '' : text).trim();
    if (!str) return [''];
    const words = str.split(/\s+/);
    const lines = [];
    let current = '';
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const test = current ? current + ' ' + word : word;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        if (current) {
          lines.push(current);
          current = '';
        }
        if (ctx.measureText(word).width <= maxWidth) {
          current = word;
        } else {
          let chunk = '';
          for (let c = 0; c < word.length; c++) {
            const next = chunk + word[c];
            if (chunk && ctx.measureText(next).width > maxWidth) {
              lines.push(chunk);
              chunk = word[c];
            } else {
              chunk = next;
            }
          }
          current = chunk;
        }
      }
    }
    if (current) lines.push(current);
    return lines.length > 0 ? lines : [''];
  }

  function renderReceiptToCanvas(sale) {
    const W = 420;
    const SCALE = 2;
    const PAD = 28;
    const CONTENT_W = W - PAD * 2;
    const ITEM_NAME_MAX_W = CONTENT_W - 112;
    const FONT_SANS = "'Plus Jakarta Sans', 'Noto Sans Sinhala', system-ui, -apple-system, sans-serif";
    const FONT_MONO = "'JetBrains Mono', 'Noto Sans Sinhala', ui-monospace, monospace";

    const shopName = (state.settings.shopName && state.settings.shopName.trim()) || 'Chandana Gamage store';
    const shopInfo = (state.settings.shopInfo || '').trim();
    const billId = String(sale.receiptNo || sale.id || 'BILL');
    const dateText = formatShortDate(sale.createdAt);
    const items = Array.isArray(sale.items) ? sale.items : [];

    const measureCanvas = document.createElement('canvas');
    const mctx = measureCanvas.getContext('2d');

    const drawReceipt = (ctx, measureOnly) => {
      let y = 0;

      if (!measureOnly) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, W, measureOnly ? 10 : ctx.canvas.height / SCALE);
        ctx.fillStyle = '#059669';
        ctx.fillRect(0, 0, W, 6);
      }

      const drawDashedLine = (lineY) => {
        if (measureOnly) return;
        ctx.save();
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(PAD, lineY);
        ctx.lineTo(W - PAD, lineY);
        ctx.stroke();
        ctx.restore();
      };

      const drawKeyVal = (label, value, opts) => {
        const o = opts || {};
        const fontSize = o.fontSize || 12;
        const labelFont = (o.bold ? '700 ' : '500 ') + fontSize + 'px ' + FONT_SANS;
        const valueFont = (o.bold ? '700 ' : '600 ') + (o.valueSize || fontSize) + 'px ' + FONT_MONO;
        ctx.font = valueFont;
        const valW = ctx.measureText(value).width;
        const maxLabelW = Math.max(80, CONTENT_W - valW - 12);
        ctx.font = labelFont;
        const labelLines = wrapCanvasText(ctx, label, maxLabelW);
        const lh = Math.round(fontSize * 1.4);
        if (!measureOnly) {
          ctx.textBaseline = 'top';
          ctx.textAlign = 'left';
          ctx.fillStyle = o.labelColor || '#475569';
          labelLines.forEach((ln, idx) => ctx.fillText(ln, PAD, y + idx * lh));
          ctx.font = valueFont;
          ctx.textAlign = 'right';
          ctx.fillStyle = o.valueColor || '#0F172A';
          ctx.fillText(value, W - PAD, y);
        }
        y += Math.max(lh, labelLines.length * lh) + (o.gap !== undefined ? o.gap : 6);
      };

      y = 26;

      // Store name
      ctx.font = '800 20px ' + FONT_SANS;
      const nameLines = wrapCanvasText(ctx, shopName, CONTENT_W);
      if (!measureOnly) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#0F172A';
        nameLines.forEach((ln, idx) => ctx.fillText(ln, W / 2, y + idx * 26));
      }
      y += nameLines.length * 26 + 2;

      // Shop info
      if (shopInfo) {
        ctx.font = '500 12px ' + FONT_SANS;
        const infoLines = wrapCanvasText(ctx, shopInfo, CONTENT_W);
        if (!measureOnly) {
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillStyle = '#64748B';
          infoLines.forEach((ln, idx) => ctx.fillText(ln, W / 2, y + idx * 17));
        }
        y += infoLines.length * 17 + 4;
      }

      // Bill ID & Date
      ctx.font = '600 11.5px ' + FONT_MONO;
      const metaText = billId + '  •  ' + dateText;
      const metaLines = wrapCanvasText(ctx, metaText, CONTENT_W);
      if (!measureOnly) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#475569';
        metaLines.forEach((ln, idx) => ctx.fillText(ln, W / 2, y + idx * 16));
      }
      y += metaLines.length * 16 + 14;

      drawDashedLine(y);
      y += 14;

      // Column headers
      if (!measureOnly) {
        ctx.font = '700 10.5px ' + FONT_SANS;
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#64748B';
        ctx.textAlign = 'left';
        ctx.fillText(t('colItem').toUpperCase(), PAD, y);
        ctx.textAlign = 'right';
        ctx.fillText(t('colTotal').toUpperCase(), W - PAD, y);
      }
      y += 20;

      // Items list
      items.forEach((item, idx) => {
        const qty = Number(item.qty) || 0;
        const unitPrice = Number(item.sellPrice) || 0;
        const lineTotal = qty * unitPrice;

        ctx.font = '700 13px ' + FONT_SANS;
        const itemLines = wrapCanvasText(ctx, item.name || '', ITEM_NAME_MAX_W);
        if (!measureOnly) {
          ctx.textBaseline = 'top';
          ctx.textAlign = 'left';
          ctx.fillStyle = '#0F172A';
          itemLines.forEach((ln, li) => ctx.fillText(ln, PAD, y + li * 18));

          ctx.font = '700 13px ' + FONT_MONO;
          ctx.textAlign = 'right';
          ctx.fillStyle = '#0F172A';
          ctx.fillText(formatRs(lineTotal), W - PAD, y);
        }
        y += itemLines.length * 18 + 2;

        if (!measureOnly) {
          ctx.font = '500 11.5px ' + FONT_MONO;
          ctx.textBaseline = 'top';
          ctx.textAlign = 'left';
          ctx.fillStyle = '#64748B';
          ctx.fillText(qty + ' × ' + formatRs(unitPrice), PAD, y);
        }
        y += 18;

        if (idx < items.length - 1) {
          if (!measureOnly) {
            ctx.strokeStyle = '#F1F5F9';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(PAD, y + 3);
            ctx.lineTo(W - PAD, y + 3);
            ctx.stroke();
          }
          y += 11;
        }
      });

      y += 10;
      drawDashedLine(y);
      y += 16;

      // Grand Total
      drawKeyVal(t('grandTotal'), formatRs(sale.total), {
        bold: true,
        fontSize: 15,
        valueSize: 16,
        labelColor: '#0F172A',
        valueColor: '#0F172A',
        gap: 10,
      });

      // Payment Method
      drawKeyVal(t('paymentMethod'), payMethodLabel(sale.paymentMethod), {
        fontSize: 12,
        labelColor: '#475569',
        valueColor: '#0F172A',
        gap: 6,
      });

      if (sale.paymentMethod === 'cash') {
        drawKeyVal(t('cashReceived'), formatRs(sale.cashReceived), {
          fontSize: 11.5,
          labelColor: '#64748B',
          valueColor: '#334155',
          gap: 5,
        });
        drawKeyVal(t('changeDue'), formatRs(sale.change), {
          bold: true,
          fontSize: 12,
          labelColor: '#047857',
          valueColor: '#047857',
          gap: 6,
        });
      } else if (sale.paymentMethod === 'credit') {
        if (sale.customerName) {
          const cust = sale.customerName + (sale.customerPhone ? ' (' + sale.customerPhone + ')' : '');
          drawKeyVal(t('creditCustomerName').replace(' *', ''), cust, {
            fontSize: 11.5,
            labelColor: '#64748B',
            valueColor: '#0F172A',
            gap: 5,
          });
        }
        drawKeyVal(t('creditAdvancePaid'), formatRs(sale.cashReceived || 0), {
          fontSize: 11.5,
          labelColor: '#64748B',
          valueColor: '#334155',
          gap: 5,
        });
        drawKeyVal(t('creditAddedToBook'), formatRs(sale.creditDueAdded || 0), {
          bold: true,
          fontSize: 12,
          labelColor: '#B45309',
          valueColor: '#B45309',
          gap: 6,
        });
      }

      y += 10;
      drawDashedLine(y);
      y += 18;

      // Footer
      if (!measureOnly) {
        ctx.font = '700 13px ' + FONT_SANS;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#334155';
        ctx.fillText('Thank you! / ස්තූතියි!', W / 2, y);
      }
      y += 38;

      return y;
    };

    const totalHeight = Math.ceil(drawReceipt(mctx, true));
    const canvas = document.createElement('canvas');
    canvas.width = W * SCALE;
    canvas.height = totalHeight * SCALE;
    const ctx = canvas.getContext('2d');
    ctx.scale(SCALE, SCALE);
    drawReceipt(ctx, false);

    // Subtle crisp outer border
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, W - 1, totalHeight - 1);

    return canvas;
  }

  function safeReceiptFilename(sale, ext) {
    const raw = String((sale && (sale.receiptNo || sale.id)) || 'bill').trim();
    const safe = raw.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'bill';
    return 'Receipt-' + safe + '.' + ext;
  }

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function buildPdfBlobFromCanvas(canvas) {
    const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.94);
    const base64 = jpegDataUrl.split(',')[1];
    const binaryStr = atob(base64);
    const jpegBytes = new Uint8Array(binaryStr.length);
    for (let i = 0; i < binaryStr.length; i++) {
      jpegBytes[i] = binaryStr.charCodeAt(i);
    }

    // Standard 80mm thermal receipt width in PDF points (1 mm = 2.83465 pt)
    const ptW = 226.77;
    const ptH = Number(((canvas.height / canvas.width) * ptW).toFixed(2));
    const pxW = canvas.width;
    const pxH = canvas.height;

    const enc = new TextEncoder();
    const chunks = [];
    let offset = 0;
    const offsets = [0];

    const pushBytes = (bytes) => {
      chunks.push(bytes);
      offset += bytes.length;
    };
    const pushStr = (str) => pushBytes(enc.encode(str));

    pushBytes(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xff, 0xff, 0xff, 0xff, 0x0a]));

    offsets.push(offset);
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    offsets.push(offset);
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    offsets.push(offset);
    pushStr(
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 4 0 R >> >> ' +
        '/MediaBox [0 0 ' + ptW.toFixed(2) + ' ' + ptH.toFixed(2) + '] /Contents 5 0 R >>\nendobj\n'
    );

    offsets.push(offset);
    pushStr(
      '4 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + pxW + ' /Height ' + pxH +
        ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpegBytes.length + ' >>\nstream\n'
    );
    pushBytes(jpegBytes);
    pushStr('\nendstream\nendobj\n');

    const contentStream = 'q\n' + ptW.toFixed(2) + ' 0 0 ' + ptH.toFixed(2) + ' 0 0 cm\n/Im0 Do\nQ\n';
    offsets.push(offset);
    pushStr('5 0 obj\n<< /Length ' + contentStream.length + ' >>\nstream\n' + contentStream + 'endstream\nendobj\n');

    const xrefOffset = offset;
    pushStr('xref\n0 ' + offsets.length + '\n');
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i < offsets.length; i++) {
      pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
    }
    pushStr('trailer\n<< /Size ' + offsets.length + ' /Root 1 0 R >>\nstartxref\n' + xrefOffset + '\n%%EOF\n');

    return new Blob(chunks, { type: 'application/pdf' });
  }

  async function downloadReceipt(format) {
    const sale = state.lastReceiptSale;
    if (!sale) return;
    closeDownloadMenu();
    try {
      if (document.fonts && document.fonts.ready) {
        try {
          await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 400))]);
        } catch {
          // Ignore font readiness issues when offline
        }
      }
      const canvas = renderReceiptToCanvas(sale);
      if (format === 'png') {
        const filename = safeReceiptFilename(sale, 'png');
        if (canvas.toBlob) {
          canvas.toBlob((blob) => {
            if (!blob) {
              showToast(t('toastDownloadError'));
              return;
            }
            triggerBlobDownload(blob, filename);
            showToast(t('toastDownloadedPng'));
          }, 'image/png');
        } else {
          const dataUrl = canvas.toDataURL('image/png');
          const a = document.createElement('a');
          a.href = dataUrl;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          showToast(t('toastDownloadedPng'));
        }
      } else if (format === 'pdf') {
        const filename = safeReceiptFilename(sale, 'pdf');
        const pdfBlob = buildPdfBlobFromCanvas(canvas);
        triggerBlobDownload(pdfBlob, filename);
        showToast(t('toastDownloadedPdf'));
      }
    } catch {
      showToast(t('toastDownloadError'));
    }
  }

  function buildWhatsAppReceiptText(sale) {
    const lines = [];
    lines.push('*' + state.settings.shopName + '*');
    if (state.settings.shopInfo) lines.push(state.settings.shopInfo);
    lines.push('------------------------');
    lines.push(t('colBillId') + ': ' + (sale.receiptNo || sale.id));
    lines.push(t('colDateTime') + ': ' + formatShortDate(sale.createdAt));
    lines.push('------------------------');
    (sale.items || []).forEach((i) => {
      const qty = Number(i.qty) || 0;
      const price = Number(i.sellPrice) || 0;
      lines.push(i.name);
      lines.push('  ' + qty + ' x ' + formatRs(price) + ' = ' + formatRs(qty * price));
    });
    lines.push('------------------------');
    lines.push('*' + t('grandTotal') + ': ' + formatRs(sale.total) + '*');
    lines.push(t('paymentMethod') + ': ' + payMethodLabel(sale.paymentMethod));
    if (sale.paymentMethod === 'cash') {
      lines.push(t('cashReceived') + ': ' + formatRs(sale.cashReceived));
      lines.push(t('changeDue') + ': ' + formatRs(sale.change));
    } else if (sale.paymentMethod === 'credit') {
      if (sale.customerName) lines.push(t('creditCustomerName').replace(' *', '') + ': ' + sale.customerName);
      lines.push(t('creditAdvancePaid') + ': ' + formatRs(sale.cashReceived || 0));
      lines.push(t('creditAddedToBook') + ': ' + formatRs(sale.creditDueAdded || 0));
    }
    lines.push('');
    lines.push(t('waThankYou'));
    return lines.join('\n');
  }

  function openReceiptModal(sale) {
    state.lastReceiptSale = sale;
    closeDownloadMenu();
    $('receipt-body').innerHTML = buildReceiptMarkup(sale, false);
    const waLink = $('btn-share-whatsapp');
    if (waLink) {
      waLink.href = 'https://wa.me/?text=' + encodeURIComponent(buildWhatsAppReceiptText(sale));
    }
    $('modal-receipt').classList.remove('hidden');
  }

  function voidReceiptSale(saleId) {
    const idx = state.sales.findIndex((s) => s.id === saleId);
    if (idx === -1) return;
    const sale = state.sales[idx];

    // Restore sold quantities back to inventory
    const restoredProds = [];
    (sale.items || []).forEach((it) => {
      const prod = state.products.find((p) => p.id === it.id);
      if (prod) {
        prod.stock = Math.max(0, prod.stock + (Number(it.qty) || 0));
        restoredProds.push(prod);
      }
    });
    if (restoredProds.length > 0) persistProductsMany(restoredProds);

    // If credit sale, reverse the corresponding credit book charge
    if (sale.paymentMethod === 'credit' && sale.receiptNo) {
      state.credits.forEach((acc) => {
        const hIdx = (acc.history || []).findIndex((h) => h.type === 'charge' && h.receiptNo === sale.receiptNo);
        if (hIdx !== -1) {
          const entry = acc.history[hIdx];
          const dueAmt = entry.dueAdded !== undefined ? Number(entry.dueAdded) || 0 : Number(sale.creditDueAdded) || 0;
          const totalAmt = Number(entry.amount) || Number(sale.total) || 0;
          const paidAmt = entry.paidNow !== undefined ? Number(entry.paidNow) || 0 : Number(sale.cashReceived) || 0;
          acc.balanceDue = Math.max(0, Math.round((acc.balanceDue - dueAmt) * 100) / 100);
          acc.totalCredit = Math.max(0, Math.round((acc.totalCredit - totalAmt) * 100) / 100);
          acc.totalPaid = Math.max(0, Math.round((acc.totalPaid - paidAmt) * 100) / 100);
          acc.history.splice(hIdx, 1);
          acc.updatedAt = new Date().toISOString();
          persistCredit(acc);
        }
      });
    }

    // Remove sale from history/reports
    state.sales.splice(idx, 1);
    deleteSaleRecord(saleId);

    state.lastReceiptSale = null;
    $('modal-confirm-void').classList.add('hidden');
    $('modal-receipt').classList.add('hidden');
    renderAll();
    showToast(t('toastBillVoided'));
  }

  /* ==================== CREDIT SETTLEMENT ==================== */
  function openSettleCreditModal(creditId) {
    const acc = state.credits.find((c) => c.id === creditId);
    if (!acc || acc.balanceDue <= 0) return;
    $('settle-credit-id').value = acc.id;
    $('settle-customer-name').textContent = acc.name + (acc.phone ? ' · ' + acc.phone : '');
    $('settle-balance-due').textContent = formatRs(acc.balanceDue);
    $('settle-amount').value = String(acc.balanceDue);
    $('settle-amount').max = String(acc.balanceDue);
    $('settle-note').value = '';
    $('modal-settle-credit').classList.remove('hidden');
    setTimeout(() => $('settle-amount').focus(), 40);
  }

  /* ==================== BACKUP EXPORT / IMPORT ==================== */
  function exportBackupJson() {
    const payload = {
      app: 'LankaPOS',
      version: 4,
      exportedAt: new Date().toISOString(),
      categories: state.categories,
      products: state.products,
      sales: state.sales,
      credits: state.credits,
      settings: state.settings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lankapos-backup-' + dayKey() + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(t('toastBackupExported'));
  }

  function handleImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const data = safeJsonParse(reader.result, null);
      if (!data || !Array.isArray(data.products)) {
        showToast(t('toastBackupInvalid'));
        return;
      }
      if (Array.isArray(data.categories)) {
        state.categories = data.categories.map(normalizeCategory).filter((c) => c.name);
      }
      state.products = data.products.map((p, i) => {
        const np = normalizeProduct(p, i);
        np.categoryId = ensureValidCategoryId(np.categoryId);
        return np;
      });
      state.sales = Array.isArray(data.sales)
        ? data.sales.map((s) => ({
            ...s,
            paymentMethod: s.paymentMethod || 'cash',
            items: Array.isArray(s.items) ? s.items : [],
            total: Number(s.total) || 0,
          }))
        : [];
      state.credits = Array.isArray(data.credits) ? data.credits : [];
      if (data.settings && typeof data.settings === 'object') {
        state.settings = {
          shopName: String(data.settings.shopName || state.settings.shopName).trim() || 'Lanka Retail Mart',
          shopInfo: String(data.settings.shopInfo || '').trim(),
          lang: data.settings.lang === 'si' ? 'si' : 'en',
          sidebarCollapsed: Boolean(state.settings.sidebarCollapsed),
        };
      }
      state.cart = [];
      state.sellCategory = 'all';
      state.prodCategory = 'all';
      state.sellVisibleCount = SELL_PAGE_SIZE;
      state.prodPage = 1;
      state.billsPage = 1;
      Promise.all([
        saveCategories(),
        saveProducts(),
        saveSales(),
        saveCredits(),
        saveSettings(),
        idbPut('meta', { key: 'migrated', done: true, at: new Date().toISOString() }),
      ]).then(() => {
        renderAll();
        showToast(t('toastBackupImported'));
      });
    };
    reader.onerror = () => showToast(t('toastBackupInvalid'));
    reader.readAsText(file);
  }

  /* ==================== BULK CSV IMPORT & SAMPLE DOWNLOAD ==================== */
  function parseCsvRows(text) {
    const clean = String(text || '').replace(/^\uFEFF/, '');
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (inQuotes) {
        if (ch === '"') {
          if (clean[i + 1] === '"') {
            field += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ',') {
          row.push(field.trim());
          field = '';
        } else if (ch === '\r') {
          if (clean[i + 1] === '\n') i++;
          row.push(field.trim());
          if (row.some((cell) => cell !== '')) rows.push(row);
          row = [];
          field = '';
        } else if (ch === '\n') {
          row.push(field.trim());
          if (row.some((cell) => cell !== '')) rows.push(row);
          row = [];
          field = '';
        } else {
          field += ch;
        }
      }
    }
    row.push(field.trim());
    if (row.some((cell) => cell !== '')) rows.push(row);
    return rows;
  }

  function parseCsvNumber(val) {
    const cleaned = String(val == null ? '' : val).replace(/rs\.?/gi, '').replace(/,/g, '').trim();
    if (!cleaned) return NaN;
    return Number(cleaned);
  }

  function downloadSampleCsv() {
    const sampleRows = [
      ['Name', 'Category', 'Buy Price', 'Sell Price', 'Stock'],
      ['Sugar 1kg / සීනි 1kg', 'Grocery / සිල්ලර බඩු', '230', '260', '25'],
      ['Milo 400g / මයිලෝ 400g', 'Beverages & Snacks / බීම සහ කෙටි කෑම', '980', '1100', '12'],
      ['Sunlight Soap / සන්ලයිට් සබන්', 'Household / ගෘහ භාණ්ඩ', '120', '145', '30'],
      ['CR Book 80 Pages', 'Stationery / ලිපිද්‍රව්‍ය', '180', '220', '20'],
    ];
    const csvContent =
      '\uFEFF' +
      sampleRows
        .map((r) => r.map((cell) => '"' + String(cell).replace(/"/g, '""') + '"').join(','))
        .join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    triggerBlobDownload(blob, 'lankapos-sample-products.csv');
    showToast(t('csvSampleDownloaded'));
  }

  function resetCsvImportModal() {
    state.pendingCsvImport = null;
    $('csv-import-file').value = '';
    $('csv-file-label').textContent = t('csvChooseFile');
    $('csv-preview-box').classList.add('hidden');
    $('csv-preview-box').innerHTML = '';
    const confirmBtn = $('btn-confirm-csv-import');
    confirmBtn.disabled = true;
    confirmBtn.textContent = t('csvImportConfirmBtn');
  }

  function handleCsvFileSelected(file) {
    if (!file) return;
    $('csv-file-label').textContent = file.name;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const rows = parseCsvRows(reader.result);
        if (rows.length === 0) {
          showToast(t('csvNoValidRows'), 'warning');
          resetCsvImportModal();
          return;
        }
        // Auto-detect header row
        const firstLower = rows[0].map((c) => c.toLowerCase());
        const hasHeader =
          firstLower.some((c) => c.includes('name') || c.includes('product') || c.includes('item')) &&
          firstLower.some((c) => c.includes('price') || c.includes('stock') || c.includes('buy') || c.includes('sell'));
        const dataRows = hasHeader ? rows.slice(1) : rows;

        const existingCatsByLower = new Map();
        state.categories.forEach((c) => existingCatsByLower.set(c.name.toLowerCase(), c));
        const newCats = [];
        const items = [];
        let skipped = 0;
        const baseTs = Date.now();

        for (let i = 0; i < dataRows.length; i++) {
          const r = dataRows[i];
          const name = String(r[0] || '').trim().slice(0, 90);
          if (!name) {
            skipped++;
            continue;
          }
          const catName = String(r[1] || '').trim().slice(0, 60);
          const buyRaw = parseCsvNumber(r[2]);
          const sellRaw = parseCsvNumber(r[3]);
          const stockRaw = parseCsvNumber(r[4]);

          const buyPrice = Number.isFinite(buyRaw) && buyRaw >= 0 ? buyRaw : 0;
          const sellPrice = Number.isFinite(sellRaw) && sellRaw >= 0 ? sellRaw : NaN;
          const stock = Number.isFinite(stockRaw) && stockRaw >= 0 ? Math.floor(stockRaw) : 0;

          if (!Number.isFinite(sellPrice)) {
            skipped++;
            continue;
          }

          let catId = '';
          if (catName) {
            const key = catName.toLowerCase();
            if (existingCatsByLower.has(key)) {
              catId = existingCatsByLower.get(key).id;
            } else {
              const newCat = { id: 'cat_' + baseTs + '_' + newCats.length, name: catName, isDefault: false };
              existingCatsByLower.set(key, newCat);
              newCats.push(newCat);
              catId = newCat.id;
            }
          } else {
            catId = ensureValidCategoryId('');
          }

          items.push(
            normalizeProduct(
              {
                id: 'p_' + baseTs + '_' + i + '_' + Math.random().toString(36).slice(2, 6),
                code: '',
                name,
                categoryId: catId,
                costPrice: buyPrice,
                sellPrice,
                stock,
                image: '',
              },
              i
            )
          );
        }

        if (items.length === 0) {
          state.pendingCsvImport = null;
          $('btn-confirm-csv-import').disabled = true;
          $('csv-preview-box').className = 'rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs font-semibold text-amber-800';
          $('csv-preview-box').textContent = t('csvNoValidRows');
          return;
        }

        state.pendingCsvImport = { items, newCats, skipped };
        const previewSample = items.slice(0, 4).map((it) => {
          return (
            '<div class="flex items-center justify-between gap-2 text-xs py-1 border-b border-emerald-100 last:border-b-0">' +
            '<span class="font-semibold text-slate-800 truncate">' + escapeHtml(it.name) + '</span>' +
            '<span class="num text-slate-600 whitespace-nowrap">' + escapeHtml(formatRs(it.sellPrice)) + ' · ×' + it.stock + '</span>' +
            '</div>'
          );
        }).join('');

        $('csv-preview-box').className = 'rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 space-y-2.5';
        $('csv-preview-box').innerHTML =
          '<div class="flex flex-wrap items-center gap-2 text-xs font-bold text-emerald-900">' +
          '<span class="num">' + items.length + ' ' + escapeHtml(t('csvReadyLabel')) + '</span>' +
          (newCats.length > 0 ? '<span class="px-2 py-0.5 rounded-md bg-white border border-emerald-200 text-emerald-700 num">+' + newCats.length + ' ' + escapeHtml(t('csvNewCatsLabel')) + '</span>' : '') +
          (skipped > 0 ? '<span class="px-2 py-0.5 rounded-md bg-amber-100 border border-amber-200 text-amber-800 num">' + skipped + ' ' + escapeHtml(t('csvSkippedLabel')) + '</span>' : '') +
          '</div>' +
          '<div class="bg-white rounded-lg border border-emerald-100 px-2.5 py-1">' + previewSample + '</div>';

        const confirmBtn = $('btn-confirm-csv-import');
        confirmBtn.disabled = false;
        confirmBtn.textContent = t('csvImportConfirmBtn') + ' (' + items.length + ')';
      } catch {
        showToast(t('csvReadError'), 'warning');
        resetCsvImportModal();
      }
    };
    reader.onerror = () => {
      showToast(t('csvReadError'), 'warning');
      resetCsvImportModal();
    };
    reader.readAsText(file, 'UTF-8');
  }

  async function confirmCsvImport() {
    const pending = state.pendingCsvImport;
    if (!pending || pending.items.length === 0) return;
    const confirmBtn = $('btn-confirm-csv-import');
    confirmBtn.disabled = true;
    confirmBtn.textContent = t('csvImportingLabel');

    if (pending.newCats.length > 0) {
      pending.newCats.forEach((c) => state.categories.push(c));
      await idbPutMany('categories', pending.newCats);
      if (idbUnavailable) persistLocalFallback(STORAGE_KEYS.CATEGORIES, state.categories);
    }

    // Prepend imported products
    state.products = pending.items.concat(state.products);
    await persistProductsMany(pending.items);

    const importedCount = pending.items.length;
    resetCsvImportModal();
    $('modal-csv-import').classList.add('hidden');
    state.prodPage = 1;
    state.sellVisibleCount = SELL_PAGE_SIZE;
    renderAll();
    showToast(importedCount + ' ' + t('csvImportedToast'));
  }

  /* ==================== EVENT BINDINGS ==================== */
  function bindEvents() {
    // Sidebar toggle / close on BOTH desktop & mobile
    $('btn-toggle-sidebar').addEventListener('click', toggleSidebar);
    $('btn-close-sidebar').addEventListener('click', closeSidebar);
    $('sidebar-backdrop').addEventListener('click', () => setMobileDrawerOpen(false));

    // Nav tabs
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-nav')));
    });

    // Language switchers
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.settings.lang = btn.getAttribute('data-lang-btn') === 'si' ? 'si' : 'en';
        saveSettings();
        renderAll();
        const titles = { home: 'navHome', sell: 'navSell', bills: 'navBills', products: 'navProducts', credits: 'navCredits', settings: 'navSettings' };
        $('topbar-page-title').textContent = t(titles[state.activeTab] || 'navSell');
      });
    });

    // Quick shop edit modal
    $('btn-edit-shop-sidebar').addEventListener('click', () => {
      $('modal-shop-name').value = state.settings.shopName;
      $('modal-shop-info').value = state.settings.shopInfo;
      $('modal-shop').classList.remove('hidden');
      setTimeout(() => $('modal-shop-name').focus(), 40);
    });
    $('modal-shop-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('modal-shop-name').value.trim();
      if (!name) return;
      state.settings.shopName = name;
      state.settings.shopInfo = $('modal-shop-info').value.trim();
      saveSettings();
      $('modal-shop').classList.add('hidden');
      renderAll();
      showToast(t('toastSaved'));
    });

    // Home dashboard shortcuts
    $('btn-dash-open-sell').addEventListener('click', () => switchTab('sell'));
    $('btn-kpi-credit-jump').addEventListener('click', () => switchTab('credits'));
    $('btn-dash-low-stock-row').addEventListener('click', openLowStockModal);
    $('btn-low-modal-inventory').addEventListener('click', () => {
      $('modal-low-stock').classList.add('hidden');
      state.prodFilter = 'low';
      switchTab('products');
    });
    $('low-stock-modal-list').addEventListener('click', (e) => {
      const cancelBtn = e.target.closest('[data-low-restock-cancel]');
      if (cancelBtn) {
        state.restockOpenId = null;
        renderLowStockModal();
        return;
      }
      const toggleBtn = e.target.closest('[data-low-restock-toggle]');
      if (toggleBtn) {
        const id = toggleBtn.getAttribute('data-low-restock-toggle');
        state.restockOpenId = state.restockOpenId === id ? null : id;
        renderLowStockModal();
        if (state.restockOpenId) {
          const inp = $('low-stock-modal-list').querySelector('input[name="qty"]');
          if (inp) setTimeout(() => { inp.focus(); inp.select(); }, 20);
        }
        return;
      }
      const quickBtn = e.target.closest('[data-low-restock-quick]');
      if (quickBtn) {
        const id = quickBtn.getAttribute('data-low-restock-quick');
        const delta = Number(quickBtn.getAttribute('data-delta')) || 0;
        const prod = state.products.find((p) => p.id === id);
        if (!prod || delta <= 0) return;
        prod.stock += delta;
        persistProduct(prod);
        if (prod.stock >= 5 && state.restockOpenId === id) state.restockOpenId = null;
        renderAll();
        showToast(t('toastRestocked'));
      }
    });
    $('low-stock-modal-list').addEventListener('submit', (e) => {
      const form = e.target.closest('[data-low-restock-form]');
      if (!form) return;
      e.preventDefault();
      const id = form.getAttribute('data-low-restock-form');
      const qtyInput = form.querySelector('input[name="qty"]');
      const delta = Math.max(0, Math.floor(Number(qtyInput && qtyInput.value) || 0));
      const prod = state.products.find((p) => p.id === id);
      if (!prod || delta <= 0) return;
      prod.stock += delta;
      persistProduct(prod);
      state.restockOpenId = null;
      renderAll();
      showToast(t('toastRestocked'));
    });
    $('btn-dash-view-all-bills').addEventListener('click', () => switchTab('bills'));
    $('btn-bills-new-sale').addEventListener('click', () => switchTab('sell'));
    $('recent-bills-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-receipt]');
      if (!btn) return;
      const sale = state.sales.find((s) => s.id === btn.getAttribute('data-open-receipt'));
      if (sale) openReceiptModal(sale);
    });

    // Bill History filters & receipt actions
    const debouncedBillsSearch = debounce(() => {
      state.billsPage = 1;
      renderBillsHistory();
    }, 120);
    $('bills-search').addEventListener('input', (e) => {
      state.billsSearch = e.target.value;
      debouncedBillsSearch();
    });
    $('bills-date').addEventListener('change', (e) => {
      state.billsDate = e.target.value;
      state.billsPage = 1;
      renderBillsHistory();
    });
    $('btn-bills-clear-date').addEventListener('click', () => {
      state.billsDate = '';
      $('bills-date').value = '';
      state.billsPage = 1;
      renderBillsHistory();
    });
    document.querySelectorAll('[data-bills-pay-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.billsPayFilter = btn.getAttribute('data-bills-pay-filter');
        state.billsPage = 1;
        renderBillsHistory();
      });
    });
    const handleBillReceiptClick = (e) => {
      const btn = e.target.closest('[data-open-receipt]');
      if (!btn) return;
      const sale = state.sales.find((s) => s.id === btn.getAttribute('data-open-receipt'));
      if (sale) openReceiptModal(sale);
    };
    $('bills-table-body').addEventListener('click', handleBillReceiptClick);
    $('bills-mobile-list').addEventListener('click', handleBillReceiptClick);
    $('bills-pagination').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-bills-page]');
      if (!btn || btn.disabled) return;
      state.billsPage = Number(btn.getAttribute('data-bills-page')) || 1;
      renderBillsHistory();
    });

    // Sell view
    const debouncedSellSearch = debounce(() => {
      state.sellVisibleCount = SELL_PAGE_SIZE;
      renderSellProducts();
    }, 120);
    $('sell-search').addEventListener('input', (e) => {
      state.sellSearch = e.target.value;
      debouncedSellSearch();
    });
    $('sell-category-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sell-cat]');
      if (!btn) return;
      state.sellCategory = btn.getAttribute('data-sell-cat');
      state.sellVisibleCount = SELL_PAGE_SIZE;
      renderSellProducts();
    });
    $('btn-sell-low-filter').addEventListener('click', () => {
      state.sellLowOnly = !state.sellLowOnly;
      state.sellVisibleCount = SELL_PAGE_SIZE;
      renderSellProducts();
    });
    $('sell-pagination').addEventListener('click', (e) => {
      if (e.target.closest('#btn-sell-load-more')) {
        state.sellVisibleCount += SELL_PAGE_SIZE;
        renderSellProducts();
      }
    });
    $('btn-sell-quick-add').addEventListener('click', () => openProductModal(null));
    $('sell-product-grid').addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-edit-prod]');
      if (editBtn) {
        openProductModal(editBtn.getAttribute('data-edit-prod'));
        return;
      }
      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) addToCart(addBtn.getAttribute('data-add-cart'));
    });

    // Cart & Checkout
    $('cart-list').addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) return updateCartQty(inc.getAttribute('data-cart-inc'), 1);
      const dec = e.target.closest('[data-cart-dec]');
      if (dec) return updateCartQty(dec.getAttribute('data-cart-dec'), -1);
      const del = e.target.closest('[data-cart-del]');
      if (del) {
        state.cart = state.cart.filter((c) => c.id !== del.getAttribute('data-cart-del'));
        renderSidebar();
        renderSellProducts();
        renderCart();
      }
    });
    $('btn-clear-cart').addEventListener('click', () => {
      state.cart = [];
      $('cash-received').value = '';
      renderSidebar();
      renderSellProducts();
      renderCart();
    });
    document.querySelectorAll('.pay-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.paymentMethod = btn.getAttribute('data-pay-method');
        renderCart();
      });
    });
    $('cash-received').addEventListener('input', updateCheckoutCalculations);
    $('credit-advance-paid').addEventListener('input', updateCheckoutCalculations);
    $('credit-customer-name').addEventListener('change', (e) => {
      const val = e.target.value.trim().toLowerCase();
      const found = state.credits.find((c) => c.name.toLowerCase() === val);
      if (found && found.phone && !$('credit-customer-phone').value.trim()) {
        $('credit-customer-phone').value = found.phone;
      }
    });
    document.querySelectorAll('[data-quick-cash]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-quick-cash');
        $('cash-received').value = mode === 'exact' ? String(getCartTotal()) : mode;
        updateCheckoutCalculations();
      });
    });
    $('btn-complete-sale').addEventListener('click', completeSale);
    $('btn-jump-bill').addEventListener('click', () => {
      $('bill-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Products view
    $('btn-manage-categories').addEventListener('click', () => openCategoriesModal(false));
    $('btn-prod-add').addEventListener('click', () => openProductModal(null));
    $('prod-category-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-prod-cat]');
      if (!btn) return;
      state.prodCategory = btn.getAttribute('data-prod-cat');
      state.prodPage = 1;
      renderProductsTable();
    });
    $('prod-category').addEventListener('change', (e) => {
      if (e.target.value === '__create_new__') {
        e.target.value = ensureValidCategoryId(state.lastProdCategoryId);
        openCategoriesModal(true);
      } else {
        state.lastProdCategoryId = e.target.value;
      }
    });
    $('category-add-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('category-new-name').value.trim();
      if (!name) return;
      if (state.categories.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
        showToast(t('toastCategoryExists'), 'warning');
        return;
      }
      const newCat = { id: 'cat_' + Date.now(), name: name.slice(0, 60), isDefault: false };
      state.categories.push(newCat);
      persistCategory(newCat);
      $('category-new-name').value = '';
      if (state.selectNewCategoryInProductModal && !$('modal-product').classList.contains('hidden')) {
        populateProductCategorySelect(newCat.id);
        state.selectNewCategoryInProductModal = false;
        $('modal-categories').classList.add('hidden');
      } else {
        if (!$('modal-product').classList.contains('hidden')) {
          populateProductCategorySelect(state.lastProdCategoryId);
        }
        renderCategoriesModal();
      }
      renderAll();
      showToast(t('toastCategoryAdded'));
    });
    $('categories-modal-list').addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-delete-category]');
      if (!delBtn) return;
      const catId = delBtn.getAttribute('data-delete-category');
      const target = state.categories.find((c) => c.id === catId);
      if (!target) return;
      state.categories = state.categories.filter((c) => c.id !== catId);
      const changedProds = [];
      state.products.forEach((p) => {
        if (p.categoryId === catId) {
          p.categoryId = ensureValidCategoryId('');
          changedProds.push(p);
        }
      });
      if (state.sellCategory === catId) state.sellCategory = 'all';
      if (state.prodCategory === catId) state.prodCategory = 'all';
      deleteCategoryRecord(catId);
      if (changedProds.length > 0) persistProductsMany(changedProds);
      if (!$('modal-product').classList.contains('hidden')) {
        populateProductCategorySelect(state.lastProdCategoryId === catId ? '' : state.lastProdCategoryId);
      }
      renderAll();
      showToast(t('toastCategoryDeleted'));
    });
    $('btn-bulk-import-csv').addEventListener('click', () => {
      resetCsvImportModal();
      $('modal-csv-import').classList.remove('hidden');
    });
    $('btn-download-sample-csv').addEventListener('click', downloadSampleCsv);
    $('csv-import-file').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      handleCsvFileSelected(file);
    });
    $('btn-confirm-csv-import').addEventListener('click', confirmCsvImport);
    const debouncedProdSearch = debounce(() => {
      state.prodPage = 1;
      renderProductsTable();
    }, 120);
    $('prod-search').addEventListener('input', (e) => {
      state.prodSearch = e.target.value;
      debouncedProdSearch();
    });
    document.querySelectorAll('.prod-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.prodFilter = btn.getAttribute('data-prod-filter');
        state.prodPage = 1;
        renderProductsTable();
      });
    });
    $('prod-pagination').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-prod-page]');
      if (!btn || btn.disabled) return;
      state.prodPage = Number(btn.getAttribute('data-prod-page')) || 1;
      renderProductsTable();
    });
    const handleProductListClick = (e) => {
      const restockBtn = e.target.closest('[data-quick-restock]');
      if (restockBtn) {
        const id = restockBtn.getAttribute('data-quick-restock');
        const delta = Number(restockBtn.getAttribute('data-delta')) || 0;
        const prod = state.products.find((p) => p.id === id);
        if (!prod) return;
        prod.stock += delta;
        persistProduct(prod);
        renderAll();
        showToast(t('toastRestocked'));
        return;
      }
      const editBtn = e.target.closest('[data-edit-prod]');
      if (editBtn) openProductModal(editBtn.getAttribute('data-edit-prod'));
    };
    $('prod-table-body').addEventListener('click', handleProductListClick);
    $('prod-mobile-list').addEventListener('click', handleProductListClick);

    // Product modal form & photo
    $('prod-photo-file').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        state.editingImageData = await compressImageFile(file);
        $('prod-photo-url').value = '';
        updatePhotoPreview();
      } catch {
        showToast(t('toastPhotoError'));
      }
    });
    $('prod-photo-url').addEventListener('input', (e) => {
      const val = e.target.value.trim();
      if (!val) {
        if (state.editingImageData.startsWith('http')) {
          state.editingImageData = '';
          updatePhotoPreview();
        }
        return;
      }
      const clean = sanitizeImageUrl(val);
      if (clean) {
        state.editingImageData = clean;
        updatePhotoPreview();
      }
    });
    $('btn-prod-remove-photo').addEventListener('click', () => {
      state.editingImageData = '';
      $('prod-photo-url').value = '';
      $('prod-photo-file').value = '';
      updatePhotoPreview();
    });
    document.querySelectorAll('[data-modal-restock]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const delta = Number(btn.getAttribute('data-modal-restock')) || 0;
        const cur = Math.max(0, Math.floor(Number($('prod-stock').value) || 0));
        $('prod-stock').value = String(cur + delta);
      });
    });
    $('btn-prod-delete').addEventListener('click', () => {
      const id = $('prod-id').value;
      if (!id) return;
      if (!state.deleteConfirmArmed) {
        state.deleteConfirmArmed = true;
        showToast(t('deleteConfirmMsg'));
        return;
      }
      state.products = state.products.filter((p) => p.id !== id);
      state.cart = state.cart.filter((c) => c.id !== id);
      deleteProductRecord(id);
      $('modal-product').classList.add('hidden');
      renderAll();
      showToast(t('toastDeleted'));
    });
    $('product-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('prod-id').value;
      const name = $('prod-name').value.trim();
      if (!name) return;
      const urlField = $('prod-photo-url').value.trim();
      if (urlField && !sanitizeImageUrl(urlField)) {
        showToast(t('toastPhotoInvalidUrl'));
        return;
      }
      const payload = normalizeProduct(
        {
          id: id || ('p_' + Date.now()),
          name,
          categoryId: ensureValidCategoryId($('prod-category').value),
          code: $('prod-code').value.trim().toUpperCase(),
          costPrice: Number($('prod-cost').value) || 0,
          sellPrice: Number($('prod-price').value) || 0,
          stock: Math.floor(Number($('prod-stock').value) || 0),
          image: sanitizeImageUrl(state.editingImageData),
        },
        0
      );
      if (id) {
        const idx = state.products.findIndex((p) => p.id === id);
        if (idx !== -1) state.products[idx] = payload;
        const cIdx = state.cart.findIndex((c) => c.id === id);
        if (cIdx !== -1) {
          state.cart[cIdx].name = payload.name;
          state.cart[cIdx].sellPrice = payload.sellPrice;
          state.cart[cIdx].costPrice = payload.costPrice;
          state.cart[cIdx].image = payload.image;
          if (state.cart[cIdx].qty > payload.stock) state.cart[cIdx].qty = payload.stock;
          if (state.cart[cIdx].qty <= 0) state.cart.splice(cIdx, 1);
        }
        showToast(t('toastSaved'));
      } else {
        state.products.unshift(payload);
        showToast(t('toastAdded'));
      }
      persistProduct(payload);
      $('modal-product').classList.add('hidden');
      renderAll();
    });

    // Credit Book
    $('credit-search').addEventListener('input', (e) => {
      state.creditSearch = e.target.value;
      renderCredits();
    });
    document.querySelectorAll('.credit-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.creditFilter = btn.getAttribute('data-credit-filter');
        renderCredits();
      });
    });
    $('credit-list').addEventListener('click', (e) => {
      const histBtn = e.target.closest('[data-toggle-credit-hist]');
      if (histBtn) {
        const id = histBtn.getAttribute('data-toggle-credit-hist');
        state.expandedCredits[id] = !state.expandedCredits[id];
        renderCredits();
        return;
      }
      const settleBtn = e.target.closest('[data-settle-credit]');
      if (settleBtn) openSettleCreditModal(settleBtn.getAttribute('data-settle-credit'));
    });
    $('btn-settle-full').addEventListener('click', () => {
      const acc = state.credits.find((c) => c.id === $('settle-credit-id').value);
      if (acc) $('settle-amount').value = String(acc.balanceDue);
    });
    $('settle-credit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('settle-credit-id').value;
      const acc = state.credits.find((c) => c.id === id);
      if (!acc) return;
      const amt = Math.min(acc.balanceDue, Math.max(0, Number($('settle-amount').value) || 0));
      if (amt <= 0) return;
      const nowIso = new Date().toISOString();
      acc.balanceDue = Math.max(0, Math.round((acc.balanceDue - amt) * 100) / 100);
      acc.totalPaid += amt;
      acc.updatedAt = nowIso;
      acc.history.unshift({
        id: 'pay_' + Date.now(),
        type: 'payment',
        amount: amt,
        note: $('settle-note').value.trim(),
        createdAt: nowIso,
      });
      persistCredit(acc);
      $('modal-settle-credit').classList.add('hidden');
      renderAll();
      showToast(t('toastCreditSettled'));
    });

    // Settings & Backup
    $('settings-shop-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('set-shop-name').value.trim();
      if (!name) return;
      state.settings.shopName = name;
      state.settings.shopInfo = $('set-shop-info').value.trim();
      saveSettings();
      renderAll();
      showToast(t('toastSaved'));
    });
    $('btn-export-json').addEventListener('click', exportBackupJson);
    $('input-import-json').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      handleImportFile(file);
    });

    // Receipt modal
    $('btn-print-receipt').addEventListener('click', () => {
      if (!state.lastReceiptSale) return;
      closeDownloadMenu();
      $('print-mount').innerHTML = buildReceiptMarkup(state.lastReceiptSale, true);
      window.print();
    });
    $('btn-download-receipt').addEventListener('click', (e) => {
      e.stopPropagation();
      const menu = $('receipt-download-menu');
      const isHidden = menu.classList.contains('hidden');
      if (isHidden) {
        menu.classList.remove('hidden');
        $('btn-download-receipt').setAttribute('aria-expanded', 'true');
        $('download-receipt-chevron').classList.add('rotate-180');
      } else {
        closeDownloadMenu();
      }
    });
    $('btn-download-png').addEventListener('click', () => downloadReceipt('png'));
    $('btn-download-pdf').addEventListener('click', () => downloadReceipt('pdf'));
    document.addEventListener('click', (e) => {
      const wrap = $('receipt-download-wrap');
      if (wrap && !wrap.contains(e.target)) closeDownloadMenu();
    });
    $('btn-next-customer').addEventListener('click', () => {
      closeDownloadMenu();
      $('modal-receipt').classList.add('hidden');
      if (state.activeTab === 'sell') $('sell-search').focus();
    });
    $('btn-void-bill').addEventListener('click', () => {
      if (!state.lastReceiptSale) return;
      closeDownloadMenu();
      $('void-confirm-receipt').textContent = (state.lastReceiptSale.receiptNo || '') + ' · ' + formatRs(state.lastReceiptSale.total);
      $('modal-confirm-void').classList.remove('hidden');
    });
    $('btn-confirm-void').addEventListener('click', () => {
      if (!state.lastReceiptSale) return;
      voidReceiptSale(state.lastReceiptSale.id);
    });

    // Generic modal close
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = $(btn.getAttribute('data-close-modal'));
        if (target) {
          target.classList.add('hidden');
          if (target.id === 'modal-receipt') closeDownloadMenu();
          if (target.id === 'modal-categories') state.selectNewCategoryInProductModal = false;
        }
      });
    });
    ['modal-product', 'modal-receipt', 'modal-confirm-void', 'modal-settle-credit', 'modal-shop', 'modal-low-stock', 'modal-categories', 'modal-csv-import'].forEach((id) => {
      $(id).addEventListener('click', (e) => {
        if (e.target.id === id) {
          $(id).classList.add('hidden');
          if (id === 'modal-receipt') closeDownloadMenu();
          if (id === 'modal-categories') state.selectNewCategoryInProductModal = false;
        }
      });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!isDesktop()) setMobileDrawerOpen(false);
        closeDownloadMenu();
        if (!$('modal-categories').classList.contains('hidden')) {
          $('modal-categories').classList.add('hidden');
          state.selectNewCategoryInProductModal = false;
          return;
        }
        ['modal-confirm-void', 'modal-product', 'modal-receipt', 'modal-settle-credit', 'modal-shop', 'modal-low-stock', 'modal-csv-import'].forEach((id) => $(id).classList.add('hidden'));
      }
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        if (state.activeTab === 'sell') {
          e.preventDefault();
          $('sell-search').focus();
        } else if (state.activeTab === 'bills') {
          e.preventDefault();
          $('bills-search').focus();
        } else if (state.activeTab === 'products') {
          e.preventDefault();
          $('prod-search').focus();
        }
      }
    });

    // Mobile sticky cart bar visibility
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            state.billVisible = entry.isIntersecting;
            updateMobileCartBar();
          });
        },
        { threshold: 0.15 }
      );
      io.observe($('bill-section'));
    }
  }

  // Boot app (IndexedDB async initialization with seamless localStorage migration)
  (async function boot() {
    await loadStorage();
    applySidebarDesktopState();
    bindEvents();
    switchTab('sell');
  })();
})();
