// Shallow Copy (ऊपरी कॉपी)

// Shallow copy में सिर्फ पहली लेयर (top-level) की values कॉपी होती हैं।

// अगर object के अंदर nested object/array है, तो वो reference के तौर पर जुड़ा रहता है (अलग कॉपी नहीं बनती)।

// इसलिए nested data बदलने पर original और copy दोनों में फर्क पड़ता है।

let original = {
    name: "Deepu",
    address: {
      city: "Delhi",
      pincode: 110001,
    },
  };
  
  // Shallow copy (spread operator से)
  let shallowCopy = { ...original };
  
  shallowCopy.name = "Lakshit";        // ✅ सिर्फ copy बदलेगा
  shallowCopy.address.city = "Mumbai"; // ⚠️ दोनों बदल जाएंगे
  
  console.log(original.name);        // "Deepu"
  console.log(original.address.city); // "Mumbai"
  

// कॉपी बनाने के तरीके
// Shallow Copy:

// Spread operator → { ...obj }

// Object.assign({}, obj)

// Array copy → [...arr] या .slice()