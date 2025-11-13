import Papa from 'papaparse';

/**
 * Exports an array of objects to a CSV file.
 * @param {Array<Object>} data The data to export.
 * @param {Array<{key: string, label: string}>} columns The column configuration.
 * @param {string} filename The desired filename for the download.
 */
export function toCSV(data, columns, filename = 'export.csv') {
  const csvData = data.map(row => {
    const newRow = {};
    columns.forEach(col => {
      newRow[col.label] = row[col.key];
    });
    return newRow;
  });

  const csv = Papa.unparse(csvData);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Imports data from a CSV file.
 * @param {File} file The CSV file to import.
 * @param {Array<string>} expectedHeaders The headers to expect in the CSV file.
 * @returns {Promise<Array<Object>>} A promise that resolves with the parsed data.
 */
export function fromCSV(file, expectedHeaders) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length) {
          return reject(new Error('Failed to parse CSV file.'));
        }
        
        const actualHeaders = results.meta.fields;
        const hasAllHeaders = expectedHeaders.every(h => actualHeaders.includes(h));

        if (!hasAllHeaders) {
          return reject(new Error(`Invalid CSV headers. Expected: ${expectedHeaders.join(', ')}`));
        }

        resolve(results.data);
      },
      error: (error) => {
        reject(error);
      }
    });
  });
}
