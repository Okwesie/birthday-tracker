// Vercel Serverless API for Birthday Management
// This API handles all birthday CRUD operations
// Uses environment variable for storage (or can be upgraded to use a database)

// Default birthday data (fallback)
const defaultBirthdays = [
  { name: "Tracy", month: 1, day: 14 },
  { name: "Aseda", month: 1, day: 19 },
  { name: "Akua", month: 1, day: 21 },
  { name: "Kofi", month: 1, day: 21 },
  { name: "Marge", month: 2, day: 22 },
  { name: "Leslie", month: 2, day: 19 },
  { name: "Caleb", month: 3, day: 29 },
  { name: "Lois", month: 5, day: 1 },
  { name: "Addobea", month: 5, day: 1 },
  { name: "Shemuel", month: 5, day: 26 },
  { name: "Nana Amoako", month: 6, day: 9 },
  { name: "Barnieh", month: 6, day: 15 },
  { name: "Engmann", month: 6, day: 15 },
  { name: "Gideon Tetteh", month: 7, day: 5 },
  { name: "Jessie Agbozo", month: 8, day: 1 },
  { name: "Keli Kemeh", month: 8, day: 2 },
  { name: "Frances", month: 8, day: 12 },
  { name: "Kirstyn", month: 8, day: 14 },
  { name: "Adepa", month: 8, day: 16 },
  { name: "Golda", month: 8, day: 16 },
  { name: "Maame Dankwa", month: 8, day: 20 },
  { name: "Daniel", month: 9, day: 7 },
  { name: "DD", month: 9, day: 7 },
  { name: "Julius", month: 9, day: 21 },
  { name: "Gerald", month: 9, day: 22 },
  { name: "Nifa", month: 10, day: 11 },
  { name: "Nuna Choir", month: 10, day: 19 },
  { name: "Maame Ama", month: 10, day: 25 },
  { name: "Kimberly", month: 10, day: 27 },
  { name: "Ethan", month: 10, day: 30 },
  { name: "Maame Sarpomaa", month: 11, day: 12 },
  { name: "Carol Aseye", month: 11, day: 14 },
  { name: "Phebe", month: 11, day: 24 },
  { name: "Davis", month: 12, day: 1 },
  { name: "Ella Annan", month: 12, day: 6 },
  { name: "Nana", month: 12, day: 8 },
  { name: "Nhyira", month: 12, day: 17 },
  { name: "Hannah", month: 12, day: 17 },
  { name: "Kirk", month: 12, day: 20 },
  { name: "Asantewaa", month: 12, day: 25 },
  { name: "Dede", month: 12, day: 29 },
];

// In-memory storage (for serverless - persists during function execution)
// In production, you should use a database (Supabase, MongoDB, etc.)
let birthdayStorage = process.env.BIRTHDAYS_DATA 
  ? JSON.parse(process.env.BIRTHDAYS_DATA) 
  : defaultBirthdays;

// For production, this should connect to a database
// Example with Supabase or MongoDB Atlas would go here

// Read birthdays
function readBirthdays() {
  try {
    // Try to read from environment variable first
    if (process.env.BIRTHDAYS_DATA) {
      return JSON.parse(process.env.BIRTHDAYS_DATA);
    }
    // Fallback to in-memory storage
    return birthdayStorage.length > 0 ? birthdayStorage : defaultBirthdays;
  } catch (error) {
    console.error('Error reading birthdays:', error);
    return defaultBirthdays;
  }
}

// Write birthdays (in production, this should write to a database)
function writeBirthdays(birthdays) {
  try {
    birthdayStorage = birthdays;
    // In production: save to database here
    // Example: await supabase.from('birthdays').upsert(birthdays)
    return true;
  } catch (error) {
    console.error('Error writing birthdays:', error);
    return false;
  }
}

// Check if birthday already exists
function isDuplicate(birthdays, name, month, day) {
  return birthdays.some(
    b => b.name.toLowerCase() === name.toLowerCase() && 
         b.month === month && 
         b.day === day
  );
}

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    if (req.method === 'GET') {
      // Get all birthdays
      const birthdays = readBirthdays();
      res.status(200).json({ success: true, data: birthdays });
    } 
    else if (req.method === 'POST') {
      // Add birthdays (supports singular or bulk)
      const birthdays = readBirthdays();
      const { birthdays: newBirthdays, action = 'add' } = req.body;

      if (!newBirthdays || !Array.isArray(newBirthdays)) {
        return res.status(400).json({ 
          success: false, 
          error: 'Invalid request. birthdays must be an array.' 
        });
      }

      let updated = [...birthdays];
      let added = 0;
      let skipped = 0;
      const duplicates = [];

      for (const birthday of newBirthdays) {
        const { name, month, day } = birthday;
        
        if (!name || !month || !day) {
          continue;
        }

        // Normalize name
        const normalizedName = name.trim();

        // Check for duplicates
        if (isDuplicate(updated, normalizedName, month, day)) {
          if (action === 'add') {
            skipped++;
            duplicates.push({ name: normalizedName, month, day });
            continue;
          } else if (action === 'replace') {
            // Remove existing and add new
            updated = updated.filter(
              b => !(b.name.toLowerCase() === normalizedName.toLowerCase() && 
                     b.month === month && 
                     b.day === day)
            );
          }
        }

        updated.push({ name: normalizedName, month, day });
        added++;
      }

      // Save to file
      const saved = writeBirthdays(updated);

      if (saved) {
        res.status(200).json({
          success: true,
          message: `Successfully ${action === 'add' ? 'added' : 'updated'} ${added} birthday(s)`,
          data: updated,
          added,
          skipped,
          duplicates: duplicates.length > 0 ? duplicates : undefined
        });
      } else {
        res.status(500).json({ success: false, error: 'Failed to save birthdays' });
      }
    }
    else if (req.method === 'DELETE') {
      // Delete a birthday
      const birthdays = readBirthdays();
      const { name, month, day } = req.body;

      if (!name || !month || !day) {
        return res.status(400).json({ 
          success: false, 
          error: 'Name, month, and day are required' 
        });
      }

      const filtered = birthdays.filter(
        b => !(b.name.toLowerCase() === name.toLowerCase() && 
               b.month === month && 
               b.day === day)
      );

      const deleted = birthdays.length - filtered.length;
      writeBirthdays(filtered);

      res.status(200).json({
        success: true,
        message: `Deleted ${deleted} birthday(s)`,
        data: filtered
      });
    }
    else {
      res.status(405).json({ success: false, error: 'Method not allowed' });
    }
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
}
