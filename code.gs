// Configuration
const SPREADSHEET_ID = '1bz-PL5rTpEZxcZb5liPhHa7TY_OI-2C7u4CHn5jgbRo';
const FOLDER_ID = '1sLJr-wZt_AM6tINwAhqaU_LBB48I6PgE'; // Ganti dengan ID folder Drive Anda
const ADMIN_PASSWORD = 'SMKBisaHebat';
const SHEET_NAME = 'Documents';

// Web App Entry Point
function doGet() {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('SMK Negeri 1 Maluku Tengah - Sistem Dokumen')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0');
}

// Include CSS and JS files
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// Verify Admin Password
function verifyPassword(password) {
  return password === ADMIN_PASSWORD;
}

// Upload File to Google Drive
function uploadFile(fileData, fileName, fileType) {
  try {
    const folder = DriveApp.getFolderById(FOLDER_ID);
    const blob = Utilities.newBlob(Utilities.base64Decode(fileData), fileType, fileName);
    const file = folder.createFile(blob);
    
    // Set file sharing to anyone with link can view
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    
    return {
      success: true,
      fileId: file.getId(),
      fileUrl: file.getUrl(),
      fileName: fileName
    };
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}

// Save Document Metadata to Sheet
function saveMetadata(metadata) {
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    
    // If sheet doesn't exist, create it with headers
    if (!sheet) {
      const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
      const newSheet = spreadsheet.insertSheet(SHEET_NAME);
      newSheet.getRange(1, 1, 1, 9).setValues([[
        'ID', 'Title', 'Description', 'Category', 'Year', 'FileURL', 'FileName', 'UploadedBy', 'Timestamp'
      ]]);
      newSheet.getRange(1, 1, 1, 9).setBackground('#004AAD').setFontColor('#FFFFFF').setFontWeight('bold');
    }
    
    const targetSheet = sheet || SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    const newRow = [
      Utilities.getUuid(),
      metadata.title,
      metadata.description,
      metadata.category,
      metadata.year,
      metadata.fileUrl,
      metadata.fileName,
      'admin',
      new Date().toLocaleString('id-ID', { timeZone: 'Asia/Makassar' })
    ];
    
    targetSheet.appendRow(newRow);
    
    return {
      success: true,
      message: 'Dokumen berhasil disimpan'
    };
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}

// Get All Documents
function getDocuments() {
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      // Create sheet if doesn't exist
      const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
      const newSheet = spreadsheet.insertSheet(SHEET_NAME);
      newSheet.getRange(1, 1, 1, 9).setValues([[
        'ID', 'Title', 'Description', 'Category', 'Year', 'FileURL', 'FileName', 'UploadedBy', 'Timestamp'
      ]]);
      newSheet.getRange(1, 1, 1, 9).setBackground('#004AAD').setFontColor('#FFFFFF').setFontWeight('bold');
      return [];
    }
    
    const data = sheet.getDataRange().getValues();
    
    if (data.length <= 1) return []; // Only header row
    
    const documents = [];
    for (let i = 1; i < data.length; i++) {
      if (data[i][0]) { // Check if ID exists
        documents.push({
          id: data[i][0],
          title: data[i][1],
          description: data[i][2],
          category: data[i][3],
          year: data[i][4],
          fileUrl: data[i][5],
          fileName: data[i][6],
          uploadedBy: data[i][7],
          timestamp: data[i][8]
        });
      }
    }
    
    return documents.reverse(); // Return newest first
  } catch (error) {
    console.error('Error getting documents:', error);
    return [];
  }
}

// Delete Document
function deleteDocument(documentId, fileUrl) {
  try {
    // Delete from Sheet
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    const data = sheet.getDataRange().getValues();
    
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === documentId) {
        sheet.deleteRow(i + 1);
        break;
      }
    }
    
    // Try to delete from Drive (if we have access)
    try {
      const fileId = fileUrl.split('/d/')[1].split('/')[0];
      DriveApp.getFileById(fileId).setTrashed(true);
    } catch (driveError) {
      console.log('Could not delete file from Drive:', driveError);
    }
    
    return {
      success: true,
      message: 'Dokumen berhasil dihapus'
    };
  } catch (error) {
    return {
      success: false,
      error: error.toString()
    };
  }
}

// Get Categories and Years for Filters
function getCategoriesAndYears() {
  try {
    const documents = getDocuments();
    const categories = [...new Set(documents.map(doc => doc.category))].filter(cat => cat);
    const years = [...new Set(documents.map(doc => doc.year))].filter(year => year).sort((a, b) => b - a);
    
    return {
      categories: categories,
      years: years
    };
  } catch (error) {
    return {
      categories: [],
      years: []
    };
  }
}

// Initialize Sheet Structure (run once)
function initializeSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  } else {
    sheet.clear();
  }
  
  const headers = [
    'ID', 'Title', 'Description', 'Category', 'Year', 'FileURL', 'FileName', 'UploadedBy', 'Timestamp'
  ];
  
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length).setBackground('#004AAD').setFontColor('#FFFFFF').setFontWeight('bold');
  sheet.setFrozenRows(1);
  
  // Set column widths
  sheet.setColumnWidth(1, 150); // ID
  sheet.setColumnWidth(2, 250); // Title
  sheet.setColumnWidth(3, 300); // Description
  sheet.setColumnWidth(4, 150); // Category
  sheet.setColumnWidth(5, 100); // Year
  sheet.setColumnWidth(6, 200); // FileURL
  sheet.setColumnWidth(7, 200); // FileName
  sheet.setColumnWidth(8, 100); // UploadedBy
  sheet.setColumnWidth(9, 150); // Timestamp
}