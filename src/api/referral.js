// This is a Vercel Serverless Function (Node.js runtime)

// In-memory database (real app mein database use karein)
const referralData = {
  'USER123-A8XF4': { count: 5, tickets: 0 },
};

// Unique code generate karne ke liye helper function
function generateCode() {
  return 'USER123-' + Math.random().toString(36).substr(2, 5).toUpperCase();
}

export default function handler(req, res) {
  const { method } = req;

  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*'); // Development ke liye '*' theek hai
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );
  
  // Pre-flight request handle karein
  if (method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (method === 'GET') {
    // Naya referral code generate karein
    const code = generateCode();
    if (!referralData[code]) {
      referralData[code] = { count: 0, tickets: 0 };
    }
    res.status(200).json({ referralCode: code });
  } else if (method === 'POST') {
    // Referral ko track karein
    const { referralCode } = req.body;

    if (!referralCode || !referralData[referralCode]) {
      return res.status(400).json({ message: 'Invalid referral code.' });
    }

    // Count badhayein aur ticket check karein
    referralData[referralCode].count++;
    const currentCount = referralData[referralCode].count;
    
    // Har 5 referral par ek ticket dein (example logic)
    if (currentCount > 0 && currentCount % 5 === 0) {
       referralData[referralCode].tickets++;
    }

    res.status(200).json({
      message: 'Referral tracked successfully!',
      referralCount: currentCount,
      ticketsGranted: referralData[referralCode].tickets,
    });
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${method} Not Allowed`);
  }
}
