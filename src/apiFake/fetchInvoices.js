const baseURL = 'https://cvcnjxubsgoleniclqyo.supabase.co';
const apiKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN2Y25qeHVic2dvbGVuaWNscXlvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEzMzczMDUsImV4cCI6MjA3NjkxMzMwNX0.ICtEpcmg_obzey1EYb2ydCQXGamu8zPRCbBuY-Tw2o8';

export const fetchInvoices = async () => {
  try {
    const response = await fetch(`${baseURL}/rest/v1/invoices`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'apikey': apiKey,
        'Authorization': `Bearer ${apiKey}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Error fetching invoices: ${response.status}`);
    }
    console.log('Fetch Invoices Response:', response);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching invoices:', error);
    throw error;
  }
};


